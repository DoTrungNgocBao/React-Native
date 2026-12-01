
import React, { useState } from 'react';

import {
  View,
  ScrollView,
  StyleSheet,
  StatusBar,
  SafeAreaView,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

import { LinearGradient } from 'expo-linear-gradient';

// Import các component
import Header from './components/Header';
import StudentInfo from './components/StudentInfo';
import HeroSection from './components/HeroSection';
import CharacterCounter from './components/CharacterCounter';
import TextInputCard from './components/TextInputCard';
import ActionButton from './components/ActionButton';
import ClipboardResult from './components/ClipboardResult';
import StatusMessage from './components/StatusMessage';
import Footer from './components/Footer';

// Import Clipboard API
import {
  copyText,
  pasteText,
} from './utils/clipboardService';

import { COLORS } from './theme';

export default function App() {
  const [text, setText] = useState('');
  const [pastedText, setPastedText] = useState('');
  const [copied, setCopied] = useState(false);

  const [message, setMessage] = useState(
    'Hệ thống sẵn sàng. Vui lòng nhập văn bản.'
  );

  const [statusType, setStatusType] = useState('info');

  // Xử lý khi nhập văn bản
  const handleChangeText = (value) => {
    setText(value);
    setCopied(false);
  };

  // Xử lý nút Sao chép
  const handleCopy = async () => {
    if (!text.trim()) {
      setMessage('Vui lòng nhập nội dung văn bản!');
      setStatusType('warning');
      return;
    }

    const result = await copyText(text);

    if (result.success) {
      setCopied(true);
      setMessage(result.message);
      setStatusType('success');

      // Tự động ẩn bàn phím
      Keyboard.dismiss();
    } else {
      setMessage(result.message);
      setStatusType('error');
    }
  };

  // Xử lý nút Dán
  const handlePaste = async () => {
    const result = await pasteText();

    if (result.success) {
      setPastedText(result.content);
      setMessage(result.message);
      setStatusType('success');
      Keyboard.dismiss();
    } else {
      setMessage(result.message);

      setStatusType(
        result.message.includes('trống')
          ? 'warning'
          : 'error'
      );
    }
  };

  // Xử lý nút Xóa
  const handleClear = () => {
    setText('');
    setPastedText('');
    setCopied(false);

    setMessage('Đã xóa toàn bộ nội dung hiển thị!');
    setStatusType('info');

    Keyboard.dismiss();
  };

  return (
    <LinearGradient
      colors={['#050B16', '#102138', '#050B16']}
      style={styles.gradient}
    >
      <StatusBar
        barStyle="light-content"
        backgroundColor={COLORS.background}
      />

      <SafeAreaView style={styles.safeArea}>
        <KeyboardAvoidingView
          style={styles.flex}
          behavior={
            Platform.OS === 'ios'
              ? 'padding'
              : undefined
          }
        >
          <ScrollView
            style={styles.scroll}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            <View style={styles.container}>

              {/* Tiêu đề ứng dụng */}
              <Header />

              {/* Thông tin sinh viên */}
              <StudentInfo />

              {/* Banner công nghệ */}
              <HeroSection />

              {/* Đếm số ký tự */}
              <CharacterCounter
                count={text.length}
                copied={copied}
              />

              {/* Ô nhập văn bản */}
              <TextInputCard
                value={text}
                onChangeText={handleChangeText}
              />

              {/* Các nút chức năng */}
              <View style={styles.actions}>
                <ActionButton
                  title="SAO CHÉP"
                  icon="copy-outline"
                  color="#38BDF8"
                  background="#12304B"
                  onPress={handleCopy}
                />

                <ActionButton
                  title="DÁN"
                  icon="clipboard-outline"
                  color="#4ADE80"
                  background="#123326"
                  onPress={handlePaste}
                />

                <ActionButton
                  title="XÓA"
                  icon="trash-outline"
                  color="#F87171"
                  background="#351C25"
                  onPress={handleClear}
                />
              </View>

              {/* Nội dung được dán */}
              <ClipboardResult
                content={pastedText}
              />

              {/* Thông báo trạng thái */}
              <StatusMessage
                message={message}
                type={statusType}
              />

              {/* Chân trang */}
              <Footer />

            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },

  safeArea: {
    flex: 1,
    paddingTop:
      Platform.OS === 'android'
        ? StatusBar.currentHeight || 0
        : 0,
  },

  flex: {
    flex: 1,
  },

  scroll: {
    flex: 1,
  },

  scrollContent: {
    flexGrow: 1,
    alignItems: 'center',
  },

  container: {
    width: '100%',
    maxWidth: 600,
    paddingHorizontal: 18,
    paddingBottom: 20,
  },

  actions: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 16,
  },
});
