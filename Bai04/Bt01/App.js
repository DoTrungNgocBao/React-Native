
import React, { useState, useEffect } from 'react';

import {
  View,
  Text,
  TextInput,
  ScrollView,
  Pressable,
  Switch,
  Modal,
  StyleSheet,
  StatusBar,
  SafeAreaView,
  ActivityIndicator,
  Platform,
} from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';

// ==========================================
// 1. CAU HINH MAC DINH
// ==========================================

const STORAGE_KEY = '@gaming_settings_config';

const DEFAULT_SETTINGS = {
  fullName: 'Đỗ Trung Ngọc Bảo',
  email: 'cdcntt18a05@edulabit.com',
  language: 'vi',
  fontSize: 16,
  darkMode: true,
  notifications: true,
};

let saveQueue = Promise.resolve();

function saveSettings(data) {
  const content = JSON.stringify(data);

  saveQueue = saveQueue
    .catch(() => {})
    .then(() => AsyncStorage.setItem(STORAGE_KEY, content));

  return saveQueue;
}

// ==========================================
// 2. GIAO DIEN SANG / TOI
// ==========================================

const THEMES = {
  dark: {
    background: '#05090E',
    card: '#101A22',
    hero: '#0C211B',
    input: '#080F16',
    text: '#F1F5F9',
    muted: '#94A3B8',
    primary: '#A3FF12',
    secondary: '#00E5FF',
    border: '#243C39',
    danger: '#FF5577',
    success: '#A3FF12',
    buttonText: '#071000',
  },

  light: {
    background: '#ECF4EE',
    card: '#FFFFFF',
    hero: '#DAEFDD',
    input: '#F3F7F4',
    text: '#14251B',
    muted: '#64748B',
    primary: '#15803D',
    secondary: '#087E8B',
    border: '#CBDDCF',
    danger: '#DC2626',
    success: '#15803D',
    buttonText: '#FFFFFF',
  },
};

// ==========================================
// 3. NGON NGU
// ==========================================

const LANGUAGES = {
  vi: {
    subtitle: 'Bảng điều khiển cài đặt cá nhân',
    profile: 'THÔNG TIN CÁ NHÂN',
    system: 'TÙY CHỈNH HỆ THỐNG',
    fullName: 'Họ và tên',
    email: 'Địa chỉ email',
    language: 'Ngôn ngữ',
    fontSize: 'Cỡ chữ',
    darkMode: 'Chế độ tối',
    darkDesc: 'Chuyển đổi giao diện sáng / tối',
    notifications: 'Thông báo',
    notificationDesc: 'Bật hoặc tắt tùy chọn thông báo',
    preview: 'XEM TRƯỚC GIAO DIỆN',
    previewText: 'Cá nhân hóa trải nghiệm theo phong cách của bạn.',
    small: 'Nhỏ',
    medium: 'Vừa',
    large: 'Lớn',
    extraLarge: 'Rất lớn',
    save: 'LƯU CẤU HÌNH',
    reset: 'KHÔI PHỤC MẶC ĐỊNH',
    resetTitle: 'Xác nhận khôi phục',
    resetMessage: 'Bạn có chắc muốn đặt lại toàn bộ cài đặt về mặc định không?',
    cancel: 'Hủy',
    confirm: 'Xác nhận',
    saved: 'Đã lưu cấu hình thành công',
    restored: 'Đã khôi phục cấu hình đã lưu',
    resetDone: 'Đã khôi phục cài đặt mặc định',
    loading: 'Đang tải cấu hình...',
    saving: 'Đang lưu dữ liệu...',
    ready: 'Hệ thống sẵn sàng',
    error: 'Không thể đọc hoặc lưu dữ liệu',
    invalidName: 'Họ tên không được để trống',
    invalidEmail: 'Email không đúng định dạng',
    online: 'SẴN SÀNG',
    enabled: 'BẬT',
    disabled: 'TẮT',
  },

  en: {
    subtitle: 'Your personal control dashboard',
    profile: 'PERSONAL INFORMATION',
    system: 'SYSTEM PREFERENCES',
    fullName: 'Full name',
    email: 'Email address',
    language: 'Language',
    fontSize: 'Font size',
    darkMode: 'Dark mode',
    darkDesc: 'Switch between light and dark themes',
    notifications: 'Notifications',
    notificationDesc: 'Enable or disable notification preference',
    preview: 'LIVE PREVIEW',
    previewText: 'Personalize your experience in your own style.',
    small: 'Small',
    medium: 'Medium',
    large: 'Large',
    extraLarge: 'Extra large',
    save: 'SAVE SETTINGS',
    reset: 'RESTORE DEFAULTS',
    resetTitle: 'Confirm restore',
    resetMessage: 'Are you sure you want to restore all default settings?',
    cancel: 'Cancel',
    confirm: 'Confirm',
    saved: 'Settings saved successfully',
    restored: 'Saved settings restored',
    resetDone: 'Default settings restored',
    loading: 'Loading settings...',
    saving: 'Saving data...',
    ready: 'System ready',
    error: 'Unable to read or save data',
    invalidName: 'Full name is required',
    invalidEmail: 'Invalid email address',
    online: 'READY',
    enabled: 'ON',
    disabled: 'OFF',
  },
};

