
import React, {
  useState,
  useEffect,
  useRef,
  useCallback,
} from 'react';

import {
  View,
  Text,
  ScrollView,
  SafeAreaView,
  StyleSheet,
  StatusBar,
  Platform,
  AppState,
  TouchableOpacity,
  useWindowDimensions,
} from 'react-native';

import NetInfo from
  '@react-native-community/netinfo';

import { MaterialCommunityIcons } from
  '@expo/vector-icons';

import Header from './components/Header';
import ClockCard from './components/ClockCard';
import QuickStatus from './components/QuickStatus';
import AppStatus from './components/AppStatus';
import NetworkStatus from './components/NetworkStatus';
import TimeCard from './components/TimeCard';
import EventHistory from './components/EventHistory';
import Footer from './components/Footer';
import About from './components/About';

import {
  colors,
  common,
  getNetworkLabel,
} from './components/Theme';

// Lấy thời gian hiện tại
const getTime = () => {
  const now = new Date();

  return (
    now.toLocaleTimeString('vi-VN', {
      hour12: false,
    }) +
    ' - ' +
    now.toLocaleDateString('vi-VN')
  );
};

// Xác định trạng thái ứng dụng ban đầu
const getInitialAppState = () => {
  if (
    Platform.OS === 'web' &&
    typeof document !== 'undefined'
  ) {
    return document.hidden
      ? 'background'
      : 'active';
  }

  return AppState.currentState || 'unknown';
};

// Dữ liệu mạng ban đầu
const initialNetwork = {
  connected: null,
  reachable: null,
  type: 'unknown',
  generation: null,
};

