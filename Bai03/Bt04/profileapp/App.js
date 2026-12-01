
import React, { useState, useEffect, useRef } from 'react';

import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  ActivityIndicator,
  Keyboard,
  useWindowDimensions,
} from 'react-native';

import AsyncStorage from
  '@react-native-async-storage/async-storage';

import Header from './components/Header';
import ProfileCard from './components/ProfileCard';
import ProfileForm from './components/ProfileForm';
import StorageInfo from './components/StorageInfo';
import ConfirmDialog from './components/ConfirmDialog';
import Footer from './components/Footer';
import About from './components/About';

import { colors, common } from './components/Theme';

// Khóa lưu trữ hồ sơ
const STORAGE_KEY = '@black_diamond_profile';

// Dữ liệu ban đầu
const emptyForm = {
  studentId: '',
  fullName: '',
  className: '',
  email: '',
  hobby: '',
};

// Lấy dữ liệu cho form
const getForm = (data) => ({
  studentId: String(data.studentId ?? ''),
  fullName: String(data.fullName ?? ''),
  className: String(data.className ?? ''),
  email: String(data.email ?? ''),
  hobby: String(data.hobby ?? ''),
});

export default function App() {
  const { width } = useWindowDimensions();

  const [form, setForm] = useState({ ...emptyForm });
  const [profile, setProfile] = useState(null);
  const [errors, setErrors] = useState({});

  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);

  const operationLock = useRef(false);

  const [activeTab, setActiveTab] = useState('home');
  const [showConfirm, setShowConfirm] = useState(false);

  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('success');

  // Hiển thị thông báo
  const notify = (text, type = 'success') => {
    setMessage(text);
    setMessageType(type);
  };

  // Đọc hồ sơ từ AsyncStorage
  const loadProfile = async () => {
    try {
      const data = await AsyncStorage.getItem(
        STORAGE_KEY
      );

      if (data !== null) {
        const saved = JSON.parse(data);

        if (!saved || typeof saved !== 'object') {
          throw new Error('Dữ liệu không hợp lệ');
        }

        const normalized = {
          ...saved,
          ...getForm(saved),
        };

        setProfile(normalized);
        setForm(getForm(normalized));
        setErrors({});

        notify(
          'Đã khôi phục hồ sơ từ AsyncStorage!'
        );
      } else {
        setProfile(null);
        setForm({ ...emptyForm });
        setErrors({});

        notify(
          'Chưa có hồ sơ được lưu.',
          'info'
        );
      }
    } catch (error) {
      notify(
        'Không thể đọc dữ liệu đã lưu.',
        'error'
      );
    } finally {
      setLoading(false);
    }
  };

  // Tự động đọc hồ sơ khi mở ứng dụng
  useEffect(() => {
    loadProfile();
  }, []);

  // Thay đổi dữ liệu nhập
  const changeField = (key, value) => {
    setForm((old) => ({
      ...old,
      [key]: value,
    }));

    setErrors((old) => ({
      ...old,
      [key]: '',
    }));

    setMessage('');
  };

  // Kiểm tra dữ liệu bắt buộc
  const validate = () => {
    const newErrors = {};

    if (!form.studentId.trim()) {
      newErrors.studentId =
        'Vui lòng nhập mã sinh viên';
    }

    if (!form.fullName.trim()) {
      newErrors.fullName =
        'Vui lòng nhập họ và tên';
    }

    if (!form.className.trim()) {
      newErrors.className =
        'Vui lòng nhập lớp';
    }

    if (!form.email.trim()) {
      newErrors.email =
        'Vui lòng nhập email';
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/
        .test(form.email.trim())
    ) {
      newErrors.email =
        'Email không đúng định dạng';
    }

    if (!form.hobby.trim()) {
      newErrors.hobby =
        'Vui lòng nhập sở thích';
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Lưu hoặc cập nhật hồ sơ
  const saveProfile = async () => {
    if (operationLock.current) return;

    if (!validate()) {
      notify(
        'Vui lòng kiểm tra thông tin bắt buộc!',
        'error'
      );
      return;
    }

    operationLock.current = true;
    setBusy(true);

    const isUpdate = profile !== null;

    try {
      const now = new Date().toISOString();

      const newProfile = {
        studentId: form.studentId.trim(),
        fullName: form.fullName.trim(),
        className: form.className.trim(),
        email: form.email.trim(),
        hobby: form.hobby.trim(),
        createdAt: profile?.createdAt || now,
        updatedAt: now,
      };

      await AsyncStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(newProfile)
      );

      setProfile(newProfile);
      setForm(getForm(newProfile));
      setErrors({});

      Keyboard.dismiss();

      notify(
        isUpdate
          ? 'Cập nhật hồ sơ thành công!'
          : 'Lưu hồ sơ thành công!'
      );
    } catch (error) {
      notify(
        'Không thể lưu hồ sơ!',
        'error'
      );
    } finally {
      operationLock.current = false;
      setBusy(false);
    }
  };

  // Khôi phục dữ liệu đã lưu
  const restoreProfile = async () => {
    if (operationLock.current) return;

    operationLock.current = true;
    setBusy(true);

    try {
      await loadProfile();
    } finally {
      operationLock.current = false;
      setBusy(false);
    }
  };

  // Làm trống form nhưng không xóa hồ sơ
  const clearForm = () => {
    if (busy) return;

    setForm({ ...emptyForm });
    setErrors({});

    notify(
      'Đã làm trống form. Dữ liệu đã lưu vẫn còn.',
      'info'
    );
  };

  // Xóa hồ sơ sau khi xác nhận
  const deleteProfile = async () => {
    if (operationLock.current) return;

    operationLock.current = true;
    setBusy(true);

    try {
      await AsyncStorage.removeItem(
        STORAGE_KEY
      );

      setProfile(null);
      setForm({ ...emptyForm });
      setErrors({});
      setShowConfirm(false);

      notify(
        'Đã xóa hồ sơ thành công!'
      );
    } catch (error) {
      setShowConfirm(false);

      notify(
        'Không thể xóa hồ sơ!',
        'error'
      );
    } finally {
      operationLock.current = false;
      setBusy(false);
    }
  };

  // Hủy thao tác xóa
  const cancelDelete = () => {
    if (busy) return;

    setShowConfirm(false);

    notify(
      'Đã hủy xóa. Hồ sơ vẫn được giữ nguyên.',
      'info'
    );
  };

  // Mở hộp thoại xác nhận xóa
  const requestDelete = () => {
    if (!busy && profile) {
      Keyboard.dismiss();
      setShowConfirm(true);
    }
  };

  // Chuyển màn hình
  const changeTab = (tab) => {
    Keyboard.dismiss();
    setActiveTab(tab);
    setMessage('');
  };

  // Component form dùng chung
  const renderForm = () => (
    <ProfileForm
      form={form}
      errors={errors}
      profile={profile}
      busy={busy}
      onChange={changeField}
      onSave={saveProfile}
      onRestore={restoreProfile}
      onClear={clearForm}
      onDelete={requestDelete}
    />
  );

  // Màn hình trang chủ
  const renderHome = () => (
    <View>
      <ProfileCard profile={profile} />

      <StorageInfo
        profile={profile}
        form={form}
      />

      <View style={common.card}>
        <Text style={common.title}>
          ◆ QUẢN LÝ NHANH
        </Text>

        <TouchableOpacity
          style={common.button}
          onPress={() => changeTab('profile')}
        >
          <Text style={common.buttonText}>
            {profile
              ? 'CHỈNH SỬA HỒ SƠ'
              : 'TẠO HỒ SƠ CÁ NHÂN'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={common.outlineButton}
          onPress={() => changeTab('storage')}
        >
          <Text style={common.outlineText}>
            XEM THÔNG TIN LƯU TRỮ
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  // Màn hình lưu trữ
  const renderStorage = () => (
    <View>
      <StorageInfo
        profile={profile}
        form={form}
      />

      <View style={common.card}>
        <Text style={common.title}>
          ◆ QUẢN LÝ ASYNCSTORAGE
        </Text>

        <Text style={common.caption}>
          KHÓA LƯU TRỮ
        </Text>

        <Text style={common.text}>
          {STORAGE_KEY}
        </Text>

        <Text style={[
          common.caption,
          { marginTop: 18 },
        ]}>
          DỮ LIỆU ĐÃ LƯU
        </Text>

        <View style={styles.dataBox}>
          <Text style={styles.dataText}>
            {profile
              ? JSON.stringify(profile, null, 2)
              : 'Chưa có dữ liệu'}
          </Text>
        </View>

        <TouchableOpacity
          style={common.button}
          onPress={restoreProfile}
          disabled={busy}
        >
          <Text style={common.buttonText}>
            ĐỌC LẠI DỮ LIỆU
          </Text>
        </TouchableOpacity>

        {profile && (
          <TouchableOpacity
            style={common.dangerButton}
            onPress={requestDelete}
            disabled={busy}
          >
            <Text style={common.dangerText}>
              XÓA DỮ LIỆU ĐÃ LƯU
            </Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );

  // Màn hình chờ
  if (loading) {
    return (
      <View style={styles.loading}>
        <Text style={styles.loadingLogo}>
          ◆
        </Text>

        <Text style={styles.loadingTitle}>
          BLACK DIAMOND
        </Text>

        <ActivityIndicator
          color={colors.gold}
          size="large"
        />

        <Text style={styles.loadingText}>
          Đang đọc hồ sơ...
        </Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        barStyle="light-content"
        backgroundColor={colors.background}
      />

      <ScrollView
        key={activeTab}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        <View style={styles.content}>
          <Header />

          {activeTab === 'home' &&
            renderHome()}

          {activeTab === 'profile' && (
            <View>
              {width >= 900 ? (
                <View style={styles.desktopRow}>
                  <View style={styles.desktopLeft}>
                    <ProfileCard
                      profile={profile}
                    />

                    <StorageInfo
                      profile={profile}
                      form={form}
                    />
                  </View>

                  <View style={styles.desktopRight}>
                    {renderForm()}
                  </View>
                </View>
              ) : (
                <View>
                  <StorageInfo
                    profile={profile}
                    form={form}
                  />

                  {renderForm()}

                  <ProfileCard
                    profile={profile}
                  />
                </View>
              )}
            </View>
          )}

          {activeTab === 'storage' &&
            renderStorage()}

          {activeTab === 'about' && (
            <About
              onHome={() => changeTab('home')}
            />
          )}

          <Text style={styles.copyright}>
            BLACK DIAMOND • ProfileApp
          </Text>

          <Text style={styles.student}>
            Đỗ Trung Ngọc Bảo - CD-CNTT18A
          </Text>
        </View>
      </ScrollView>

      {/* Thông báo kết quả */}
      {message !== '' && (
        <View style={[
          styles.notification,
          messageType === 'error'
            ? styles.errorMessage
            : messageType === 'info'
            ? styles.infoMessage
            : styles.successMessage,
        ]}>
          <Text style={styles.message}>
            {messageType === 'error'
              ? '⚠ '
              : messageType === 'info'
              ? 'ⓘ '
              : '✓ '}
            {message}
          </Text>

          <TouchableOpacity
            onPress={() => setMessage('')}
          >
            <Text style={styles.close}>×</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Thanh menu */}
      <Footer
        activeTab={activeTab}
        onChange={changeTab}
      />

      {/* Hộp thoại xác nhận xóa */}
      <ConfirmDialog
        visible={showConfirm}
        onCancel={cancelDelete}
        onConfirm={deleteProfile}
        busy={busy}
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
    maxWidth: 1150,
    alignSelf: 'center',
    paddingBottom: 20,
  },
  desktopRow: {
    flexDirection: 'row',
    gap: 20,
    alignItems: 'flex-start',
  },
  desktopLeft: {
    flex: 1,
    minWidth: 0,
  },
  desktopRight: {
    flex: 1,
    minWidth: 0,
  },
  dataBox: {
    backgroundColor: '#090909',
    padding: 15,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.border,
  },
  dataText: {
    color: colors.gold,
    fontSize: 13,
    lineHeight: 22,
    fontFamily: 'monospace',
  },
  copyright: {
    color: colors.gold,
    fontSize: 12,
    textAlign: 'center',
    marginTop: 20,
    letterSpacing: 1,
  },
  student: {
    color: colors.gray,
    fontSize: 12,
    textAlign: 'center',
    marginTop: 10,
  },
  loading: {
    flex: 1,
    backgroundColor: colors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingLogo: {
    color: colors.gold,
    fontSize: 80,
  },
  loadingTitle: {
    color: colors.lightGold,
    fontSize: 25,
    fontWeight: '900',
    marginVertical: 20,
  },
  loadingText: {
    color: colors.gray,
    marginTop: 15,
  },
  notification: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderWidth: 1,
    borderRadius: 10,
    marginHorizontal: 15,
    marginBottom: 10,
  },
  successMessage: {
    backgroundColor: '#14532D',
    borderColor: '#22C55E',
  },
  errorMessage: {
    backgroundColor: '#450A0A',
    borderColor: '#EF4444',
  },
  infoMessage: {
    backgroundColor: '#292419',
    borderColor: colors.gold,
  },
  message: {
    flex: 1,
    color: colors.white,
    fontSize: 14,
    fontWeight: 'bold',
  },
  close: {
    color: colors.white,
    fontSize: 25,
    marginLeft: 12,
  },
});