// ==========================================
// 4. COMPONENT HEADER
// ==========================================

function Header({ settings, theme, t }) {
  const initials = settings.fullName
    .trim()
    .split(/\s+/)
    .slice(-2)
    .map(word => word.charAt(0))
    .join('')
    .toUpperCase();

  return (
    <View
      style={[
        styles.hero,
        {
          backgroundColor: theme.hero,
          borderColor: theme.primary,
          shadowColor: theme.primary,
        },
      ]}>

      <View style={styles.spaceBetween}>
        <Text style={{
          color: theme.secondary,
          fontSize: 11,
          fontWeight: '900',
          letterSpacing: 2,
        }}>
          PLAYER CONTROL // 01
        </Text>

        <View style={[
          styles.badge,
          { borderColor: theme.primary },
        ]}>
          <Text style={{
            color: theme.primary,
            fontSize: 10,
            fontWeight: '900',
          }}>
            ● {t.online}
          </Text>
        </View>
      </View>

      <Text style={{
        color: theme.text,
        fontSize: settings.fontSize + 17,
        fontWeight: '900',
        marginTop: 20,
      }}>
        GAMING
      </Text>

      <Text style={{
        color: theme.primary,
        fontSize: settings.fontSize + 15,
        fontWeight: '900',
      }}>
        CONTROL PRO
      </Text>

      <Text style={{
        color: theme.muted,
        fontSize: settings.fontSize - 2,
        marginTop: 8,
      }}>
        {t.subtitle}
      </Text>

      <View style={[
        styles.neonLine,
        { backgroundColor: theme.primary },
      ]} />

      <View style={styles.profileRow}>
        <View style={[
          styles.avatar,
          { backgroundColor: theme.primary },
        ]}>
          <Text style={{
            color: theme.buttonText,
            fontSize: 25,
            fontWeight: '900',
          }}>
            {initials || '?'}
          </Text>
        </View>

        <View style={{ flex: 1 }}>
          <Text style={{
            color: theme.secondary,
            fontSize: 10,
            fontWeight: 'bold',
            letterSpacing: 2,
          }}>
            PLAYER PROFILE
          </Text>

          <Text style={{
            color: theme.text,
            fontSize: settings.fontSize,
            fontWeight: '900',
            marginTop: 6,
          }}>
            {settings.fullName || '---'}
          </Text>

          <Text style={{
            color: theme.muted,
            fontSize: settings.fontSize - 3,
            marginTop: 5,
          }}>
            {settings.email || '---'}
          </Text>
        </View>
      </View>
    </View>
  );
}

// ==========================================
// 5. COMPONENT SECTION CARD
// ==========================================

