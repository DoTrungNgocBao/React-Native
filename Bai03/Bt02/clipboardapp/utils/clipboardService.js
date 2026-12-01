
import * as Clipboard from 'expo-clipboard';

// Sao chép nội dung vào Clipboard
export async function copyText(text) {
  if (!text.trim()) {
    return {
      success: false,
      message: 'Vui lòng nhập nội dung văn bản!',
    };
  }

  try {
    const copied = await Clipboard.setStringAsync(text);

    if (!copied) {
      return {
        success: false,
        message: 'Không thể sao chép văn bản!',
      };
    }

    return {
      success: true,
      message: 'Sao chép văn bản thành công!',
    };
  } catch (error) {
    return {
      success: false,
      message: 'Không thể truy cập Clipboard!',
    };
  }
}

// Đọc nội dung từ Clipboard
export async function pasteText() {
  try {
    const content = await Clipboard.getStringAsync();

    if (!content) {
      return {
        success: false,
        content: '',
        message: 'Clipboard hiện đang trống!',
      };
    }

    return {
      success: true,
      content: content,
      message: 'Dán văn bản thành công!',
    };
  } catch (error) {
    return {
      success: false,
      content: '',
      message: 'Không thể đọc nội dung Clipboard!',
    };
  }
}
