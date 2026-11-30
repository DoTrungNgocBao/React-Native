
// ==========================================
// TITAN TECH V2.0 - PROFILE SCREEN
// Sinh viên: Đỗ Trung Ngọc Bảo
// MSSV: CD-CNTT18A05
// Lớp: CD-CNTT18A
// ==========================================

import React, {
  useState,
  useRef,
  useEffect,
} from 'react';

import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Animated,
  Modal,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useSelector } from 'react-redux';

import Header from '../components/Header';
import BottomMenu from '../components/BottomMenu';

import {
  COUPONS,
  PRODUCTS,
  CATEGORIES,
} from '../components/data';

import {
  selectTotalQuantity,
} from '../store/cartSlice';

import {
  selectFavoriteCount,
} from '../store/favoriteSlice';

import {
  selectOrderCount,
  selectTotalSpent,
  selectTotalPurchased,
  selectTotalOrderSavings,
} from '../store/orderSlice';

// ==========================================
// THÔNG TIN SINH VIÊN
// ==========================================

const STUDENT = {
  name: 'Đỗ Trung Ngọc Bảo',
  studentId: 'CD-CNTT18A05',
  className: 'CD-CNTT18A',
  major: 'Công nghệ thông tin',
  subject: 'Lập trình React Native',
  assignment: 'Bài 2 - Bài tập 10',
  appName: 'ShoppingApp',
  version: '2.0.0',
};

const formatPrice = value =>
  Number(value || 0)
    .toLocaleString('vi-VN') + 'đ';

// ==========================================
// COMPONENT THỐNG KÊ
// ==========================================

function StatCard({
  icon,
  value,
  label,
  onPress,
}) {

  return (

    <TouchableOpacity
      style={styles.statCard}
      onPress={onPress}
      activeOpacity={0.8}
    >

      <Ionicons
        name={icon}
        size={26}
        color="#FF6500"
      />

      <Text style={styles.statValue}>
        {value}
      </Text>

      <Text style={styles.statLabel}>
        {label}
      </Text>

    </TouchableOpacity>

  );

}

// ==========================================
// COMPONENT MENU
// ==========================================

function MenuItem({
  icon,
  title,
  description,
  count,
  onPress,
  last = false,
}) {

  const scale = useRef(
    new Animated.Value(1)
  ).current;

  const animate = value => {

    Animated.spring(scale, {
      toValue: value,
      friction: 5,
      useNativeDriver: true,
    }).start();

  };

  return (

    <Animated.View
      style={{
        transform: [{ scale }],
      }}
    >

      <TouchableOpacity
        style={[
          styles.menuItem,
          !last && styles.menuDivider,
        ]}
        activeOpacity={0.8}
        onPress={onPress}
        onPressIn={() => animate(0.98)}
        onPressOut={() => animate(1)}
      >

        <View style={styles.menuIcon}>

          <Ionicons
            name={icon}
            size={23}
            color="#FF6500"
          />

        </View>

        <View style={styles.menuContent}>

          <Text style={styles.menuTitle}>
            {title}
          </Text>

          <Text style={styles.menuDescription}>
            {description}
          </Text>

        </View>

        {typeof count === 'number' &&
          count > 0 && (

          <View style={styles.countBadge}>

            <Text style={styles.countText}>
              {count > 99 ? '99+' : count}
            </Text>

          </View>

        )}

        <Ionicons
          name="chevron-forward"
          size={19}
          color="#71717A"
        />

      </TouchableOpacity>

    </Animated.View>

  );

}

// ==========================================
// COMPONENT DÒNG THÔNG TIN
// ==========================================

function InfoRow({ label, value }) {

  return (

    <View style={styles.infoRow}>

      <Text style={styles.infoLabel}>
        {label}
      </Text>

      <Text style={styles.infoValue}>
        {value}
      </Text>

    </View>

  );

}

