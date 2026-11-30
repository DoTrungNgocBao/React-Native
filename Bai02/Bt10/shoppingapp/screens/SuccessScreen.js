
// ==========================================
// TITAN TECH V2.0 - SUCCESS SCREEN
// Sinh viên: Đỗ Trung Ngọc Bảo
// MSSV: CD-CNTT18A05
// Lớp: CD-CNTT18A
// ==========================================

import React, {
  useState,
  useEffect,
  useRef,
} from 'react';

import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Animated,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useSelector } from 'react-redux';

import {
  selectLatestOrder,
  formatOrderDate,
} from '../store/orderSlice';

// ==========================================
// ĐỊNH DẠNG TIỀN
// ==========================================

const formatPrice = value =>
  Number(value || 0)
    .toLocaleString('vi-VN') + 'đ';

// ==========================================
// COMPONENT DÒNG THÔNG TIN
// ==========================================

function InfoRow({
  label,
  value,
  highlight = false,
}) {

  return (

    <View style={styles.infoRow}>

      <Text style={styles.infoLabel}>
        {label}
      </Text>

      <Text
        style={[
          styles.infoValue,
          highlight && styles.greenText,
        ]}
      >
        {value}
      </Text>

    </View>

  );

}

// ==========================================
// SẢN PHẨM TRONG HÓA ĐƠN
// ==========================================

