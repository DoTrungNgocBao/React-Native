
// ==========================================
// TITAN TECH V2.0 - CART SUMMARY
// Sinh viên: Đỗ Trung Ngọc Bảo
// MSSV: CD-CNTT18A05
// Lớp: CD-CNTT18A
// ==========================================

import React, { useRef } from 'react';

import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useSelector } from 'react-redux';

// ==========================================
// ĐỊNH DẠNG TIỀN VIỆT NAM
// ==========================================

const formatMoney = (value) => {
  return Number(value || 0)
    .toLocaleString('vi-VN') + 'đ';
};

// ==========================================
// COMPONENT CART SUMMARY
// ==========================================

export default function CartSummary({

  onCheckout,
  discount = 0,

}) {

  // ========================================
  // LẤY GIỎ HÀNG TỪ REDUX
  // ========================================

  const items = useSelector(
    (state) => state.cart.items
  );

  // ========================================
  // TỔNG SỐ LƯỢNG
  // ========================================

  const totalQuantity = items.reduce(
    (total, item) =>
      total + item.quantity,
    0
  );

  // ========================================
  // TỔNG TIỀN SẢN PHẨM
  // ========================================

  const totalPrice = items.reduce(
    (total, item) =>
      total + item.price * item.quantity,
    0
  );

  // ========================================
  // TỔNG GIÁ GỐC
  // ========================================

  const originalPrice = items.reduce(
    (total, item) =>
      total +
      Math.max(
        item.price,
        item.oldPrice || item.price
      ) * item.quantity,
    0
  );

  // ========================================
  // TIẾT KIỆM TỪ GIÁ SẢN PHẨM
  // ========================================

  const totalSaving = Math.max(
    0,
    originalPrice - totalPrice
  );

  // ========================================
  // GIẢM GIÁ VOUCHER
  // ========================================

  const validDiscount = Math.min(
    totalPrice,
    Math.max(
      0,
      Number.isFinite(Number(discount))
        ? Number(discount)
        : 0
    )
  );

  // ========================================
  // PHÍ VẬN CHUYỂN GIẢ LẬP
  // ========================================

  const shippingFee = 0;

  // ========================================
  // TỔNG TIỀN THANH TOÁN CUỐI CÙNG
  // ========================================

  const finalPrice = Math.max(
    0,
    totalPrice - validDiscount + shippingFee
  );

  // ========================================
  // TỔNG TIỀN TIẾT KIỆM
  // ========================================

  const finalSaving =
    totalSaving + validDiscount;

  const savingPercent =
    originalPrice > 0
      ? Math.round(
          finalSaving / originalPrice * 100
        )
      : 0;

  const isEmpty = totalQuantity === 0;

  // ========================================
  // HIỆU ỨNG ANIMATED
  // ========================================

  const scale = useRef(
    new Animated.Value(1)
  ).current;

  const handlePressIn = () => {

    Animated.spring(scale, {
      toValue: 0.96,
      useNativeDriver: true,
    }).start();

  };

  const handlePressOut = () => {

    Animated.spring(scale, {
      toValue: 1,
      friction: 4,
      useNativeDriver: true,
    }).start();

  };

  const handleCheckout = () => {

    if (isEmpty) {
      return;
    }

    onCheckout?.();

  };

  // ========================================
  // GIAO DIỆN
  // ========================================

  return (

    <View style={styles.container}>

      {/* THANH TRANG TRÍ */}

      <LinearGradient
        colors={[
          '#FF9500',
          '#FF6500',
          '#FF4500',
        ]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.topLine}
      />

      {/* TIÊU ĐỀ */}

      <View style={styles.header}>

        <View style={styles.headerIcon}>

          <Ionicons
            name="receipt-outline"
            size={26}
            color="#FF6500"
          />

        </View>

        <View style={styles.headerContent}>

          <Text style={styles.subtitle}>
            ORDER SYSTEM / 02
          </Text>

          <Text style={styles.title}>
            Tổng đơn hàng
          </Text>

        </View>

        <Ionicons
          name="shield-checkmark-outline"
          size={25}
          color="#22C55E"
        />

      </View>

      <View style={styles.divider} />

      {/* SỐ LOẠI SẢN PHẨM */}

      <View style={styles.infoRow}>

        <Text style={styles.label}>
          Loại sản phẩm
        </Text>

        <Text style={styles.value}>
          {items.length} loại
        </Text>

      </View>

      {/* TỔNG SỐ LƯỢNG */}

      <View style={styles.infoRow}>

        <Text style={styles.label}>
          Tổng số lượng
        </Text>

        <Text style={styles.value}>
          {totalQuantity} sản phẩm
        </Text>

      </View>

      {/* TỔNG GIÁ GỐC */}

      <View style={styles.infoRow}>

        <Text style={styles.label}>
          Tổng giá gốc
        </Text>

        <Text style={styles.originalValue}>
          {formatMoney(originalPrice)}
        </Text>

      </View>

      {/* TẠM TÍNH */}

      <View style={styles.infoRow}>

        <Text style={styles.label}>
          Tạm tính
        </Text>

        <Text style={styles.value}>
          {formatMoney(totalPrice)}
        </Text>

      </View>

      {/* TIẾT KIỆM TỪ GIÁ SẢN PHẨM */}

      <View style={styles.infoRow}>

        <Text style={styles.label}>
          Ưu đãi sản phẩm
        </Text>

        <Text style={styles.discountValue}>
          -{formatMoney(totalSaving)}
        </Text>

      </View>

      {/* GIẢM GIÁ VOUCHER */}

      <View style={styles.infoRow}>

        <View style={styles.labelRow}>

          <Ionicons
            name="ticket-outline"
            size={17}
            color="#FF6500"
          />

          <Text style={styles.label}>
            Giảm giá voucher
          </Text>

        </View>

        <Text style={styles.discountValue}>
          -{formatMoney(validDiscount)}
        </Text>

      </View>

      {/* PHÍ VẬN CHUYỂN */}

      <View style={styles.infoRow}>

        <Text style={styles.label}>
          Phí vận chuyển
        </Text>

        <Text style={styles.freeShipping}>
          MIỄN PHÍ
        </Text>

      </View>

      {/* THÔNG BÁO VOUCHER */}

      {validDiscount > 0 && (

        <View style={styles.couponSuccess}>

          <Ionicons
            name="checkmark-circle"
            size={22}
            color="#22C55E"
          />

          <View style={{ flex: 1 }}>

            <Text style={styles.couponTitle}>
              Đã áp dụng mã giảm giá
            </Text>

            <Text style={styles.couponText}>
              Bạn được giảm thêm{' '}
              {formatMoney(validDiscount)}
            </Text>

          </View>

        </View>

      )}

      {/* TỔNG SỐ TIỀN TIẾT KIỆM */}

      <View style={styles.savingBox}>

        <Ionicons
          name="pricetag-outline"
          size={23}
          color="#22C55E"
        />

        <View style={styles.savingContent}>

          <Text style={styles.savingTitle}>
            Tổng tiết kiệm
          </Text>

          <Text style={styles.savingSubtitle}>
            SMART SHOPPING
          </Text>

        </View>

        <View style={styles.savingRight}>

          <Text style={styles.savingValue}>
            {formatMoney(finalSaving)}
          </Text>

          <Text style={styles.savingPercent}>
            Tiết kiệm {savingPercent}%
          </Text>

        </View>

      </View>

      <View style={styles.divider} />

      {/* TỔNG THANH TOÁN */}

      <Text style={styles.totalLabel}>
        TOTAL PAYMENT
      </Text>

      <Text style={styles.totalTitle}>
        Tổng thanh toán
      </Text>

      <Text
        style={styles.totalPrice}
        adjustsFontSizeToFit
        numberOfLines={1}
      >

        {formatMoney(finalPrice)}

      </Text>

      {/* NÚT THANH TOÁN */}

      <Animated.View
        style={{
          transform: [{ scale }],
        }}
      >

        <TouchableOpacity
          activeOpacity={0.9}
          disabled={isEmpty}
          onPress={handleCheckout}
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
          accessibilityRole="button"
          accessibilityState={{
            disabled: isEmpty,
          }}
          style={styles.checkoutWrapper}
        >

          <LinearGradient
            colors={
              isEmpty
                ? ['#45454D', '#303038']
                : ['#FF8500', '#FF4500']
            }
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.checkoutButton}
          >

            <Ionicons
              name={
                isEmpty
                  ? 'cart-outline'
                  : 'card-outline'
              }
              size={25}
              color="#FFFFFF"
            />

            <View style={styles.buttonContent}>

              <Text style={styles.buttonText}>

                {isEmpty
                  ? 'GIỎ HÀNG TRỐNG'
                  : 'THANH TOÁN NGAY'}

              </Text>

              <Text style={styles.buttonSubtitle}>

                {isEmpty
                  ? 'ADD PRODUCTS FIRST'
                  : 'PROCEED TO CHECKOUT'}

              </Text>

            </View>

            {!isEmpty && (

              <Ionicons
                name="arrow-forward"
                size={23}
                color="#FFFFFF"
              />

            )}

          </LinearGradient>

        </TouchableOpacity>

      </Animated.View>

      {/* THÔNG TIN THANH TOÁN */}

      <View style={styles.securityRow}>

        <Ionicons
          name="lock-closed-outline"
          size={14}
          color="#A1A1AA"
        />

        <Text style={styles.securityText}>
          DEMO CHECKOUT
        </Text>

      </View>

      <Text style={styles.note}>
        Thanh toán giả lập dành cho bài thực hành.
        Không thực hiện giao dịch hoặc thu tiền thật.
      </Text>

    </View>

  );

}

