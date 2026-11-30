
// ==========================================
// TITAN TECH V2.0 - SHOPPING APP
// Sinh viên: Đỗ Trung Ngọc Bảo
// MSSV: CD-CNTT18A05
// Lớp: CD-CNTT18A
// Bài 2 - Bài tập 10
// ==========================================

import React, {
  useState,
  useEffect,
  useMemo,
  useRef,
  useCallback,
} from 'react';

import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  SafeAreaView,
  TouchableOpacity,
  Animated,
  BackHandler,
  Platform,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

import {
  Provider,
  useSelector,
} from 'react-redux';

// ==========================================
// REDUX STORE
// ==========================================

import { store } from './store/store';

import {
  selectCartItems,
} from './store/cartSlice';

import {
  selectOrders,
} from './store/orderSlice';

// ==========================================
// COMPONENTS
// ==========================================

import ProductDetail from './components/ProductDetail';

// ==========================================
// SCREENS
// ==========================================

import HomeScreen from './screens/HomeScreen';
import CategoryScreen from './screens/CategoryScreen';
import FavoriteScreen from './screens/FavoriteScreen';
import CartScreen from './screens/CartScreen';
import CheckoutScreen from './screens/CheckoutScreen';
import SuccessScreen from './screens/SuccessScreen';
import OrderScreen from './screens/OrderScreen';

import NotificationScreen, {
  buildNotifications,
} from './screens/NotificationScreen';

import ProfileScreen from './screens/ProfileScreen';

// ==========================================
// DANH SÁCH MÀN HÌNH
// ==========================================

const SCREENS = [
  'home',
  'category',
  'favorite',
  'cart',
  'detail',
  'checkout',
  'success',
  'orders',
  'notification',
  'profile',
];

const MAIN_SCREENS = [
  'home',
  'category',
  'favorite',
  'cart',
  'profile',
];

const SCREEN_ALIASES = {
  order: 'orders',
  notifications: 'notification',
  favorites: 'favorite',
  productDetail: 'detail',
};

// ==========================================
// SPLASH SCREEN
// ==========================================

function SplashScreen() {

  const scale = useRef(
    new Animated.Value(0)
  ).current;

  const opacity = useRef(
    new Animated.Value(0)
  ).current;

  const progress = useRef(
    new Animated.Value(0)
  ).current;

  useEffect(() => {

    const animation = Animated.parallel([

      Animated.spring(scale, {
        toValue: 1,
        friction: 5,
        tension: 60,
        useNativeDriver: true,
      }),

      Animated.timing(opacity, {
        toValue: 1,
        duration: 700,
        useNativeDriver: true,
      }),

      Animated.timing(progress, {
        toValue: 1,
        duration: 1400,
        useNativeDriver: false,
      }),

    ]);

    animation.start();

    return () => animation.stop();

  }, [scale, opacity, progress]);

  const progressWidth = progress.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  return (

    <LinearGradient
      colors={[
        '#0C0C0E',
        '#24170F',
        '#0C0C0E',
      ]}
      style={styles.splash}
    >

      <Animated.View
        style={[
          styles.splashLogoOuter,
          {
            transform: [{ scale }],
          },
        ]}
      >

        <LinearGradient
          colors={[
            '#FF9500',
            '#FF6500',
            '#FF4500',
          ]}
          style={styles.splashLogo}
        >

          <Ionicons
            name="flash"
            size={78}
            color="#FFFFFF"
          />

        </LinearGradient>

      </Animated.View>

      <Animated.View
        style={{
          opacity,
          alignItems: 'center',
        }}
      >

        <Text style={styles.splashTitle}>
          TITAN{' '}
          <Text style={styles.orangeText}>
            TECH
          </Text>
        </Text>

        <Text style={styles.splashSlogan}>
          NEXT LEVEL TECHNOLOGY
        </Text>

        <View style={styles.versionBadge}>

          <Text style={styles.versionText}>
            SHOPPING APP V2.0
          </Text>

        </View>

        <View style={styles.loadingTrack}>

          <Animated.View
            style={[
              styles.loadingProgress,
              { width: progressWidth },
            ]}
          />

        </View>

        <Text style={styles.loadingText}>
          Đang khởi động ứng dụng...
        </Text>

      </Animated.View>

      <View style={styles.splashFooter}>

        <Text style={styles.studentName}>
          Đỗ Trung Ngọc Bảo
        </Text>

        <Text style={styles.studentInfo}>
          CD-CNTT18A05 | CD-CNTT18A
        </Text>

        <Text style={styles.studentInfo}>
          REACT NATIVE + REDUX TOOLKIT
        </Text>

      </View>

    </LinearGradient>

  );

}