function SectionCard({ number, title, theme, children }) {
  return (
    <View style={styles.section}>

      <View style={styles.sectionHeading}>

        <View style={[
          styles.sectionNumber,
          { backgroundColor: theme.primary },
        ]}>
          <Text style={{
            color: theme.buttonText,
            fontWeight: '900',
            fontSize: 12,
          }}>
            {number}
          </Text>
        </View>

        <Text style={{
          flex: 1,
          color: theme.secondary,
          fontWeight: '900',
          fontSize: 12,
          letterSpacing: 1,
        }}>
          {title}
        </Text>

      </View>

      <View style={[
        styles.card,
        {
          backgroundColor: theme.card,
          borderColor: theme.border,
        },
      ]}>
        {children}
      </View>

    </View>
  );
}

// ==========================================
// 6. COMPONENT INPUT FIELD
// ==========================================

function InputField({
  label,
  value,
  onChange,
  theme,
  fontSize,
  email = false,
}) {
  return (
    <View style={{ marginBottom: 16 }}>

      <Text style={{
        color: theme.muted,
        fontSize: fontSize - 2,
        fontWeight: '700',
        marginBottom: 9,
      }}>
        {label}
      </Text>

      <TextInput
        value={value}
        onChangeText={onChange}
        placeholder={label}
        placeholderTextColor={theme.muted}
        keyboardType={email ? 'email-address' : 'default'}
        autoCapitalize={email ? 'none' : 'words'}
        autoCorrect={false}
        maxLength={150}
        style={[
          styles.input,
          {
            backgroundColor: theme.input,
            borderColor: theme.border,
            color: theme.text,
            fontSize,
          },
        ]}
      />

    </View>
  );
}

// ==========================================
// 7. COMPONENT OPTION CHIPS
// ==========================================

function OptionChips({
  label,
  options,
  value,
  onChange,
  theme,
  fontSize,
}) {
  return (
    <View style={{ marginBottom: 22 }}>

      <Text style={{
        color: theme.text,
        fontSize,
        fontWeight: '700',
        marginBottom: 12,
      }}>
        {label}
      </Text>

      <View style={styles.options}>

        {options.map(item => {
          const selected = value === item.value;

          return (
            <Pressable
              key={String(item.value)}
              onPress={() => onChange(item.value)}
              accessibilityRole="button"
              accessibilityState={{ selected }}
              style={[
                styles.chip,
                {
                  backgroundColor: selected
                    ? theme.primary
                    : theme.input,
                  borderColor: selected
                    ? theme.primary
                    : theme.border,
                },
              ]}>

              <Text style={{
                color: selected
                  ? theme.buttonText
                  : theme.text,
                fontSize: fontSize - 2,
                fontWeight: '800',
                textAlign: 'center',
              }}>
                {item.label}
              </Text>

            </Pressable>
          );
        })}

      </View>
    </View>
  );
}

// ==========================================
// 8. COMPONENT TOGGLE ROW
// ==========================================

function ToggleRow({
  icon,
  title,
  description,
  value,
  onChange,
  theme,
  fontSize,
  t,
}) {
  return (
    <View style={[
      styles.toggleRow,
      {
        backgroundColor: theme.input,
        borderColor: theme.border,
      },
    ]}>

      <View style={[
        styles.iconBox,
        { backgroundColor: theme.hero },
      ]}>
        <Text style={{ fontSize: 22 }}>
          {icon}
        </Text>
      </View>

      <View style={{ flex: 1 }}>

        <Text style={{
          color: theme.text,
          fontSize,
          fontWeight: '800',
        }}>
          {title}
        </Text>

        <Text style={{
          color: theme.muted,
          fontSize: fontSize - 3,
          marginTop: 5,
        }}>
          {description}
        </Text>

        <Text style={{
          color: value ? theme.success : theme.muted,
          fontSize: 10,
          fontWeight: '900',
          marginTop: 7,
        }}>
          {value ? t.enabled : t.disabled}
        </Text>

      </View>

      <Switch
        value={value}
        onValueChange={onChange}
        trackColor={{
          false: '#64748B',
          true: theme.primary,
        }}
        thumbColor="#FFFFFF"
        accessibilityLabel={title}
      />

    </View>
  );
}

