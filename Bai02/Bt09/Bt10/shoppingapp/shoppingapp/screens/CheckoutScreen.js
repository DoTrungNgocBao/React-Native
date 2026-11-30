
// ==========================================
// TITAN TECH V2.0 - CHECKOUT SCREEN
// Sinh viên: Đỗ Trung Ngọc Bảo
// MSSV: CD-CNTT18A05
// Lớp: CD-CNTT18A
// ==========================================

import React, {
  useState,
  useRef,
} from 'react';

import {
  View,
  Text,
  TextInput,
  Image,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Animated,
  Modal,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

import {
  useSelector,
  useDispatch,
} from 'react-redux';

// IMPORT REDUX

import {
  selectCartItems,
  selectTotalQuantity,
  selectTotalPrice,
  selectTotalSavings,
  clearCart,
} from '../store/cartSlice';

import {
  addOrder,
} from '../store/orderSlice';

import {
  applyCoupon,
} from '../components/data';

// ==========================================
// ĐỊNH DẠNG TIỀN
// ==========================================

const formatPrice = value =>
  Number(value || 0)
    .toLocaleString('vi-VN') + 'đ';

// ==========================================
// PHƯƠNG THỨC THANH TOÁN GIẢ LẬP
// ==========================================

const PAYMENT_METHODS = [
  {
    id: 'cod',
    name: 'Thanh toán khi nhận hàng',
    description: 'COD - Giả lập',
    icon: 'cash-outline',
    color: '#22C55E',
  },
  {
    id: 'bank',
    name: 'Chuyển khoản ngân hàng',
    description: 'Bank Transfer - Giả lập',
    icon: 'business-outline',
    color: '#38BDF8',
  },
  {
    id: 'momo',
    name: 'Ví điện tử MoMo',
    description: 'MoMo - Giả lập',
    icon: 'wallet-outline',
    color: '#EC4899',
  },
  {
    id: 'zalopay',
    name: 'Ví điện tử ZaloPay',
    description: 'ZaloPay - Giả lập',
    icon: 'card-outline',
    color: '#3B82F6',
  },
];

// ==========================================
// COMPONENT TIÊU ĐỀ
// ==========================================

function SectionTitle({ icon, title }) {

  return (
    <View style={styles.sectionHeader}>

      <Ionicons
        name={icon}
        size={23}
        color="#FF6500"
      />

      <Text style={styles.sectionTitle}>
        {title}
      </Text>

    </View>
  );

}

// ==========================================
// COMPONENT Ô NHẬP LIỆU
// ==========================================

function InputField({
  label,
  icon,
  value,
  onChangeText,
  placeholder,
  keyboardType = 'default',
  multiline = false,
  error,
}) {

  return (

    <View style={styles.field}>

      <Text style={styles.fieldLabel}>
        {label}
      </Text>

      <View
        style={[
          styles.inputWrapper,
          multiline && styles.multilineWrapper,
          error && styles.inputError,
        ]}
      >

        <Ionicons
          name={icon}
          size={20}
          color="#FF6500"
        />

        <TextInput
          style={[
            styles.input,
            multiline && styles.multilineInput,
          ]}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor="#71717A"
          keyboardType={keyboardType}
          multiline={multiline}
        />

      </View>

      {!!error && (
        <Text style={styles.errorText}>
          {error}
        </Text>
      )}

    </View>

  );

}

// ==========================================
// SẢN PHẨM TRONG ĐƠN HÀNG
// ==========================================

function CheckoutProduct({ item }) {

  const [imageError, setImageError] =
    useState(false);

  return (

    <View style={styles.productRow}>

      <View style={styles.productImageBox}>

        {!imageError && item.image ? (

          <Image
            source={{ uri: item.image }}
            style={styles.productImage}
            resizeMode="contain"
            onError={() =>
              setImageError(true)
            }
          />

        ) : (

          <Ionicons
            name={item.icon || 'cube-outline'}
            size={32}
            color={item.color || '#FF6500'}
          />

        )}

      </View>

      <View style={styles.productInfo}>

        <Text
          style={styles.productName}
          numberOfLines={2}
        >
          {item.name}
        </Text>

        <Text style={styles.productQuantity}>
          Số lượng: {item.quantity}
        </Text>

        <Text style={styles.productPrice}>
          {formatPrice(
            item.price * item.quantity
          )}
        </Text>

      </View>

    </View>

  );

}

// ==========================================
// CHECKOUT SCREEN
// ==========================================

export default function CheckoutScreen({

  onNavigate,
  onBack,
  onSuccess,
  checkoutData = {},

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

  const productSavings = useSelector(
    selectTotalSavings
  );

  // ========================================
  // THÔNG TIN KHÁCH HÀNG MẪU
  // ========================================

  const [customerName, setCustomerName] =
    useState('Khách hàng mẫu');

  const [phone, setPhone] =
    useState('0900000000');

  const [address, setAddress] =
    useState('Địa chỉ giao hàng mẫu');

  const [note, setNote] =
    useState('');

  const [method, setMethod] =
    useState('cod');

  const [errors, setErrors] =
    useState({});

  const [showConfirm, setShowConfirm] =
    useState(false);

  const [processing, setProcessing] =
    useState(false);

  const submitting = useRef(false);

  const buttonScale = useRef(
    new Animated.Value(1)
  ).current;

  // ========================================
  // TÍNH LẠI MÃ GIẢM GIÁ
  // ========================================

  const coupon = checkoutData?.coupon || '';

  const couponResult = coupon
    ? applyCoupon(coupon, subtotal)
    : null;

  const discount = couponResult?.success
    ? Math.min(
        subtotal,
        Math.max(0, couponResult.discount)
      )
    : 0;

  const shippingFee = 0;

  const finalTotal = Math.max(
    0,
    subtotal - discount + shippingFee
  );

  const totalSavings =
    productSavings + discount;

  const selectedMethod =
    PAYMENT_METHODS.find(
      item => item.id === method
    ) || PAYMENT_METHODS[0];

  // ========================================
  // QUAY LẠI GIỎ HÀNG
  // ========================================

  const handleBack = () => {

    if (processing) {
      return;
    }

    if (onBack) {

      onBack();

    } else {

      onNavigate?.('cart');

    }

  };

  // ========================================
  // KIỂM TRA DỮ LIỆU
  // ========================================

  const validateForm = () => {

    const newErrors = {};

    if (customerName.trim().length < 2) {

      newErrors.name =
        'Vui lòng nhập tên người nhận mẫu.';

    }

    if (!/^\d{10}$/.test(phone.trim())) {

      newErrors.phone =
        'Số điện thoại mẫu phải có 10 chữ số.';

    }

    if (address.trim().length < 5) {

      newErrors.address =
        'Vui lòng nhập địa chỉ giao hàng mẫu.';

    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;

  };

  // ========================================
  // MỞ XÁC NHẬN ĐƠN HÀNG
  // ========================================

  const handleConfirm = () => {

    if (
      items.length === 0 ||
      processing ||
      submitting.current
    ) {
      return;
    }

    if (!validateForm()) {
      return;
    }

    setShowConfirm(true);

  };

  // ========================================
  // LƯU ĐƠN HÀNG VÀO REDUX
  // ========================================

  const handlePlaceOrder = () => {

    if (
      submitting.current ||
      items.length === 0
    ) {
      return;
    }

    if (!validateForm()) {

      setShowConfirm(false);

      return;

    }

    submitting.current = true;

    setProcessing(true);

    setShowConfirm(false);

    try {

      // Tạo đơn hàng trước khi xóa giỏ

      const orderAction = addOrder({

        items: items.map(
          item => ({ ...item })
        ),

        customer: {
          name: customerName.trim(),
          phone: phone.trim(),
          address: address.trim(),
        },

        method: selectedMethod.description,

        coupon: couponResult?.success
          ? coupon
          : '',

        discount,

        note: note.trim(),

      });

      // Lưu đơn hàng

      dispatch(orderAction);

      // Lấy thông tin đơn hàng vừa tạo

      const completedOrder =
        orderAction.payload;

      // Xóa giỏ hàng sau khi lưu thành công

      dispatch(clearCart());

      // Chuyển màn hình thành công

      if (onSuccess) {

        onSuccess(completedOrder);

      } else {

        onNavigate?.(
          'success',
          completedOrder
        );

      }

    } catch (error) {

      submitting.current = false;

      setProcessing(false);

      setErrors({
        submit: 'Không thể tạo đơn hàng. Vui lòng thử lại.',
      });

    }

  };

  // ========================================
  // HIỆU ỨNG NÚT
  // ========================================

  const animateButton = value => {

    Animated.spring(buttonScale, {
      toValue: value,
      friction: 5,
      useNativeDriver: true,
    }).start();

  };

  // ========================================
  // GIAO DIỆN
  // ========================================

  return (

    <KeyboardAvoidingView
      style={styles.container}
      behavior={
        Platform.OS === 'ios'
          ? 'padding'
          : undefined
      }
    >

      {/* HEADER */}

      <View style={styles.header}>

        <TouchableOpacity
          style={styles.backButton}
          onPress={handleBack}
        >

          <Ionicons
            name="arrow-back"
            size={24}
            color="#FF6500"
          />

        </TouchableOpacity>

        <View style={{ flex: 1 }}>

          <Text style={styles.headerTitle}>
            THANH TOÁN
          </Text>

          <Text style={styles.headerSubtitle}>
            TITAN TECH CHECKOUT
          </Text>

        </View>

        <Ionicons
          name="shield-checkmark-outline"
          size={28}
          color="#22C55E"
        />

      </View>

      {/* THANH TIẾN TRÌNH */}

      <View style={styles.progressRow}>

        {[
          'Giỏ hàng',
          'Thanh toán',
          'Hoàn thành',
        ].map((label, index) => (

          <React.Fragment key={label}>

            <View style={styles.progressItem}>

              <View
                style={[
                  styles.progressCircle,
                  index < 2 &&
                    styles.activeCircle,
                ]}
              >

                {index === 0 ? (

                  <Ionicons
                    name="checkmark"
                    size={20}
                    color="#FFFFFF"
                  />

                ) : (

                  <Text style={styles.progressNumber}>
                    {index + 1}
                  </Text>

                )}

              </View>

              <Text
                style={[
                  styles.progressLabel,
                  index === 1 &&
                    styles.activeLabel,
                ]}
              >
                {label}
              </Text>

            </View>

            {index < 2 && (

              <View
                style={[
                  styles.progressLine,
                  index === 0 &&
                    styles.activeLine,
                ]}
              />

            )}

          </React.Fragment>

        ))}

      </View>

      {/* NỘI DUNG */}

      {items.length > 0 ? (

        <>

          <ScrollView
            style={styles.scroll}
            contentContainerStyle={
              styles.scrollContent
            }
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >

            {/* THÔNG BÁO DEMO */}

            <View style={styles.demoBox}>

              <Ionicons
                name="information-circle-outline"
                size={24}
                color="#38BDF8"
              />

              <Text style={styles.demoText}>
                Đây là ứng dụng thực hành.
                Hãy sử dụng thông tin mẫu,
                không nhập thông tin ngân hàng
                hoặc thông tin cá nhân thật.
              </Text>

            </View>

            {/* THÔNG TIN GIAO HÀNG */}

            <View style={styles.card}>

              <SectionTitle
                icon="location-outline"
                title="THÔNG TIN GIAO HÀNG"
              />

              <InputField
                label="Họ và tên người nhận"
                icon="person-outline"
                value={customerName}
                onChangeText={setCustomerName}
                placeholder="Nhập tên mẫu"
                error={errors.name}
              />

              <InputField
                label="Số điện thoại mẫu"
                icon="call-outline"
                value={phone}
                onChangeText={setPhone}
                placeholder="0900000000"
                keyboardType="phone-pad"
                error={errors.phone}
              />

              <InputField
                label="Địa chỉ giao hàng mẫu"
                icon="location-outline"
                value={address}
                onChangeText={setAddress}
                placeholder="Nhập địa chỉ mẫu"
                multiline
                error={errors.address}
              />

              <InputField
                label="Ghi chú (không bắt buộc)"
                icon="document-text-outline"
                value={note}
                onChangeText={setNote}
                placeholder="Ghi chú cho đơn hàng"
                multiline
              />

            </View>

            {/* DANH SÁCH SẢN PHẨM */}

            <View style={styles.card}>

              <SectionTitle
                icon="cube-outline"
                title="SẢN PHẨM ĐẶT MUA"
              />

              <Text style={styles.sectionSubtitle}>
                {totalQuantity} sản phẩm
              </Text>

              {items.map(item => (

                <CheckoutProduct
                  key={item.id}
                  item={item}
                />

              ))}

            </View>

            {/* VẬN CHUYỂN */}

            <View style={styles.card}>

              <SectionTitle
                icon="car-outline"
                title="VẬN CHUYỂN"
              />

              <View style={styles.shippingRow}>

                <View style={styles.shippingIcon}>

                  <Ionicons
                    name="car-outline"
                    size={28}
                    color="#22C55E"
                  />

                </View>

                <View style={{ flex: 1 }}>

                  <Text style={styles.shippingTitle}>
                    Giao hàng tiêu chuẩn
                  </Text>

                  <Text style={styles.shippingText}>
                    Giao hàng giả lập
                  </Text>

                </View>

                <Text style={styles.greenText}>
                  0đ
                </Text>

              </View>

            </View>

            {/* PHƯƠNG THỨC THANH TOÁN */}

            <View style={styles.card}>

              <SectionTitle
                icon="card-outline"
                title="PHƯƠNG THỨC THANH TOÁN"
              />

              {PAYMENT_METHODS.map(item => (

                <TouchableOpacity
                  key={item.id}
                  activeOpacity={0.8}
                  onPress={() =>
                    setMethod(item.id)
                  }
                  style={[
                    styles.paymentItem,
                    method === item.id &&
                      styles.paymentSelected,
                  ]}
                >

                  <View style={styles.paymentIcon}>

                    <Ionicons
                      name={item.icon}
                      size={26}
                      color={item.color}
                    />

                  </View>

                  <View style={{ flex: 1 }}>

                    <Text style={styles.paymentName}>
                      {item.name}
                    </Text>

                    <Text style={styles.paymentDesc}>
                      {item.description}
                    </Text>

                  </View>

                  <Ionicons
                    name={
                      method === item.id
                        ? 'radio-button-on'
                        : 'radio-button-off'
                    }
                    size={23}
                    color={
                      method === item.id
                        ? '#FF6500'
                        : '#71717A'
                    }
                  />

                </TouchableOpacity>

              ))}

              <Text style={styles.paymentNote}>
                Tất cả phương thức thanh toán
                đều là giả lập, không yêu cầu
                tài khoản hoặc chuyển tiền thật.
              </Text>

            </View>

            {/* CHI TIẾT THANH TOÁN */}

            <View style={styles.card}>

              <SectionTitle
                icon="receipt-outline"
                title="CHI TIẾT THANH TOÁN"
              />

              <View style={styles.infoRow}>

                <Text style={styles.label}>
                  Tổng số lượng
                </Text>

                <Text style={styles.value}>
                  {totalQuantity}
                </Text>

              </View>

              <View style={styles.infoRow}>

                <Text style={styles.label}>
                  Tạm tính
                </Text>

                <Text style={styles.value}>
                  {formatPrice(subtotal)}
                </Text>

              </View>

              <View style={styles.infoRow}>

                <Text style={styles.label}>
                  Phí vận chuyển
                </Text>

                <Text style={styles.greenText}>
                  Miễn phí
                </Text>

              </View>

              <View style={styles.infoRow}>

                <Text style={styles.label}>
                  Giảm giá voucher
                </Text>

                <Text style={styles.greenText}>
                  -{formatPrice(discount)}
                </Text>

              </View>

              {couponResult?.success && (

                <View style={styles.couponBox}>

                  <Ionicons
                    name="ticket-outline"
                    size={22}
                    color="#22C55E"
                  />

                  <View style={{ flex: 1 }}>

                    <Text style={styles.couponTitle}>
                      {coupon}
                    </Text>

                    <Text style={styles.couponText}>
                      Đã áp dụng mã giảm giá
                    </Text>

                  </View>

                  <Ionicons
                    name="checkmark-circle"
                    size={23}
                    color="#22C55E"
                  />

                </View>

              )}

              {!!coupon &&
                !couponResult?.success && (

                <Text style={styles.errorText}>
                  Mã giảm giá không còn hợp lệ.
                </Text>

              )}

              <View style={styles.divider} />

              <Text style={styles.totalLabel}>
                TỔNG THANH TOÁN
              </Text>

              <Text style={styles.totalPrice}>
                {formatPrice(finalTotal)}
              </Text>

              <Text style={styles.savingText}>
                Tổng tiết kiệm:{' '}
                {formatPrice(totalSavings)}
              </Text>

            </View>

            {!!errors.submit && (

              <Text style={styles.submitError}>
                {errors.submit}
              </Text>

            )}

          </ScrollView>

          {/* THANH THANH TOÁN CỐ ĐỊNH */}

          <View style={styles.bottomBar}>

            <View style={styles.bottomInfo}>

              <Text style={styles.bottomLabel}>
                Tổng thanh toán
              </Text>

              <Text
                style={styles.bottomTotal}
                numberOfLines={1}
                adjustsFontSizeToFit
              >
                {formatPrice(finalTotal)}
              </Text>

            </View>

            <Animated.View
              style={{
                transform: [
                  { scale: buttonScale },
                ],
              }}
            >

              <TouchableOpacity
                disabled={processing}
                onPress={handleConfirm}
                onPressIn={() =>
                  animateButton(0.95)
                }
                onPressOut={() =>
                  animateButton(1)
                }
                style={styles.orderWrapper}
              >

                <LinearGradient
                  colors={[
                    '#FF8500',
                    '#FF4500',
                  ]}
                  style={styles.orderButton}
                >

                  <Text style={styles.orderText}>
                    {processing
                      ? 'ĐANG XỬ LÝ'
                      : 'ĐẶT HÀNG'}
                  </Text>

                  <Ionicons
                    name="arrow-forward"
                    size={20}
                    color="#FFFFFF"
                  />

                </LinearGradient>

              </TouchableOpacity>

            </Animated.View>

          </View>

        </>

      ) : (

        /* GIỎ HÀNG TRỐNG */

        <View style={styles.emptyBox}>

          <Ionicons
            name="cart-outline"
            size={75}
            color="#FF6500"
          />

          <Text style={styles.emptyTitle}>
            Không có sản phẩm thanh toán
          </Text>

          <TouchableOpacity
            style={styles.emptyButton}
            onPress={handleBack}
          >

            <Text style={styles.orderText}>
              QUAY LẠI GIỎ HÀNG
            </Text>

          </TouchableOpacity>

        </View>

      )}

      {/* MODAL XÁC NHẬN ĐƠN HÀNG */}

      <Modal
        visible={showConfirm}
        transparent
        animationType="fade"
        onRequestClose={() =>
          setShowConfirm(false)
        }
      >

        <View style={styles.modalOverlay}>

          <View style={styles.modalCard}>

            <View style={styles.modalIcon}>

              <Ionicons
                name="bag-check-outline"
                size={38}
                color="#FF6500"
              />

            </View>

            <Text style={styles.modalTitle}>
              Xác nhận đặt hàng
            </Text>

            <Text style={styles.modalText}>
              Bạn sẽ tạo đơn hàng giả lập
              gồm {totalQuantity} sản phẩm.
            </Text>

            <Text style={styles.modalTotal}>
              {formatPrice(finalTotal)}
            </Text>

            <Text style={styles.modalText}>
              {selectedMethod.description}
            </Text>

            <Text style={styles.modalNote}>
              Không phát sinh giao dịch thật.
            </Text>

            <View style={styles.modalActions}>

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
                style={styles.confirmButton}
                onPress={handlePlaceOrder}
              >

                <Text style={styles.actionText}>
                  Xác nhận
                </Text>

              </TouchableOpacity>

            </View>

          </View>

        </View>

      </Modal>

    </KeyboardAvoidingView>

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

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#15151B',
    borderBottomWidth: 1,
    borderBottomColor: '#713000',
    padding: 15,
    gap: 12,
  },

  backButton: {
    width: 43,
    height: 43,
    borderRadius: 12,
    backgroundColor: '#352015',
    alignItems: 'center',
    justifyContent: 'center',
  },

  headerTitle: {
    color: '#FFFFFF',
    fontSize: 21,
    fontWeight: '900',
  },

  headerSubtitle: {
    color: '#FF6500',
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1.3,
    marginTop: 5,
  },

  progressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },

  progressItem: {
    flex: 1,
    alignItems: 'center',
  },

  progressCircle: {
    width: 35,
    height: 35,
    borderRadius: 18,
    backgroundColor: '#303038',
    alignItems: 'center',
    justifyContent: 'center',
  },

  activeCircle: {
    backgroundColor: '#FF6500',
  },

  progressNumber: {
    color: '#FFFFFF',
    fontWeight: '900',
  },

  progressLabel: {
    color: '#A1A1AA',
    fontSize: 10,
    marginTop: 7,
  },

  activeLabel: {
    color: '#FF6500',
    fontWeight: '800',
  },

  progressLine: {
    width: 24,
    height: 2,
    backgroundColor: '#303038',
    marginBottom: 16,
  },

  activeLine: {
    backgroundColor: '#FF6500',
  },

  scroll: {
    flex: 1,
  },

  scrollContent: {
    padding: 14,
    paddingBottom: 25,
  },

  demoBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#142333',
    borderRadius: 12,
    padding: 13,
    gap: 10,
    marginBottom: 15,
  },

  demoText: {
    flex: 1,
    color: '#BAE6FD',
    fontSize: 11,
    lineHeight: 18,
  },

  card: {
    backgroundColor: '#18181D',
    borderWidth: 1,
    borderColor: '#303038',
    borderRadius: 16,
    padding: 15,
    marginBottom: 15,
  },

  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    marginBottom: 17,
  },

  sectionTitle: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '900',
  },

  sectionSubtitle: {
    color: '#A1A1AA',
    fontSize: 12,
    marginBottom: 10,
  },

  field: {
    marginBottom: 15,
  },

  fieldLabel: {
    color: '#D4D4D8',
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 8,
  },

  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#35353D',
    borderRadius: 10,
    backgroundColor: '#24242A',
    paddingHorizontal: 12,
    minHeight: 48,
    gap: 10,
  },

  input: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 13,
    paddingVertical: 12,
  },

  multilineWrapper: {
    alignItems: 'flex-start',
    paddingTop: 10,
  },

  multilineInput: {
    minHeight: 65,
    textAlignVertical: 'top',
    paddingTop: 0,
  },

  inputError: {
    borderColor: '#EF4444',
  },

  errorText: {
    color: '#EF4444',
    fontSize: 11,
    marginTop: 7,
  },

  productRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 13,
    borderBottomWidth: 1,
    borderBottomColor: '#303038',
  },

  productImageBox: {
    width: 75,
    height: 75,
    borderRadius: 12,
    backgroundColor: '#24242A',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },

  productImage: {
    width: '100%',
    height: '100%',
  },

  productInfo: {
    flex: 1,
  },

  productName: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
  },

  productQuantity: {
    color: '#A1A1AA',
    fontSize: 11,
    marginTop: 6,
  },

  productPrice: {
    color: '#FF6500',
    fontSize: 15,
    fontWeight: '900',
    marginTop: 7,
  },

  shippingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#14251C',
    borderRadius: 11,
    padding: 12,
    gap: 10,
  },

  shippingIcon: {
    width: 44,
    height: 44,
    borderRadius: 10,
    backgroundColor: '#203D2B',
    alignItems: 'center',
    justifyContent: 'center',
  },

  shippingTitle: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '800',
  },

  shippingText: {
    color: '#A1A1AA',
    fontSize: 11,
    marginTop: 6,
  },

  paymentItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#24242A',
    borderWidth: 1,
    borderColor: '#35353D',
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
    gap: 10,
  },

  paymentSelected: {
    backgroundColor: '#352015',
    borderColor: '#FF6500',
  },

  paymentIcon: {
    width: 42,
    height: 42,
    borderRadius: 10,
    backgroundColor: '#15151B',
    alignItems: 'center',
    justifyContent: 'center',
  },

  paymentName: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '800',
  },

  paymentDesc: {
    color: '#A1A1AA',
    fontSize: 10,
    marginTop: 6,
  },

  paymentNote: {
    color: '#A1A1AA',
    fontSize: 11,
    lineHeight: 18,
    marginTop: 7,
  },

  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 10,
    gap: 10,
  },

  label: {
    color: '#A1A1AA',
    fontSize: 13,
  },

  value: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
  },

  greenText: {
    color: '#22C55E',
    fontSize: 13,
    fontWeight: '800',
  },

  couponBox: {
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
    fontSize: 14,
    fontWeight: '900',
  },

  couponText: {
    color: '#A1A1AA',
    fontSize: 11,
    marginTop: 5,
  },

  divider: {
    height: 1,
    backgroundColor: '#35353D',
    marginVertical: 18,
  },

  totalLabel: {
    color: '#A1A1AA',
    fontSize: 12,
    fontWeight: '800',
  },

  totalPrice: {
    color: '#FF6500',
    fontSize: 32,
    fontWeight: '900',
    marginTop: 8,
  },

  savingText: {
    color: '#22C55E',
    fontSize: 12,
    marginTop: 9,
  },

  bottomBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#18181D',
    borderTopWidth: 1,
    borderTopColor: '#35353D',
    padding: 14,
    gap: 12,
  },

  bottomInfo: {
    flex: 1,
  },

  bottomLabel: {
    color: '#A1A1AA',
    fontSize: 11,
  },

  bottomTotal: {
    color: '#FF6500',
    fontSize: 23,
    fontWeight: '900',
    marginTop: 6,
  },

  orderWrapper: {
    borderRadius: 12,
    overflow: 'hidden',
  },

  orderButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 19,
    paddingVertical: 17,
    gap: 9,
  },

  orderText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '900',
  },

  submitError: {
    color: '#EF4444',
    textAlign: 'center',
    fontSize: 12,
    marginBottom: 15,
  },

  emptyBox: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 25,
  },

  emptyTitle: {
    color: '#FFFFFF',
    fontSize: 19,
    fontWeight: '900',
    textAlign: 'center',
    marginTop: 20,
  },

  emptyButton: {
    backgroundColor: '#FF6500',
    padding: 16,
    borderRadius: 12,
    marginTop: 20,
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.8)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 25,
  },

  modalCard: {
    width: '100%',
    maxWidth: 400,
    backgroundColor: '#18181D',
    borderRadius: 22,
    borderWidth: 1,
    borderColor: '#713000',
    padding: 24,
    alignItems: 'center',
  },

  modalIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#352015',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },

  modalTitle: {
    color: '#FFFFFF',
    fontSize: 21,
    fontWeight: '900',
    textAlign: 'center',
  },

  modalText: {
    color: '#A1A1AA',
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 21,
    marginTop: 12,
  },

  modalTotal: {
    color: '#FF6500',
    fontSize: 29,
    fontWeight: '900',
    marginTop: 15,
  },

  modalNote: {
    color: '#71717A',
    fontSize: 11,
    marginTop: 12,
  },

  modalActions: {
    flexDirection: 'row',
    width: '100%',
    gap: 10,
    marginTop: 23,
  },

  cancelButton: {
    flex: 1,
    backgroundColor: '#303038',
    borderRadius: 11,
    paddingVertical: 15,
    alignItems: 'center',
  },

  confirmButton: {
    flex: 1,
    backgroundColor: '#FF6500',
    borderRadius: 11,
    paddingVertical: 15,
    alignItems: 'center',
  },

  actionText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '900',
  },

});
