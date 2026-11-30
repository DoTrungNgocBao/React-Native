
// ==========================================
// TITAN TECH V2.0 - CART SCREEN
// Sinh viên: Đỗ Trung Ngọc Bảo
// MSSV: CD-CNTT18A05
// Lớp: CD-CNTT18A
// ==========================================

import React, {
  useState,
} from 'react';

import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Modal,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

import {
  useSelector,
  useDispatch,
} from 'react-redux';

// IMPORT COMPONENTS

import Header from '../components/Header';
import CartItem from '../components/CartItem';
import CartSummary from '../components/CartSummary';
import BottomMenu from '../components/BottomMenu';

// IMPORT REDUX

import {
  selectCartItems,
  selectTotalQuantity,
  selectTotalPrice,
  selectTotalSavings,
  clearCart,
} from '../store/cartSlice';

// IMPORT DATA

import {
  COUPONS,
  applyCoupon,
} from '../components/data';

// ==========================================
// ĐỊNH DẠNG TIỀN
// ==========================================

const formatPrice = price =>
  Number(price || 0)
    .toLocaleString('vi-VN') + 'đ';

// ==========================================
// CART SCREEN
// ==========================================

export default function CartScreen({

  onNavigate,
  onCheckout,
  notificationCount = 3,

}) {

  const dispatch = useDispatch();

  const items = useSelector(
    selectCartItems
  );

  const totalQuantity = useSelector(
    selectTotalQuantity
  );

  const subtotal = useSelector(
    selectTotalPrice
  );

  const savings = useSelector(
    selectTotalSavings
  );

  const [couponCode, setCouponCode] =
    useState('');

  const [appliedCoupon, setAppliedCoupon] =
    useState('');

  const [couponMessage, setCouponMessage] =
    useState('');

  const [showConfirm, setShowConfirm] =
    useState(false);

  const [showCoupons, setShowCoupons] =
    useState(false);

  // ========================================
  // TỰ ĐỘNG TÍNH LẠI MÃ GIẢM GIÁ
  // ========================================

  const couponResult = appliedCoupon
    ? applyCoupon(appliedCoupon, subtotal)
    : null;

  const discount = couponResult?.success
    ? couponResult.discount
    : 0;

  const shippingFee = 0;

  const finalTotal = Math.max(
    0,
    subtotal - discount + shippingFee
  );

  // ========================================
  // ÁP DỤNG MÃ GIẢM GIÁ
  // ========================================

  const handleApplyCoupon = (
    code = couponCode
  ) => {

    const normalizedCode = code
      .trim()
      .toUpperCase();

    setCouponCode(normalizedCode);

    if (items.length === 0) {

      setCouponMessage(
        'Giỏ hàng đang trống.'
      );

      return;

    }

    if (!normalizedCode) {

      setCouponMessage(
        'Vui lòng nhập mã giảm giá.'
      );

      return;

    }

    const result = applyCoupon(
      normalizedCode,
      subtotal
    );

    setCouponMessage(result.message);

    if (result.success) {

      setAppliedCoupon(normalizedCode);

    } else {

      setAppliedCoupon('');

    }

  };

  // ========================================
  // HỦY MÃ GIẢM GIÁ
  // ========================================

  const removeCoupon = () => {

    setCouponCode('');

    setAppliedCoupon('');

    setCouponMessage('');

  };

  // ========================================
  // XÓA TOÀN BỘ GIỎ HÀNG
  // ========================================

  const handleClearCart = () => {

    dispatch(clearCart());

    removeCoupon();

    setShowConfirm(false);

  };

  // ========================================
  // CHUYỂN ĐẾN THANH TOÁN
  // ========================================

  const handleCheckout = () => {

    if (items.length === 0) {
      return;
    }

    const checkoutData = {

      coupon: couponResult?.success
        ? appliedCoupon
        : '',

      discount,

    };

    if (onCheckout) {

      onCheckout(checkoutData);

    } else {

      onNavigate?.(
        'checkout',
        checkoutData
      );

    }

  };

  // ========================================
  // GIAO DIỆN
  // ========================================

  return (

    <View style={styles.container}>

      {/* HEADER */}

      <Header
        onHome={() =>
          onNavigate?.('home')
        }
        onCart={() =>
          onNavigate?.('cart')
        }
        onFavorite={() =>
          onNavigate?.('favorite')
        }
        onNotification={() =>
          onNavigate?.('notification')
        }
        notificationCount={notificationCount}
      />

      <ScrollView
        style={styles.scroll}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={
          styles.scrollContent
        }
      >

        {/* TIÊU ĐỀ GIỎ HÀNG */}

        <View style={styles.pageHeader}>

          <View style={styles.titleIcon}>

            <Ionicons
              name="bag-handle"
              size={28}
              color="#FF6500"
            />

          </View>

          <View style={{ flex: 1 }}>

            <Text style={styles.pageTitle}>
              GIỎ HÀNG
            </Text>

            <Text style={styles.pageSubtitle}>
              {totalQuantity} sản phẩm trong giỏ
            </Text>

          </View>

        </View>

        {/* GIỎ HÀNG CÓ SẢN PHẨM */}

        {items.length > 0 ? (

          <>

            {/* THỐNG KÊ GIỎ HÀNG */}

            <LinearGradient
              colors={[
                '#43251A',
                '#211813',
                '#18181D',
              ]}
              style={styles.heroCard}
            >

              <Text style={styles.heroLabel}>
                TITAN TECH SHOPPING
              </Text>

              <View style={styles.statsRow}>

                <View style={styles.statItem}>

                  <Ionicons
                    name="cube-outline"
                    size={24}
                    color="#FF6500"
                  />

                  <Text style={styles.statNumber}>
                    {items.length}
                  </Text>

                  <Text style={styles.statLabel}>
                    Loại sản phẩm
                  </Text>

                </View>

                <View style={styles.statDivider} />

                <View style={styles.statItem}>

                  <Ionicons
                    name="cart-outline"
                    size={24}
                    color="#FF6500"
                  />

                  <Text style={styles.statNumber}>
                    {totalQuantity}
                  </Text>

                  <Text style={styles.statLabel}>
                    Tổng số lượng
                  </Text>

                </View>

              </View>

              <View style={styles.heroDivider} />

              <Text style={styles.heroTotalLabel}>
                Giá trị giỏ hàng
              </Text>

              <Text style={styles.heroTotal}>
                {formatPrice(subtotal)}
              </Text>

            </LinearGradient>

            {/* VẬN CHUYỂN */}

            <View style={styles.shippingBox}>

              <View style={styles.shippingIcon}>

                <Ionicons
                  name="car-outline"
                  size={26}
                  color="#22C55E"
                />

              </View>

              <View style={{ flex: 1 }}>

                <Text style={styles.shippingTitle}>
                  Miễn phí vận chuyển
                </Text>

                <Text style={styles.shippingText}>
                  Chính sách minh họa
                  của TITAN TECH
                </Text>

              </View>

              <Ionicons
                name="checkmark-circle"
                size={23}
                color="#22C55E"
              />

            </View>

            {/* DANH SÁCH GIỎ HÀNG */}

            <View style={styles.listHeader}>

              <View style={styles.listTitleRow}>

                <View style={styles.titleLine} />

                <Text style={styles.listTitle}>
                  SẢN PHẨM ĐÃ CHỌN
                </Text>

              </View>

              <TouchableOpacity
                style={styles.clearButton}
                onPress={() =>
                  setShowConfirm(true)
                }
              >

                <Ionicons
                  name="trash-outline"
                  size={16}
                  color="#EF4444"
                />

                <Text style={styles.clearText}>
                  Xóa tất cả
                </Text>

              </TouchableOpacity>

            </View>

            <View style={styles.cartList}>

              {items.map(item => (

                <CartItem
                  key={item.id}
                  item={item}
                />

              ))}

            </View>

            {/* MÃ GIẢM GIÁ */}

            <View style={styles.couponCard}>

              <View style={styles.couponHeader}>

                <Ionicons
                  name="ticket-outline"
                  size={25}
                  color="#FF6500"
                />

                <Text style={styles.couponTitle}>
                  MÃ GIẢM GIÁ
                </Text>

              </View>

              <Text style={styles.couponSubtitle}>
                Nhập mã để nhận ưu đãi
                cho đơn hàng.
              </Text>

              <View style={styles.couponRow}>

                <TextInput
                  style={styles.couponInput}
                  value={couponCode}
                  onChangeText={setCouponCode}
                  placeholder="Nhập mã giảm giá"
                  placeholderTextColor="#71717A"
                  autoCapitalize="characters"
                  autoCorrect={false}
                />

                <TouchableOpacity
                  style={styles.applyButton}
                  onPress={() =>
                    handleApplyCoupon()
                  }
                >

                  <Text style={styles.applyText}>
                    ÁP DỤNG
                  </Text>

                </TouchableOpacity>

              </View>

              {/* THÔNG BÁO MÃ GIẢM GIÁ */}

              {!!couponMessage &&
                !appliedCoupon && (

                <Text style={styles.errorText}>
                  {couponMessage}
                </Text>

              )}

              {!!appliedCoupon &&
                !couponResult?.success && (

                <Text style={styles.errorText}>
                  Đơn hàng hiện không đủ
                  điều kiện áp dụng mã.
                </Text>

              )}

              {/* MÃ ĐANG ÁP DỤNG */}

              {couponResult?.success && (

                <View style={styles.appliedBox}>

                  <Ionicons
                    name="checkmark-circle"
                    size={22}
                    color="#22C55E"
                  />

                  <View style={{ flex: 1 }}>

                    <Text style={styles.appliedTitle}>
                      {appliedCoupon}
                    </Text>

                    <Text style={styles.appliedText}>
                      Giảm {formatPrice(discount)}
                    </Text>

                  </View>

                  <TouchableOpacity
                    onPress={removeCoupon}
                  >

                    <Ionicons
                      name="close-circle-outline"
                      size={23}
                      color="#A1A1AA"
                    />

                  </TouchableOpacity>

                </View>

              )}

              {/* DANH SÁCH MÃ */}

              <TouchableOpacity
                style={styles.viewCoupons}
                onPress={() =>
                  setShowCoupons(true)
                }
              >

                <Ionicons
                  name="gift-outline"
                  size={19}
                  color="#FF6500"
                />

                <Text style={styles.viewCouponsText}>
                  Xem mã giảm giá khả dụng
                </Text>

                <Ionicons
                  name="chevron-forward"
                  size={16}
                  color="#FF6500"
                />

              </TouchableOpacity>

            </View>

            {/* COMPONENT CART SUMMARY BẮT BUỘC */}

            <CartSummary
              onCheckout={handleCheckout}
              discount={discount}
            />

            {/* TIẾP TỤC MUA SẮM */}

            <TouchableOpacity
              style={styles.continueButton}
              onPress={() =>
                onNavigate?.('home')
              }
            >

              <Ionicons
                name="arrow-back-outline"
                size={20}
                color="#FF6500"
              />

              <Text style={styles.continueText}>
                TIẾP TỤC MUA SẮM
              </Text>

            </TouchableOpacity>

          </>

        ) : (

          /* GIỎ HÀNG TRỐNG */

          <View style={styles.emptyBox}>

            <View style={styles.emptyIcon}>

              <Ionicons
                name="cart-outline"
                size={75}
                color="#FF6500"
              />

            </View>

            <Text style={styles.emptyTitle}>
              Giỏ hàng đang trống
            </Text>

            <Text style={styles.emptyText}>
              Hãy khám phá các sản phẩm
              công nghệ và thêm những
              sản phẩm bạn yêu thích
              vào giỏ hàng.
            </Text>

            <TouchableOpacity
              style={styles.exploreWrapper}
              onPress={() =>
                onNavigate?.('home')
              }
            >

              <LinearGradient
                colors={[
                  '#FF8500',
                  '#FF4500',
                ]}
                style={styles.exploreButton}
              >

                <Ionicons
                  name="bag-add-outline"
                  size={23}
                  color="#FFFFFF"
                />

                <Text style={styles.exploreText}>
                  MUA SẮM NGAY
                </Text>

              </LinearGradient>

            </TouchableOpacity>

          </View>

        )}

        {/* THÔNG TIN THANH TOÁN */}

        <View style={styles.securityBox}>

          <Ionicons
            name="shield-checkmark-outline"
            size={25}
            color="#22C55E"
          />

          <View style={{ flex: 1 }}>

            <Text style={styles.securityTitle}>
              Thanh toán giả lập
            </Text>

            <Text style={styles.securityText}>
              Ứng dụng phục vụ bài tập.
              Không thực hiện giao dịch
              hoặc thu tiền thật.
            </Text>

          </View>

        </View>

      </ScrollView>

      {/* THANH TỔNG TIỀN CỐ ĐỊNH */}

      {items.length > 0 && (

        <View style={styles.checkoutBar}>

          <View style={{ flex: 1 }}>

            <Text style={styles.checkoutLabel}>
              Tổng thanh toán
            </Text>

            <Text
              style={styles.checkoutTotal}
              adjustsFontSizeToFit
              numberOfLines={1}
            >
              {formatPrice(finalTotal)}
            </Text>

            <Text style={styles.checkoutSavings}>
              Tiết kiệm {formatPrice(
                savings + discount
              )}
            </Text>

          </View>

          <TouchableOpacity
            style={styles.checkoutWrapper}
            onPress={handleCheckout}
          >

            <LinearGradient
              colors={[
                '#FF8500',
                '#FF4500',
              ]}
              style={styles.checkoutButton}
            >

              <Text style={styles.checkoutText}>
                THANH TOÁN
              </Text>

              <Ionicons
                name="arrow-forward"
                size={18}
                color="#FFFFFF"
              />

            </LinearGradient>

          </TouchableOpacity>

        </View>

      )}

      {/* MODAL DANH SÁCH MÃ GIẢM GIÁ */}

      <Modal
        visible={showCoupons}
        transparent
        animationType="slide"
        onRequestClose={() =>
          setShowCoupons(false)
        }
      >

        <View style={styles.modalOverlay}>

          <TouchableOpacity
            style={{ flex: 1 }}
            activeOpacity={1}
            onPress={() =>
              setShowCoupons(false)
            }
          />

          <View style={styles.couponModal}>

            <View style={styles.modalHandle} />

            <View style={styles.modalHeader}>

              <Ionicons
                name="gift-outline"
                size={28}
                color="#FF6500"
              />

              <Text style={styles.modalHeaderTitle}>
                MÃ ƯU ĐÃI
              </Text>

              <TouchableOpacity
                onPress={() =>
                  setShowCoupons(false)
                }
              >

                <Ionicons
                  name="close"
                  size={25}
                  color="#FFFFFF"
                />

              </TouchableOpacity>

            </View>

            {COUPONS.map(coupon => {

              const available =
                subtotal >= coupon.minOrder;

              return (

                <View
                  key={coupon.code}
                  style={styles.couponTicket}
                >

                  <View style={styles.ticketIcon}>

                    <Text style={styles.ticketPercent}>
                      {coupon.discount}%
                    </Text>

                    <Text style={styles.ticketLabel}>
                      OFF
                    </Text>

                  </View>

                  <View style={{ flex: 1 }}>

                    <Text style={styles.ticketCode}>
                      {coupon.code}
                    </Text>

                    <Text style={styles.ticketText}>
                      Đơn từ {formatPrice(
                        coupon.minOrder
                      )}
                    </Text>

                    <Text style={styles.ticketText}>
                      Giảm tối đa {formatPrice(
                        coupon.maxDiscount
                      )}
                    </Text>

                  </View>

                  <TouchableOpacity
                    disabled={!available}
                    style={[
                      styles.useCoupon,
                      !available &&
                        styles.disabledCoupon,
                    ]}
                    onPress={() => {

                      handleApplyCoupon(
                        coupon.code
                      );

                      setShowCoupons(false);

                    }}
                  >

                    <Text style={styles.useCouponText}>
                      {available
                        ? 'DÙNG'
                        : 'CHƯA ĐỦ'}
                    </Text>

                  </TouchableOpacity>

                </View>

              );

            })}

            <Text style={styles.modalNote}>
              Mã giảm giá chỉ sử dụng
              trong ứng dụng thực hành.
            </Text>

          </View>

        </View>

      </Modal>

      {/* MODAL XÓA GIỎ HÀNG */}

      <Modal
        visible={showConfirm}
        transparent
        animationType="fade"
        onRequestClose={() =>
          setShowConfirm(false)
        }
      >

        <View style={styles.confirmOverlay}>

          <View style={styles.confirmCard}>

            <View style={styles.deleteIcon}>

              <Ionicons
                name="trash-outline"
                size={35}
                color="#EF4444"
              />

            </View>

            <Text style={styles.confirmTitle}>
              Xóa toàn bộ giỏ hàng?
            </Text>

            <Text style={styles.confirmText}>
              Bạn có muốn xóa tất cả
              {` ${totalQuantity} `}
              sản phẩm khỏi giỏ hàng không?
            </Text>

            <View style={styles.confirmActions}>

              <TouchableOpacity
                style={styles.cancelButton}
                onPress={() =>
                  setShowConfirm(false)
                }
              >

                <Text style={styles.actionText}>
                  Hủy bỏ
                </Text>

              </TouchableOpacity>

              <TouchableOpacity
                style={styles.deleteButton}
                onPress={handleClearCart}
              >

                <Text style={styles.actionText}>
                  Xóa tất cả
                </Text>

              </TouchableOpacity>

            </View>

          </View>

        </View>

      </Modal>

      {/* BOTTOM MENU */}

      <BottomMenu
        activeScreen="cart"
        onNavigate={onNavigate}
      />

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

  scrollContent: {
    paddingBottom: 20,
  },

  pageHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    paddingVertical: 20,
    gap: 12,
  },

  titleIcon: {
    width: 52,
    height: 52,
    borderRadius: 15,
    backgroundColor: '#352015',
    alignItems: 'center',
    justifyContent: 'center',
  },

  pageTitle: {
    color: '#FFFFFF',
    fontSize: 25,
    fontWeight: '900',
  },

  pageSubtitle: {
    color: '#A1A1AA',
    fontSize: 12,
    marginTop: 5,
  },

  heroCard: {
    marginHorizontal: 14,
    padding: 20,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#713000',
  },

  heroLabel: {
    color: '#FF6500',
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 1.5,
  },

  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 20,
  },

  statItem: {
    flex: 1,
    alignItems: 'center',
  },

  statNumber: {
    color: '#FFFFFF',
    fontSize: 32,
    fontWeight: '900',
    marginTop: 8,
  },

  statLabel: {
    color: '#A1A1AA',
    fontSize: 12,
    marginTop: 5,
  },

  statDivider: {
    width: 1,
    height: 75,
    backgroundColor: '#55301A',
  },

  heroDivider: {
    height: 1,
    backgroundColor: '#55301A',
    marginVertical: 18,
  },

  heroTotalLabel: {
    color: '#A1A1AA',
    fontSize: 12,
  },

  heroTotal: {
    color: '#FF6500',
    fontSize: 28,
    fontWeight: '900',
    marginTop: 6,
  },

  shippingBox: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 14,
    marginTop: 15,
    padding: 13,
    backgroundColor: '#14251C',
    borderWidth: 1,
    borderColor: '#235B36',
    borderRadius: 12,
    gap: 10,
  },

  shippingIcon: {
    width: 43,
    height: 43,
    borderRadius: 12,
    backgroundColor: '#203D2B',
    alignItems: 'center',
    justifyContent: 'center',
  },

  shippingTitle: {
    color: '#22C55E',
    fontSize: 13,
    fontWeight: '800',
  },

  shippingText: {
    color: '#A1A1AA',
    fontSize: 11,
    marginTop: 5,
  },

  listHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: 14,
    marginVertical: 20,
    gap: 8,
  },

  listTitleRow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },

  titleLine: {
    width: 4,
    height: 25,
    backgroundColor: '#FF6500',
    borderRadius: 3,
  },

  listTitle: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '900',
  },

  clearButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#321B20',
    padding: 9,
    borderRadius: 8,
    gap: 5,
  },

  clearText: {
    color: '#EF4444',
    fontSize: 11,
    fontWeight: '800',
  },

  cartList: {
    paddingHorizontal: 10,
  },

  couponCard: {
    marginHorizontal: 14,
    marginVertical: 15,
    backgroundColor: '#18181D',
    borderWidth: 1,
    borderColor: '#303038',
    borderRadius: 15,
    padding: 16,
  },

  couponHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
  },

  couponTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '900',
  },

  couponSubtitle: {
    color: '#A1A1AA',
    fontSize: 12,
    marginTop: 9,
  },

  couponRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 15,
  },

  couponInput: {
    flex: 1,
    minWidth: 0,
    height: 45,
    borderWidth: 1,
    borderColor: '#35353D',
    borderRadius: 9,
    backgroundColor: '#24242A',
    color: '#FFFFFF',
    paddingHorizontal: 12,
    fontSize: 13,
  },

  applyButton: {
    height: 45,
    backgroundColor: '#FF6500',
    borderRadius: 9,
    paddingHorizontal: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },

  applyText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '900',
  },

  errorText: {
    color: '#EF4444',
    fontSize: 12,
    marginTop: 10,
  },

  appliedBox: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#14251C',
    borderRadius: 10,
    marginTop: 12,
    gap: 9,
  },

  appliedTitle: {
    color: '#22C55E',
    fontSize: 14,
    fontWeight: '900',
  },

  appliedText: {
    color: '#D4D4D8',
    fontSize: 12,
    marginTop: 4,
  },

  viewCoupons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 16,
  },

  viewCouponsText: {
    flex: 1,
    color: '#FF6500',
    fontSize: 12,
    fontWeight: '700',
  },

  continueButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#FF6500',
    borderRadius: 11,
    marginHorizontal: 14,
    marginTop: 15,
    paddingVertical: 14,
    gap: 8,
  },

  continueText: {
    color: '#FF6500',
    fontSize: 12,
    fontWeight: '900',
  },

  emptyBox: {
    alignItems: 'center',
    paddingHorizontal: 30,
    paddingVertical: 55,
  },

  emptyIcon: {
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: '#352015',
    borderWidth: 1,
    borderColor: '#713000',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 25,
  },

  emptyTitle: {
    color: '#FFFFFF',
    fontSize: 23,
    fontWeight: '900',
    textAlign: 'center',
  },

  emptyText: {
    color: '#A1A1AA',
    fontSize: 13,
    lineHeight: 22,
    textAlign: 'center',
    marginTop: 12,
  },

  exploreWrapper: {
    borderRadius: 12,
    overflow: 'hidden',
    marginTop: 25,
  },

  exploreButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 16,
    gap: 9,
  },

  exploreText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '900',
  },

  securityBox: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 14,
    marginTop: 20,
    padding: 15,
    backgroundColor: '#18181D',
    borderRadius: 12,
    gap: 10,
  },

  securityTitle: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '800',
  },

  securityText: {
    color: '#A1A1AA',
    fontSize: 11,
    lineHeight: 18,
    marginTop: 5,
  },

  checkoutBar: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    backgroundColor: '#18181D',
    borderTopWidth: 1,
    borderTopColor: '#303038',
    gap: 10,
  },

  checkoutLabel: {
    color: '#A1A1AA',
    fontSize: 11,
  },

  checkoutTotal: {
    color: '#FF6500',
    fontSize: 23,
    fontWeight: '900',
    marginTop: 5,
  },

  checkoutSavings: {
    color: '#22C55E',
    fontSize: 10,
    marginTop: 5,
  },

  checkoutWrapper: {
    borderRadius: 11,
    overflow: 'hidden',
  },

  checkoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 17,
    gap: 7,
  },

  checkoutText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '900',
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.75)',
    justifyContent: 'flex-end',
  },

  couponModal: {
    backgroundColor: '#15151B',
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    padding: 18,
    paddingBottom: 28,
  },

  modalHandle: {
    width: 42,
    height: 5,
    borderRadius: 4,
    backgroundColor: '#52525B',
    alignSelf: 'center',
    marginBottom: 20,
  },

  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 20,
  },

  modalHeaderTitle: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '900',
  },

  couponTicket: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    backgroundColor: '#24242A',
    borderWidth: 1,
    borderColor: '#55301A',
    borderRadius: 12,
    marginBottom: 12,
    gap: 10,
  },

  ticketIcon: {
    width: 62,
    height: 70,
    borderRadius: 10,
    backgroundColor: '#352015',
    alignItems: 'center',
    justifyContent: 'center',
  },

  ticketPercent: {
    color: '#FF6500',
    fontSize: 22,
    fontWeight: '900',
  },

  ticketLabel: {
    color: '#FF6500',
    fontSize: 10,
    fontWeight: '800',
  },

  ticketCode: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '900',
  },

  ticketText: {
    color: '#A1A1AA',
    fontSize: 10,
    marginTop: 5,
  },

  useCoupon: {
    backgroundColor: '#FF6500',
    borderRadius: 8,
    paddingHorizontal: 9,
    paddingVertical: 10,
  },

  disabledCoupon: {
    backgroundColor: '#52525B',
  },

  useCouponText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '900',
  },

  modalNote: {
    color: '#A1A1AA',
    fontSize: 11,
    textAlign: 'center',
    lineHeight: 18,
    marginTop: 10,
  },

  confirmOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.8)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 25,
  },

  confirmCard: {
    width: '100%',
    maxWidth: 400,
    backgroundColor: '#18181D',
    borderRadius: 20,
    padding: 23,
    alignItems: 'center',
  },

  deleteIcon: {
    width: 75,
    height: 75,
    borderRadius: 38,
    backgroundColor: '#321B20',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
  },

  confirmTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '900',
    textAlign: 'center',
  },

  confirmText: {
    color: '#A1A1AA',
    fontSize: 13,
    lineHeight: 21,
    textAlign: 'center',
    marginTop: 12,
  },

  confirmActions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 22,
    width: '100%',
  },

  cancelButton: {
    flex: 1,
    backgroundColor: '#303038',
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
  },

  deleteButton: {
    flex: 1,
    backgroundColor: '#DC2626',
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
  },

  actionText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '800',
  },

});
