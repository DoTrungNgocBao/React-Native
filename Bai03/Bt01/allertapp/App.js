
import React, {
  useState,
  useRef,
  useCallback,
} from 'react';

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  StatusBar,
  TouchableOpacity,
  Platform,
} from 'react-native';

import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

// Import các component
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import StudentInfo from './components/StudentInfo';
import StatusCard from './components/StatusCard';
import ActionButton from './components/ActionButton';
import ConfirmDialog from './components/ConfirmDialog';
import ResultCard from './components/ResultCard';
import HistoryList from './components/HistoryList';
import SplashScreen from './components/SplashScreen';
import Footer from './components/Footer';

// Import Alert Service
import {
  showActionAlert,
} from './utils/alertService';

// Import cấu hình
import {
  COLORS,
  GRADIENTS,
  formatTime,
} from './theme';

export default function App() {

  // Trạng thái khởi động
  const [loading, setLoading] = useState(true);

  // Trạng thái dữ liệu
  const [saved, setSaved] = useState(false);

  // Trạng thái phiên làm việc
  const [ended, setEnded] = useState(false);

  // Tổng số thao tác
  const [count, setCount] = useState(0);

  // Lịch sử hoạt động
  const [history, setHistory] = useState([]);

  // Hộp thoại Web
  const [dialog, setDialog] = useState(null);

  // Mã lịch sử không trùng nhau
  const nextId = useRef(0);

  // Kết quả thao tác
  const [result, setResult] = useState({
    type: 'idle',
    title: 'Đang chờ thao tác',
    message: 'Vui lòng chọn một chức năng.',
    time: '--:--:--',
  });

  const finishLoading = useCallback(() => {
    setLoading(false);
  }, []);

  // Cập nhật kết quả và lịch sử
  const addResult = (type, title, message) => {
    const time = formatTime();

    const item = {
      id: ++nextId.current,
      type,
      title,
      message,
      time,
    };

    setResult(item);

    setCount((previous) => previous + 1);

    setHistory((previous) => [
      item,
      ...previous,
    ]);
  };

  // 1. Lưu thông tin
  const handleSave = () => {
    if (ended) return;

    setSaved(true);

    addResult(
      'success',
      'Lưu thông tin thành công!',
      'Dữ liệu đã được lưu vào phiên làm việc.'
    );

    showActionAlert(
      'save',
      () => {},
      () => {},
      setDialog
    );
  };

  // Đồng ý xóa dữ liệu
  const confirmDelete = () => {
    setSaved(false);

    addResult(
      'danger',
      'Xóa dữ liệu thành công!',
      'Dữ liệu của phiên làm việc đã được xóa.'
    );
  };

  // Hủy xóa dữ liệu
  const cancelDelete = () => {
    addResult(
      'warning',
      'Đã hủy xóa dữ liệu',
      'Dữ liệu hiện tại được giữ nguyên.'
    );
  };

  // 2. Xóa dữ liệu
  const handleDelete = () => {
    if (ended) return;

    showActionAlert(
      'delete',
      confirmDelete,
      cancelDelete,
      setDialog
    );
  };

  // Đồng ý thoát
  const confirmExit = () => {
    setEnded(true);

    addResult(
      'offline',
      'Đã kết thúc phiên làm việc',
      'Hệ thống đã chuyển sang trạng thái Offline.'
    );
  };

  // Hủy thoát
  const cancelExit = () => {
    addResult(
      'warning',
      'Đã hủy thoát',
      'Phiên làm việc vẫn đang hoạt động.'
    );
  };

  // 3. Thoát
  const handleExit = () => {
    if (ended) return;

    showActionAlert(
      'exit',
      confirmExit,
      cancelExit,
      setDialog
    );
  };

  // Xử lý Đồng ý trên Web
  const handleWebConfirm = () => {
    const currentDialog = dialog;

    setDialog(null);

    if (currentDialog === 'delete') {
      confirmDelete();
    }

    if (currentDialog === 'exit') {
      confirmExit();
    }
  };

  // Xử lý Hủy bỏ trên Web
  const handleWebCancel = () => {
    const currentDialog = dialog;

    setDialog(null);

    if (currentDialog === 'delete') {
      cancelDelete();
    }

    if (currentDialog === 'exit') {
      cancelExit();
    }
  };

  // Bắt đầu phiên làm việc mới
  const restartSession = () => {
    setEnded(false);
    setSaved(false);
    setCount(0);
    setHistory([]);
    setDialog(null);

    setResult({
      type: 'idle',
      title: 'Phiên làm việc mới',
      message: 'Hệ thống đã sẵn sàng hoạt động.',
      time: formatTime(),
    });
  };

  // Màn hình khởi động
  if (loading) {
    return (
      <SplashScreen onFinish={finishLoading} />
    );
  }

  // Giao diện chính
  return (
    <LinearGradient
      colors={GRADIENTS.background}
      style={styles.container}
    >

      <StatusBar
        barStyle="light-content"
        backgroundColor={COLORS.background}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >

        <View style={styles.content}>

          <Header ended={ended} />

          <HeroSection ended={ended} />

          <StudentInfo />

          <StatusCard
            count={count}
            saved={saved}
            ended={ended}
          />

          {/* Khu vực chức năng */}
          <View style={styles.sectionHeader}>

            <Ionicons
              name="options-outline"
              size={22}
              color={COLORS.primary}
            />

            <Text style={styles.sectionTitle}>
              ACTION CONTROL
            </Text>

            <Text style={styles.sectionLabel}>
              03 COMMANDS
            </Text>

          </View>

          <ActionButton
            type="save"
            onPress={handleSave}
            disabled={ended || dialog !== null}
          />

          <ActionButton
            type="delete"
            onPress={handleDelete}
            disabled={ended || dialog !== null}
          />

          <ActionButton
            type="exit"
            onPress={handleExit}
            disabled={ended || dialog !== null}
          />

          <ResultCard result={result} />

          {/* Bắt đầu phiên mới */}
          {ended && (
            <TouchableOpacity
              style={styles.restartButton}
              onPress={restartSession}
              activeOpacity={0.8}
            >
              <Ionicons
                name="refresh-outline"
                size={24}
                color={COLORS.primary}
              />

              <Text style={styles.restartText}>
                BẮT ĐẦU PHIÊN MỚI
              </Text>
            </TouchableOpacity>
          )}

          <HistoryList history={history} />

          <Footer />

        </View>

      </ScrollView>

      {/* Hộp thoại dành cho Web */}
      {Platform.OS === 'web' && (
        <ConfirmDialog
          visible={dialog !== null}
          type={dialog || 'save'}
          onConfirm={handleWebConfirm}
          onCancel={handleWebCancel}
        />
      )}

    </LinearGradient>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
  },

  scrollContent: {
    flexGrow: 1,
    alignItems: 'center',

    paddingTop:
      Platform.OS === 'android'
        ? (StatusBar.currentHeight || 24) + 12
        : Platform.OS === 'ios'
          ? 55
          : 15,

    paddingHorizontal: 14,
    paddingBottom: 20,
  },

  content: {
    width: '100%',
    maxWidth: 650,
  },

  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    marginTop: 4,
  },

  sectionTitle: {
    flex: 1,
    color: COLORS.primary,
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 1,
    marginLeft: 7,
  },

  sectionLabel: {
    color: COLORS.textSecondary,
    fontSize: 9,
  },

  restartButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.orangeBackground,
    borderColor: COLORS.primary,
    borderWidth: 1,
    borderRadius: 10,
    padding: 15,
    marginBottom: 16,
  },

  restartText: {
    color: COLORS.primary,
    fontSize: 13,
    fontWeight: '900',
    marginLeft: 8,
  },

});