export default function App() {
  const { width } = useWindowDimensions();

  const [activeTab, setActiveTab] =
    useState('home');

  const [appState, setAppState] =
    useState(getInitialAppState);

  const [network, setNetwork] =
    useState(initialNetwork);

  const [foregroundTime, setForegroundTime] =
    useState(null);

  const [backgroundTime, setBackgroundTime] =
    useState(null);

  const [events, setEvents] =
    useState([]);

  const [checking, setChecking] =
    useState(false);

  const [notice, setNotice] =
    useState('');

  // Lưu trạng thái trước đó
  const previousAppState =
    useRef(appState);

  const previousNetwork =
    useRef(null);

  const eventId =
    useRef(0);

  const mounted =
    useRef(false);

  const refreshLock =
    useRef(false);

  const requestVersion =
    useRef(0);

  // Thêm sự kiện mới
  // Chỉ giữ 5 sự kiện gần nhất
  const addEvent = useCallback(
    (
      title,
      color = colors.cyan,
      icon = 'information-outline',
      time = getTime()
    ) => {
      if (!mounted.current) return;

      const newEvent = {
        id: ++eventId.current,
        title,
        color,
        icon,
        time,
      };

      setEvents((oldEvents) =>
        [newEvent, ...oldEvents].slice(0, 5)
      );
    },
    []
  );

  // Xử lý trạng thái ứng dụng
  const handleAppState = useCallback(
    (nextState) => {
      if (!mounted.current) return;

      const previous =
        previousAppState.current;

      if (previous === nextState) return;

      const time = getTime();

      previousAppState.current = nextState;

      setAppState(nextState);

      if (nextState === 'background') {
        setBackgroundTime(time);

        addEvent(
          'Ứng dụng chuyển sang background',
          colors.yellow,
          'arrow-bottom-left',
          time
        );
      } else if (nextState === 'active') {
        setForegroundTime(time);

        addEvent(
          'Ứng dụng quay lại foreground',
          colors.green,
          'arrow-top-right',
          time
        );
      } else if (nextState === 'inactive') {
        addEvent(
          'Ứng dụng chuyển sang inactive',
          colors.yellow,
          'pause-circle-outline',
          time
        );
      }
    },
    [addEvent]
  );

  // Xử lý trạng thái kết nối mạng
  const handleNetwork = useCallback(
    (state) => {
      if (!mounted.current) return;

      let connected =
        state.isConnected ?? null;

      let type =
        state.type || 'unknown';

      let generation =
        state.details?.cellularGeneration ||
        null;

      // Hỗ trợ kết nối mạng trên trình duyệt
      if (
        Platform.OS === 'web' &&
        typeof navigator !== 'undefined'
      ) {
        if (navigator.onLine === false) {
          connected = false;
        } else if (connected === null) {
          connected =
            navigator.onLine ?? null;
        }

        const connection =
          navigator.connection ||
          navigator.mozConnection ||
          navigator.webkitConnection;

        const supportedTypes = [
          'wifi',
          'cellular',
          'ethernet',
          'bluetooth',
          'wimax',
          'other',
          'none',
          'unknown',
        ];

        if (
          type === 'unknown' &&
          supportedTypes.includes(
            connection?.type
          )
        ) {
          type = connection.type;
        }
      }

      // Khi mất kết nối mạng
      if (connected === false) {
        type = 'none';
        generation = null;
      }

      if (
        connected === true &&
        type === 'none'
      ) {
        type = 'unknown';
      }

      if (type !== 'cellular') {
        generation = null;
      }

      const reachable =
        connected === false
          ? false
          : state.isInternetReachable ?? null;

      const nextNetwork = {
        connected,
        reachable,
        type,
        generation,
      };

      const previous =
        previousNetwork.current;

      previousNetwork.current =
        nextNetwork;

      setNetwork(nextNetwork);

      // Ghi nhận kết nối và mất kết nối
      if (
        connected !== null &&
        (
          previous === null ||
          previous.connected !== connected
        )
      ) {
        addEvent(
          connected
            ? 'Đã kết nối mạng'
            : 'Mất kết nối mạng',

          connected
            ? colors.green
            : colors.red,

          connected
            ? 'wifi'
            : 'wifi-off'
        );
      }

      // Ghi nhận thay đổi loại kết nối
      if (
        previous &&
        previous.connected === true &&
        connected === true &&
        (
          previous.type !== type ||
          previous.generation !== generation
        )
      ) {
        addEvent(
          'Loại kết nối: ' +
            getNetworkLabel(nextNetwork),

          colors.cyan,

          'access-point'
        );
      }

      // Ghi nhận thay đổi truy cập Internet
      if (
        previous &&
        previous.connected === true &&
        connected === true &&
        previous.reachable !== reachable &&
        reachable !== null
      ) {
        addEvent(
          reachable
            ? 'Có thể truy cập Internet'
            : 'Không thể truy cập Internet',

          reachable
            ? colors.green
            : colors.red,

          reachable
            ? 'web'
            : 'web-off'
        );
      }
    },
    [addEvent]
  );

  // Đọc trạng thái mạng hiện tại
  const readNetwork = useCallback(
    async (forceRefresh = false) => {
      const version =
        ++requestVersion.current;

      const state = forceRefresh
        ? await NetInfo.refresh()
        : await NetInfo.fetch();

      if (
        mounted.current &&
        version === requestVersion.current
      ) {
        handleNetwork(state);
      }
    },
    [handleNetwork]
  );

  // Đăng ký listener
  useEffect(() => {
    mounted.current = true;

    let disposed = false;

    let appSubscription;

    let browserConnection;

    let browserEventsRegistered = false;

    previousNetwork.current = null;

    setEvents([]);

    addEvent(
      'Khởi động ứng dụng',
      colors.cyan,
      'power'
    );

    // Đọc trạng thái mạng an toàn
    const updateNetwork = () => {
      if (disposed) return;

      readNetwork()
        .catch(() => {
          if (
            !disposed &&
            mounted.current
          ) {
            setNotice(
              'Không thể đọc trạng thái mạng.'
            );
          }
        });
    };

    // NetInfo listener
    const unsubscribeNetwork =
      NetInfo.addEventListener((state) => {
        if (!disposed) {
          requestVersion.current += 1;

          handleNetwork(state);
        }
      });

    // Xử lý chuyển tab trình duyệt
    const handleVisibility = () => {
      if (disposed) return;

      const nextState =
        document.hidden
          ? 'background'
          : 'active';

      handleAppState(nextState);

      if (nextState === 'active') {
        updateNetwork();
      }
    };

    // Khi trình duyệt có kết nối mạng
    const handleOnline = () => {
      if (disposed) return;

      requestVersion.current += 1;

      handleNetwork({
        isConnected: navigator.onLine,
        isInternetReachable: null,
        type: 'unknown',
      });

      updateNetwork();
    };

    // Khi trình duyệt mất kết nối
    const handleOffline = () => {
      if (disposed) return;

      requestVersion.current += 1;

      handleNetwork({
        isConnected: false,
        isInternetReachable: false,
        type: 'none',
      });
    };

    // Khi loại kết nối thay đổi
    const handleConnectionChange = () => {
      updateNetwork();
    };

    // Listener riêng cho Web
    if (
      Platform.OS === 'web' &&
      typeof window !== 'undefined' &&
      typeof document !== 'undefined' &&
      typeof navigator !== 'undefined'
    ) {
      document.addEventListener(
        'visibilitychange',
        handleVisibility
      );

      window.addEventListener(
        'online',
        handleOnline
      );

      window.addEventListener(
        'offline',
        handleOffline
      );

      browserConnection =
        navigator.connection ||
        navigator.mozConnection ||
        navigator.webkitConnection;

      browserConnection?.addEventListener?.(
        'change',
        handleConnectionChange
      );

      browserEventsRegistered = true;

    } else {
      // AppState trên Android và iOS
      appSubscription =
        AppState.addEventListener(
          'change',
          (nextState) => {
            if (disposed) return;

            handleAppState(nextState);

            if (nextState === 'active') {
              updateNetwork();
            }
          }
        );
    }

    // Đọc trạng thái mạng lần đầu
    updateNetwork();

    // Kiểm tra mạng mỗi 5 giây
    const networkTimer = setInterval(() => {
      if (
        !disposed &&
        !refreshLock.current &&
        previousAppState.current === 'active'
      ) {
        updateNetwork();
      }
    }, 5000);

    // CLEANUP
    // Hủy tất cả listener khi unmount
    return () => {
      disposed = true;

      mounted.current = false;

      requestVersion.current += 1;

      // Hủy AppState listener
      appSubscription?.remove();

      // Hủy NetInfo listener
      unsubscribeNetwork();

      // Hủy bộ đếm thời gian
      clearInterval(networkTimer);

      // Hủy listener trình duyệt
      if (browserEventsRegistered) {
        document.removeEventListener(
          'visibilitychange',
          handleVisibility
        );

        window.removeEventListener(
          'online',
          handleOnline
        );

        window.removeEventListener(
          'offline',
          handleOffline
        );

        browserConnection
          ?.removeEventListener?.(
            'change',
            handleConnectionChange
          );
      }
    };
  }, [
    addEvent,
    handleAppState,
    handleNetwork,
    readNetwork,
  ]);

  // Kiểm tra kết nối thủ công
  const refreshNetwork = async () => {
    if (refreshLock.current) return;

    refreshLock.current = true;

    setChecking(true);

    setNotice('');

    try {
      await readNetwork(true);

      if (mounted.current) {
        setNotice(
          'Đã cập nhật trạng thái kết nối.'
        );

        addEvent(
          'Kiểm tra kết nối thủ công',
          colors.cyan,
          'refresh'
        );
      }
    } catch (error) {
      if (mounted.current) {
        setNotice(
          'Không thể kiểm tra kết nối.'
        );

        addEvent(
          'Lỗi kiểm tra kết nối',
          colors.red,
          'alert-circle-outline'
        );
      }
    } finally {
      refreshLock.current = false;

      if (mounted.current) {
        setChecking(false);
      }
    }
  };

  // Xóa lịch sử
  const clearHistory = () => {
    setEvents([]);

    setNotice(
      'Đã xóa lịch sử sự kiện.'
    );
  };

  // Chuyển màn hình
  const changeTab = (tab) => {
    setActiveTab(tab);

    setNotice('');
  };

  // Màn hình giám sát chính
  const renderHome = () => (
    <View>
      <ClockCard />

      <QuickStatus
        appState={appState}
        network={network}
      />

      {width >= 850 ? (
        <View style={styles.desktopRow}>
          <View style={styles.column}>
            <NetworkStatus
              network={network}
              checking={checking}
              onRefresh={refreshNetwork}
            />
          </View>

          <View style={styles.column}>
            <AppStatus
              appState={appState}
            />

            <TimeCard
              foregroundTime={foregroundTime}
              backgroundTime={backgroundTime}
            />
          </View>
        </View>
      ) : (
        <View>
          <NetworkStatus
            network={network}
            checking={checking}
            onRefresh={refreshNetwork}
          />

          <AppStatus
            appState={appState}
          />

          <TimeCard
            foregroundTime={foregroundTime}
            backgroundTime={backgroundTime}
          />
        </View>
      )}

      <EventHistory
        events={events}
        onClear={clearHistory}
      />
    </View>
  );

  // Màn hình lịch sử
  const renderHistory = () => (
    <View>
      <View
        style={[
          common.card,
          styles.historySummary,
        ]}
      >
        <MaterialCommunityIcons
          name="history"
          color={colors.cyan}
          size={45}
        />

        <Text
          style={[
            common.title,
            { marginTop: 12 },
          ]}
        >
          THỐNG KÊ SỰ KIỆN
        </Text>

        <Text style={styles.eventCount}>
          {events.length}/5
        </Text>

        <Text
          style={[
            common.caption,
            { textAlign: 'center' },
          ]}
        >
          Hiển thị tối đa năm sự kiện
          mới nhất trong phiên hoạt động
          hiện tại.
        </Text>

        <View style={styles.progress}>
          <View
            style={[
              styles.progressFill,
              {
                width:
                  `${events.length * 20}%`,
              },
            ]}
          />
        </View>
      </View>

      <TimeCard
        foregroundTime={foregroundTime}
        backgroundTime={backgroundTime}
      />

      <EventHistory
        events={events}
        onClear={clearHistory}
      />
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />

      <ScrollView
        key={activeTab}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        <View style={styles.content}>
          <Header />

          {activeTab === 'home' &&
            renderHome()}

          {activeTab === 'history' &&
            renderHistory()}

          {activeTab === 'about' && (
            <About
              onHome={() => changeTab('home')}
            />
          )}

          <Text style={styles.copyright}>
            SYSTEM MONITOR PRO
          </Text>

          <Text style={styles.appName}>
            DEVICE STATE APPLICATION
          </Text>

          <Text style={styles.student}>
            Đỗ Trung Ngọc Bảo - CD-CNTT18A
          </Text>
        </View>
      </ScrollView>

      {/* Thông báo kết quả */}
      {notice !== '' && (
        <View style={styles.notice}>
          <MaterialCommunityIcons
            name="information-outline"
            color={colors.cyan}
            size={23}
          />

          <Text style={styles.noticeText}>
            {notice}
          </Text>

          <TouchableOpacity
            onPress={() => setNotice('')}
          >
            <MaterialCommunityIcons
              name="close"
              color={colors.cyan}
              size={23}
            />
          </TouchableOpacity>
        </View>
      )}

      {/* Thanh menu điều hướng */}
      <Footer
        activeTab={activeTab}
        onChange={changeTab}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },

  scroll: {
    padding: 16,
  },

  content: {
    width: '100%',
    maxWidth: 1100,
    alignSelf: 'center',
    paddingBottom: 24,
  },

  desktopRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 16,
  },

  column: {
    flex: 1,
    minWidth: 0,
  },

  historySummary: {
    alignItems: 'center',
    paddingVertical: 28,
  },

  eventCount: {
    color: colors.cyan,
    fontSize: 45,
    fontWeight: '900',
    marginVertical: 15,
  },

  progress: {
    height: 9,
    width: '100%',
    borderRadius: 6,
    backgroundColor: '#263B50',
    overflow: 'hidden',
    marginTop: 20,
  },

  progressFill: {
    height: '100%',
    backgroundColor: colors.cyan,
    borderRadius: 6,
  },

  copyright: {
    color: colors.cyan,
    fontWeight: 'bold',
    fontSize: 13,
    letterSpacing: 2,
    textAlign: 'center',
    marginTop: 18,
  },

  appName: {
    color: colors.gray,
    fontSize: 10,
    letterSpacing: 1,
    textAlign: 'center',
    marginTop: 7,
  },

  student: {
    color: colors.gray,
    fontSize: 12,
    textAlign: 'center',
    marginTop: 12,
  },

  notice: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginHorizontal: 14,
    marginBottom: 10,
    padding: 13,
    backgroundColor: colors.darkCyan,
    borderWidth: 1,
    borderColor: '#155E75',
    borderRadius: 12,
  },

  noticeText: {
    flex: 1,
    color: '#A5F3FC',
    fontSize: 13,
    lineHeight: 20,
  },
});