// ==========================================
// 9. COMPONENT ACTION BUTTON
// ==========================================

function ActionButton({
  title,
  onPress,
  theme,
  danger = false,
  disabled = false,
  fontSize = 16,
}) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.button,
        {
          backgroundColor: danger
            ? 'transparent'
            : theme.primary,
          borderColor: danger
            ? theme.danger
            : theme.primary,
          opacity: disabled ? 0.5 : pressed ? 0.75 : 1,
        },
      ]}>

      <Text style={{
        color: danger
          ? theme.danger
          : theme.buttonText,
        fontSize,
        fontWeight: '900',
        textAlign: 'center',
      }}>
        {title}
      </Text>

    </Pressable>
  );
}

// ==========================================
// 10. KIEM TRA DU LIEU
// ==========================================

function validateSettings(data) {
  if (!data.fullName.trim()) {
    return 'invalidName';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(data.email.trim())) {
    return 'invalidEmail';
  }

  return null;
}

function normalizeSettings(data) {
  const source = data || {};

  return {
    fullName: typeof source.fullName === 'string'
      ? source.fullName
      : DEFAULT_SETTINGS.fullName,

    email: typeof source.email === 'string'
      ? source.email
      : DEFAULT_SETTINGS.email,

    language: ['vi', 'en'].includes(source.language)
      ? source.language
      : DEFAULT_SETTINGS.language,

    fontSize: [14, 16, 18, 22].includes(source.fontSize)
      ? source.fontSize
      : DEFAULT_SETTINGS.fontSize,

    darkMode: typeof source.darkMode === 'boolean'
      ? source.darkMode
      : DEFAULT_SETTINGS.darkMode,

    notifications: typeof source.notifications === 'boolean'
      ? source.notifications
      : DEFAULT_SETTINGS.notifications,
  };
}

// ==========================================
// 11. UNG DUNG CHINH
// ==========================================