// ==========================================
// ERROR BOUNDARY
// ==========================================

class ErrorBoundary extends React.Component {

  constructor(props) {

    super(props);

    this.state = {
      hasError: false,
      message: '',
    };

  }

  static getDerivedStateFromError(error) {

    return {
      hasError: true,
      message: error?.message || 'Lỗi ứng dụng',
    };

  }

  componentDidCatch(error, info) {

    console.log(
      'TITAN TECH ERROR:',
      error,
      info
    );

  }

  render() {

    if (this.state.hasError) {

      return (

        <View style={styles.errorScreen}>

          <Ionicons
            name="warning-outline"
            size={70}
            color="#FF6500"
          />

          <Text style={styles.errorTitle}>
            Đã xảy ra lỗi
          </Text>

          <Text style={styles.errorMessage}>
            {this.state.message}
          </Text>

          <TouchableOpacity
            style={styles.errorButton}
            onPress={() =>
              this.setState({
                hasError: false,
                message: '',
              })
            }
          >

            <Text style={styles.errorButtonText}>
              THỬ LẠI
            </Text>

          </TouchableOpacity>

        </View>

      );

    }

    return this.props.children;

  }

}

// ==========================================
// SHOPPING APP - MAIN
// ==========================================

function ShoppingApp() {

  // ========================================
  // REDUX DATA
  // ========================================

  const cartItems = useSelector(
    selectCartItems
  );

  const orders = useSelector(
    selectOrders
  );

  // ========================================
  // STATE ĐIỀU HƯỚNG
  // ========================================

  const [screen, setScreen] =
    useState('home');

  const [history, setHistory] =
    useState([]);

  const [selectedProduct, setSelectedProduct] =
    useState(null);

  const [completedOrder, setCompletedOrder] =
    useState(null);

  const [isLoading, setIsLoading] =
    useState(true);

  // ========================================
  // STATE THANH TOÁN VÀ VOUCHER
  // ========================================

  const [checkoutData, setCheckoutData] =
    useState({
      coupon: '',
      discount: 0,
    });

  const checkoutLock = useRef(false);

  // ========================================
  // STATE THÔNG BÁO
  // ========================================

  const [readIds, setReadIds] =
    useState([]);

  const [deletedIds, setDeletedIds] =
    useState([]);

  // ========================================
  // TÍNH SỐ THÔNG BÁO CHƯA ĐỌC
  // ========================================

  const notificationCount = useMemo(() => {

    return buildNotifications(orders)
      .filter(item =>
        !readIds.includes(item.id) &&
        !deletedIds.includes(item.id)
      )
      .length;

  }, [orders, readIds, deletedIds]);

  // ========================================
  // KHỞI ĐỘNG ỨNG DỤNG
  // ========================================

  useEffect(() => {

    const timer = setTimeout(() => {

      setIsLoading(false);

    }, 1600);

    return () => clearTimeout(timer);

  }, []);

  // ========================================
  // CHUYỂN MÀN HÌNH
  // ========================================

  const navigate = useCallback(

    (nextScreen, data = {}) => {

      const target =
        SCREEN_ALIASES[nextScreen] ||
        nextScreen;

      if (!SCREENS.includes(target)) {

        console.warn(
          'Màn hình không tồn tại:',
          target
        );

        return;

      }

      if (target === screen) return;

      // Không thanh toán nếu giỏ hàng trống

      if (target === 'checkout') {

        if (cartItems.length === 0) {
          return;
        }

        checkoutLock.current = false;

        setCheckoutData({
          coupon: data?.coupon || '',
          discount: Math.max(
            0,
            Number(data?.discount) || 0
          ),
        });

      }

      // Chuyển sang màn hình chính

      if (MAIN_SCREENS.includes(target)) {

        setHistory([]);

      } else if (screen === 'success') {

        // Không quay lại hóa đơn cũ
        // bằng nút Back

        setHistory(['home']);

      } else {

        setHistory(previous => [
          ...previous,
          screen,
        ]);

      }

      setScreen(target);

    },

    [screen, cartItems.length]

  );

  // ========================================
  // QUAY LẠI MÀN HÌNH TRƯỚC
  // ========================================

  const goBack = useCallback(() => {

    if (screen === 'success') {

      setHistory([]);
      setScreen('home');

      return;

    }

    if (history.length > 0) {

      const previousScreen =
        history[history.length - 1];

      setHistory(
        history.slice(0, -1)
      );

      // Không quay lại thanh toán
      // khi giỏ hàng đã trống

      if (
        previousScreen === 'checkout' &&
        cartItems.length === 0
      ) {

        setHistory([]);
        setScreen('cart');

        return;

      }

      setScreen(previousScreen);

    } else {

      setScreen('home');

    }

  }, [
    screen,
    history,
    cartItems.length,
  ]);

  // ========================================
  // NÚT BACK TRÊN ANDROID
  // ========================================

  useEffect(() => {

    if (Platform.OS !== 'android') {
      return;
    }

    const subscription =
      BackHandler.addEventListener(

        'hardwareBackPress',

        () => {

          if (screen === 'home') {
            return false;
          }

          goBack();

          return true;

        }

      );

    return () => subscription.remove();

  }, [screen, goBack]);

  // ========================================
  // XEM CHI TIẾT SẢN PHẨM
  // ========================================

  const openProduct = product => {

    if (!product) return;

    setSelectedProduct(product);

    navigate('detail');

  };

  // ========================================
  // MỞ MÀN HÌNH THANH TOÁN
  // ========================================

  const openCheckout = (data = {}) => {

    if (cartItems.length === 0) {

      return;

    }

    checkoutLock.current = false;

    // Truyền voucher và số tiền giảm
    // từ CartScreen sang CheckoutScreen

    navigate('checkout', {
      coupon: data?.coupon || '',
      discount: Math.max(
        0,
        Number(data?.discount) || 0
      ),
    });

  };

  // ========================================
  // HOÀN THÀNH ĐƠN HÀNG
  // ========================================

  const completeOrder = orderData => {

    // Chặn xử lý nhiều lần

    if (checkoutLock.current) return;

    if (!orderData?.id) {

      console.warn(
        'Không nhận được thông tin đơn hàng.'
      );

      return;

    }

    // CheckoutScreen đã tạo đơn hàng
    // và xóa giỏ hàng trong Redux.
    // App.js chỉ nhận kết quả và điều hướng.

    const savedOrder = store
      .getState()
      .order.orders
      .find(item =>
        item.id === orderData.id
      );

    if (!savedOrder) {

      console.warn(
        'Không tìm thấy đơn hàng trong Redux.'
      );

      return;

    }

    checkoutLock.current = true;

    // Lưu đơn hàng để hiển thị hóa đơn

    setCompletedOrder(savedOrder);

    // Đặt lại dữ liệu voucher

    setCheckoutData({
      coupon: '',
      discount: 0,
    });

    // Xóa lịch sử điều hướng thanh toán

    setHistory([]);

    // Chuyển màn hình thành công

    setScreen('success');

  };

  // ========================================
  // HIỂN THỊ SPLASH SCREEN
  // ========================================

  if (isLoading) {

    return <SplashScreen />;

  }

  // ========================================
  // PROPS DÙNG CHUNG
  // ========================================

  const commonProps = {

    onNavigate: navigate,

    onProduct: openProduct,

    onBack: goBack,

    notificationCount,

  };

  // ========================================
  // RENDER SCREEN
  // ========================================

  const renderScreen = () => {

    switch (screen) {

      // ====================================
      // 01. TRANG CHỦ
      // ====================================

      case 'home':

        return (

          <HomeScreen
            {...commonProps}
          />

        );

      // ====================================
      // 02. DANH MỤC
      // ====================================

      case 'category':

        return (

          <CategoryScreen
            {...commonProps}
          />

        );

      // ====================================
      // 03. YÊU THÍCH
      // ====================================

      case 'favorite':

        return (

          <FavoriteScreen
            {...commonProps}
          />

        );

      // ====================================
      // 04. CHI TIẾT SẢN PHẨM
      // ====================================

      case 'detail':

        if (!selectedProduct) {

          return (

            <HomeScreen
              {...commonProps}
            />

          );

        }

        return (

          <ProductDetail

            product={selectedProduct}

            onBack={goBack}

            onCart={() =>
              navigate('cart')
            }

          />

        );

      // ====================================
      // 05. GIỎ HÀNG
      // ====================================

      case 'cart':

        return (

          <CartScreen

            {...commonProps}

            onCheckout={openCheckout}

          />

        );

      // ====================================
      // 06. THANH TOÁN
      // ====================================

      case 'checkout':

        return (

          <CheckoutScreen

            {...commonProps}

            checkoutData={checkoutData}

            onSuccess={completeOrder}

          />

        );

      // ====================================
      // 07. ĐẶT HÀNG THÀNH CÔNG
      // ====================================

      case 'success':

        return (

          <SuccessScreen

            {...commonProps}

            order={completedOrder}

            onHome={() =>
              navigate('home')
            }

            onOrders={() =>
              navigate('orders')
            }

          />

        );

      // ====================================
      // 08. LỊCH SỬ ĐƠN HÀNG
      // ====================================

      case 'orders':

        return (

          <OrderScreen
            {...commonProps}
          />

        );

      // ====================================
      // 09. THÔNG BÁO
      // ====================================

      case 'notification':

        return (

          <NotificationScreen

            {...commonProps}

            readIds={readIds}

            setReadIds={setReadIds}

            deletedIds={deletedIds}

            setDeletedIds={setDeletedIds}

          />

        );

      // ====================================
      // 10. TÀI KHOẢN
      // ====================================

      case 'profile':

        return (

          <ProfileScreen
            {...commonProps}
          />

        );

      // ====================================
      // MẶC ĐỊNH
      // ====================================

      default:

        return (

          <HomeScreen
            {...commonProps}
          />

        );

    }

  };

  // ========================================
  // MAIN VIEW
  // ========================================

  return (

    <View style={styles.mainContainer}>

      {renderScreen()}

    </View>

  );

}

