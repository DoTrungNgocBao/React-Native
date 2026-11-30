
// ==========================================
// TITAN TECH V2.0 - BOTTOM MENU
// Sinh viên: Đỗ Trung Ngọc Bảo
// MSSV: CD-CNTT18A05
// Lớp: CD-CNTT18A
// ==========================================

import React, {
  useRef,
  useEffect,
} from 'react';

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

import {
  selectTotalQuantity,
} from '../store/cartSlice';

import {
  selectFavoriteCount,
} from '../store/favoriteSlice';

// ==========================================
// DANH SÁCH MENU
// ==========================================

const MENU_ITEMS = [

  {
    id: 'home',
    label: 'Trang chủ',
    icon: 'home-outline',
    activeIcon: 'home',
  },

  {
    id: 'category',
    label: 'Danh mục',
    icon: 'grid-outline',
    activeIcon: 'grid',
  },

  {
    id: 'favorite',
    label: 'Yêu thích',
    icon: 'heart-outline',
    activeIcon: 'heart',
  },

  {
    id: 'cart',
    label: 'Giỏ hàng',
    icon: 'bag-handle-outline',
    activeIcon: 'bag-handle',
  },

  {
    id: 'profile',
    label: 'Tài khoản',
    icon: 'person-outline',
    activeIcon: 'person',
  },

];

// ==========================================
// COMPONENT MENU ITEM
// ==========================================

function MenuItem({
  item,
  active,
  count = 0,
  onPress,
}) {

  const scale = useRef(
    new Animated.Value(1)
  ).current;

  const translateY = useRef(
    new Animated.Value(0)
  ).current;

  const badgeScale = useRef(
    new Animated.Value(1)
  ).current;

  // Hiệu ứng khi chọn menu

  useEffect(() => {

    Animated.spring(translateY, {
      toValue: active ? -3 : 0,
      friction: 5,
      useNativeDriver: true,
    }).start();

  }, [active, translateY]);

  // Hiệu ứng khi số lượng thay đổi

  useEffect(() => {

    if (count > 0) {

      badgeScale.setValue(0.7);

      Animated.spring(badgeScale, {
        toValue: 1,
        friction: 3,
        tension: 120,
        useNativeDriver: true,
      }).start();

    }

  }, [count, badgeScale]);

  // Xử lý khi nhấn menu

  const handlePress = () => {

    Animated.sequence([

      Animated.timing(scale, {
        toValue: 0.85,
        duration: 100,
        useNativeDriver: true,
      }),

      Animated.spring(scale, {
        toValue: 1,
        friction: 4,
        useNativeDriver: true,
      }),

    ]).start();

    onPress?.(item.id);

  };

  return (

    <TouchableOpacity
      style={styles.menuItem}
      onPress={handlePress}
      activeOpacity={0.8}
      accessibilityRole="tab"
      accessibilityLabel={item.label}
      accessibilityState={{
        selected: active,
      }}
    >

      <Animated.View
        style={[
          styles.animatedItem,
          {
            transform: [
              { scale },
              { translateY },
            ],
          },
        ]}
      >

        {/* BIỂU TƯỢNG MENU */}

        <View
          style={[
            styles.iconContainer,
            active &&
              styles.activeIconContainer,
          ]}
        >

          <Ionicons
            name={
              active
                ? item.activeIcon
                : item.icon
            }
            size={25}
            color={
              active
                ? '#FF6500'
                : '#A1A1AA'
            }
          />

          {/* SỐ LƯỢNG REDUX */}

          {count > 0 && (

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

                {count > 99
                  ? '99+'
                  : count}

              </Text>

            </Animated.View>

          )}

        </View>

        {/* TÊN MENU */}

        <Text
          numberOfLines={1}
          adjustsFontSizeToFit
          style={[
            styles.menuLabel,
            active &&
              styles.activeMenuLabel,
          ]}
        >

          {item.label}

        </Text>

      </Animated.View>

      {/* ĐƯỜNG CHỈ BÁO */}

      <View style={styles.indicatorSpace}>

        {active && (

          <LinearGradient
            colors={[
              '#FF9500',
              '#FF4500',
            ]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.indicator}
          />

        )}

      </View>

    </TouchableOpacity>

  );

}

// ==========================================
// COMPONENT BOTTOM MENU
// ==========================================

export default function BottomMenu({

  activeScreen = 'home',
  onNavigate,

}) {

  // Tổng số lượng giỏ hàng Redux

  const cartQuantity = useSelector(
    selectTotalQuantity
  );

  // Tổng sản phẩm yêu thích Redux

  const favoriteCount = useSelector(
    selectFavoriteCount
  );

  const getBadgeCount = (id) => {

    if (id === 'cart') {
      return cartQuantity;
    }

    if (id === 'favorite') {
      return favoriteCount;
    }

    return 0;

  };

  return (

    <View style={styles.container}>

      {/* ĐƯỜNG VIỀN GRADIENT */}

      <LinearGradient
        colors={[
          '#15151B',
          '#713000',
          '#FF6500',
          '#713000',
          '#15151B',
        ]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.topLine}
      />

      {/* THANH MENU CHÍNH */}

      <View style={styles.menuRow}>

        {MENU_ITEMS.map(item => (

          <MenuItem
            key={item.id}
            item={item}
            active={
              activeScreen === item.id
            }
            count={
              getBadgeCount(item.id)
            }
            onPress={onNavigate}
          />

        ))}

      </View>

    </View>

  );

}

// ==========================================
// STYLE - TITAN TECH V2.0
// ==========================================

const styles = StyleSheet.create({

  container: {
    backgroundColor: '#15151B',
    borderTopWidth: 1,
    borderTopColor: '#303038',
    elevation: 12,
    shadowColor: '#000000',
    shadowOpacity: 0.4,
    shadowRadius: 12,
    shadowOffset: {
      width: 0,
      height: -4,
    },
  },

  topLine: {
    width: '100%',
    height: 2,
  },

  menuRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingHorizontal: 5,
    paddingTop: 9,
    paddingBottom: 12,
  },

  menuItem: {
    flex: 1,
    minWidth: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },

  animatedItem: {
    alignItems: 'center',
    width: '100%',
  },

  iconContainer: {
    width: 45,
    height: 39,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },

  activeIconContainer: {
    backgroundColor: '#352015',
  },

  menuLabel: {
    color: '#A1A1AA',
    fontSize: 10,
    fontWeight: '600',
    marginTop: 6,
    textAlign: 'center',
  },

  activeMenuLabel: {
    color: '#FF6500',
    fontWeight: '900',
  },

  badge: {
    position: 'absolute',
    top: -4,
    right: -4,
    minWidth: 18,
    height: 18,
    borderRadius: 10,
    paddingHorizontal: 3,
    backgroundColor: '#FF6500',
    borderWidth: 1.5,
    borderColor: '#15151B',
    alignItems: 'center',
    justifyContent: 'center',
  },

  badgeText: {
    color: '#FFFFFF',
    fontSize: 9,
    fontWeight: '900',
  },

  indicatorSpace: {
    height: 4,
    marginTop: 7,
    justifyContent: 'center',
    alignItems: 'center',
  },

  indicator: {
    width: 23,
    height: 3,
    borderRadius: 3,
  },

});
