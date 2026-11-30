
// ==========================================
// TITAN TECH V2.0 - PRODUCT CARD
// Sinh viên: Đỗ Trung Ngọc Bảo
// MSSV: CD-CNTT18A05
// Lớp: CD-CNTT18A
// ==========================================

import React, { useRef, useState } from 'react';

import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  Animated,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useDispatch, useSelector } from 'react-redux';

import { getDiscount } from './data';

import {
  addToCart,
  selectCartItems,
} from '../store/cartSlice';

import {
  toggleFavorite,
  selectIsFavorite,
} from '../store/favoriteSlice';

// Định dạng tiền Việt Nam
const formatPrice = (price) =>
  Number(price).toLocaleString('vi-VN') + 'đ';

// ==========================================
// COMPONENT PRODUCT CARD
// ==========================================

export default function ProductCard({
  product,
  onPress,
}) {

  const dispatch = useDispatch();

  const [imageError, setImageError] =
    useState(false);

  const [added, setAdded] =
    useState(false);

  const scale = useRef(
    new Animated.Value(1)
  ).current;

  const heartScale = useRef(
    new Animated.Value(1)
  ).current;

  // Lấy dữ liệu Redux
  const cartItems = useSelector(
    selectCartItems
  );

  const isFavorite = useSelector(
    state => selectIsFavorite(
      state,
      product.id
    )
  );

  const cartItem = cartItems.find(
    item => item.id === product.id
  );

  const quantity = cartItem?.quantity || 0;

  const discount = getDiscount(product);

  const outOfStock = product.stock <= 0;

  const reachedLimit =
    quantity >= product.stock;

  // ========================================
  // THÊM SẢN PHẨM VÀO GIỎ HÀNG
  // ========================================

  const handleAddToCart = () => {

    if (outOfStock || reachedLimit) {
      return;
    }

    dispatch(addToCart(product));

    setAdded(true);

    Animated.sequence([

      Animated.timing(scale, {
        toValue: 0.92,
        duration: 100,
        useNativeDriver: true,
      }),

      Animated.spring(scale, {
        toValue: 1,
        friction: 4,
        tension: 120,
        useNativeDriver: true,
      }),

    ]).start(() => {
      setAdded(false);
    });

  };

  // ========================================
  // THÊM HOẶC XÓA YÊU THÍCH
  // ========================================

  const handleFavorite = () => {

    dispatch(toggleFavorite(product));

    Animated.sequence([

      Animated.timing(heartScale, {
        toValue: 1.35,
        duration: 120,
        useNativeDriver: true,
      }),

      Animated.spring(heartScale, {
        toValue: 1,
        friction: 3,
        useNativeDriver: true,
      }),

    ]).start();

  };

  // ========================================
  // GIAO DIỆN
  // ========================================

  return (

    <Animated.View
      style={[
        styles.card,
        {
          transform: [{ scale }],
        },
      ]}
    >

      {/* KHU VỰC HÌNH ẢNH */}

      <View style={styles.imageContainer}>

        <TouchableOpacity
          activeOpacity={0.85}
          onPress={() => onPress?.(product)}
          style={styles.imageButton}
        >

          {!imageError && product.image ? (

            <Image
              source={{ uri: product.image }}
              style={styles.image}
              resizeMode="cover"
              onError={() => setImageError(true)}
            />

          ) : (

            <View style={styles.fallback}>

              <Ionicons
                name={
                  product.icon ||
                  'cube-outline'
                }
                size={58}
                color={
                  product.color ||
                  '#FF6500'
                }
              />

              <Text style={styles.fallbackText}>
                TITAN TECH
              </Text>

            </View>

          )}

        </TouchableOpacity>

        {/* PHẦN TRĂM GIẢM GIÁ */}

        {discount > 0 && (

          <View style={styles.discountBadge}>

            <Text style={styles.discountText}>
              -{discount}%
            </Text>

          </View>

        )}

        {/* NÚT YÊU THÍCH */}

        <Animated.View
          style={[
            styles.favoriteContainer,
            {
              transform: [
                { scale: heartScale },
              ],
            },
          ]}
        >

          <TouchableOpacity
            style={styles.favoriteButton}
            onPress={handleFavorite}
            activeOpacity={0.7}
            accessibilityRole="button"
            accessibilityLabel={
              isFavorite
                ? 'Xóa khỏi yêu thích'
                : 'Thêm vào yêu thích'
            }
          >

            <Ionicons
              name={
                isFavorite
                  ? 'heart'
                  : 'heart-outline'
              }
              size={22}
              color={
                isFavorite
                  ? '#EF4444'
                  : '#FFFFFF'
              }
            />

          </TouchableOpacity>

        </Animated.View>

        {/* SỐ LƯỢNG TRONG GIỎ */}

        {quantity > 0 && (

          <View style={styles.cartBadge}>

            <Ionicons
              name="bag-handle"
              size={12}
              color="#FFFFFF"
            />

            <Text style={styles.cartBadgeText}>
              {quantity}
            </Text>

          </View>

        )}

      </View>

      {/* THÔNG TIN SẢN PHẨM */}

      <View style={styles.content}>

        {/* FLASH SALE */}

        <View style={styles.labelRow}>

          {product.flashSale ? (

            <View style={styles.flashSale}>

              <Ionicons
                name="flash"
                size={11}
                color="#FF6500"
              />

              <Text style={styles.flashText}>
                FLASH SALE
              </Text>

            </View>

          ) : (

            <Text
              style={styles.productBadge}
              numberOfLines={1}
            >
              {product.badge || 'TITAN TECH'}
            </Text>

          )}

        </View>

        {/* THƯƠNG HIỆU */}

        <Text style={styles.brand}>
          {product.brand?.toUpperCase()}
        </Text>

        {/* TÊN SẢN PHẨM */}

        <TouchableOpacity
          onPress={() => onPress?.(product)}
          activeOpacity={0.8}
        >

          <Text
            style={styles.productName}
            numberOfLines={2}
          >
            {product.name}
          </Text>

        </TouchableOpacity>

        {/* ĐÁNH GIÁ VÀ ĐÃ BÁN */}

        <View style={styles.ratingRow}>

          <Ionicons
            name="star"
            size={13}
            color="#FACC15"
          />

          <Text style={styles.rating}>
            {product.rating}
          </Text>

          <View style={styles.separator} />

          <Text
            style={styles.sold}
            numberOfLines={1}
          >
            Đã bán {product.sold}
          </Text>

        </View>

        {/* GIÁ SẢN PHẨM */}

        <View style={styles.priceContainer}>

          <Text style={styles.oldPrice}>

            {product.oldPrice > product.price
              ? formatPrice(product.oldPrice)
              : ' '}

          </Text>

          <Text
            style={styles.price}
            adjustsFontSizeToFit
            numberOfLines={1}
          >
            {formatPrice(product.price)}
          </Text>

        </View>

        {/* TÌNH TRẠNG TỒN KHO */}

        <View style={styles.stockRow}>

          <View
            style={[
              styles.stockDot,
              {
                backgroundColor: outOfStock
                  ? '#EF4444'
                  : '#22C55E',
              },
            ]}
          />

          <Text
            style={[
              styles.stockText,
              {
                color: outOfStock
                  ? '#EF4444'
                  : '#22C55E',
              },
            ]}
          >

            {outOfStock
              ? 'Hết hàng'
              : `Còn hàng: ${product.stock}`}

          </Text>

        </View>

        {/* NÚT THÊM GIỎ HÀNG */}

        <TouchableOpacity
          onPress={handleAddToCart}
          disabled={outOfStock || reachedLimit}
          activeOpacity={0.8}
          accessibilityRole="button"
          style={styles.addButtonWrapper}
        >

          <LinearGradient
            colors={
              outOfStock || reachedLimit
                ? ['#3F3F46', '#27272A']
                : added
                ? ['#22C55E', '#15803D']
                : ['#FF8500', '#FF4500']
            }
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.addButton}
          >

            <Ionicons
              name={
                added
                  ? 'checkmark-circle'
                  : 'cart-outline'
              }
              size={17}
              color="#FFFFFF"
            />

            <Text
              style={styles.addButtonText}
              numberOfLines={1}
            >

              {outOfStock
                ? 'HẾT HÀNG'
                : reachedLimit
                ? 'ĐẠT GIỚI HẠN'
                : added
                ? 'ĐÃ THÊM'
                : 'THÊM VÀO GIỎ'}

            </Text>

          </LinearGradient>

        </TouchableOpacity>

      </View>

    </Animated.View>

  );

}

