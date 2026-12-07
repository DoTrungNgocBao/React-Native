
import React, {
  useState,
  useEffect,
  useRef,
} from 'react';

import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  StatusBar,
  Alert,
  AppState,
  Platform,
  TouchableOpacity,
} from 'react-native';

import * as Location from 'expo-location';

import Header from './components/Header';
import GPSStatus from './components/GPSStatus';
import LocationCard from './components/LocationCard';
import JourneyMap from './components/JourneyMap';
import JourneyStats from './components/JourneyStats';
import JourneyControls from './components/JourneyControls';
import HistoryCard from './components/HistoryCard';
import JourneyDetail from './components/JourneyDetail';
import BottomMenu from './components/BottomMenu';

import { C, ui } from './utils/theme';

import {
  getDistance,
  formatDistance,
} from './utils/distance';

import {
  loadHistory,
  saveHistory,
} from './utils/storage';

// Hỗ trợ thông báo trên cả điện thoại và Web
function notify(title, message) {
  if (
    Platform.OS === 'web' &&
    typeof globalThis.alert === 'function'
  ) {
    globalThis.alert(`${title}\n${message}`);
  } else {
    Alert.alert(title, message);
  }
}

export default function App() {
  const [screen, setScreen] = useState('home');

  const [permission, setPermission] =
    useState('undetermined');

  const [location, setLocation] = useState(null);
  const [tracking, setTracking] = useState(false);
  const [busy, setBusy] = useState(false);

  const [points, setPoints] = useState([]);
  const [distance, setDistance] = useState(0);
  const [seconds, setSeconds] = useState(0);

  const [history, setHistory] = useState([]);
  const [storageReady, setStorageReady] =
    useState(false);

  const [selectedJourney, setSelectedJourney] =
    useState(null);

  const [appState, setAppState] =
    useState(AppState.currentState || 'active');

  const [message, setMessage] = useState(
    'Hãy cấp quyền vị trí để sử dụng GPS.'
  );

  const sessionRef = useRef(null);
  const watcherRef = useRef(null);
  const appStateRef = useRef(appState);
  const busyRef = useRef(false);

  // Đọc lịch sử đã lưu
  useEffect(() => {
    let mounted = true;

    async function initialize() {
      try {
        const data = await loadHistory();

        if (mounted) {
          setHistory(data);
          setStorageReady(true);
        }
      } catch {
        if (mounted) {
          notify(
            'Lỗi dữ liệu',
            'Không thể đọc lịch sử. Hãy mở lại ứng dụng.'
          );
        }
      }

      try {
        const result =
          await Location.getForegroundPermissionsAsync();

        if (mounted) {
          setPermission(result.status);

          if (result.status === 'granted') {
            setMessage('GPS đã được cấp quyền.');
          }
        }
      } catch {
        if (mounted) {
          setMessage('Không thể kiểm tra quyền GPS.');
        }
      }
    }

    initialize();

    return () => {
      mounted = false;
    };
  }, []);

  // Theo dõi trạng thái hoạt động bằng AppState
  useEffect(() => {
    const subscription = AppState.addEventListener(
      'change',
      nextState => {
        appStateRef.current = nextState;
        setAppState(nextState);

        if (nextState !== 'active') {
          if (sessionRef.current) {
            // Không nối quãng đường qua đoạn
            // ứng dụng không theo dõi GPS.
            sessionRef.current.anchor = null;
          }

          setMessage(
            'Ứng dụng tạm ngừng ghi GPS khi chạy nền.'
          );
        } else {
          setMessage(
            'Ứng dụng đang hoạt động.'
          );
        }
      }
    );

    return () => subscription.remove();
  }, []);

  // Bộ đếm thời gian hành trình
  useEffect(() => {
    if (!tracking) return;

    const updateTime = () => {
      const session = sessionRef.current;

      if (session) {
        setSeconds(
          Math.floor(
            (Date.now() - session.startTime) / 1000
          )
        );
      }
    };

    updateTime();

    const timer = setInterval(updateTime, 1000);

    return () => clearInterval(timer);
  }, [tracking]);

  // Theo dõi sự thay đổi vị trí thực tế
  useEffect(() => {
    if (
      !tracking ||
      permission !== 'granted' ||
      appState !== 'active'
    ) return;

    let cancelled = false;
    let subscription = null;

    async function watchGPS() {
      try {
        const result =
          await Location.watchPositionAsync(
            {
              accuracy: Location.Accuracy.High,
              timeInterval: 1000,
              distanceInterval: 3,
            },
            newLocation => {
              if (
                cancelled ||
                appStateRef.current !== 'active'
              ) return;

              setLocation(newLocation);

              const session = sessionRef.current;

              if (!session || !session.recording) {
                return;
              }

              const coords = newLocation.coords;

              if (
                !Number.isFinite(coords.latitude) ||
                !Number.isFinite(coords.longitude)
              ) return;

              const point = {
                latitude: coords.latitude,
                longitude: coords.longitude,
                accuracy: coords.accuracy,
                timestamp: newLocation.timestamp,
              };

              // Bỏ qua tọa độ có sai số quá lớn
              if (
                point.accuracy != null &&
                point.accuracy > 50
              ) {
                setMessage(
                  'Tín hiệu GPS yếu. Đang chờ vị trí chính xác hơn.'
                );
                return;
              }

              if (session.anchor) {
                const delta = getDistance(
                  session.anchor,
                  point
                );

                // Giảm nhiễu GPS khi đứng yên
                if (delta < 3) return;

                session.distance += delta;
              }

              session.anchor = point;
              session.points.push(point);

              setPoints([...session.points]);
              setDistance(session.distance);

              setMessage(
                'Đang ghi nhận tọa độ GPS thực tế.'
              );
            },
            error => {
              if (!cancelled) {
                setMessage(
                  `Lỗi theo dõi GPS: ${error}`
                );
              }
            }
          );

        if (cancelled) {
          result.remove();
        } else {
          subscription = result;
          watcherRef.current = result;
        }
      } catch {
        if (!cancelled) {
          setMessage(
            'Không thể theo dõi GPS. Kiểm tra quyền và dịch vụ vị trí.'
          );
        }
      }
    }

    watchGPS();

    return () => {
      cancelled = true;

      if (subscription) {
        subscription.remove();
      }

      if (watcherRef.current === subscription) {
        watcherRef.current = null;
      }
    };
  }, [tracking, permission, appState]);

  function lock() {
    if (busyRef.current) return false;

    busyRef.current = true;
    setBusy(true);

    return true;
  }

  function unlock() {
    busyRef.current = false;
    setBusy(false);
  }

  // Yêu cầu quyền truy cập vị trí
  async function requestPermission() {
    if (!lock()) return;

    try {
      const result =
        await Location.requestForegroundPermissionsAsync();

      setPermission(result.status);

      if (result.status !== 'granted') {
        setMessage('Người dùng đã từ chối quyền vị trí.');

        notify(
          'Quyền vị trí bị từ chối',
          result.canAskAgain
            ? 'Hãy cấp quyền để sử dụng chức năng GPS.'
            : 'Hãy mở Cài đặt thiết bị và cho phép Expo Go truy cập vị trí.'
        );

        return;
      }

      setMessage('Đã cấp quyền vị trí thành công.');

      const enabled =
        await Location.hasServicesEnabledAsync();

      if (!enabled) {
        notify(
          'GPS chưa bật',
          'Vui lòng bật dịch vụ vị trí trên thiết bị.'
        );
        return;
      }

      const current =
        await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.High,
        });

      setLocation(current);
      setMessage('Đã nhận được tọa độ hiện tại.');
    } catch {
      notify(
        'Lỗi GPS',
        'Không thể lấy vị trí. Hãy kiểm tra cài đặt thiết bị.'
      );
    } finally {
      unlock();
    }
  }

  // Cập nhật vị trí hiện tại
 
