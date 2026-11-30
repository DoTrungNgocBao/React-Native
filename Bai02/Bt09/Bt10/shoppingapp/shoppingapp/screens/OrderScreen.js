
// ==========================================
// TITAN TECH V2.0 - ORDER SCREEN
// Sinh viên: Đỗ Trung Ngọc Bảo
// MSSV: CD-CNTT18A05
// Lớp: CD-CNTT18A
// ==========================================

import React, {
  useState,
  useMemo,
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
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

import {
  useSelector,
  useDispatch,
} from 'react-redux';

import {
  selectOrders,
  selectOrderCount,
  selectCompletedOrders,
  selectTotalPurchased,
  selectTotalSpent,
  removeOrder,
  clearOrders,
  formatOrderDate,
} from '../store/orderSlice';

// ==========================================
// ĐỊNH DẠNG TIỀN
// ==========================================

const formatPrice = value =>
  Number(value || 0)
    .toLocaleString('vi-VN') + 'đ';

// ==========================================
// THẺ THỐNG KÊ
// ==========================================

function StatCard({ icon, value, label }) {

  return (
    <View style={styles.statCard}>

      <Ionicons
        name={icon}
        size={25}
        color="#FF6500"
      />

      <Text style={styles.statValue}>
        {value}
      </Text>

      <Text style={styles.statLabel}>
        {label}
      </Text>

    </View>
  );

}

// ==========================================
// DÒNG THÔNG TIN
// ==========================================

function InfoRow({
  label,
  value,
  green = false,
}) {

  return (
    <View style={styles.infoRow}>

      <Text style={styles.infoLabel}>
        {label}
      </Text>

      <Text
        style={[
          styles.infoValue,
          green && styles.greenText,
        ]}
      >
        {value}
      </Text>

    </View>
  );

}

// ==========================================
// SẢN PHẨM TRONG ĐƠN HÀNG
// ==========================================

function OrderProduct({ item }) {

  const [imageError, setImageError] =
    useState(false);

  return (

    <View style={styles.productRow}>

      <View style={styles.imageBox}>

        {item.image && !imageError ? (

          <Image
            source={{ uri: item.image }}
            style={styles.productImage}
            resizeMode="contain"
            onError={() => setImageError(true)}
          />

        ) : (

          <Ionicons
            name={item.icon || 'cube-outline'}
            size={30}
            color={item.color || '#FF6500'}
          />

        )}

      </View>

      <View style={styles.productInfo}>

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
// THẺ ĐƠN HÀNG
// ==========================================

function OrderCard({ order, onDelete }) {

  const [expanded, setExpanded] =
    useState(false);

  const scale = useRef(
    new Animated.Value(1)
  ).current;

  const items = order.items || [];

  const handleExpand = () => {

    setExpanded(value => !value);

    Animated.sequence([

      Animated.timing(scale, {
        toValue: 0.98,
        duration: 100,
        useNativeDriver: true,
      }),

      Animated.spring(scale, {
        toValue: 1,
        friction: 5,
        useNativeDriver: true,
      }),

    ]).start();

  };

  return (

    <Animated.View
      style={[
        styles.orderCard,
        {
          transform: [{ scale }],
        },
      ]}
    >

      {/* TIÊU ĐỀ ĐƠN HÀNG */}

      <View style={styles.orderHeader}>

        <View style={styles.orderIcon}>

          <Ionicons
            name="bag-check-outline"
            size={26}
            color="#FF6500"
          />

        </View>

        <View style={{ flex: 1 }}>

          <Text
            style={styles.orderId}
            selectable
          >
            {order.id}
          </Text>

          <Text style={styles.orderDate}>
            {formatOrderDate(order.createdAt)}
          </Text>

        </View>

        <TouchableOpacity
          style={styles.deleteButton}
          onPress={() => onDelete(order.id)}
        >

          <Ionicons
            name="trash-outline"
            size={21}
            color="#EF4444"
          />

        </TouchableOpacity>

      </View>

      {/* TRẠNG THÁI */}

      <View style={styles.statusRow}>

        <View style={styles.statusBadge}>

          <Ionicons
            name="checkmark-circle"
            size={16}
            color="#22C55E"
          />

          <Text style={styles.statusText}>
            HOÀN THÀNH
          </Text>

        </View>

        <Text style={styles.demoLabel}>
          ĐƠN HÀNG MẪU
        </Text>

      </View>

      <View style={styles.divider} />

      {/* SẢN PHẨM */}

      {(expanded ? items : items.slice(0, 1))
        .map(item => (

          <OrderProduct
            key={item.id}
            item={item}
          />

        ))}

      {!expanded && items.length > 1 && (

        <Text style={styles.moreText}>
          + {items.length - 1} loại sản phẩm khác
        </Text>

      )}

      {/* TỔNG TIỀN */}

      <View style={styles.totalRow}>

        <View>

          <Text style={styles.infoLabel}>
            Tổng số lượng
          </Text>

          <Text style={styles.quantityValue}>
            {order.quantity} sản phẩm
          </Text>

        </View>

        <View style={{ alignItems: 'flex-end' }}>

          <Text style={styles.infoLabel}>
            Tổng đơn hàng
          </Text>

          <Text style={styles.orderTotal}>
            {formatPrice(order.total)}
          </Text>

        </View>

      </View>

      {/* CHI TIẾT HÓA ĐƠN */}

      {expanded && (

        <View style={styles.detailBox}>

          <Text style={styles.detailTitle}>
            CHI TIẾT HÓA ĐƠN
          </Text>

          <InfoRow
            label="Khách hàng"
            value={
              order.customer?.name ||
              'Khách hàng mẫu'
            }
          />

          <InfoRow
            label="Điện thoại mẫu"
            value={
              order.customer?.phone || 'Không có'
            }
          />

          <InfoRow
            label="Địa chỉ mẫu"
            value={
              order.customer?.address || 'Không có'
            }
          />

          {!!order.note && (

            <InfoRow
              label="Ghi chú"
              value={order.note}
            />

          )}

          <InfoRow
            label="Thanh toán"
            value={order.method}
          />

          <View style={styles.divider} />

          <InfoRow
            label="Tạm tính"
            value={formatPrice(order.subtotal)}
          />

          <InfoRow
            label={
              order.coupon
                ? `Voucher ${order.coupon}`
                : 'Giảm giá voucher'
            }
            value={
              '-' + formatPrice(order.discount)
            }
            green
          />

          <InfoRow
            label="Vận chuyển"
            value={
              order.shippingFee > 0
                ? formatPrice(order.shippingFee)
                : 'Miễn phí'
            }
            green
          />

          <InfoRow
            label="Tổng thanh toán"
            value={formatPrice(order.total)}
          />

          <Text style={styles.detailNote}>
            Hóa đơn giả lập, không phát sinh
            giao dịch thật.
          </Text>

        </View>

      )}

      {/* NÚT XEM CHI TIẾT */}

      <TouchableOpacity
        style={styles.detailButton}
        onPress={handleExpand}
        activeOpacity={0.8}
      >

        <Ionicons
          name="receipt-outline"
          size={20}
          color="#FF6500"
        />

        <Text style={styles.detailButtonText}>
          {expanded
            ? 'THU GỌN HÓA ĐƠN'
            : 'XEM CHI TIẾT HÓA ĐƠN'}
        </Text>

        <Ionicons
          name={
            expanded
              ? 'chevron-up'
              : 'chevron-down'
          }
          size={20}
          color="#FF6500"
        />

      </TouchableOpacity>

    </Animated.View>

  );

}

// ==========================================
// ORDER SCREEN
// ==========================================

export default function OrderScreen({

  onNavigate,
  onBack,

}) {

  const dispatch = useDispatch();

  // Lấy dữ liệu từ Redux

  const orders = useSelector(selectOrders);

  const orderCount = useSelector(
    selectOrderCount
  );

  const completedCount = useSelector(
    selectCompletedOrders
  );

  const totalPurchased = useSelector(
    selectTotalPurchased
  );

  const totalSpent = useSelector(
    selectTotalSpent
  );

  // STATE

  const [keyword, setKeyword] =
    useState('');

  const [sortType, setSortType] =
    useState('newest');

  const [deleteTarget, setDeleteTarget] =
    useState(null);

  // ========================================
  // TÌM KIẾM VÀ SẮP XẾP
  // ========================================

  const filteredOrders = useMemo(() => {

    const search = keyword
      .trim()
      .toLowerCase();

    let result = orders.filter(order => {

      const matchesId = String(order.id)
        .toLowerCase()
        .includes(search);

      const matchesCustomer = String(
        order.customer?.name || ''
      )
        .toLowerCase()
        .includes(search);

      const matchesProduct =
        (order.items || []).some(item =>
          String(item.name || '')
            .toLowerCase()
            .includes(search)
        );

      return (
        matchesId ||
        matchesCustomer ||
        matchesProduct
      );

    });

    result = [...result];

    if (sortType === 'newest') {

      result.sort(
        (a, b) =>
          new Date(b.createdAt) -
          new Date(a.createdAt)
      );

    } else if (sortType === 'oldest') {

      result.sort(
        (a, b) =>
          new Date(a.createdAt) -
          new Date(b.createdAt)
      );

    } else if (sortType === 'highest') {

      result.sort(
        (a, b) => b.total - a.total
      );

    } else if (sortType === 'lowest') {

      result.sort(
        (a, b) => a.total - b.total
      );

    }

    return result;

  }, [orders, keyword, sortType]);

  // ========================================
  // ĐIỀU HƯỚNG
  // ========================================

  const handleBack = () => {

    if (onBack) {

      onBack();

    } else {

      onNavigate?.('profile');

    }

  };

  // ========================================
  // XÓA ĐƠN HÀNG
  // ========================================

  const confirmDelete = () => {

    if (!deleteTarget) return;

    if (deleteTarget.type === 'all') {

      dispatch(clearOrders());

    } else {

      dispatch(
        removeOrder(deleteTarget.id)
      );

    }

    setDeleteTarget(null);

  };

  const sortOptions = [

    {
      id: 'newest',
      label: 'Mới nhất',
    },

    {
      id: 'oldest',
      label: 'Cũ nhất',
    },

    {
      id: 'highest',
      label: 'Giá cao',
    },

    {
      id: 'lowest',
      label: 'Giá thấp',
    },

  ];

  // ========================================
  // GIAO DIỆN
  // ========================================

  return (

    <View style={styles.container}>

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
            ĐƠN HÀNG CỦA TÔI
          </Text>

          <Text style={styles.headerSubtitle}>
            TITAN TECH / ORDER CENTER
          </Text>

        </View>

        <Ionicons
          name="receipt-outline"
          size={28}
          color="#FF6500"
        />

      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >

        {/* THỐNG KÊ */}

        <LinearGradient
          colors={[
            '#352015',
            '#18181D',
            '#15151B',
          ]}
          style={styles.statsBox}
        >

          <View style={styles.statsHeader}>

            <Ionicons
              name="wallet-outline"
              size={27}
              color="#FF6500"
            />

            <Text style={styles.statsTitle}>
              TỔNG GIÁ TRỊ MUA HÀNG
            </Text>

          </View>

          <Text
            style={styles.totalSpent}
            numberOfLines={1}
            adjustsFontSizeToFit
          >
            {formatPrice(totalSpent)}
          </Text>

          <Text style={styles.statsSubtitle}>
            Thống kê đơn hàng giả lập
          </Text>

          <View style={styles.divider} />

          <View style={styles.statsRow}>

            <StatCard
              icon="bag-handle-outline"
              value={orderCount}
              label="Đơn hàng"
            />

            <StatCard
              icon="cube-outline"
              value={totalPurchased}
              label="Sản phẩm"
            />

            <StatCard
              icon="checkmark-done-circle-outline"
              value={completedCount}
              label="Hoàn thành"
            />

          </View>

        </LinearGradient>

        {/* THANH TÌM KIẾM */}

        <View style={styles.searchBox}>

          <Ionicons
            name="search-outline"
            size={23}
            color="#FF6500"
          />

          <TextInput
            style={styles.searchInput}
            placeholder="Tìm mã đơn, sản phẩm..."
            placeholderTextColor="#71717A"
            value={keyword}
            onChangeText={setKeyword}
          />

          {!!keyword && (

            <TouchableOpacity
              onPress={() => setKeyword('')}
            >

              <Ionicons
                name="close-circle"
                size={22}
                color="#A1A1AA"
              />

            </TouchableOpacity>

          )}

        </View>

        {/* SẮP XẾP */}

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.sortRow}
        >

          {sortOptions.map(option => (

            <TouchableOpacity
              key={option.id}
              onPress={() => setSortType(option.id)}
              style={[
                styles.sortButton,
                sortType === option.id &&
                  styles.sortActive,
              ]}
            >

              <Text
                style={[
                  styles.sortText,
                  sortType === option.id &&
                    styles.sortActiveText,
                ]}
              >
                {option.label}
              </Text>

            </TouchableOpacity>

          ))}

        </ScrollView>

        {/* TIÊU ĐỀ DANH SÁCH */}

        <View style={styles.listHeader}>

          <View style={{ flex: 1 }}>

            <Text style={styles.listTitle}>
              LỊCH SỬ MUA HÀNG
            </Text>

            <Text style={styles.resultText}>
              {filteredOrders.length} đơn hàng
            </Text>

          </View>

          {orders.length > 0 && (

            <TouchableOpacity
              style={styles.clearButton}
              onPress={() =>
                setDeleteTarget({ type: 'all' })
              }
            >

              <Ionicons
                name="trash-outline"
                size={17}
                color="#EF4444"
              />

              <Text style={styles.clearText}>
                Xóa tất cả
              </Text>

            </TouchableOpacity>

          )}

        </View>

        {/* DANH SÁCH ĐƠN HÀNG */}

        {filteredOrders.length > 0 ? (

          filteredOrders.map(order => (

            <OrderCard
              key={order.id}
              order={order}
              onDelete={id =>
                setDeleteTarget({
                  type: 'single',
                  id,
                })
              }
            />

          ))

        ) : (

          <View style={styles.emptyBox}>

            <View style={styles.emptyIcon}>

              <Ionicons
                name={
                  orders.length === 0
                    ? 'receipt-outline'
                    : 'search-outline'
                }
                size={65}
                color="#FF6500"
              />

            </View>

            <Text style={styles.emptyTitle}>

              {orders.length === 0
                ? 'Chưa có đơn hàng'
                : 'Không tìm thấy đơn hàng'}

            </Text>

            <Text style={styles.emptyText}>

              {orders.length === 0
                ? 'Các đơn hàng của bạn sẽ xuất hiện tại đây sau khi đặt hàng.'
                : 'Hãy thử tìm kiếm bằng từ khóa khác.'}

            </Text>

            <TouchableOpacity
              style={styles.shopButton}
              onPress={() => {

                if (orders.length === 0) {

                  onNavigate?.('home');

                } else {

                  setKeyword('');

                }

              }}
            >

              <Text style={styles.shopText}>

                {orders.length === 0
                  ? 'MUA SẮM NGAY'
                  : 'XÓA TỪ KHÓA'}

              </Text>

              <Ionicons
                name="arrow-forward"
                size={20}
                color="#FFFFFF"
              />

            </TouchableOpacity>

          </View>

        )}

        {/* FOOTER */}

        <View style={styles.footer}>

          <Ionicons
            name="flash"
            size={28}
            color="#FF6500"
          />

          <Text style={styles.footerLogo}>
            TITAN TECH
          </Text>

          <Text style={styles.footerText}>
            ORDER MANAGEMENT SYSTEM
          </Text>

          <Text style={styles.footerNote}>
            Lịch sử mua hàng được quản lý
            bằng Redux trong phiên chạy ứng dụng.
          </Text>

          <Text style={styles.footerNote}>
            Đỗ Trung Ngọc Bảo
          </Text>

          <Text style={styles.footerNote}>
            CD-CNTT18A05 | CD-CNTT18A
          </Text>

        </View>

      </ScrollView>

      {/* MODAL XÁC NHẬN XÓA */}

      <Modal
        visible={deleteTarget !== null}
        transparent
        animationType="fade"
        onRequestClose={() =>
          setDeleteTarget(null)
        }
      >

        <View style={styles.modalOverlay}>

          <View style={styles.modalCard}>

            <View style={styles.modalIcon}>

              <Ionicons
                name="trash-outline"
                size={38}
                color="#EF4444"
              />

            </View>

            <Text style={styles.modalTitle}>

              {deleteTarget?.type === 'all'
                ? 'Xóa toàn bộ lịch sử?'
                : 'Xóa đơn hàng?'}

            </Text>

            <Text style={styles.modalText}>

              {deleteTarget?.type === 'all'
                ? 'Tất cả đơn hàng mẫu sẽ bị xóa khỏi lịch sử.'
                : `Đơn hàng ${deleteTarget?.id || ''} sẽ bị xóa khỏi lịch sử.`}

            </Text>

            <Text style={styles.modalWarning}>
              Thao tác này không thể hoàn tác.
            </Text>

            <View style={styles.modalActions}>

              <TouchableOpacity
                style={styles.cancelButton}
                onPress={() =>
                  setDeleteTarget(null)
                }
              >

                <Text style={styles.actionText}>
                  Hủy bỏ
                </Text>

              </TouchableOpacity>

              <TouchableOpacity
                style={styles.confirmButton}
                onPress={confirmDelete}
              >

                <Text style={styles.actionText}>
                  Xác nhận xóa
                </Text>

              </TouchableOpacity>

            </View>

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
    fontSize: 19,
    fontWeight: '900',
  },

  headerSubtitle: {
    color: '#FF6500',
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1,
    marginTop: 5,
  },

  scroll: {
    flex: 1,
  },

  content: {
    padding: 14,
    paddingBottom: 30,
  },

  statsBox: {
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#713000',
    padding: 19,
    marginBottom: 18,
  },

  statsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
  },

  statsTitle: {
    flex: 1,
    color: '#FF9500',
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 1,
  },

  totalSpent: {
    color: '#FF6500',
    fontSize: 34,
    fontWeight: '900',
    marginTop: 15,
  },

  statsSubtitle: {
    color: '#A1A1AA',
    fontSize: 11,
    marginTop: 7,
  },

  statsRow: {
    flexDirection: 'row',
    gap: 8,
  },

  statCard: {
    flex: 1,
    backgroundColor: '#24242A',
    borderRadius: 12,
    alignItems: 'center',
    paddingVertical: 15,
    paddingHorizontal: 5,
  },

  statValue: {
    color: '#FFFFFF',
    fontSize: 23,
    fontWeight: '900',
    marginTop: 8,
  },

  statLabel: {
    color: '#A1A1AA',
    fontSize: 10,
    marginTop: 5,
  },

  divider: {
    height: 1,
    backgroundColor: '#35353D',
    marginVertical: 15,
  },

  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#18181D',
    borderWidth: 1,
    borderColor: '#35353D',
    borderRadius: 12,
    paddingHorizontal: 13,
    minHeight: 50,
    gap: 10,
  },

  searchInput: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 13,
    paddingVertical: 13,
  },

  sortRow: {
    gap: 8,
    paddingVertical: 16,
  },

  sortButton: {
    backgroundColor: '#18181D',
    borderWidth: 1,
    borderColor: '#35353D',
    borderRadius: 9,
    paddingHorizontal: 15,
    paddingVertical: 11,
  },

  sortActive: {
    backgroundColor: '#352015',
    borderColor: '#FF6500',
  },

  sortText: {
    color: '#A1A1AA',
    fontSize: 12,
    fontWeight: '700',
  },

  sortActiveText: {
    color: '#FF6500',
  },

  listHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 12,
    gap: 8,
  },

  listTitle: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '900',
  },

  resultText: {
    color: '#A1A1AA',
    fontSize: 11,
    marginTop: 6,
  },

  clearButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#30191D',
    borderRadius: 9,
    padding: 10,
    gap: 5,
  },

  clearText: {
    color: '#EF4444',
    fontSize: 11,
    fontWeight: '800',
  },

  orderCard: {
    backgroundColor: '#18181D',
    borderWidth: 1,
    borderColor: '#35353D',
    borderRadius: 17,
    padding: 15,
    marginBottom: 16,
  },

  orderHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
  },

  orderIcon: {
    width: 46,
    height: 46,
    borderRadius: 12,
    backgroundColor: '#352015',
    alignItems: 'center',
    justifyContent: 'center',
  },

  orderId: {
    color: '#FF6500',
    fontSize: 16,
    fontWeight: '900',
  },

  orderDate: {
    color: '#A1A1AA',
    fontSize: 10,
    marginTop: 6,
  },

  deleteButton: {
    width: 36,
    height: 36,
    backgroundColor: '#30191D',
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },

  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 15,
  },

  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#14251C',
    borderRadius: 7,
    padding: 8,
    gap: 5,
  },

  statusText: {
    color: '#22C55E',
    fontSize: 9,
    fontWeight: '900',
  },

  demoLabel: {
    color: '#A1A1AA',
    fontSize: 9,
    fontWeight: '700',
  },

  productRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    gap: 12,
  },

  imageBox: {
    width: 72,
    height: 72,
    backgroundColor: '#24242A',
    borderRadius: 11,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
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
    fontSize: 15,
    fontWeight: '900',
    marginTop: 6,
  },

  moreText: {
    color: '#A1A1AA',
    fontSize: 11,
    marginVertical: 8,
  },

  totalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: '#35353D',
    paddingVertical: 15,
    marginTop: 10,
    gap: 8,
  },

  quantityValue: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '800',
    marginTop: 7,
  },

  orderTotal: {
    color: '#FF6500',
    fontSize: 20,
    fontWeight: '900',
    marginTop: 6,
  },

  detailBox: {
    backgroundColor: '#24242A',
    borderRadius: 12,
    padding: 13,
    marginBottom: 14,
  },

  detailTitle: {
    color: '#FF6500',
    fontSize: 12,
    fontWeight: '900',
    marginBottom: 12,
  },

  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginVertical: 8,
    gap: 10,
  },

  infoLabel: {
    flexShrink: 1,
    color: '#A1A1AA',
    fontSize: 11,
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

  detailNote: {
    color: '#A1A1AA',
    fontSize: 10,
    lineHeight: 17,
    marginTop: 12,
  },

  detailButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#FF6500',
    borderRadius: 11,
    paddingVertical: 13,
    gap: 9,
  },

  detailButtonText: {
    color: '#FF6500',
    fontSize: 11,
    fontWeight: '900',
  },

  emptyBox: {
    alignItems: 'center',
    paddingVertical: 45,
    paddingHorizontal: 20,
  },

  emptyIcon: {
    width: 115,
    height: 115,
    borderRadius: 58,
    backgroundColor: '#352015',
    alignItems: 'center',
    justifyContent: 'center',
  },

  emptyTitle: {
    color: '#FFFFFF',
    fontSize: 21,
    fontWeight: '900',
    textAlign: 'center',
    marginTop: 20,
  },

  emptyText: {
    color: '#A1A1AA',
    fontSize: 12,
    textAlign: 'center',
    lineHeight: 20,
    marginTop: 12,
  },

  shopButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FF6500',
    borderRadius: 12,
    paddingHorizontal: 22,
    paddingVertical: 15,
    marginTop: 22,
    gap: 12,
  },

  shopText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '900',
  },

  footer: {
    alignItems: 'center',
    paddingVertical: 30,
    paddingHorizontal: 15,
  },

  footerLogo: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '900',
    letterSpacing: 2,
    marginTop: 7,
  },

  footerText: {
    color: '#FF6500',
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1,
    marginVertical: 10,
  },

  footerNote: {
    color: '#A1A1AA',
    fontSize: 11,
    textAlign: 'center',
    lineHeight: 18,
    marginTop: 6,
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.8)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },

  modalCard: {
    width: '100%',
    maxWidth: 400,
    backgroundColor: '#18181D',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#713039',
    padding: 22,
    alignItems: 'center',
  },

  modalIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#30191D',
    alignItems: 'center',
    justifyContent: 'center',
  },

  modalTitle: {
    color: '#FFFFFF',
    fontSize: 21,
    fontWeight: '900',
    textAlign: 'center',
    marginTop: 20,
  },

  modalText: {
    color: '#A1A1AA',
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 21,
    marginTop: 12,
  },

  modalWarning: {
    color: '#EF4444',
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
    backgroundColor: '#DC2626',
    borderRadius: 11,
    paddingVertical: 15,
    alignItems: 'center',
  },

  actionText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '900',
  },

});