export default function App() {

  const [settings, setSettings] = useState({
    ...DEFAULT_SETTINGS,
  });

  const [loading, setLoading] = useState(true);
  const [changed, setChanged] = useState(false);
  const [status, setStatus] = useState('ready');
  const [resetVisible, setResetVisible] = useState(false);
  const [resetting, setResetting] = useState(false);
  const [notice, setNotice] = useState(null);

  const theme = settings.darkMode
    ? THEMES.dark
    : THEMES.light;

  const t = LANGUAGES[settings.language] || LANGUAGES.vi;

  const fontSize = settings.fontSize;

  // Doc du lieu khi mo ung dung
  useEffect(() => {
    let active = true;

    async function restoreData() {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);

        if (!active) return;

        if (raw) {
          const data = normalizeSettings(JSON.parse(raw));

          setSettings(data);
          setStatus('restored');
        } else {
          setStatus('ready');
        }

      } catch (error) {
        if (active) setStatus('error');
      } finally {
        if (active) setLoading(false);
      }
    }

    restoreData();

    return () => {
      active = false;
    };
  }, []);

  // Tu dong luu khi thay doi cau hinh
  useEffect(() => {
    if (loading || !changed || resetting) return;

    const error = validateSettings(settings);

    if (error) {
      setStatus(error);
      return;
    }

    let active = true;

    setStatus('saving');

    saveSettings(settings)
      .then(() => {
        if (active) setStatus('saved');
      })
      .catch(() => {
        if (active) setStatus('error');
      });

    return () => {
      active = false;
    };

  }, [settings, loading, changed, resetting]);

  // Cap nhat tung truong
  function updateField(key, value) {
    setChanged(true);

    setSettings(previous => ({
      ...previous,
      [key]: value,
    }));
  }

  // Luu thu cong
  async function handleSave() {
    const error = validateSettings(settings);

    if (error) {
      setStatus(error);
      setNotice(error);
      return;
    }

    try {
      setStatus('saving');

      await saveSettings(settings);

      setStatus('saved');
      setNotice('saved');

    } catch (error) {
      setStatus('error');
      setNotice('error');
    }
  }

  // Khoi phuc mac dinh
  async function handleReset() {
    try {
      setResetting(true);
      setChanged(false);

      const defaults = { ...DEFAULT_SETTINGS };

      await saveSettings(defaults);

      setSettings(defaults);
      setResetVisible(false);
      setStatus('resetDone');
      setNotice('resetDone');

    } catch (error) {
      setResetVisible(false);
      setStatus('error');
      setNotice('error');

    } finally {
      setResetting(false);
    }
  }

  const hasError = [
    'error',
    'invalidName',
    'invalidEmail',
  ].includes(status);

  if (loading) {
    return (
      <View style={[
        styles.loading,
        { backgroundColor: theme.background },
      ]}>

        <ActivityIndicator
          size="large"
          color={theme.primary}
        />

        <Text style={{
          color: theme.text,
          marginTop: 20,
        }}>
          {t.loading}
        </Text>

      </View>
    );
  }

  return (
    <SafeAreaView style={{
      flex: 1,
      backgroundColor: theme.background,
    }}>

      <StatusBar
        barStyle={
          settings.darkMode
            ? 'light-content'
            : 'dark-content'
        }
        backgroundColor={theme.background}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.scroll}>

        <View style={styles.wrapper}>

          <Header
            settings={settings}
            theme={theme}
            t={t}
          />

          <View style={styles.statsRow}>

            {[
              {
                value: settings.darkMode ? 'DARK' : 'LIGHT',
                label: 'THEME',
              },
              {
                value: fontSize + 'px',
                label: 'FONT',
              },
              {
                value: settings.language.toUpperCase(),
                label: 'LANGUAGE',
              },
            ].map(item => (
              <View
                key={item.label}
                style={[
                  styles.stat,
                  {
                    backgroundColor: theme.card,
                    borderColor: theme.border,
                  },
                ]}>

                <Text style={{
                  color: theme.primary,
                  fontWeight: '900',
                  fontSize: 18,
                }}>
                  {item.value}
                </Text>

                <Text style={{
                  color: theme.muted,
                  fontSize: 10,
                  marginTop: 6,
                  letterSpacing: 1,
                }}>
                  {item.label}
                </Text>

              </View>
            ))}

          </View>

          <SectionCard
            number="01"
            title={t.profile}
            theme={theme}>

            <InputField
              label={t.fullName}
              value={settings.fullName}
              onChange={value =>
                updateField('fullName', value)
              }
              theme={theme}
              fontSize={fontSize}
            />

            <InputField
              label={t.email}
              value={settings.email}
              onChange={value =>
                updateField('email', value)
              }
              email
              theme={theme}
              fontSize={fontSize}
            />

          </SectionCard>

          <SectionCard
            number="02"
            title={t.system}
            theme={theme}>

            <OptionChips
              label={'🌐  ' + t.language}
              options={[
                { label: 'Tiếng Việt', value: 'vi' },
                { label: 'English', value: 'en' },
              ]}
              value={settings.language}
              onChange={value =>
                updateField('language', value)
              }
              theme={theme}
              fontSize={fontSize}
            />

            <OptionChips
              label={'Aa  ' + t.fontSize}
              options={[
                { label: t.small, value: 14 },
                { label: t.medium, value: 16 },
                { label: t.large, value: 18 },
                { label: t.extraLarge, value: 22 },
              ]}
              value={settings.fontSize}
              onChange={value =>
                updateField('fontSize', value)
              }
              theme={theme}
              fontSize={fontSize}
            />

            <ToggleRow
              icon={settings.darkMode ? '🌙' : '☀️'}
              title={t.darkMode}
              description={t.darkDesc}
              value={settings.darkMode}
              onChange={value =>
                updateField('darkMode', value)
              }
              theme={theme}
              fontSize={fontSize}
              t={t}
            />

            <ToggleRow
              icon="🔔"
              title={t.notifications}
              description={t.notificationDesc}
              value={settings.notifications}
              onChange={value =>
                updateField('notifications', value)
              }
              theme={theme}
              fontSize={fontSize}
              t={t}
            />

          </SectionCard>

          <SectionCard
            number="03"
            title={t.preview}
            theme={theme}>

            <View style={[
              styles.preview,
              {
                backgroundColor: theme.input,
                borderColor: theme.border,
              },
            ]}>

              <Text style={{
                color: theme.secondary,
                fontSize: 11,
                fontWeight: '900',
                letterSpacing: 2,
              }}>
                LIVE PREVIEW / {fontSize}px
              </Text>

              <Text style={{
                color: theme.primary,
                fontSize: fontSize + 8,
                fontWeight: '900',
                marginTop: 15,
              }}>
                LEVEL UP YOUR UI
              </Text>

              <Text style={{
                color: theme.text,
                fontSize,
                lineHeight: fontSize * 1.6,
                marginTop: 10,
              }}>
                {t.previewText}
              </Text>

            </View>

          </SectionCard>

          <View style={[
            styles.statusBox,
            {
              backgroundColor: theme.card,
              borderColor: hasError
                ? theme.danger
                : theme.border,
            },
          ]}>

            <Text style={{
              color: hasError
                ? theme.danger
                : theme.success,
              fontWeight: '800',
              fontSize: 14,
            }}>
              {hasError ? '⚠ ' : '● '}
              {t[status] || t.ready}
            </Text>

            <Text style={{
              color: theme.muted,
              fontSize: 11,
              letterSpacing: 1,
              marginTop: 8,
            }}>
              ASYNC STORAGE // LOCAL MEMORY
            </Text>

          </View>

          <ActionButton
            title={'✓  ' + t.save}
            onPress={handleSave}
            theme={theme}
            fontSize={fontSize}
          />

          <ActionButton
            title={'↻  ' + t.reset}
            onPress={() => setResetVisible(true)}
            theme={theme}
            fontSize={fontSize}
            danger
          />

          <View style={styles.footer}>

            <Text style={{
              color: theme.primary,
              fontSize: 13,
              letterSpacing: 3,
              fontWeight: '900',
            }}>
              GAMING CONTROL PRO
            </Text>

            <Text style={{
              color: theme.muted,
              fontSize: 11,
              marginTop: 10,
            }}>
              React Native • AsyncStorage • V1.0
            </Text>

            <Text style={{
              color: theme.muted,
              fontSize: 11,
              marginTop: 7,
            }}>
              Developed by Đỗ Trung Ngọc Bảo
            </Text>

          </View>

        </View>

      </ScrollView>

      {/* Hop thoai xac nhan Reset */}

      <Modal
        visible={resetVisible}
        transparent
        animationType="fade"
        onRequestClose={() => {
          if (!resetting) setResetVisible(false);
        }}>

        <View style={styles.overlay}>

          <View style={[
            styles.modal,
            {
              backgroundColor: theme.card,
              borderColor: theme.primary,
            },
          ]}>

            <Text style={{
              fontSize: 42,
              textAlign: 'center',
              marginBottom: 15,
            }}>
              ⚠️
            </Text>

            <Text style={{
              color: theme.text,
              fontSize: fontSize + 5,
              fontWeight: '900',
              textAlign: 'center',
            }}>
              {t.resetTitle}
            </Text>

            <Text style={{
              color: theme.muted,
              fontSize,
              lineHeight: fontSize * 1.6,
              textAlign: 'center',
              marginVertical: 22,
            }}>
              {t.resetMessage}
            </Text>

            <ActionButton
              title={resetting ? t.saving : t.confirm}
              onPress={handleReset}
              theme={theme}
              disabled={resetting}
              fontSize={fontSize}
            />

            <ActionButton
              title={t.cancel}
              onPress={() => setResetVisible(false)}
              theme={theme}
              disabled={resetting}
              fontSize={fontSize}
              danger
            />

          </View>
        </View>

      </Modal>

      {/* Hop thoai thong bao ket qua */}

      <Modal
        visible={notice !== null}
        transparent
        animationType="fade"
        onRequestClose={() => setNotice(null)}>

        <View style={styles.overlay}>

          <View style={[
            styles.modal,
            {
              backgroundColor: theme.card,
              borderColor: theme.border,
            },
          ]}>

            <Text style={{
              fontSize: 46,
              textAlign: 'center',
            }}>
              {['saved', 'resetDone'].includes(notice)
                ? '✅'
                : '⚠️'}
            </Text>

            <Text style={{
              color: theme.text,
              fontSize: fontSize + 2,
              fontWeight: '800',
              textAlign: 'center',
              marginVertical: 25,
            }}>
              {t[notice] || ''}
            </Text>

            <ActionButton
              title="OK"
              onPress={() => setNotice(null)}
              theme={theme}
              fontSize={fontSize}
            />

          </View>
        </View>

      </Modal>

    </SafeAreaView>
  );
}

