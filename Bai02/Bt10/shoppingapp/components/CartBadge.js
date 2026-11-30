
// ==========================================
// TITAN TECH - CART BADGE
// Sinh viên: Đỗ Trung Ngọc Bảo
// MSSV: CD-CNTT18A05
// ==========================================

import React, { useEffect, useRef } from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { useSelector } from 'react-redux';

export default function CartBadge({ onPress }) {

  // Lấy dữ liệu giỏ hàng từ Redux
  const items = useSelector(
    (state) => state.cart.items
  );

  // Tính tổng số lượng sản phẩm
  const totalQuantity = items.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const scale = useRef(
    new Animated.Value(1)
  ).current;

  const badgeScale = useRef(
    new Animated.Value(1)
  ).current;

  // Hiệu ứng khi số lượng thay đổi
  useEffect(() => {
    Animated.sequence([
      Animated.timing(badgeScale, {
        toValue: 1.4,
        duration: 120,
        useNativeDriver: true,
      }),

      Animated.spring(badgeScale, {
        toValue: 1,
        friction: 4,
        tension: 100,
        useNativeDriver: true,
      }),
    ]).start();
  }, [totalQuantity]);

  // Hiệu ứng khi nhấn biểu tượng
  const handlePressIn = () => {
    Animated.spring(scale, {
      toValue: 0.9,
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

  return (
    <Animated.View
      style={{
        transform: [{ scale }],
      }}
    >
      <TouchableOpacity
        activeOpacity={0.9}
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        accessibilityRole="button"
        accessibilityLabel={
          `Giỏ hàng, ${totalQuantity} sản phẩm`
        }
        style={styles.container}
      >
        <View style={styles.decorLine} />

        <Ionicons
          name="bag-handle-outline"
          size={26}
          color="#FF6500"
        />

        {/* Hiển thị số lượng sản phẩm */}
        {totalQuantity > 0 && (
          <Animated.View
            style={[
              styles.badge,
              {
                transform: [
                  { scale: badgeScale },
                ],
              },
            ]}
          >
            <Text style={styles.badgeText}>
              {totalQuantity > 99
                ? '99+'
                : totalQuantity}
            </Text>
          </Animated.View>
        )}

        {/* Đèn trạng thái */}
        <View
          style={[
            styles.statusDot,
            {
              backgroundColor:
                totalQuantity > 0
                  ? '#22C55E'
                  : '#52525B',
            },
          ]}
        />

      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 54,
    height: 54,
    borderRadius: 15,
    backgroundColor: '#24170F',
    borderWidth: 1,
    borderColor: '#FF6500',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',

    shadowColor: '#FF6500',
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 4,
  },

  decorLine: {
    position: 'absolute',
    top: 0,
    left: 15,
    right: 15,
    height: 2,
    backgroundColor: '#FF6500',
  },

  badge: {
    position: 'absolute',
    top: -7,
    right: -7,
    minWidth: 24,
    height: 24,
    paddingHorizontal: 4,
    borderRadius: 12,
    backgroundColor: '#FF6500',
    borderWidth: 2,
    borderColor: '#101014',
    alignItems: 'center',
    justifyContent: 'center',
  },

  badgeText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '900',
  },

  statusDot: {
    position: 'absolute',
    bottom: 5,
    right: 6,
    width: 5,
    height: 5,
    borderRadius: 3,
  },
});