// ==========================================
// APP ROOT
// ==========================================

export default function App() {

  return (

    <Provider store={store}>

      <SafeAreaView style={styles.safeArea}>

        <StatusBar
          barStyle="light-content"
          backgroundColor="#0C0C0E"
        />

        <ErrorBoundary>

          <ShoppingApp />

        </ErrorBoundary>

      </SafeAreaView>

    </Provider>

  );

}

// ==========================================
// STYLE - TITAN TECH V2.0
// ==========================================

const styles = StyleSheet.create({

  safeArea: {

    flex: 1,

    backgroundColor: '#0C0C0E',

    paddingTop:
      Platform.OS === 'android'
        ? StatusBar.currentHeight || 0
        : 0,

  },

  mainContainer: {

    flex: 1,

    backgroundColor: '#0C0C0E',

  },

  splash: {

    flex: 1,

    alignItems: 'center',

    justifyContent: 'center',

    padding: 25,

  },

  splashLogoOuter: {

    width: 155,

    height: 155,

    borderRadius: 40,

    backgroundColor: '#352015',

    borderWidth: 2,

    borderColor: '#FF6500',

    alignItems: 'center',

    justifyContent: 'center',

    marginBottom: 30,

  },

  splashLogo: {

    width: 130,

    height: 130,

    borderRadius: 32,

    alignItems: 'center',

    justifyContent: 'center',

  },

  splashTitle: {

    color: '#FFFFFF',

    fontSize: 38,

    fontWeight: '900',

    letterSpacing: 3,

    textAlign: 'center',

  },

  orangeText: {

    color: '#FF6500',

  },

  splashSlogan: {

    color: '#FF9500',

    fontSize: 11,

    fontWeight: '800',

    letterSpacing: 2,

    marginTop: 10,

    textAlign: 'center',

  },

  versionBadge: {

    backgroundColor: '#352015',

    borderWidth: 1,

    borderColor: '#713000',

    borderRadius: 9,

    paddingHorizontal: 18,

    paddingVertical: 9,

    marginTop: 22,

  },

  versionText: {

    color: '#FF9500',

    fontSize: 10,

    fontWeight: '900',

    letterSpacing: 1,

  },

  loadingTrack: {

    width: 220,

    height: 5,

    borderRadius: 5,

    backgroundColor: '#303038',

    overflow: 'hidden',

    marginTop: 35,

  },

  loadingProgress: {

    height: '100%',

    backgroundColor: '#FF6500',

    borderRadius: 5,

  },

  loadingText: {

    color: '#A1A1AA',

    fontSize: 11,

    marginTop: 13,

  },

  splashFooter: {

    position: 'absolute',

    bottom: 30,

    left: 15,

    right: 15,

    alignItems: 'center',

  },

  studentName: {

    color: '#FFFFFF',

    fontSize: 15,

    fontWeight: '800',

    marginBottom: 7,

  },

  studentInfo: {

    color: '#71717A',

    fontSize: 10,

    marginTop: 5,

    textAlign: 'center',

  },

  errorScreen: {

    flex: 1,

    backgroundColor: '#0C0C0E',

    alignItems: 'center',

    justifyContent: 'center',

    padding: 25,

  },

  errorTitle: {

    color: '#FFFFFF',

    fontSize: 25,

    fontWeight: '900',

    marginTop: 20,

  },

  errorMessage: {

    color: '#EF4444',

    fontSize: 13,

    lineHeight: 22,

    textAlign: 'center',

    marginTop: 15,

  },

  errorButton: {

    backgroundColor: '#FF6500',

    borderRadius: 12,

    paddingHorizontal: 30,

    paddingVertical: 15,

    marginTop: 25,

  },

  errorButtonText: {

    color: '#FFFFFF',

    fontSize: 13,

    fontWeight: '900',

  },

});