// ==========================================
// PROFILE SCREEN
// ==========================================

export default function ProfileScreen({

  onNavigate,
  notificationCount = 3,

}) {

  // ========================================
  // LẤY DỮ LIỆU TỪ REDUX
  // ========================================

  const cartQuantity = useSelector(
    selectTotalQuantity
  );

  const favoriteCount = useSelector(
    selectFavoriteCount
  );

  const orderCount = useSelector(
    selectOrderCount
  );

  const totalSpent = useSelector(
    selectTotalSpent
  );

  const totalPurchased = useSelector(
    selectTotalPurchased
  );

  const totalSavings = useSelector(
    selectTotalOrderSavings
  );

  // ========================================
  // STATE
  // ========================================

  const [activeModal, setActiveModal] =
    useState(null);

  const fadeAnim = useRef(
    new Animated.Value(0)
  ).current;

  const slideAnim = useRef(
    new Animated.Value(25)
  ).current;

  const avatarScale = useRef(
    new Animated.Value(0)
  ).current;

  // ========================================
  // HIỆU ỨNG XUẤT HIỆN
  // ========================================

  useEffect(() => {

    const animation = Animated.parallel([

      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),

      Animated.spring(slideAnim, {
        toValue: 0,
        friction: 7,
        useNativeDriver: true,
      }),

      Animated.spring(avatarScale, {
        toValue: 1,
        friction: 5,
        tension: 60,
        useNativeDriver: true,
      }),

    ]);

    animation.start();

    return () => animation.stop();

  }, [fadeAnim, slideAnim, avatarScale]);

  const navigate = screen => {
    onNavigate?.(screen);
  };

  const closeModal = () => {
    setActiveModal(null);
  };

  const modalTitles = {
    student: 'THÔNG TIN SINH VIÊN',
    about: 'GIỚI THIỆU ỨNG DỤNG',
    voucher: 'KHO VOUCHER',
    support: 'HỖ TRỢ KHÁCH HÀNG',
    policy: 'CHÍNH SÁCH ỨNG DỤNG',
  };

  // ========================================
  // GIAO DIỆN
  // ========================================

  return (

    <View style={styles.container}>

      {/* HEADER */}

      <Header
        onHome={() => navigate('home')}
        onCart={() => navigate('cart')}
        onFavorite={() => navigate('favorite')}
        onNotification={() =>
          navigate('notification')
        }
        notificationCount={notificationCount}
      />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >

        <Animated.View
          style={{
            opacity: fadeAnim,
            transform: [
              { translateY: slideAnim },
            ],
          }}
        >

          {/* TIÊU ĐỀ */}

          <Text style={styles.pageSubtitle}>
            TITAN TECH / MEMBER CENTER
          </Text>

          <Text style={styles.pageTitle}>
            Tài khoản của tôi
          </Text>

          {/* THẺ THÀNH VIÊN */}

          <LinearGradient
            colors={[
              '#392115',
              '#21170F',
              '#18181D',
            ]}
            style={styles.profileCard}
          >

            <View style={styles.memberLabel}>

              <Ionicons
                name="shield-checkmark"
                size={16}
                color="#FF9500"
              />

              <Text style={styles.memberText}>
                TITAN MEMBER
              </Text>

            </View>

            {/* AVATAR */}

            <Animated.View
              style={[
                styles.avatarOuter,
                {
                  transform: [
                    { scale: avatarScale },
                  ],
                },
              ]}
            >

              <LinearGradient
                colors={[
                  '#FF9500',
                  '#FF6500',
                  '#FF4500',
                ]}
                style={styles.avatar}
              >

                <Text style={styles.avatarText}>
                  NB
                </Text>

              </LinearGradient>

              <View style={styles.verifiedBadge}>

                <Ionicons
                  name="checkmark"
                  size={16}
                  color="#FFFFFF"
                />

              </View>

            </Animated.View>

            <Text style={styles.studentName}>
              {STUDENT.name}
            </Text>

            <Text style={styles.studentId}>
              {STUDENT.studentId}
            </Text>

            <Text style={styles.className}>
              Lớp: {STUDENT.className}
            </Text>

            <View style={styles.divider} />

            {/* THỐNG KÊ NHANH */}

            <View style={styles.statsRow}>

              <StatCard
                icon="bag-handle-outline"
                value={orderCount}
                label="Đơn hàng"
                onPress={() => navigate('orders')}
              />

              <StatCard
                icon="heart-outline"
                value={favoriteCount}
                label="Yêu thích"
                onPress={() => navigate('favorite')}
              />

              <StatCard
                icon="cart-outline"
                value={cartQuantity}
                label="Giỏ hàng"
                onPress={() => navigate('cart')}
              />

            </View>

          </LinearGradient>

          {/* THỐNG KÊ MUA HÀNG */}

          <View style={styles.walletCard}>

            <View style={styles.walletHeader}>

              <View style={styles.menuIcon}>

                <Ionicons
                  name="wallet-outline"
                  size={25}
                  color="#FF6500"
                />

              </View>

              <View style={{ flex: 1 }}>

                <Text style={styles.walletTitle}>
                  TỔNG GIÁ TRỊ MUA HÀNG
                </Text>

                <Text style={styles.walletSubtitle}>
                  Thống kê từ Redux
                </Text>

              </View>

            </View>

            <Text
              style={styles.walletAmount}
              adjustsFontSizeToFit
              numberOfLines={1}
            >
              {formatPrice(totalSpent)}
            </Text>

            <View style={styles.divider} />

            <View style={styles.walletStats}>

              <View style={styles.walletStat}>

                <Ionicons
                  name="cube-outline"
                  size={23}
                  color="#60A5FA"
                />

                <Text style={styles.walletStatValue}>
                  {totalPurchased}
                </Text>

                <Text style={styles.statLabel}>
                  Sản phẩm đã mua
                </Text>

              </View>

              <View style={styles.walletStat}>

                <Ionicons
                  name="pricetag-outline"
                  size={23}
                  color="#22C55E"
                />

                <Text
                  style={[
                    styles.walletStatValue,
                    { color: '#22C55E' },
                  ]}
                >
                  {formatPrice(totalSavings)}
                </Text>

                <Text style={styles.statLabel}>
                  Tiết kiệm voucher
                </Text>

              </View>

            </View>

          </View>

          {/* QUẢN LÝ TÀI KHOẢN */}

          <Text style={styles.sectionTitle}>
            QUẢN LÝ TÀI KHOẢN
          </Text>

          <View style={styles.menuCard}>

            <MenuItem
              icon="receipt-outline"
              title="Lịch sử đơn hàng"
              description="Xem đơn hàng và hóa đơn"
              count={orderCount}
              onPress={() => navigate('orders')}
            />

            <MenuItem
              icon="heart-outline"
              title="Sản phẩm yêu thích"
              description="Danh sách sản phẩm đã lưu"
              count={favoriteCount}
              onPress={() => navigate('favorite')}
            />

            <MenuItem
              icon="cart-outline"
              title="Giỏ hàng của tôi"
              description="Quản lý sản phẩm trong giỏ"
              count={cartQuantity}
              onPress={() => navigate('cart')}
            />

            <MenuItem
              icon="notifications-outline"
              title="Thông báo"
              description="Khuyến mãi và cập nhật mới"
              count={notificationCount}
              onPress={() => navigate('notification')}
            />

            <MenuItem
              icon="ticket-outline"
              title="Mã giảm giá"
              description="Khám phá voucher TITAN TECH"
              count={COUPONS.length}
              onPress={() => setActiveModal('voucher')}
              last
            />

          </View>

          {/* THÔNG TIN ỨNG DỤNG */}

          <Text style={styles.sectionTitle}>
            THÔNG TIN ỨNG DỤNG
          </Text>

          <View style={styles.menuCard}>

            <MenuItem
              icon="school-outline"
              title="Thông tin sinh viên"
              description="Thông tin người thực hiện"
              onPress={() => setActiveModal('student')}
            />

            <MenuItem
              icon="information-circle-outline"
              title="Giới thiệu ứng dụng"
              description="ShoppingApp - TITAN TECH V2.0"
              onPress={() => setActiveModal('about')}
            />

            <MenuItem
              icon="headset-outline"
              title="Hỗ trợ khách hàng"
              description="Hướng dẫn sử dụng ứng dụng"
              onPress={() => setActiveModal('support')}
            />

            <MenuItem
              icon="shield-checkmark-outline"
              title="Chính sách ứng dụng"
              description="Thông tin và điều khoản mẫu"
              onPress={() => setActiveModal('policy')}
              last
            />

          </View>

          {/* THÔNG TIN PHIÊN BẢN */}

          <View style={styles.versionCard}>

            <LinearGradient
              colors={[
                '#FF9500',
                '#FF4500',
              ]}
              style={styles.versionLogo}
            >

              <Ionicons
                name="flash"
                size={37}
                color="#FFFFFF"
              />

            </LinearGradient>

            <Text style={styles.versionTitle}>
              TITAN{' '}
              <Text style={{ color: '#FF6500' }}>
                TECH
              </Text>
            </Text>

            <Text style={styles.versionSlogan}>
              NEXT LEVEL TECHNOLOGY
            </Text>

            <View style={styles.versionBadge}>

              <Text style={styles.versionText}>
                VERSION {STUDENT.version}
              </Text>

            </View>

            <Text style={styles.footerText}>
              React Native + Redux Toolkit
            </Text>

            <Text style={styles.footerText}>
              Thiết kế và phát triển phục vụ
              bài thực hành ShoppingApp.
            </Text>

            <View style={styles.divider} />

            <Text style={styles.footerName}>
              {STUDENT.name}
            </Text>

            <Text style={styles.footerText}>
              {STUDENT.studentId} | {STUDENT.className}
            </Text>

            <Text style={styles.footerText}>
              © 2026 TITAN TECH - Dự án học tập
            </Text>

          </View>

        </Animated.View>

      </ScrollView>

      {/* MENU DƯỚI */}

      <BottomMenu
        activeScreen="profile"
        onNavigate={onNavigate}
      />

      {/* ================================== */}
      {/* MODAL THÔNG TIN */}
      {/* ================================== */}

      <Modal
        visible={activeModal !== null}
        transparent
        animationType="fade"
        onRequestClose={closeModal}
      >

        <View style={styles.modalOverlay}>

          <View style={styles.modalCard}>

            <View style={styles.modalHeader}>

              <Text style={styles.modalTitle}>
                {modalTitles[activeModal] || ''}
              </Text>

              <TouchableOpacity
                style={styles.closeButton}
                onPress={closeModal}
              >

                <Ionicons
                  name="close"
                  size={25}
                  color="#FFFFFF"
                />

              </TouchableOpacity>

            </View>

            <ScrollView
              style={styles.modalScroll}
              showsVerticalScrollIndicator={false}
            >

              {/* THÔNG TIN SINH VIÊN */}

              {activeModal === 'student' && (

                <View>

                  <View style={styles.modalHero}>

                    <Ionicons
                      name="school-outline"
                      size={55}
                      color="#FF6500"
                    />

                    <Text style={styles.modalHeroTitle}>
                      SINH VIÊN THỰC HIỆN
                    </Text>

                  </View>

                  <InfoRow
                    label="Họ và tên"
                    value={STUDENT.name}
                  />

                  <InfoRow
                    label="Mã sinh viên"
                    value={STUDENT.studentId}
                  />

                  <InfoRow
                    label="Lớp"
                    value={STUDENT.className}
                  />

                  <InfoRow
                    label="Ngành"
                    value={STUDENT.major}
                  />

                  <InfoRow
                    label="Môn học"
                    value={STUDENT.subject}
                  />

                  <InfoRow
                    label="Bài tập"
                    value={STUDENT.assignment}
                  />

                  <InfoRow
                    label="Tên ứng dụng"
                    value={STUDENT.appName}
                  />

                </View>

              )}

              {/* GIỚI THIỆU */}

              {activeModal === 'about' && (

                <View>

                  <View style={styles.modalHero}>

                    <Ionicons
                      name="flash"
                      size={55}
                      color="#FF6500"
                    />

                    <Text style={styles.modalHeroTitle}>
                      TITAN TECH V2.0
                    </Text>

                  </View>

                  <Text style={styles.paragraph}>
                    TITAN TECH là ứng dụng mua sắm
                    công nghệ giả lập được xây dựng
                    bằng React Native và Redux Toolkit.
                  </Text>

                  <InfoRow
                    label="Tên dự án"
                    value="ShoppingApp"
                  />

                  <InfoRow
                    label="Phiên bản"
                    value={STUDENT.version}
                  />

                  <InfoRow
                    label="Sản phẩm"
                    value={`${PRODUCTS.length} sản phẩm`}
                  />

                  <InfoRow
                    label="Danh mục"
                    value={`${CATEGORIES.filter(
                      item => item.id !== 'all'
                    ).length} danh mục`}
                  />

                  <InfoRow
                    label="Màn hình"
                    value="9 màn hình + chi tiết sản phẩm"
                  />

                  <InfoRow
                    label="Quản lý trạng thái"
                    value="Redux Toolkit"
                  />

                  <InfoRow
                    label="Hiệu ứng"
                    value="React Native Animated"
                  />

                  <InfoRow
                    label="Nền tảng"
                    value="Expo / React Native"
                  />

                  <Text style={styles.modalSectionTitle}>
                    CHỨC NĂNG CHÍNH
                  </Text>

                  {[
                    'Danh sách và chi tiết sản phẩm',
                    'Tìm kiếm và sắp xếp sản phẩm',
                    'Quản lý giỏ hàng bằng Redux',
                    'Thêm sản phẩm yêu thích',
                    'Áp dụng mã giảm giá',
                    'Thanh toán giả lập',
                    'Lịch sử và hóa đơn đơn hàng',
                    'Trung tâm thông báo',
                  ].map(item => (

                    <View
                      key={item}
                      style={styles.featureRow}
                    >

                      <Ionicons
                        name="checkmark-circle"
                        size={19}
                        color="#22C55E"
                      />

                      <Text style={styles.featureText}>
                        {item}
                      </Text>

                    </View>

                  ))}

                </View>

              )}

              {/* VOUCHER */}

              {activeModal === 'voucher' && (

                <View>

                  <Text style={styles.paragraph}>
                    Sử dụng các mã giảm giá mẫu
                    tại màn hình thanh toán.
                  </Text>

                  {COUPONS.map(coupon => (

                    <View
                      key={coupon.code}
                      style={styles.couponCard}
                    >

                      <View style={styles.couponTop}>

                        <Ionicons
                          name="ticket-outline"
                          size={30}
                          color="#FF6500"
                        />

                        <View style={{ flex: 1 }}>

                          <Text
                            style={styles.couponCode}
                            selectable
                          >
                            {coupon.code}
                          </Text>

                          <Text style={styles.couponDiscount}>
                            GIẢM {coupon.discount}%
                          </Text>

                        </View>

                      </View>

                      <View style={styles.divider} />

                      <Text style={styles.couponDescription}>
                        Đơn tối thiểu:{' '}
                        {formatPrice(coupon.minOrder)}
                      </Text>

                      <Text style={styles.couponDescription}>
                        Giảm tối đa:{' '}
                        {formatPrice(coupon.maxDiscount)}
                      </Text>

                    </View>

                  ))}

                  <TouchableOpacity
                    style={styles.primaryButton}
                    onPress={() => {

                      closeModal();

                      navigate('cart');

                    }}
                  >

                    <Ionicons
                      name="cart-outline"
                      size={22}
                      color="#FFFFFF"
                    />

                    <Text style={styles.primaryText}>
                      ĐẾN GIỎ HÀNG
                    </Text>

                  </TouchableOpacity>

                </View>

              )}

              {/* HỖ TRỢ */}

              {activeModal === 'support' && (

                <View>

                  <View style={styles.modalHero}>

                    <Ionicons
                      name="headset-outline"
                      size={55}
                      color="#FF6500"
                    />

                    <Text style={styles.modalHeroTitle}>
                      HƯỚNG DẪN SỬ DỤNG
                    </Text>

                  </View>

                  {[
                    {
                      title: '1. Chọn sản phẩm',
                      text: 'Tìm sản phẩm từ trang chủ hoặc danh mục.',
                    },
                    {
                      title: '2. Thêm vào giỏ hàng',
                      text: 'Nhấn thêm vào giỏ và điều chỉnh số lượng.',
                    },
                    {
                      title: '3. Thanh toán',
                      text: 'Sử dụng thông tin khách hàng mẫu và mã voucher nếu có.',
                    },
                    {
                      title: '4. Xem đơn hàng',
                      text: 'Kiểm tra hóa đơn trong lịch sử đơn hàng.',
                    },
                  ].map(item => (

                    <View
                      key={item.title}
                      style={styles.helpCard}
                    >

                      <Text style={styles.helpTitle}>
                        {item.title}
                      </Text>

                      <Text style={styles.paragraph}>
                        {item.text}
                      </Text>

                    </View>

                  ))}

                  <Text style={styles.paragraph}>
                    Đây là dự án học tập, không có
                    tổng đài hoặc dịch vụ bán hàng thật.
                  </Text>

                </View>

              )}

              {/* CHÍNH SÁCH */}

              {activeModal === 'policy' && (

                <View>

                  <View style={styles.modalHero}>

                    <Ionicons
                      name="shield-checkmark-outline"
                      size={55}
                      color="#22C55E"
                    />

                    <Text style={styles.modalHeroTitle}>
                      CHÍNH SÁCH DEMO
                    </Text>

                  </View>

                  {[
                    'Ứng dụng chỉ phục vụ mục đích học tập.',
                    'Giá sản phẩm và khuyến mãi là dữ liệu mẫu.',
                    'Không thực hiện giao dịch tài chính thật.',
                    'Không nhập thông tin ngân hàng hoặc dữ liệu cá nhân thật.',
                    'Đơn hàng và giỏ hàng được quản lý trong Redux.',
                    'Dữ liệu có thể bị đặt lại khi tải lại ứng dụng.',
                  ].map(item => (

                    <View
                      key={item}
                      style={styles.featureRow}
                    >

                      <Ionicons
                        name="checkmark-circle-outline"
                        size={20}
                        color="#22C55E"
                      />

                      <Text style={styles.featureText}>
                        {item}
                      </Text>

                    </View>

                  ))}

                </View>

              )}

            </ScrollView>

            <TouchableOpacity
              style={styles.primaryButton}
              onPress={closeModal}
            >

              <Text style={styles.primaryText}>
                ĐÓNG
              </Text>

            </TouchableOpacity>

          </View>

        </View>

      </Modal>

    </View>

  );

}