// ==========================================
// STYLE - TITAN TECH V2.0
// ==========================================

const styles = StyleSheet.create({

  container: {
    backgroundColor: '#15151B',
    borderWidth: 1,
    borderColor: '#35353D',
    borderRadius: 20,
    padding: 18,
    marginHorizontal: 14,
    marginTop: 18,
    marginBottom: 20,
    overflow: 'hidden',
  },

  topLine: {
    position: 'absolute',
    top: 0,
    left: 30,
    right: 30,
    height: 3,
    borderRadius: 3,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 16,
  },

  headerIcon: {
    width: 50,
    height: 50,
    borderRadius: 13,
    backgroundColor: '#302015',
    borderWidth: 1,
    borderColor: '#FF6500',
    alignItems: 'center',
    justifyContent: 'center',
  },

  headerContent: {
    flex: 1,
  },

  subtitle: {
    color: '#FF6500',
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 1.5,
    marginBottom: 5,
  },

  title: {
    color: '#FFFFFF',
    fontSize: 21,
    fontWeight: '900',
  },

  divider: {
    height: 1,
    backgroundColor: '#303039',
    marginVertical: 15,
  },

  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 9,
    gap: 8,
  },

  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },

  label: {
    color: '#A1A1AA',
    fontSize: 13,
  },

  value: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
    textAlign: 'right',
  },

  originalValue: {
    color: '#71717A',
    fontSize: 13,
    fontWeight: '600',
    textDecorationLine: 'line-through',
  },

  discountValue: {
    color: '#22C55E',
    fontSize: 14,
    fontWeight: '800',
  },

  freeShipping: {
    color: '#22C55E',
    fontSize: 12,
    fontWeight: '900',
  },

  couponSuccess: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#14251C',
    borderWidth: 1,
    borderColor: '#235B36',
    borderRadius: 11,
    padding: 12,
    marginTop: 12,
    gap: 10,
  },

  couponTitle: {
    color: '#22C55E',
    fontSize: 13,
    fontWeight: '800',
  },

  couponText: {
    color: '#D4D4D8',
    fontSize: 11,
    marginTop: 5,
  },

  savingBox: {
    backgroundColor: '#10271C',
    borderWidth: 1,
    borderColor: '#225C3B',
    borderRadius: 12,
    padding: 13,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 15,
  },

  savingContent: {
    flex: 1,
  },

  savingTitle: {
    color: '#4ADE80',
    fontSize: 13,
    fontWeight: '800',
  },

  savingSubtitle: {
    color: '#65A980',
    fontSize: 8,
    letterSpacing: 1,
    marginTop: 4,
  },

  savingRight: {
    alignItems: 'flex-end',
  },

  savingValue: {
    color: '#4ADE80',
    fontSize: 15,
    fontWeight: '900',
  },

  savingPercent: {
    color: '#65A980',
    fontSize: 10,
    fontWeight: '700',
    marginTop: 5,
  },

  totalLabel: {
    color: '#FF6500',
    fontSize: 10,
    letterSpacing: 2,
    fontWeight: '900',
  },

  totalTitle: {
    color: '#A1A1AA',
    fontSize: 14,
    marginTop: 8,
  },

  totalPrice: {
    color: '#FF6500',
    fontSize: 35,
    fontWeight: '900',
    marginTop: 5,
    marginBottom: 22,
  },

  checkoutWrapper: {
    borderRadius: 14,
    overflow: 'hidden',
  },

  checkoutButton: {
    borderRadius: 14,
    minHeight: 65,
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },

  buttonContent: {
    flex: 1,
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '900',
  },

  buttonSubtitle: {
    color: '#FFE1CE',
    fontSize: 8,
    fontWeight: '700',
    letterSpacing: 1,
    marginTop: 4,
  },

  securityRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
    marginTop: 18,
  },

  securityText: {
    color: '#A1A1AA',
    fontSize: 10,
    letterSpacing: 1.5,
    fontWeight: '800',
  },

  note: {
    color: '#71717A',
    fontSize: 10,
    lineHeight: 17,
    textAlign: 'center',
    marginTop: 7,
  },

});