// ==========================================
// STYLE - TITAN TECH DARK ORANGE
// ==========================================

const styles = StyleSheet.create({

  card: {
    flex: 1,
    backgroundColor: '#18181D',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#303038',
    overflow: 'hidden',
    marginBottom: 12,
    elevation: 5,
    shadowColor: '#000000',
    shadowOpacity: 0.25,
    shadowRadius: 8,
    shadowOffset: {
      width: 0,
      height: 4,
    },
  },

  imageContainer: {
    height: 165,
    backgroundColor: '#101014',
    position: 'relative',
  },

  imageButton: {
    width: '100%',
    height: '100%',
  },

  image: {
    width: '100%',
    height: '100%',
  },

  fallback: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#15151B',
  },

  fallbackText: {
    marginTop: 10,
    color: '#71717A',
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 2,
  },

  discountBadge: {
    position: 'absolute',
    top: 10,
    left: 10,
    backgroundColor: '#FF6500',
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 7,
  },

  discountText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '900',
  },

  favoriteContainer: {
    position: 'absolute',
    top: 8,
    right: 8,
  },

  favoriteButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#52525B',
  },

  cartBadge: {
    position: 'absolute',
    bottom: 10,
    right: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: '#FF6500',
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 8,
  },

  cartBadgeText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: 'bold',
  },

  content: {
    padding: 11,
    flex: 1,
  },

  labelRow: {
    height: 23,
    justifyContent: 'center',
  },

  flashSale: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: '#352015',
    borderRadius: 5,
    paddingHorizontal: 5,
    paddingVertical: 4,
    gap: 3,
  },

  flashText: {
    color: '#FF6500',
    fontSize: 9,
    fontWeight: '900',
  },

  productBadge: {
    color: '#FF8500',
    fontSize: 9,
    fontWeight: 'bold',
  },

  brand: {
    color: '#A1A1AA',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1,
    marginTop: 7,
    marginBottom: 5,
  },

  productName: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
    lineHeight: 19,
    minHeight: 38,
  },

  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 7,
  },

  rating: {
    color: '#FACC15',
    fontSize: 11,
    fontWeight: 'bold',
  },

  separator: {
    width: 1,
    height: 10,
    backgroundColor: '#52525B',
    marginHorizontal: 2,
  },

  sold: {
    flexShrink: 1,
    color: '#A1A1AA',
    fontSize: 10,
  },

  priceContainer: {
    marginTop: 12,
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
    marginTop: 4,
  },

  stockRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginTop: 10,
    marginBottom: 12,
  },

  stockDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },

  stockText: {
    fontSize: 10,
    fontWeight: '600',
  },

  addButtonWrapper: {
    borderRadius: 9,
    overflow: 'hidden',
    marginTop: 'auto',
  },

  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 4,
    gap: 5,
  },

  addButtonText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '900',
    flexShrink: 1,
  },

});