// ==========================================
// STYLE - TITAN TECH V2.0
// ==========================================

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#0C0C0E',
  },

  scroll: {
    flex: 1,
  },

  content: {
    padding: 14,
    paddingBottom: 25,
  },

  pageSubtitle: {
    color: '#FF6500',
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 1.5,
    marginTop: 8,
  },

  pageTitle: {
    color: '#FFFFFF',
    fontSize: 27,
    fontWeight: '900',
    marginTop: 8,
    marginBottom: 20,
  },

  profileCard: {
    borderWidth: 1,
    borderColor: '#713000',
    borderRadius: 20,
    padding: 18,
    alignItems: 'center',
    marginBottom: 18,
  },

  memberLabel: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-end',
    backgroundColor: '#352015',
    borderWidth: 1,
    borderColor: '#713000',
    borderRadius: 8,
    padding: 8,
    gap: 5,
  },

  memberText: {
    color: '#FF9500',
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 1,
  },

  avatarOuter: {
    width: 108,
    height: 108,
    borderRadius: 54,
    backgroundColor: '#352015',
    borderWidth: 2,
    borderColor: '#FF6500',
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 18,
  },

  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    alignItems: 'center',
    justifyContent: 'center',
  },

  avatarText: {
    color: '#FFFFFF',
    fontSize: 35,
    fontWeight: '900',
  },

  verifiedBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 27,
    height: 27,
    borderRadius: 14,
    backgroundColor: '#22C55E',
    borderWidth: 3,
    borderColor: '#18181D',
    alignItems: 'center',
    justifyContent: 'center',
  },

  studentName: {
    color: '#FFFFFF',
    fontSize: 23,
    fontWeight: '900',
    textAlign: 'center',
  },

  studentId: {
    color: '#FF9500',
    fontSize: 13,
    fontWeight: '800',
    marginTop: 8,
  },

  className: {
    color: '#A1A1AA',
    fontSize: 12,
    marginTop: 7,
  },

  divider: {
    width: '100%',
    height: 1,
    backgroundColor: '#35353D',
    marginVertical: 17,
  },

  statsRow: {
    flexDirection: 'row',
    width: '100%',
    gap: 8,
  },

  statCard: {
    flex: 1,
    backgroundColor: '#24242A',
    borderRadius: 12,
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 4,
  },

  statValue: {
    color: '#FFFFFF',
    fontSize: 25,
    fontWeight: '900',
    marginTop: 9,
  },

  statLabel: {
    color: '#A1A1AA',
    fontSize: 10,
    marginTop: 6,
    textAlign: 'center',
  },

  walletCard: {
    backgroundColor: '#18181D',
    borderWidth: 1,
    borderColor: '#35353D',
    borderRadius: 18,
    padding: 17,
    marginBottom: 22,
  },

  walletHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },

  walletTitle: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '900',
  },

  walletSubtitle: {
    color: '#A1A1AA',
    fontSize: 10,
    marginTop: 5,
  },

  walletAmount: {
    color: '#FF6500',
    fontSize: 35,
    fontWeight: '900',
    marginTop: 18,
  },

  walletStats: {
    flexDirection: 'row',
    gap: 10,
  },

  walletStat: {
    flex: 1,
    backgroundColor: '#24242A',
    borderRadius: 12,
    alignItems: 'center',
    padding: 13,
  },

  walletStatValue: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '900',
    marginTop: 9,
    textAlign: 'center',
  },

  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '900',
    letterSpacing: 0.5,
    marginBottom: 12,
  },

  menuCard: {
    backgroundColor: '#18181D',
    borderWidth: 1,
    borderColor: '#35353D',
    borderRadius: 16,
    paddingHorizontal: 13,
    marginBottom: 25,
  },

  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 15,
  },

  menuDivider: {
    borderBottomWidth: 1,
    borderBottomColor: '#303038',
  },

  menuIcon: {
    width: 43,
    height: 43,
    borderRadius: 11,
    backgroundColor: '#352015',
    alignItems: 'center',
    justifyContent: 'center',
  },

  menuContent: {
    flex: 1,
  },

  menuTitle: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '800',
  },

  menuDescription: {
    color: '#A1A1AA',
    fontSize: 10,
    lineHeight: 16,
    marginTop: 5,
  },

  countBadge: {
    minWidth: 23,
    height: 23,
    borderRadius: 12,
    backgroundColor: '#FF6500',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 5,
  },

  countText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '900',
  },

  versionCard: {
    backgroundColor: '#18181D',
    borderWidth: 1,
    borderColor: '#35353D',
    borderRadius: 18,
    alignItems: 'center',
    padding: 23,
  },

  versionLogo: {
    width: 70,
    height: 70,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
  },

  versionTitle: {
    color: '#FFFFFF',
    fontSize: 27,
    fontWeight: '900',
    letterSpacing: 2,
    marginTop: 16,
  },

  versionSlogan: {
    color: '#FF6500',
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1.5,
    marginTop: 8,
  },

  versionBadge: {
    backgroundColor: '#352015',
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 8,
    marginVertical: 15,
  },

  versionText: {
    color: '#FF9500',
    fontSize: 10,
    fontWeight: '900',
  },

  footerName: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
    textAlign: 'center',
  },

  footerText: {
    color: '#A1A1AA',
    fontSize: 11,
    textAlign: 'center',
    lineHeight: 19,
    marginTop: 6,
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.85)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 18,
  },

  modalCard: {
    width: '100%',
    maxWidth: 450,
    maxHeight: '85%',
    backgroundColor: '#18181D',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#713000',
    padding: 17,
  },

  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#35353D',
  },

  modalTitle: {
    flex: 1,
    color: '#FF6500',
    fontSize: 16,
    fontWeight: '900',
  },

  closeButton: {
    width: 35,
    height: 35,
    borderRadius: 9,
    backgroundColor: '#303038',
    alignItems: 'center',
    justifyContent: 'center',
  },

  modalScroll: {
    flexGrow: 0,
    flexShrink: 1,
    marginVertical: 15,
  },

  modalHero: {
    alignItems: 'center',
    paddingVertical: 20,
  },

  modalHeroTitle: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '900',
    textAlign: 'center',
    marginTop: 15,
  },

  infoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: '#303038',
    paddingVertical: 12,
    gap: 10,
  },

  infoLabel: {
    flex: 1,
    color: '#A1A1AA',
    fontSize: 12,
  },

  infoValue: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
    textAlign: 'right',
  },

  paragraph: {
    color: '#D4D4D8',
    fontSize: 13,
    lineHeight: 22,
    marginVertical: 8,
  },

  modalSectionTitle: {
    color: '#FF6500',
    fontSize: 13,
    fontWeight: '900',
    marginTop: 20,
    marginBottom: 12,
  },

  featureRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    paddingVertical: 9,
  },

  featureText: {
    flex: 1,
    color: '#D4D4D8',
    fontSize: 12,
    lineHeight: 20,
  },

  couponCard: {
    backgroundColor: '#24201C',
    borderWidth: 1,
    borderColor: '#FF6500',
    borderRadius: 13,
    borderStyle: 'dashed',
    padding: 15,
    marginVertical: 9,
  },

  couponTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },

  couponCode: {
    color: '#FF6500',
    fontSize: 22,
    fontWeight: '900',
    letterSpacing: 1,
  },

  couponDiscount: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '900',
    marginTop: 5,
  },

  couponDescription: {
    color: '#D4D4D8',
    fontSize: 12,
    marginVertical: 4,
  },

  helpCard: {
    backgroundColor: '#24242A',
    borderRadius: 12,
    padding: 13,
    marginBottom: 10,
  },

  helpTitle: {
    color: '#FF6500',
    fontSize: 13,
    fontWeight: '900',
  },

  primaryButton: {
    backgroundColor: '#FF6500',
    borderRadius: 12,
    paddingVertical: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 9,
    marginTop: 8,
  },

  primaryText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '900',
  },

});