function OrderProduct({ item }) {

  const [imageError, setImageError] =
    useState(false);

  return (

    <View style={styles.productRow}>

      <View style={styles.productImageBox}>

        {item.image && !imageError ? (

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
            size={30}
            color={item.color || '#FF6500'}
          />

        )}

      </View>

      <View style={styles.productContent}>

        <Text style={styles.productName}>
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
// SUCCESS SCREEN
// ==========================================

export default function SuccessScreen({

  order,
  onNavigate,
  onHome,
  onOrders,

}) {

  // Lấy đơn hàng mới nhất từ Redux

  const latestOrder = useSelector(
    selectLatestOrder
  );

  const currentOrder =
    order || latestOrder;

  const [expanded, setExpanded] =
    useState(true);

  // ========================================
  // HIỆU ỨNG ANIMATED
  // ========================================

  const iconScale = useRef(
    new Animated.Value(0)
  ).current;

  const fadeAnim = useRef(
    new Animated.Value(0)
  ).current;

  const slideAnim = useRef(
    new Animated.Value(35)
  ).current;

  const buttonScale = useRef(
    new Animated.Value(1)
  ).current;

  useEffect(() => {

    iconScale.setValue(0);

    fadeAnim.setValue(0);

    slideAnim.setValue(35);

    const animation = Animated.sequence([

      Animated.spring(iconScale, {

        toValue: 1,
        friction: 4,
        tension: 65,
        useNativeDriver: true,

      }),

      Animated.parallel([

        Animated.timing(fadeAnim, {

          toValue: 1,
          duration: 450,
          useNativeDriver: true,

        }),

        Animated.spring(slideAnim, {

          toValue: 0,
          friction: 7,
          useNativeDriver: true,

        }),

      ]),

    ]);

    animation.start();

    return () => animation.stop();

  }, [
    currentOrder?.id,
    iconScale,
    fadeAnim,
    slideAnim,
  ]);

  // ========================================
  // ĐIỀU HƯỚNG
  // ========================================

  const handleHome = () => {

    if (onHome) {

      onHome();

    } else {

      onNavigate?.('home');

    }

  };

  const handleOrders = () => {

    if (onOrders) {

      onOrders();

    } else {

      onNavigate?.('orders');

    }

  };

  const animateButton = value => {

    Animated.spring(buttonScale, {

      toValue: value,
      friction: 5,
      useNativeDriver: true,

    }).start();

  };

  // ========================================
  // KIỂM TRA ĐƠN HÀNG
  // ========================================

  if (!currentOrder) {

    return (

      <View style={styles.emptyBox}>

        <Ionicons
          name="receipt-outline"
          size={75}
          color="#FF6500"
        />

        <Text style={styles.emptyTitle}>
          Chưa có đơn hàng
        </Text>

        <Text style={styles.emptyText}>
          Hãy quay lại trang chủ để mua sắm.
        </Text>

        <TouchableOpacity
          style={styles.emptyButton}
          onPress={handleHome}
        >

          <Text style={styles.primaryText}>
            VỀ TRANG CHỦ
          </Text>

        </TouchableOpacity>

      </View>

    );

  }

  const items = currentOrder.items || [];

  const productSavings = items.reduce(
    (total, item) =>
      total +
      Math.max(
        0,
        (item.oldPrice || item.price) -
        item.price
      ) * item.quantity,
    0
  );

  const totalSavings =
    productSavings +
    (currentOrder.discount || 0);

  // ========================================
  // GIAO DIỆN
  // ========================================

  return (

    <View style={styles.container}>

      {/* HEADER */}

      <View style={styles.header}>

        <TouchableOpacity
          style={styles.logoIcon}
          onPress={handleHome}
        >

          <Ionicons
            name="flash"
            size={26}
            color="#FFFFFF"
          />

        </TouchableOpacity>

        <View style={{ flex: 1 }}>

          <Text style={styles.logoText}>
            TITAN{' '}
            <Text style={{ color: '#FF6500' }}>
              TECH
            </Text>
          </Text>

          <Text style={styles.logoSubtitle}>
            ORDER COMPLETED
          </Text>

        </View>

        <Ionicons
          name="shield-checkmark-outline"
          size={28}
          color="#22C55E"
        />

      </View>

      <ScrollView
        style={styles.scroll}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={
          styles.scrollContent
        }
      >

        {/* TIẾN TRÌNH HOÀN THÀNH */}

        <View style={styles.progressRow}>

          {[
            'Giỏ hàng',
            'Thanh toán',
            'Hoàn thành',
          ].map((label, index) => (

            <React.Fragment key={label}>

              <View style={styles.progressItem}>

                <View style={styles.progressCircle}>

                  <Ionicons
                    name="checkmark"
                    size={21}
                    color="#FFFFFF"
                  />

                </View>

                <Text style={styles.progressLabel}>
                  {label}
                </Text>

              </View>

              {index < 2 && (

                <View style={styles.progressLine} />

              )}

            </React.Fragment>

          ))}

        </View>

        {/* HIỆU ỨNG THÀNH CÔNG */}

        <View style={styles.successSection}>

          <Animated.View
            style={[
              styles.outerCircle,
              {
                transform: [
                  { scale: iconScale },
                ],
              },
            ]}
          >

            <View style={styles.middleCircle}>

              <LinearGradient
                colors={[
                  '#4ADE80',
                  '#16A34A',
                ]}
                style={styles.successCircle}
              >

                <Ionicons
                  name="checkmark"
                  size={65}
                  color="#FFFFFF"
                />

              </LinearGradient>

            </View>

          </Animated.View>

          <Animated.View
            style={{
              opacity: fadeAnim,
              transform: [
                { translateY: slideAnim },
              ],
              alignItems: 'center',
            }}
          >

            <Text style={styles.successLabel}>
              ORDER SUCCESSFUL
            </Text>

            <Text style={styles.successTitle}>
              ĐẶT HÀNG THÀNH CÔNG!
            </Text>

            <Text style={styles.successText}>
              Cảm ơn bạn đã lựa chọn
              TITAN TECH.
            </Text>

            <Text style={styles.successDescription}>
              Đơn hàng giả lập của bạn đã được
              lưu vào lịch sử mua hàng.
            </Text>

          </Animated.View>

        </View>

        {/* HÓA ĐƠN */}

        <Animated.View
          style={{
            opacity: fadeAnim,
            transform: [
              { translateY: slideAnim },
            ],
          }}
        >

          <View style={styles.receiptCard}>

            <LinearGradient
              colors={[
                '#FF9500',
                '#FF6500',
                '#FF4500',
              ]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.receiptTopLine}
            />

            <View style={styles.receiptHeader}>

              <Ionicons
                name="receipt-outline"
                size={25}
                color="#FF6500"
              />

              <Text style={styles.receiptTitle}>
                HÓA ĐƠN ĐIỆN TỬ MẪU
              </Text>

            </View>

            <View style={styles.statusBox}>

              <Ionicons
                name="checkmark-circle"
                size={17}
                color="#22C55E"
              />

              <Text style={styles.statusText}>
                ĐÃ HOÀN THÀNH
              </Text>

            </View>

            <View style={styles.divider} />

            {/* MÃ ĐƠN HÀNG */}

            <Text style={styles.orderIdLabel}>
              MÃ ĐƠN HÀNG
            </Text>

            <Text
              style={styles.orderId}
              selectable
            >
              {currentOrder.id}
            </Text>

            <InfoRow
              label="Ngày đặt hàng"
              value={formatOrderDate(
                currentOrder.createdAt
              )}
            />

            <InfoRow
              label="Khách hàng"
              value={
                currentOrder.customer?.name ||
                'Khách hàng mẫu'
              }
            />

            <InfoRow
              label="Số điện thoại mẫu"
              value={
                currentOrder.customer?.phone ||
                'Không có'
              }
            />

            <InfoRow
              label="Địa chỉ mẫu"
              value={
                currentOrder.customer?.address ||
                'Không có'
              }
            />

            {!!currentOrder.note && (

              <InfoRow
                label="Ghi chú"
                value={currentOrder.note}
              />

            )}

            <InfoRow
              label="Phương thức"
              value={currentOrder.method}
            />

            <InfoRow
              label="Trạng thái thanh toán"
              value="Giả lập"
              highlight
            />

            <InfoRow
              label="Tổng số lượng"
              value={
                `${currentOrder.quantity} sản phẩm`
              }
            />

            <View style={styles.divider} />

            {/* CHI TIẾT SẢN PHẨM */}

            <TouchableOpacity
              style={styles.expandHeader}
              onPress={() =>
                setExpanded(value => !value)
              }
            >

              <Ionicons
                name="cube-outline"
                size={22}
                color="#FF6500"
              />

              <Text style={styles.expandTitle}>
                CHI TIẾT SẢN PHẨM
              </Text>

              <Ionicons
                name={
                  expanded
                    ? 'chevron-up'
                    : 'chevron-down'
                }
                size={22}
                color="#FF6500"
              />

            </TouchableOpacity>

            {expanded && (

              <View>

                {items.map(item => (

                  <OrderProduct
                    key={item.id}
                    item={item}
                  />

                ))}

              </View>

            )}

            <View style={styles.divider} />

            {/* TỔNG TIỀN */}

            <InfoRow
              label="Tạm tính"
              value={formatPrice(
                currentOrder.subtotal
              )}
            />

            <InfoRow
              label={
                currentOrder.coupon
                  ? `Voucher ${currentOrder.coupon}`
                  : 'Giảm giá voucher'
              }
              value={
                '-' + formatPrice(
                  currentOrder.discount
                )
              }
              highlight
            />

            <InfoRow
              label="Phí vận chuyển"
              value={
                currentOrder.shippingFee > 0
                  ? formatPrice(
                      currentOrder.shippingFee
                    )
                  : 'Miễn phí'
              }
              highlight
            />

            <View style={styles.divider} />

            <Text style={styles.totalLabel}>
              TỔNG GIÁ TRỊ ĐƠN HÀNG
            </Text>

            <Text
              style={styles.totalPrice}
              numberOfLines={1}
              adjustsFontSizeToFit
            >
              {formatPrice(currentOrder.total)}
            </Text>

            <View style={styles.savingBox}>

              <Ionicons
                name="pricetag-outline"
                size={23}
                color="#22C55E"
              />

              <View style={{ flex: 1 }}>

                <Text style={styles.savingLabel}>
                  Tổng tiết kiệm
                </Text>

                <Text style={styles.savingSubtitle}>
                  SMART SHOPPING
                </Text>

              </View>

              <Text style={styles.savingValue}>
                {formatPrice(totalSavings)}
              </Text>

            </View>

          </View>

          {/* THÔNG TIN ĐƠN HÀNG */}

          <View style={styles.timelineCard}>

            <Text style={styles.timelineTitle}>
              TRẠNG THÁI ĐƠN HÀNG MẪU
            </Text>

            {[
              {
                icon: 'bag-check-outline',
                title: 'Đơn hàng đã được tạo',
                desc: 'Thông tin đơn hàng đã được ghi nhận.',
              },
              {
                icon: 'card-outline',
                title: 'Xác nhận thanh toán giả lập',
                desc: 'Không phát sinh giao dịch thật.',
              },
              {
                icon: 'checkmark-done-outline',
                title: 'Lưu lịch sử thành công',
                desc: 'Bạn có thể xem lại trong ứng dụng.',
              },
            ].map((item, index) => (

              <View
                key={item.title}
                style={styles.timelineRow}
              >

                <View style={styles.timelineLeft}>

                  <View style={styles.timelineIcon}>

                    <Ionicons
                      name={item.icon}
                      size={23}
                      color="#22C55E"
                    />

                  </View>

                  {index < 2 && (

                    <View style={styles.timelineLine} />

                  )}

                </View>

                <View style={styles.timelineContent}>

                  <Text style={styles.timelineItemTitle}>
                    {item.title}
                  </Text>

                  <Text style={styles.timelineText}>
                    {item.desc}
                  </Text>

                </View>

              </View>

            ))}

          </View>

          {/* NÚT XEM LỊCH SỬ */}

          <Animated.View
            style={{
              transform: [
                { scale: buttonScale },
              ],
            }}
          >

            <TouchableOpacity
              style={styles.primaryWrapper}
              onPress={handleOrders}
              onPressIn={() =>
                animateButton(0.96)
              }
              onPressOut={() =>
                animateButton(1)
              }
            >

              <LinearGradient
                colors={[
                  '#FF8500',
                  '#FF4500',
                ]}
                style={styles.primaryButton}
              >

                <Ionicons
                  name="receipt-outline"
                  size={23}
                  color="#FFFFFF"
                />

                <Text style={styles.primaryText}>
                  XEM LỊCH SỬ ĐƠN HÀNG
                </Text>

                <Ionicons
                  name="arrow-forward"
                  size={20}
                  color="#FFFFFF"
                />

              </LinearGradient>

            </TouchableOpacity>

          </Animated.View>

          {/* TIẾP TỤC MUA SẮM */}

          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={handleHome}
          >

            <Ionicons
              name="bag-handle-outline"
              size={23}
              color="#FF6500"
            />

            <Text style={styles.secondaryText}>
              TIẾP TỤC MUA SẮM
            </Text>

          </TouchableOpacity>

          {/* FOOTER */}

          <View style={styles.footer}>

            <Ionicons
              name="flash"
              size={30}
              color="#FF6500"
            />

            <Text style={styles.footerLogo}>
              TITAN TECH
            </Text>

            <Text style={styles.footerSlogan}>
              NEXT LEVEL TECHNOLOGY
            </Text>

            <Text style={styles.footerNote}>
              Ứng dụng phục vụ bài thực hành.
              Không thực hiện giao dịch thật.
            </Text>

            <Text style={styles.studentText}>
              Đỗ Trung Ngọc Bảo
            </Text>

            <Text style={styles.studentText}>
              CD-CNTT18A05 | CD-CNTT18A
            </Text>

          </View>

        </Animated.View>

      </ScrollView>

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

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    gap: 12,
    backgroundColor: '#15151B',
    borderBottomWidth: 1,
    borderBottomColor: '#713000',
  },

  logoIcon: {
    width: 45,
    height: 45,
    borderRadius: 12,
    backgroundColor: '#FF6500',
    alignItems: 'center',
    justifyContent: 'center',
  },

  logoText: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '900',
    letterSpacing: 1,
  },

  logoSubtitle: {
    color: '#A1A1AA',
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1.5,
    marginTop: 5,
  },

  scroll: {
    flex: 1,
  },

  scrollContent: {
    padding: 14,
    paddingBottom: 30,
  },

  progressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 15,
  },

  progressItem: {
    flex: 1,
    alignItems: 'center',
  },

  progressCircle: {
    width: 35,
    height: 35,
    borderRadius: 18,
    backgroundColor: '#22C55E',
    alignItems: 'center',
    justifyContent: 'center',
  },

  progressLabel: {
    color: '#22C55E',
    fontSize: 10,
    fontWeight: '800',
    marginTop: 8,
  },

  progressLine: {
    width: 25,
    height: 2,
    backgroundColor: '#22C55E',
    marginBottom: 17,
  },

  successSection: {
    alignItems: 'center',
    paddingVertical: 25,
    paddingHorizontal: 10,
  },

  outerCircle: {
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: '#10271C',
    borderWidth: 1,
    borderColor: '#225C3B',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 25,
  },

  middleCircle: {
    width: 130,
    height: 130,
    borderRadius: 65,
    backgroundColor: '#16462C',
    alignItems: 'center',
    justifyContent: 'center',
  },

  successCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
  },

  successLabel: {
    color: '#22C55E',
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 2,
  },

  successTitle: {
    color: '#22C55E',
    fontSize: 26,
    fontWeight: '900',
    textAlign: 'center',
    marginTop: 12,
  },

  successText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
    textAlign: 'center',
    marginTop: 14,
  },

  successDescription: {
    color: '#A1A1AA',
    fontSize: 12,
    lineHeight: 20,
    textAlign: 'center',
    marginTop: 8,
  },

  receiptCard: {
    backgroundColor: '#18181D',
    borderWidth: 1,
    borderColor: '#35353D',
    borderRadius: 18,
    padding: 17,
    overflow: 'hidden',
    marginBottom: 18,
  },

  receiptTopLine: {
    position: 'absolute',
    top: 0,
    left: 25,
    right: 25,
    height: 3,
    borderRadius: 3,
  },

  receiptHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 5,
  },

  receiptTitle: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '900',
  },

  statusBox: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: '#14251C',
    borderRadius: 8,
    padding: 8,
    gap: 6,
    marginTop: 14,
  },

  statusText: {
    color: '#22C55E',
    fontSize: 10,
    fontWeight: '900',
  },

  divider: {
    height: 1,
    backgroundColor: '#35353D',
    marginVertical: 17,
  },

  orderIdLabel: {
    color: '#A1A1AA',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1,
  },

  orderId: {
    color: '#FF6500',
    fontSize: 25,
    fontWeight: '900',
    marginTop: 7,
    marginBottom: 12,
  },

  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginVertical: 9,
    gap: 12,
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

  greenText: {
    color: '#22C55E',
  },

  expandHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    paddingVertical: 5,
  },

  expandTitle: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '900',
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
    width: 68,
    height: 68,
    borderRadius: 10,
    backgroundColor: '#24242A',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },

  productImage: {
    width: '100%',
    height: '100%',
  },

  productContent: {
    flex: 1,
  },

  productName: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '800',
  },

  productQuantity: {
    color: '#A1A1AA',
    fontSize: 11,
    marginTop: 6,
  },

  productPrice: {
    color: '#FF6500',
    fontSize: 14,
    fontWeight: '900',
    marginTop: 6,
  },

  totalLabel: {
    color: '#A1A1AA',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1,
  },

  totalPrice: {
    color: '#FF6500',
    fontSize: 35,
    fontWeight: '900',
    marginTop: 8,
  },

  savingBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#10271C',
    borderWidth: 1,
    borderColor: '#225C3B',
    borderRadius: 12,
    padding: 12,
    gap: 9,
    marginTop: 17,
  },

  savingLabel: {
    color: '#4ADE80',
    fontSize: 12,
    fontWeight: '800',
  },

  savingSubtitle: {
    color: '#65A980',
    fontSize: 9,
    marginTop: 5,
  },

  savingValue: {
    color: '#4ADE80',
    fontSize: 15,
    fontWeight: '900',
  },

  timelineCard: {
    backgroundColor: '#18181D',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#303038',
    padding: 16,
    marginBottom: 20,
  },

  timelineTitle: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '900',
    marginBottom: 20,
  },

  timelineRow: {
    flexDirection: 'row',
    gap: 12,
  },

  timelineLeft: {
    alignItems: 'center',
  },

  timelineIcon: {
    width: 43,
    height: 43,
    borderRadius: 22,
    backgroundColor: '#14251C',
    alignItems: 'center',
    justifyContent: 'center',
  },

  timelineLine: {
    width: 2,
    flex: 1,
    minHeight: 20,
    backgroundColor: '#225C3B',
  },

  timelineContent: {
    flex: 1,
    paddingTop: 5,
    paddingBottom: 22,
  },

  timelineItemTitle: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '800',
  },

  timelineText: {
    color: '#A1A1AA',
    fontSize: 11,
    lineHeight: 18,
    marginTop: 6,
  },

  primaryWrapper: {
    borderRadius: 13,
    overflow: 'hidden',
  },

  primaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 18,
    paddingHorizontal: 10,
    gap: 10,
  },

  primaryText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '900',
  },

  secondaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#FF6500',
    borderRadius: 13,
    paddingVertical: 17,
    marginTop: 13,
    gap: 10,
  },

  secondaryText: {
    color: '#FF6500',
    fontSize: 13,
    fontWeight: '900',
  },

  footer: {
    alignItems: 'center',
    paddingVertical: 30,
    paddingHorizontal: 15,
  },

  footerLogo: {
    color: '#FFFFFF',
    fontSize: 23,
    fontWeight: '900',
    letterSpacing: 2,
    marginTop: 8,
  },

  footerSlogan: {
    color: '#FF6500',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.5,
    marginTop: 7,
  },

  footerNote: {
    color: '#A1A1AA',
    fontSize: 11,
    lineHeight: 18,
    textAlign: 'center',
    marginVertical: 18,
  },

  studentText: {
    color: '#71717A',
    fontSize: 11,
    marginTop: 5,
  },

  emptyBox: {
    flex: 1,
    backgroundColor: '#0C0C0E',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 25,
  },

  emptyTitle: {
    color: '#FFFFFF',
    fontSize: 23,
    fontWeight: '900',
    marginTop: 20,
  },

  emptyText: {
    color: '#A1A1AA',
    fontSize: 13,
    textAlign: 'center',
    marginTop: 10,
  },

  emptyButton: {
    backgroundColor: '#FF6500',
    padding: 17,
    borderRadius: 12,
    marginTop: 25,
  },

});
