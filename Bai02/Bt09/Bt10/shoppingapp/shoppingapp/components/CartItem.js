
// ==========================================
// TITAN TECH - CART ITEM
// Sinh viên: Đỗ Trung Ngọc Bảo
// MSSV: CD-CNTT18A05
// ==========================================

import React, { useRef, useEffect, useState } from 'react';

import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Animated,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useDispatch } from 'react-redux';

import { COLORS, formatPrice } from '../theme';

import {
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
} from '../store/cartSlice';

export default function CartItem({ item }) {
  const dispatch = useDispatch();

  const [imageError, setImageError] = useState(false);

  const scale = useRef(new Animated.Value(1)).current;
  const fade = useRef(new Animated.Value(0)).current;
  const slide = useRef(new Animated.Value(20)).current;

  const subtotal = item.price * item.quantity;

  const savings = Math.max(
    0,
    ((item.oldPrice || item.price) - item.price)
      * item.quantity
  );

  const canIncrease =
    item.quantity < (item.stock ?? Infinity);

  // Hiệu ứng khi sản phẩm xuất hiện
  useEffect(() => {
    Animated.parallel([
      Animated.timing(fade, {
        toValue: 1,
        duration: 350,
        useNativeDriver: true,
      }),

      Animated.spring(slide, {
        toValue: 0,
        friction: 7,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  // Hiệu ứng khi thay đổi số lượng
  const animateQuantity = () => {
    Animated.sequence([
      Animated.timing(scale, {
        toValue: 1.2,
        duration: 100,
        useNativeDriver: true,
      }),

      Animated.spring(scale, {
        toValue: 1,
        friction: 4,
        useNativeDriver: true,
      }),
    ]).start();
  };

  // Tăng số lượng
  const handleIncrease = () => {
    if (!canIncrease) return;

    dispatch(increaseQuantity(item.id));
    animateQuantity();
  };

  // Giảm số lượng
  const handleDecrease = () => {
    if (item.quantity <= 1) return;

    dispatch(decreaseQuantity(item.id));
    animateQuantity();
  };

  // Xóa sản phẩm khỏi giỏ hàng
  const handleRemove = () => {
    dispatch(removeFromCart(item.id));
  };

  return (
    <Animated.View
      style={[
        styles.container,
        {
          opacity: fade,
          transform: [{ translateY: slide }],
        },
      ]}
    >
      <View style={styles.topLine} />

      {/* TIÊU ĐỀ */}
      <View style={styles.header}>
        <View style={styles.status}>
          <View style={styles.statusDot} />

          <Text style={styles.statusText}>
            IN YOUR CART
          </Text>
        </View>

        <TouchableOpacity
          style={styles.deleteButton}
          onPress={handleRemove}
          accessibilityLabel="Xóa sản phẩm"
        >
          <Ionicons
            name="trash-outline"
            size={20}
            color="#FF5252"
          />
        </TouchableOpacity>
      </View>

      {/* THÔNG TIN SẢN PHẨM */}
      <View style={styles.productRow}>

        <LinearGradient
          colors={['#29292F', '#101014']}
          style={styles.imageBox}
        >
          <View style={styles.circle} />

          {imageError || !item.image ? (
            <Ionicons
              name={item.icon || 'hardware-chip-outline'}
              size={52}
              color={item.color || COLORS.primary}
            />
          ) : (
            <Image
              source={{ uri: item.image }}
              style={styles.image}
              resizeMode="contain"
              onError={() => setImageError(true)}
            />
          )}
        </LinearGradient>

        <View style={styles.productInfo}>
          <Text style={styles.brand}>
            {item.brand?.toUpperCase() || 'TITAN TECH'}
          </Text>

          <Text style={styles.name}>
            {item.name}
          </Text>

          {item.oldPrice > item.price && (
            <Text style={styles.oldPrice}>
              {formatPrice(item.oldPrice)}
            </Text>
          )}

          <Text style={styles.price}>
            {formatPrice(item.price)}
          </Text>

          <View style={styles.stockRow}>
            <Ionicons
              name="checkmark-circle"
              size={14}
              color="#22C55E"
            />

            <Text style={styles.stockText}>
              {canIncrease
                ? 'Sản phẩm có sẵn'
                : 'Đã đạt giới hạn tồn kho'}
            </Text>
          </View>
        </View>
      </View>

      {/* ĐIỀU CHỈNH SỐ LƯỢNG */}
      <View style={styles.quantitySection}>

        <View>
          <Text style={styles.smallLabel}>
            QUANTITY CONTROL
          </Text>

          <Text style={styles.quantityLabel}>
            Số lượng
          </Text>
        </View>

        <View style={styles.quantityControl}>

          <TouchableOpacity
            onPress={handleDecrease}
            disabled={item.quantity <= 1}
            accessibilityLabel="Giảm số lượng"
            style={[
              styles.quantityButton,
              item.quantity <= 1 && styles.disabled,
            ]}
          >
            <Ionicons
              name="remove"
              size={23}
              color="#FFFFFF"
            />
          </TouchableOpacity>

          <Animated.View
            style={[
              styles.quantityValue,
              {
                transform: [{ scale }],
              },
            ]}
          >
            <Text style={styles.quantityNumber}>
              {String(item.quantity).padStart(2, '0')}
            </Text>
          </Animated.View>

          <TouchableOpacity
            onPress={handleIncrease}
            disabled={!canIncrease}
            accessibilityLabel="Tăng số lượng"
            style={[
              styles.plusButton,
              !canIncrease && styles.disabled,
            ]}
          >
            <Ionicons
              name="add"
              size={23}
              color="#FFFFFF"
            />
          </TouchableOpacity>

        </View>
      </View>

      {/* THÀNH TIỀN */}
      <View style={styles.divider} />

      <View style={styles.totalRow}>
        <View>
          <Text style={styles.smallLabel}>
            SUBTOTAL
          </Text>

          <Text style={styles.totalLabel}>
            Thành tiền
          </Text>
        </View>

        <View style={styles.totalRight}>
          <Text style={styles.totalPrice}>
            {formatPrice(subtotal)}
          </Text>

          {savings > 0 && (
            <Text style={styles.saving}>
              Tiết kiệm {formatPrice(savings)}
            </Text>
          )}
        </View>
      </View>

    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#17171C',
    borderWidth: 1,
    borderColor: '#34343D',
    borderRadius: 20,
    padding: 15,
    marginBottom: 16,
    overflow: 'hidden',
  },

  topLine: {
    position: 'absolute',
    top: 0,
    left: 20,
    right: 20,
    height: 2,
    backgroundColor: '#FF6500',
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 13,
  },

  status: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },

  statusDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: '#22C55E',
  },

  statusText: {
    color: '#22C55E',
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 2,
  },

  deleteButton: {
    width: 37,
    height: 37,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#663333',
    backgroundColor: '#30191D',
    alignItems: 'center',
    justifyContent: 'center',
  },

  productRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },

  imageBox: {
    width: 105,
    height: 120,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#383840',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },

  circle: {
    position: 'absolute',
    width: 90,
    height: 90,
    borderRadius: 45,
    borderWidth: 1,
    borderColor: 'rgba(255,101,0,0.2)',
  },

  image: {
    width: '90%',
    height: '90%',
  },

  productInfo: {
    flex: 1,
  },

  brand: {
    color: '#FF6500',
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 2,
    marginBottom: 6,
  },

  name: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '900',
    lineHeight: 23,
    marginBottom: 8,
  },

  oldPrice: {
    color: '#71717A',
    fontSize: 11,
    textDecorationLine: 'line-through',
  },

  price: {
    color: '#FF6500',
    fontSize: 19,
    fontWeight: '900',
    marginVertical: 5,
  },

  stockRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },

  stockText: {
    color: '#22C55E',
    fontSize: 10,
    flexShrink: 1,
  },

  quantitySection: {
    marginTop: 18,
    padding: 12,
    backgroundColor: '#101014',
    borderRadius: 13,
    borderWidth: 1,
    borderColor: '#303038',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  smallLabel: {
    color: '#71717A',
    fontSize: 8,
    fontWeight: '800',
    letterSpacing: 1,
  },

  quantityLabel: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
    marginTop: 5,
  },

  quantityControl: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },

  quantityButton: {
    width: 37,
    height: 37,
    borderRadius: 9,
    backgroundColor: '#29292F',
    borderWidth: 1,
    borderColor: '#484850',
    alignItems: 'center',
    justifyContent: 'center',
  },

  plusButton: {
    width: 37,
    height: 37,
    borderRadius: 9,
    backgroundColor: '#FF6500',
    alignItems: 'center',
    justifyContent: 'center',
  },

  disabled: {
    opacity: 0.3,
  },

  quantityValue: {
    minWidth: 32,
    alignItems: 'center',
  },

  quantityNumber: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '900',
  },

  divider: {
    height: 1,
    backgroundColor: '#303038',
    marginVertical: 16,
  },

  totalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  totalLabel: {
    color: '#D4D4D8',
    fontSize: 13,
    fontWeight: '700',
    marginTop: 5,
  },

  totalRight: {
    alignItems: 'flex-end',
  },

  totalPrice: {
    color: '#FF6500',
    fontSize: 21,
    fontWeight: '900',
  },

  saving: {
    color: '#22C55E',
    fontSize: 10,
    marginTop: 5,
    fontWeight: '700',
  },
});