async function refreshLocation() {
  if (!lock()) return;

  let timeoutId;

  try {
    const result =
      await Location.getForegroundPermissionsAsync();

    setPermission(result.status);

    if (result.status !== 'granted') {
      setLocation(null);

      notify(
        'Chưa cấp quyền',
        'Hãy cấp quyền truy cập vị trí trước.'
      );

      return;
    }

    setMessage('Đang cập nhật vị trí GPS...');

    const current = await Promise.race([
      Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      }),

      new Promise((_, reject) => {
        timeoutId = setTimeout(() => {
          reject(new Error('GPS_TIMEOUT'));
        }, 15000);
      }),
    ]);

    setLocation(current);
    setMessage('Đã cập nhật vị trí mới nhất.');

  } catch (error) {
    setMessage(
      'Không thể lấy vị trí. Hãy kiểm tra GPS.'
    );

    notify(
      'Không thể cập nhật vị trí',
      'Hãy kiểm tra quyền vị trí hoặc thử trên Expo Go.'
    );

  } finally {
    clearTimeout(timeoutId);
    unlock();
  }
}


  // Bắt đầu hành trình mới
  async function startJourney() {
    if (tracking || !lock()) return;

    try {
      if (!storageReady) {
        notify(
          'Chưa sẵn sàng',
          'Không thể đọc bộ nhớ. Hãy mở lại ứng dụng.'
        );
        return;
      }

      const result =
        await Location.getForegroundPermissionsAsync();

      setPermission(result.status);

      if (result.status !== 'granted') {
        notify(
          'Chưa cấp quyền',
          'Bạn cần cấp quyền vị trí trước.'
        );

        return;
      }

      const enabled =
        await Location.hasServicesEnabledAsync();

      if (!enabled) {
        notify(
          'GPS chưa bật',
          'Vui lòng bật dịch vụ vị trí.'
        );

        return;
      }

      sessionRef.current = {
        startTime: Date.now(),
        points: [],
        distance: 0,
        anchor: null,
        recording: true,
      };

      setPoints([]);
      setDistance(0);
      setSeconds(0);

      setTracking(true);

      setMessage(
        'Đã bắt đầu. Đang chờ điểm GPS đầu tiên.'
      );
    } catch {
      notify(
        'Lỗi',
        'Không thể bắt đầu hành trình.'
      );
    } finally {
      unlock();
    }
  }

  // Kết thúc và lưu hành trình
  async function stopJourney() {
    const session = sessionRef.current;

    if (!session || !lock()) return;

    session.recording = false;

    try {
      const endTime = Date.now();

      const journey = {
        id: String(session.startTime),
        name:
          'Hành trình ' +
          new Date(session.startTime)
            .toLocaleString('vi-VN'),
        startTime: session.startTime,
        endTime,
        duration: Math.floor(
          (endTime - session.startTime) / 1000
        ),
        distance: session.distance,
        points: [...session.points],
      };

      const updated = [journey, ...history];

      // Chỉ thông báo thành công sau khi lưu thật
      await saveHistory(updated);

      setHistory(updated);
      setTracking(false);
      setSeconds(journey.duration);

      sessionRef.current = null;

      setSelectedJourney(journey);
      setScreen('detail');

      setMessage(
        'Hành trình đã được lưu vào bộ nhớ.'
      );

      notify(
        'Lưu thành công',
        'Quãng đường: ' +
          formatDistance(journey.distance)
      );
    } catch {
      // Giữ lại dữ liệu nếu lưu thất bại
      session.recording = true;
      session.anchor = null;

      notify(
        'Không thể lưu',
        'Dữ liệu vẫn được giữ. Hãy thử kết thúc lại.'
      );
    } finally {
      unlock();
    }
  }

  // Xóa lịch sử hành trình
  function deleteJourney(id) {
    if (busyRef.current || tracking) {
      notify(
        'Đang bận',
        'Hãy kết thúc hành trình hiện tại trước.'
      );

      return;
    }

    async function performDelete() {
      if (!lock()) return;

      try {
        const updated = history.filter(
          item => item.id !== id
        );

        await saveHistory(updated);

        setHistory(updated);
        setSelectedJourney(null);
        setScreen('history');

        notify(
          'Thành công',
          'Đã xóa hành trình.'
        );
      } catch {
        notify(
          'Lỗi',
          'Không thể xóa hành trình.'
        );
      } finally {
        unlock();
      }
    }

    if (
      Platform.OS === 'web' &&
      typeof globalThis.confirm === 'function'
    ) {
      if (globalThis.confirm('Xóa hành trình này?')) {
        performDelete();
      }
    } else {
      Alert.alert(
        'Xác nhận xóa',
        'Bạn có muốn xóa hành trình này không?',
        [
          {
            text: 'Hủy',
            style: 'cancel',
          },
          {
            text: 'Xóa',
            style: 'destructive',
            onPress: performDelete,
          },
        ]
      );
    }
  }

  function openDetail(journey) {
    setSelectedJourney(journey);
    setScreen('detail');
  }

  const totalDistance = history.reduce(
    (sum, item) => sum + item.distance,
    0
  );

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar
        barStyle="light-content"
        backgroundColor={C.bg}
      />

      <View style={styles.container}>
        <Header />

        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          {screen === 'home' && (
            <>
              <View style={styles.intro}>
                <Text style={styles.eyebrow}>
                  EXPLORE • TRACK • REMEMBER
                </Text>

                <Text style={styles.heading}>
                  Khám phá hành trình
                </Text>

                <Text style={styles.description}>
                  Mỗi tọa độ là một dấu ấn.
                  {'\n'}
                  Lưu giữ những chặng đường của bạn.
                </Text>
              </View>

              <GPSStatus
                permission={permission}
                location={location}
                tracking={tracking}
                appState={appState}
                message={message}
              />

              <JourneyMap
                points={points}
                tracking={tracking}
              />

              <JourneyStats
                distance={distance}
                seconds={seconds}
                accuracy={location?.coords?.accuracy}
                pointCount={points.length}
              />

              <LocationCard location={location} />

              <JourneyControls
                permission={permission}
                tracking={tracking}
                busy={busy}
                onPermission={requestPermission}
                onRefresh={refreshLocation}
                onStart={startJourney}
                onStop={stopJourney}
              />
            </>
          )}

          {screen === 'history' && (
            <>
              <Text style={styles.eyebrow}>
                JOURNEY ARCHIVE
              </Text>

              <Text style={styles.heading}>
                Lịch sử hành trình
              </Text>

              <View style={styles.summary}>
                <View style={{ flex: 1 }}>
                  <Text style={ui.label}>
                    HÀNH TRÌNH ĐÃ LƯU
                  </Text>
                  <Text style={styles.big}>
                    {history.length}
                  </Text>
                </View>

                <View style={{ flex: 1 }}>
                  <Text style={ui.label}>
                    TỔNG QUÃNG ĐƯỜNG
                  </Text>
                  <Text style={styles.big}>
                    {formatDistance(totalDistance)}
                  </Text>
                </View>
              </View>

              {history.length === 0 ? (
                <View style={ui.card}>
                  <Text style={styles.emptyIcon}>
                    ◷
                  </Text>

                  <Text style={styles.emptyTitle}>
                    Chưa có hành trình
                  </Text>

                  <Text style={styles.description}>
                    Hành trình đã hoàn thành sẽ được
                    lưu và hiển thị tại đây.
                  </Text>

                  <TouchableOpacity
                    style={[ui.button, {
                      marginTop: 20,
                    }]}
                    onPress={() => setScreen('home')}
                  >
                    <Text style={ui.buttonText}>
                      KHÁM PHÁ NGAY
                    </Text>
                  </TouchableOpacity>
                </View>
              ) : (
                history.map(journey => (
                  <HistoryCard
                    key={journey.id}
                    journey={journey}
                    onPress={() => openDetail(journey)}
                  />
                ))
              )}
            </>
          )}

          {screen === 'detail' && selectedJourney && (
            <JourneyDetail
              journey={selectedJourney}
              onBack={() => setScreen('history')}
              onDelete={deleteJourney}
            />
          )}

          <View style={styles.footer}>
            <Text style={styles.footerBrand}>
              OCEAN JOURNEY
            </Text>

            <Text style={styles.footerText}>
              GPSApp • React Native • Expo SDK 58
            </Text>

            <Text style={styles.footerText}>
              Đỗ Trung Ngọc Bảo
            </Text>
          </View>
        </ScrollView>

        <BottomMenu
          screen={
            screen === 'detail'
              ? 'history'
              : screen
          }
          count={history.length}
          onChange={setScreen}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: C.bg,
    paddingTop: Platform.OS === 'android'
      ? StatusBar.currentHeight || 0
      : 0,
  },
  container: {
    flex: 1,
    backgroundColor: C.bg,
    width: '100%',
    maxWidth: 650,
    alignSelf: 'center',
  },
  content: {
    padding: 16,
    paddingBottom: 24,
  },
  intro: {
    marginBottom: 20,
    marginTop: 5,
  },
  eyebrow: {
    color: C.cyan,
    fontSize: 10,
    letterSpacing: 2,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  heading: {
    color: C.white,
    fontSize: 29,
    fontWeight: '900',
    marginBottom: 10,
  },
  description: {
    color: C.muted,
    fontSize: 13,
    lineHeight: 22,
  },
  summary: {
    flexDirection: 'row',
    gap: 10,
    backgroundColor: C.panel,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: C.border,
    padding: 18,
    marginVertical: 12,
  },
  big: {
    color: C.cyan,
    fontSize: 23,
    fontWeight: '900',
  },
  emptyIcon: {
    color: C.cyan,
    fontSize: 60,
    textAlign: 'center',
    marginVertical: 16,
  },
  emptyTitle: {
    color: C.white,
    fontSize: 21,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 12,
  },
  footer: {
    marginTop: 20,
    alignItems: 'center',
    paddingVertical: 15,
  },
  footerBrand: {
    color: C.cyan,
    fontSize: 13,
    fontWeight: 'bold',
    letterSpacing: 3,
    marginBottom: 8,
  },
  footerText: {
    color: C.muted,
    fontSize: 11,
    marginBottom: 5,
  },
});
