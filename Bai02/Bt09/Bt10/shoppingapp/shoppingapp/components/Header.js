
// ==========================================
// TITAN TECH V2.0 - HEADER COMPONENT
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

import {
  selectFavoriteCount,
} from '../store/favoriteSlice';

import CartBadge from './CartBadge';

// ==========================================
// COMPONENT ICON BUTTON
// ==========================================

function HeaderButton({
  icon,
  count = 0,
  color = '#FFFFFF',
  onPress,
  label,
}) {

  const scale = useRef(
    new Animated.Value(1)
  ).current;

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

    onPress?.();

  };

  return (

    <Animated.View
      style={{
        transform: [{ scale }],
      }}
    >

      <TouchableOpacity
        style={styles.iconButton}
        onPress={handlePress}
        activeOpacity={0.8}
        accessibilityRole="button"
        accessibilityLabel={label}
      >

        <Ionicons
          name={icon}
          size={23}
          color={color}
        />

        {count > 0 && (

          <View style={styles.badge}>

            <Text style={styles.badgeText}>

              {count > 99 ? '99+' : count}

            </Text>

          </View>

        )}

      </TouchableOpacity>

    </Animated.View>

  );

}

// ==========================================
// HEADER COMPONENT
// ==========================================

export default function Header({

  onHome,
  onCart,
  onFavorite,
  onNotification,
  notificationCount = 3,

}) {

  // Số lượng yêu thích từ Redux
  const favoriteCount = useSelector(
    selectFavoriteCount
  );

  return (

    <View style={styles.container}>

      {/* THANH TIÊU ĐỀ */}

      <View style={styles.headerRow}>

        {/* LOGO TITAN TECH */}

        <TouchableOpacity
          style={styles.brandContainer}
          onPress={onHome}
          activeOpacity={0.8}
        >

          <LinearGradient
            colors={[
              '#FF9500',
              '#FF6500',
              '#FF4500',
            ]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.logoBox}
          >

            <Ionicons
              name="flash"
              size={28}
              color="#FFFFFF"
            />

          </LinearGradient>

          <View style={styles.brandText}>

            <Text
              style={styles.logo}
              numberOfLines={1}
              adjustsFontSizeToFit
            >

              TITAN
              <Text style={styles.logoOrange}>
                {' '}TECH
              </Text>

            </Text>

            <Text
              style={styles.slogan}
              numberOfLines={1}
              adjustsFontSizeToFit
            >
              NEXT LEVEL TECHNOLOGY
            </Text>

          </View>

        </TouchableOpacity>

        {/* NHÓM NÚT CHỨC NĂNG */}

        <View style={styles.actions}>

          {/* THÔNG BÁO */}

          <HeaderButton
            icon="notifications-outline"
            count={notificationCount}
            onPress={onNotification}
            label="Thông báo"
          />

          {/* YÊU THÍCH */}

          <HeaderButton
            icon={
              favoriteCount > 0
                ? 'heart'
                : 'heart-outline'
            }
            color={
              favoriteCount > 0
                ? '#EF4444'
                : '#FFFFFF'
            }
            count={favoriteCount}
            onPress={onFavorite}
            label="Sản phẩm yêu thích"
          />

          {/* GIỎ HÀNG REDUX */}

          <CartBadge
            onPress={onCart}
          />

        </View>

      </View>

      {/* ĐƯỜNG VIỀN GRADIENT */}

      <LinearGradient
        colors={[
          '#0C0C0E',
          '#FF6500',
          '#FF9500',
          '#FF6500',
          '#0C0C0E',
        ]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.bottomLine}
      />

    </View>

  );

}

// ==========================================
// STYLE - TITAN TECH DARK ORANGE
// ==========================================

const styles = StyleSheet.create({

  container: {
    backgroundColor: '#111115',
    borderBottomWidth: 1,
    borderBottomColor: '#29292F',
  },

  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    paddingVertical: 14,
    gap: 8,
  },

  brandContainer: {
    flex: 1,
    minWidth: 0,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },

  logoBox: {
    width: 43,
    height: 43,
    borderRadius: 13,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
    shadowColor: '#FF6500',
    shadowOpacity: 0.4,
    shadowRadius: 8,
    shadowOffset: {
      width: 0,
      height: 3,
    },
  },

  brandText: {
    flex: 1,
    minWidth: 0,
  },

  logo: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '900',
    letterSpacing: 0.5,
  },

  logoOrange: {
    color: '#FF6500',
  },

  slogan: {
    color: '#A1A1AA',
    fontSize: 8,
    fontWeight: '600',
    letterSpacing: 0.8,
    marginTop: 4,
  },

  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },

  iconButton: {
    width: 39,
    height: 39,
    borderRadius: 12,
    backgroundColor: '#24242A',
    borderWidth: 1,
    borderColor: '#35353D',
    justifyContent: 'center',
    alignItems: 'center',
  },

  badge: {
    position: 'absolute',
    top: -5,
    right: -5,
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: '#FF6500',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 3,
    borderWidth: 1.5,
    borderColor: '#111115',
  },

  badgeText: {
    color: '#FFFFFF',
    fontSize: 9,
    fontWeight: '900',
  },

  bottomLine: {
    height: 2,
    width: '100%',
  },

});
