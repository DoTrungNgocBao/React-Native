
// ==========================================
// TITAN TECH V2.0 - NOTIFICATION SCREEN
// Sinh viên: Đỗ Trung Ngọc Bảo
// MSSV: CD-CNTT18A05
// Lớp: CD-CNTT18A
// ==========================================

import React, {
  useState,
  useMemo,
  useEffect,
  useRef,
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

import {
  selectOrders,
  formatOrderDate,
} from '../store/orderSlice';

// ==========================================
// THÔNG BÁO MẪU
// ==========================================

const DEFAULT_NOTIFICATIONS = [
  {
    id: 'sale-01',
    type: 'promotion',
    icon: 'flame-outline',
    color: '#FF6500',
    title: 'FLASH SALE CÔNG NGHỆ',
    description:
      'Khám phá các sản phẩm công nghệ đang được giảm giá tại TITAN TECH.',
    time: 'Khuyến mãi',
    target: 'home',
  },
  {
    id: 'voucher-01',
    type: 'voucher',
    icon: 'ticket-outline',
    color: '#EAB308',
    title: 'VOUCHER TECH20',
    description:
      'Giảm 20%, tối đa 2.000.000đ cho đơn hàng từ 5.000.000đ.',
    time: 'Ưu đãi',
    target: 'cart',
  },
  {
    id: 'welcome-01',
    type: 'system',
    icon: 'gift-outline',
    color: '#60A5FA',
    title: 'CHÀO MỪNG ĐẾN TITAN TECH',
    description:
      'Khám phá 24 sản phẩm thuộc 8 danh mục công nghệ.',
    time: 'Hệ thống',
    target: 'home',
  },
];

// ==========================================
// TẠO THÔNG BÁO TỪ ĐƠN HÀNG REDUX
// ==========================================

export function buildNotifications(orders = []) {

  const orderNotifications = orders.map(order => ({
    id: `notification-${order.id}`,
    type: 'order',
    icon: 'bag-check-outline',
    color: '#22C55E',
    title: 'ĐẶT HÀNG THÀNH CÔNG',
    description:
      `Đơn hàng ${order.id} đã được ghi nhận. ` +
      `Tổng giá trị: ${Number(order.total || 0)
        .toLocaleString('vi-VN')}đ.`,
    time: formatOrderDate(order.createdAt),
    target: 'orders',
  }));

  return [
    ...orderNotifications,
    ...DEFAULT_NOTIFICATIONS,
  ];

}

// ==========================================
// BỘ LỌC THÔNG BÁO
// ==========================================

const FILTERS = [
  { id: 'all', label: 'Tất cả' },
  { id: 'unread', label: 'Chưa đọc' },
  { id: 'read', label: 'Đã đọc' },
  { id: 'order', label: 'Đơn hàng' },
  { id: 'promotion', label: 'Khuyến mãi' },
  { id: 'voucher', label: 'Voucher' },
  { id: 'system', label: 'Hệ thống' },
];

// ==========================================
// THẺ THÔNG BÁO
// ==========================================

function NotificationCard({
  item,
  isRead,
  onRead,
  onDelete,
  onOpen,
}) {

  const scale = useRef(
    new Animated.Value(1)
  ).current;

  const handlePress = () => {

    onRead(item.id);

    Animated.sequence([
      Animated.timing(scale, {
        toValue: 0.97,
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
        styles.notificationCard,
        !isRead && styles.unreadCard,
        { transform: [{ scale }] },
      ]}
    >

      <TouchableOpacity
        activeOpacity={0.85}
        onPress={handlePress}
        style={styles.notificationMain}
      >

        <View
          style={[
            styles.notificationIcon,
            {
              borderColor: item.color,
              backgroundColor: item.color + '18',
            },
          ]}
        >
          <Ionicons
            name={item.icon}
            size={27}
            color={item.color}
          />
        </View>

        <View style={styles.notificationContent}>

          <View style={styles.notificationTitleRow}>

            <Text
              style={[
                styles.notificationTitle,
                { color: item.color },
              ]}
            >
              {item.title}
            </Text>

            {!isRead && (
              <View style={styles.unreadDot} />
            )}

          </View>

          <Text style={styles.notificationDescription}>
            {item.description}
          </Text>

          <Text style={styles.notificationTime}>
            {item.time}
          </Text>

        </View>

      </TouchableOpacity>

      <View style={styles.divider} />

      <View style={styles.notificationActions}>

        <View style={styles.readStatus}>

          <Ionicons
            name={
              isRead
                ? 'checkmark-done-outline'
                : 'ellipse-outline'
            }
            size={17}
            color={isRead ? '#22C55E' : '#FF6500'}
          />

          <Text
            style={[
              styles.readText,
              {
                color: isRead
                  ? '#22C55E'
                  : '#FF6500',
              },
            ]}
          >
            {isRead ? 'Đã đọc' : 'Chưa đọc'}
          </Text>

        </View>

        <TouchableOpacity
          style={styles.openButton}
          onPress={() => onOpen(item)}
        >

          <Text style={styles.openText}>
            Xem ngay
          </Text>

          <Ionicons
            name="arrow-forward"
            size={15}
            color="#FF6500"
          />

        </TouchableOpacity>

        <TouchableOpacity
          style={styles.deleteButton}
          onPress={() => onDelete(item.id)}
        >

          <Ionicons
            name="trash-outline"
            size={19}
            color="#EF4444"
          />

        </TouchableOpacity>

      </View>

    </Animated.View>

  );

}

// ==========================================
// NOTIFICATION SCREEN
// ==========================================

export default function NotificationScreen({

  onNavigate,
  onBack,

  readIds,
  setReadIds,

  deletedIds,
  setDeletedIds,

  onUnreadChange,

}) {

  const orders = useSelector(selectOrders);

  // State dự phòng nếu chưa kết nối App.js

  const [localReadIds, setLocalReadIds] =
    useState([]);

  const [localDeletedIds, setLocalDeletedIds] =
    useState([]);

  const currentReadIds =
    readIds ?? localReadIds;

  const currentDeletedIds =
    deletedIds ?? localDeletedIds;

  const updateReadIds =
    setReadIds || setLocalReadIds;

  const updateDeletedIds =
    setDeletedIds || setLocalDeletedIds;

  const [filter, setFilter] =
    useState('all');

  const [deleteTarget, setDeleteTarget] =
    useState(null);

  // ========================================
  // DANH SÁCH THÔNG BÁO
  // ========================================

  const notifications = useMemo(() => {

    return buildNotifications(orders).filter(
      item => !currentDeletedIds.includes(item.id)
    );

  }, [orders, currentDeletedIds]);

  const unreadCount = notifications.filter(
    item => !currentReadIds.includes(item.id)
  ).length;

  const readCount =
    notifications.length - unreadCount;

  useEffect(() => {

    onUnreadChange?.(unreadCount);

  }, [unreadCount, onUnreadChange]);

  // ========================================
  // LỌC THÔNG BÁO
  // ========================================

  const filteredNotifications = useMemo(() => {

    return notifications.filter(item => {

      const isRead =
        currentReadIds.includes(item.id);

      if (filter === 'all') return true;

      if (filter === 'unread') return !isRead;

      if (filter === 'read') return isRead;

      return item.type === filter;

    });

  }, [
    notifications,
    currentReadIds,
    filter,
  ]);

  // ========================================
  // ĐÁNH DẤU ĐÃ ĐỌC
  // ========================================

  const markAsRead = id => {

    updateReadIds(previous => {

      if (previous.includes(id)) {
        return previous;
      }

      return [...previous, id];

    });

  };

  const markAllAsRead = () => {

    updateReadIds(previous => [

      ...new Set([
        ...previous,
        ...notifications.map(item => item.id),
      ]),

    ]);

  };

  // ========================================
  // XÓA THÔNG BÁO
  // ========================================

  const confirmDelete = () => {

    if (!deleteTarget) return;

    const ids =
      deleteTarget.type === 'all'
        ? notifications.map(item => item.id)
        : [deleteTarget.id];

    updateDeletedIds(previous => [

      ...new Set([
        ...previous,
        ...ids,
      ]),

    ]);

    setDeleteTarget(null);

  };

  // ========================================
  // ĐIỀU HƯỚNG
  // ========================================

  const handleBack = () => {

    if (onBack) {

      onBack();

    } else {

      onNavigate?.('home');

    }

  };

  const handleOpen = item => {

    markAsRead(item.id);

    onNavigate?.(item.target || 'home');

  };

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
            size={25}
            color="#FF6500"
          />

        </TouchableOpacity>

        <View style={{ flex: 1 }}>

          <Text style={styles.headerTitle}>
            THÔNG BÁO
          </Text>

          <Text style={styles.headerSubtitle}>
            TITAN TECH / NOTIFICATION CENTER
          </Text>

        </View>

        <View style={styles.headerBell}>

          <Ionicons
            name="notifications-outline"
            size={29}
            color="#FF6500"
          />

          {unreadCount > 0 && (

            <View style={styles.headerBadge}>

              <Text style={styles.badgeText}>
                {unreadCount > 99
                  ? '99+'
                  : unreadCount}
              </Text>

            </View>

          )}

        </View>

      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >

        {/* BẢNG THỐNG KÊ */}

        <LinearGradient
          colors={[
            '#392115',
            '#21170F',
            '#15151B',
          ]}
          style={styles.heroCard}
        >

          <View style={styles.heroRow}>

            <View style={{ flex: 1 }}>

              <Text style={styles.heroLabel}>
                NOTIFICATION CENTER
              </Text>

              <Text style={styles.heroTitle}>
                Thông báo chưa đọc
              </Text>

              <Text style={styles.heroNumber}>
                {unreadCount}
              </Text>

              <Text style={styles.heroDescription}>
                Cập nhật mới từ TITAN TECH
              </Text>

            </View>

            <View style={styles.heroIcon}>

              <Ionicons
                name="notifications"
                size={48}
                color="#FF6500"
              />

            </View>

          </View>

          <View style={styles.statsRow}>

            <View style={styles.statCard}>

              <Text style={styles.statNumber}>
                {notifications.length}
              </Text>

              <Text style={styles.statLabel}>
                Tổng cộng
              </Text>

            </View>

            <View style={styles.statCard}>

              <Text
                style={[
                  styles.statNumber,
                  { color: '#FF6500' },
                ]}
              >
                {unreadCount}
              </Text>

              <Text style={styles.statLabel}>
                Chưa đọc
              </Text>

            </View>

            <View style={styles.statCard}>

              <Text
                style={[
                  styles.statNumber,
                  { color: '#22C55E' },
                ]}
              >
                {readCount}
              </Text>

              <Text style={styles.statLabel}>
                Đã đọc
              </Text>

            </View>

          </View>

          <TouchableOpacity
            disabled={unreadCount === 0}
            onPress={markAllAsRead}
            style={[
              styles.markAllButton,
              unreadCount === 0 &&
                styles.disabledButton,
            ]}
          >

            <Ionicons
              name="checkmark-done"
              size={22}
              color="#FFFFFF"
            />

            <Text style={styles.markAllText}>

              {unreadCount === 0
                ? 'ĐÃ ĐỌC TẤT CẢ'
                : 'ĐÁNH DẤU TẤT CẢ ĐÃ ĐỌC'}

            </Text>

          </TouchableOpacity>

        </LinearGradient>

        {/* BỘ LỌC */}

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterRow}
        >

          {FILTERS.map(item => (

            <TouchableOpacity
              key={item.id}
              onPress={() => setFilter(item.id)}
              style={[
                styles.filterButton,
                filter === item.id &&
                  styles.filterActive,
              ]}
            >

              <Text
                style={[
                  styles.filterText,
                  filter === item.id &&
                    styles.filterActiveText,
                ]}
              >
                {item.label}
              </Text>

            </TouchableOpacity>

          ))}

        </ScrollView>

        {/* TIÊU ĐỀ DANH SÁCH */}

        <View style={styles.listHeader}>

          <View style={{ flex: 1 }}>

            <Text style={styles.listTitle}>
              DANH SÁCH THÔNG BÁO
            </Text>

            <Text style={styles.resultText}>
              {filteredNotifications.length} thông báo
            </Text>

          </View>

          {notifications.length > 0 && (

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

        {/* DANH SÁCH */}

        {filteredNotifications.length > 0 ? (

          filteredNotifications.map(item => (

            <NotificationCard
              key={item.id}
              item={item}
              isRead={
                currentReadIds.includes(item.id)
              }
              onRead={markAsRead}
              onOpen={handleOpen}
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
                name="notifications-off-outline"
                size={60}
                color="#FF6500"
              />

            </View>

            <Text style={styles.emptyTitle}>
              Không có thông báo
            </Text>

            <Text style={styles.emptyText}>
              Hiện tại không có thông báo phù hợp.
            </Text>

            <TouchableOpacity
              style={styles.emptyButton}
              onPress={() => {

                if (notifications.length === 0) {

                  onNavigate?.('home');

                } else {

                  setFilter('all');

                }

              }}
            >

              <Text style={styles.markAllText}>

                {notifications.length === 0
                  ? 'VỀ TRANG CHỦ'
                  : 'XEM TẤT CẢ'}

              </Text>

            </TouchableOpacity>

          </View>

        )}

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
            Thông báo và khuyến mãi giả lập
            phục vụ bài thực hành.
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
                ? 'Xóa tất cả thông báo?'
                : 'Xóa thông báo?'}

            </Text>

            <Text style={styles.modalText}>
              Thông báo đã chọn sẽ được
              loại khỏi danh sách.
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
    fontSize: 22,
    fontWeight: '900',
  },

  headerSubtitle: {
    color: '#FF6500',
    fontSize: 8,
    fontWeight: '800',
    letterSpacing: 1,
    marginTop: 5,
  },

  headerBell: {
    padding: 7,
  },

  headerBadge: {
    position: 'absolute',
    top: 0,
    right: 0,
    minWidth: 19,
    height: 19,
    borderRadius: 10,
    backgroundColor: '#EF4444',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 3,
  },

  badgeText: {
    color: '#FFFFFF',
    fontSize: 9,
    fontWeight: '900',
  },

  scroll: {
    flex: 1,
  },

  content: {
    padding: 14,
    paddingBottom: 30,
  },

  heroCard: {
    borderWidth: 1,
    borderColor: '#713000',
    borderRadius: 20,
    padding: 18,
    marginBottom: 18,
  },

  heroRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },

  heroLabel: {
    color: '#FF9500',
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 1.5,
  },

  heroTitle: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '800',
    marginTop: 10,
  },

  heroNumber: {
    color: '#FF6500',
    fontSize: 48,
    fontWeight: '900',
    marginVertical: 5,
  },

  heroDescription: {
    color: '#A1A1AA',
    fontSize: 11,
  },

  heroIcon: {
    width: 85,
    height: 85,
    borderRadius: 23,
    backgroundColor: '#352015',
    borderWidth: 1,
    borderColor: '#713000',
    alignItems: 'center',
    justifyContent: 'center',
  },

  statsRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 22,
  },

  statCard: {
    flex: 1,
    backgroundColor: '#24242A',
    borderRadius: 12,
    alignItems: 'center',
    paddingVertical: 13,
  },

  statNumber: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '900',
  },

  statLabel: {
    color: '#A1A1AA',
    fontSize: 10,
    marginTop: 6,
  },

  markAllButton: {
    backgroundColor: '#FF6500',
    borderRadius: 12,
    padding: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 9,
    marginTop: 18,
  },

  disabledButton: {
    backgroundColor: '#45454D',
  },

  markAllText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '900',
  },

  filterRow: {
    gap: 8,
    paddingBottom: 16,
  },

  filterButton: {
    backgroundColor: '#18181D',
    borderWidth: 1,
    borderColor: '#35353D',
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 11,
  },

  filterActive: {
    backgroundColor: '#352015',
    borderColor: '#FF6500',
  },

  filterText: {
    color: '#A1A1AA',
    fontSize: 12,
    fontWeight: '700',
  },

  filterActiveText: {
    color: '#FF6500',
  },

  listHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginVertical: 13,
  },

  listTitle: {
    color: '#FFFFFF',
    fontSize: 14,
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

  notificationCard: {
    backgroundColor: '#18181D',
    borderWidth: 1,
    borderColor: '#35353D',
    borderRadius: 16,
    padding: 14,
    marginBottom: 13,
  },

  unreadCard: {
    borderColor: '#713000',
  },

  notificationMain: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },

  notificationIcon: {
    width: 48,
    height: 48,
    borderRadius: 13,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  notificationContent: {
    flex: 1,
  },

  notificationTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },

  notificationTitle: {
    flex: 1,
    fontSize: 12,
    fontWeight: '900',
    lineHeight: 19,
  },

  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#FF6500',
  },

  notificationDescription: {
    color: '#D4D4D8',
    fontSize: 12,
    lineHeight: 20,
    marginTop: 7,
  },

  notificationTime: {
    color: '#71717A',
    fontSize: 10,
    marginTop: 9,
  },

  divider: {
    height: 1,
    backgroundColor: '#303038',
    marginVertical: 13,
  },

  notificationActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
  },

  readStatus: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },

  readText: {
    fontSize: 10,
    fontWeight: '800',
  },

  openButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: '#352015',
    borderRadius: 8,
    padding: 9,
  },

  openText: {
    color: '#FF6500',
    fontSize: 11,
    fontWeight: '800',
  },

  deleteButton: {
    width: 34,
    height: 34,
    borderRadius: 8,
    backgroundColor: '#30191D',
    alignItems: 'center',
    justifyContent: 'center',
  },

  emptyBox: {
    alignItems: 'center',
    paddingVertical: 45,
    paddingHorizontal: 20,
  },

  emptyIcon: {
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: '#352015',
    alignItems: 'center',
    justifyContent: 'center',
  },

  emptyTitle: {
    color: '#FFFFFF',
    fontSize: 21,
    fontWeight: '900',
    marginTop: 20,
  },

  emptyText: {
    color: '#A1A1AA',
    fontSize: 12,
    textAlign: 'center',
    marginTop: 10,
  },

  emptyButton: {
    backgroundColor: '#FF6500',
    borderRadius: 12,
    paddingHorizontal: 25,
    paddingVertical: 15,
    marginTop: 23,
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
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1.5,
    marginVertical: 10,
  },

  footerNote: {
    color: '#A1A1AA',
    fontSize: 11,
    lineHeight: 18,
    textAlign: 'center',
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
    padding: 23,
    alignItems: 'center',
  },

  modalIcon: {
    width: 75,
    height: 75,
    borderRadius: 38,
    backgroundColor: '#30191D',
    alignItems: 'center',
    justifyContent: 'center',
  },

  modalTitle: {
    color: '#FFFFFF',
    fontSize: 21,
    fontWeight: '900',
    textAlign: 'center',
    marginTop: 18,
  },

  modalText: {
    color: '#A1A1AA',
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 21,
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