// ==========================================
// 12. STYLE SHEET
// ==========================================

const styles = StyleSheet.create({

  loading: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  scroll: {
    paddingHorizontal: 18,
    paddingTop: Platform.OS === 'android' ? 45 : 20,
    paddingBottom: 35,
    alignItems: 'center',
  },

  wrapper: {
    width: '100%',
    maxWidth: 650,
  },

  hero: {
    borderWidth: 1,
    borderRadius: 25,
    padding: 20,
    marginBottom: 16,
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.2,
    shadowRadius: 15,
    elevation: 4,
  },

  spaceBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 8,
  },

  badge: {
    borderWidth: 1,
    paddingHorizontal: 8,
    paddingVertical: 6,
    borderRadius: 7,
  },

  neonLine: {
    height: 4,
    width: 80,
    borderRadius: 4,
    marginVertical: 20,
  },

  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },

  avatar: {
    height: 64,
    width: 64,
    borderRadius: 19,
    justifyContent: 'center',
    alignItems: 'center',
  },

  statsRow: {
    flexDirection: 'row',
    gap: 9,
    marginBottom: 24,
  },

  stat: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 14,
    padding: 12,
    alignItems: 'center',
  },

  section: {
    marginBottom: 22,
  },

  sectionHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 12,
  },

  sectionNumber: {
    borderRadius: 7,
    paddingHorizontal: 9,
    paddingVertical: 6,
  },

  card: {
    borderWidth: 1,
    borderRadius: 21,
    padding: 16,
  },

  input: {
    borderWidth: 1,
    borderRadius: 13,
    paddingHorizontal: 14,
    paddingVertical: 15,
  },

  options: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },

  chip: {
    flexGrow: 1,
    borderWidth: 1,
    borderRadius: 11,
    paddingHorizontal: 12,
    paddingVertical: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },

  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderWidth: 1,
    borderRadius: 15,
    padding: 12,
    marginBottom: 12,
  },

  iconBox: {
    width: 39,
    height: 43,
    borderRadius: 11,
    justifyContent: 'center',
    alignItems: 'center',
  },

  preview: {
    borderWidth: 1,
    borderRadius: 15,
    padding: 16,
  },

  statusBox: {
    borderWidth: 1,
    borderRadius: 16,
    padding: 16,
    marginBottom: 18,
  },

  button: {
    borderWidth: 1,
    borderRadius: 14,
    paddingVertical: 17,
    paddingHorizontal: 14,
    marginBottom: 12,
  },

  footer: {
    alignItems: 'center',
    paddingVertical: 24,
  },

  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.8)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },

  modal: {
    width: '100%',
    maxWidth: 380,
    borderWidth: 1,
    borderRadius: 24,
    padding: 24,
  },

});
