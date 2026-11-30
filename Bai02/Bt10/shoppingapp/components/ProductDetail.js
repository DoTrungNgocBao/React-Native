
// ==========================================
// TITAN TECH V2.0 - PRODUCT DETAIL
// Sinh viên: Đỗ Trung Ngọc Bảo
// MSSV: CD-CNTT18A05
// Lớp: CD-CNTT18A
// ==========================================

import React, {
  useState,
  useRef,
  useEffect,
} from 'react';

import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Animated,
  Alert,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

import {
  useDispatch,
  useSelector,
} from 'react-redux';

import {
  getDiscount,
  getCategoryName,
} from './data';

import {
  addToCart,
  selectCartItems,
} from '../store/cartSlice';

import {
  toggleFavorite,
  selectIsFavorite,
} from '../store/favoriteSlice';

import CartBadge from './CartBadge';

// Định dạng tiền
const formatPrice = (price) =>
  Number(price).toLocaleString('vi-VN') + 'đ';

// ==========================================
// PRODUCT DETAIL COMPONENT
// ==========================================

export default function ProductDetail({
  product,
  onBack,
  onCart,
}) {

  const dispatch = useDispatch();

  const [quantity, setQuantity] = useState(1);

  const [imageError, setImageError] =
    useState(false);

  const [activeTab, setActiveTab] =
    useState('spec');

  const [message, setMessage] =
    useState('');

  const fadeAnim = useRef(
    new Animated.Value(0)
  ).current;

  const slideAnim = useRef(
    new Animated.Value(25)
  ).current;

  const heartScale = useRef(
    new Animated.Value(1)
  ).current;

  const cartItems = useSelector(
    selectCartItems
  );

  const isFavorite = useSelector(
    state => selectIsFavorite(
      state,
      product?.id
    )
  );

  const cartItem = cartItems.find(
    item => item.id === product?.id
  );

  const cartQuantity =
    cartItem?.quantity || 0;

  const availableStock = Math.max(
    0,
    (product?.stock || 0) - cartQuantity
  );

  // Hiệu ứng mở màn hình
  useEffect(() => {

    setQuantity(1);
    setImageError(false);
    setMessage('');
    setActiveTab('spec');

    fadeAnim.setValue(0);
    slideAnim.setValue(25);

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

    ]).start();

  }, [product?.id, fadeAnim, slideAnim]);

  // Điều chỉnh số lượng theo tồn kho
  useEffect(() => {

    setQuantity(current =>
      Math.max(
        1,
        Math.min(current, availableStock)
      )
    );

  }, [availableStock]);

  if (!product) {

    return (
      <View style={styles.emptyContainer}>

        <Ionicons
          name="cube-outline"
          size={65}
          color="#71717A"
        />

        <Text style={styles.emptyText}>
          Không tìm thấy sản phẩm
        </Text>

        <TouchableOpacity
          onPress={onBack}
          style={styles.backHome}
        >
          <Text style={styles.buttonText}>
            QUAY LẠI
          </Text>
        </TouchableOpacity>

      </View>
    );

  }

  const discount = getDiscount(product);

  const savings = Math.max(
    0,
    (product.oldPrice || product.price)
      - product.price
  );

  const selectedTotal =
    product.price * quantity;

  const specifications = Object.entries(
    product.specs || {}
  );

  const cannotAdd = availableStock === 0;

  // ========================================
  // XỬ LÝ YÊU THÍCH
  // ========================================

  const handleFavorite = () => {

    dispatch(toggleFavorite(product));

    Animated.sequence([

      Animated.timing(heartScale, {
        toValue: 1.4,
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
  // XỬ LÝ SỐ LƯỢNG
  // ========================================

  const increaseQuantity = () => {

    if (quantity < availableStock) {
      setQuantity(value => value + 1);
    }

  };

  const decreaseQuantity = () => {

    if (quantity > 1) {
      setQuantity(value => value - 1);
    }

  };

  // ========================================
  // THÊM VÀO GIỎ HÀNG
  // ========================================

  const handleAddToCart = (
    buyNow = false
  ) => {

    if (
      cannotAdd ||
      quantity > availableStock
    ) {

      Alert.alert(
        'Thông báo',
        'Số lượng vượt quá tồn kho.'
      );

      return;

    }

    // Tương thích cartSlice hiện tại:
    // mỗi lần dispatch thêm 1 sản phẩm

    for (let i = 0; i < quantity; i++) {

      dispatch(addToCart(product));

    }

    setMessage(
      `Đã thêm ${quantity} sản phẩm vào giỏ!`
    );

    if (buyNow) {
      onCart?.();
    }

  };

  // ========================================
  // GIAO DIỆN CHÍNH
  // ========================================

  return (

    <View style={styles.container}>

      {/* HEADER */}

      <View style={styles.header}>

        <TouchableOpacity
          style={styles.iconButton}
          onPress={onBack}
        >

          <Ionicons
            name="arrow-back"
            size={24}
            color="#FF6500"
          />

        </TouchableOpacity>

        <View style={styles.headerCenter}>

          <Text style={styles.logo}>
            TITAN
            <Text style={styles.orange}>
              {' '}TECH
            </Text>
          </Text>

          <Text style={styles.headerSubtitle}>
            PRODUCT DETAILS
          </Text>

        </View>

        <CartBadge onPress={onCart} />

      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >

        <Animated.View
          style={{
            opacity: fadeAnim,
            transform: [
              { translateY: slideAnim },
            ],
          }}
        >

          {/* HÌNH ẢNH SẢN PHẨM */}

          <View style={styles.imageCard}>

            {!imageError && product.image ? (

              <Image
                source={{ uri: product.image }}
                style={styles.productImage}
                resizeMode="contain"
                onError={() =>
                  setImageError(true)
                }
              />

            ) : (

              <View style={styles.fallback}>

                <Ionicons
                  name={
                    product.icon ||
                    'cube-outline'
                  }
                  size={110}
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

            {discount > 0 && (

              <View style={styles.discountBadge}>

                <Text style={styles.discountText}>
                  -{discount}%
                </Text>

              </View>

            )}

            <Animated.View
              style={[
                styles.favoritePosition,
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
                accessibilityLabel={
                  isFavorite
                    ? 'Xóa yêu thích'
                    : 'Thêm yêu thích'
                }
              >

                <Ionicons
                  name={
                    isFavorite
                      ? 'heart'
                      : 'heart-outline'
                  }
                  size={27}
                  color={
                    isFavorite
                      ? '#EF4444'
                      : '#FFFFFF'
                  }
                />

              </TouchableOpacity>

            </Animated.View>

          </View>

          {/* THÔNG TIN SẢN PHẨM */}

          <View style={styles.labelRow}>

            <View style={styles.saleBadge}>

              <Ionicons
                name="flash"
                size={14}
                color="#FF6500"
              />

              <Text style={styles.saleText}>

                {product.flashSale
                  ? 'FLASH SALE'
                  : product.badge || 'PREMIUM'}

              </Text>

            </View>

            <Text
              style={[
                styles.stock,
                {
                  color: product.stock > 0
                    ? '#22C55E'
                    : '#EF4444',
                },
              ]}
            >

              {product.stock > 0
                ? `● Còn hàng: ${product.stock}`
                : '● Hết hàng'}

            </Text>

          </View>

          <Text style={styles.brand}>

            {product.brand?.toUpperCase()}
            {' / '}
            {getCategoryName(
              product.category
            ).toUpperCase()}

          </Text>

          <Text style={styles.productName}>
            {product.name}
          </Text>

          {/* ĐÁNH GIÁ */}

          <View style={styles.ratingRow}>

            <View style={styles.stars}>

              {[1, 2, 3, 4, 5].map(star => (

                <Ionicons
                  key={star}
                  name={
                    product.rating >= star
                      ? 'star'
                      : product.rating > star - 1
                      ? 'star-half'
                      : 'star-outline'
                  }
                  size={16}
                  color="#FACC15"
                />

              ))}

            </View>

            <Text style={styles.rating}>
              {product.rating}
            </Text>

            <Text style={styles.sold}>
              | Đã bán {product.sold}
            </Text>

          </View>

          {/* GIÁ BÁN */}

          <View style={styles.priceCard}>

            <Text style={styles.smallLabel}>
              GIÁ ƯU ĐÃI
            </Text>

            {savings > 0 && (

              <Text style={styles.oldPrice}>
                {formatPrice(product.oldPrice)}
              </Text>

            )}

            <Text style={styles.price}>
              {formatPrice(product.price)}
            </Text>

            {savings > 0 && (

              <View style={styles.savingsRow}>

                <Ionicons
                  name="pricetag-outline"
                  size={16}
                  color="#22C55E"
                />

                <Text style={styles.savingsText}>
                  Tiết kiệm {formatPrice(savings)}
                </Text>

              </View>

            )}

          </View>

          {/* CHÍNH SÁCH MINH HỌA */}

          <View style={styles.serviceRow}>

            {[
              {
                icon: 'shield-checkmark-outline',
                title: 'Bảo hành',
                text: '12 tháng',
              },
              {
                icon: 'car-outline',
                title: 'Giao hàng',
                text: 'Miễn phí',
              },
              {
                icon: 'checkmark-circle-outline',
                title: 'Sản phẩm',
                text: 'Chính hãng',
              },
            ].map(item => (

              <View
                key={item.title}
                style={styles.serviceCard}
              >

                <Ionicons
                  name={item.icon}
                  size={27}
                  color="#FF6500"
                />

                <Text style={styles.serviceTitle}>
                  {item.title}
                </Text>

                <Text style={styles.serviceText}>
                  {item.text}
                </Text>

              </View>

            ))}

          </View>

          <Text style={styles.demoNote}>
            Chính sách cửa hàng minh họa
          </Text>

          {/* TAB THÔNG SỐ VÀ MÔ TẢ */}

          <View style={styles.tabRow}>

            <TouchableOpacity
              onPress={() =>
                setActiveTab('spec')
              }
              style={[
                styles.tab,
                activeTab === 'spec'
                  && styles.activeTab,
              ]}
            >

              <Ionicons
                name="hardware-chip-outline"
                size={18}
                color={
                  activeTab === 'spec'
                    ? '#FFFFFF'
                    : '#A1A1AA'
                }
              />

              <Text
                style={[
                  styles.tabText,
                  activeTab === 'spec'
                    && styles.activeTabText,
                ]}
              >
                Thông số
              </Text>

            </TouchableOpacity>

            <TouchableOpacity
              onPress={() =>
                setActiveTab('desc')
              }
              style={[
                styles.tab,
                activeTab === 'desc'
                  && styles.activeTab,
              ]}
            >

              <Ionicons
                name="document-text-outline"
                size={18}
                color={
                  activeTab === 'desc'
                    ? '#FFFFFF'
                    : '#A1A1AA'
                }
              />

              <Text
                style={[
                  styles.tabText,
                  activeTab === 'desc'
                    && styles.activeTabText,
                ]}
              >
                Mô tả
              </Text>

            </TouchableOpacity>

          </View>

          {/* NỘI DUNG TAB */}

          <View style={styles.detailCard}>

            {activeTab === 'spec' ? (

              specifications.length > 0 ? (

                specifications.map(
                  ([key, value], index) => (

                    <View
                      key={key}
                      style={[
                        styles.specRow,
                        index % 2 === 0
                          && styles.specAlternate,
                      ]}
                    >

                      <Text style={styles.specKey}>
                        {key}
                      </Text>

                      <Text style={styles.specValue}>
                        {String(value)}
                      </Text>

                    </View>

                  )
                )

              ) : (

                <Text style={styles.description}>
                  Đang cập nhật thông số.
                </Text>

              )

            ) : (

              <Text style={styles.description}>

                {product.description ||
                  'Đang cập nhật mô tả.'}

              </Text>

            )}

          </View>

          {/* CHỌN SỐ LƯỢNG */}

          <View style={styles.quantityCard}>

            <View style={styles.quantityRow}>

              <View style={{ flex: 1 }}>

                <Text style={styles.sectionTitle}>
                  Số lượng
                </Text>

                <Text style={styles.quantityNote}>
                  Có thể thêm: {availableStock}
                </Text>

              </View>

              <View style={styles.quantityControl}>

                <TouchableOpacity
                  disabled={
                    quantity <= 1 || cannotAdd
                  }
                  onPress={decreaseQuantity}
                  style={[
                    styles.quantityButton,
                    quantity <= 1
                      && styles.disabledButton,
                  ]}
                >

                  <Ionicons
                    name="remove"
                    size={22}
                    color="#FFFFFF"
                  />

                </TouchableOpacity>

                <Text style={styles.quantityText}>

                  {cannotAdd ? 0 : quantity}

                </Text>

                <TouchableOpacity
                  disabled={
                    quantity >= availableStock
                  }
                  onPress={increaseQuantity}
                  style={[
                    styles.quantityButton,
                    quantity >= availableStock
                      && styles.disabledButton,
                  ]}
                >

                  <Ionicons
                    name="add"
                    size={22}
                    color="#FFFFFF"
                  />

                </TouchableOpacity>

              </View>

            </View>

            <View style={styles.divider} />

            <Text style={styles.smallLabel}>
              TỔNG GIÁ ĐANG CHỌN
            </Text>

            <Text style={styles.totalPrice}>

              {formatPrice(
                cannotAdd ? 0 : selectedTotal
              )}

            </Text>

            {cartQuantity > 0 && (

              <Text style={styles.quantityNote}>
                Đã có {cartQuantity} sản phẩm
                trong giỏ hàng
              </Text>

            )}

          </View>

          {/* THÔNG BÁO */}

          {message !== '' && (

            <View style={styles.messageBox}>

              <Ionicons
                name="checkmark-circle"
                size={23}
                color="#22C55E"
              />

              <Text style={styles.messageText}>
                {message}
              </Text>

            </View>

          )}

        </Animated.View>

      </ScrollView>

      {/* THANH NÚT MUA HÀNG */}

      <View style={styles.bottomBar}>

        <TouchableOpacity
          style={styles.bottomCartButton}
          onPress={onCart}
        >

          <Ionicons
            name="bag-handle-outline"
            size={24}
            color="#FF6500"
          />

          <Text style={styles.bottomCartText}>
            Giỏ hàng
          </Text>

        </TouchableOpacity>

        <TouchableOpacity
          disabled={cannotAdd}
          onPress={() =>
            handleAddToCart(false)
          }
          style={[
            styles.addButton,
            cannotAdd && styles.disabledButton,
          ]}
        >

          <Ionicons
            name="cart-outline"
            size={19}
            color="#FF6500"
          />

          <Text style={styles.addButtonText}>

            {cannotAdd
              ? 'HẾT SỐ LƯỢNG'
              : 'THÊM GIỎ'}

          </Text>

        </TouchableOpacity>

        <TouchableOpacity
          disabled={cannotAdd}
          onPress={() =>
            handleAddToCart(true)
          }
          style={[
            styles.buyWrapper,
            cannotAdd && styles.disabledButton,
          ]}
        >

          <LinearGradient
            colors={['#FF8500', '#FF4500']}
            style={styles.buyButton}
          >

            <Ionicons
              name="flash"
              size={18}
              color="#FFFFFF"
            />

            <Text style={styles.buttonText}>
              MUA NGAY
            </Text>

          </LinearGradient>

        </TouchableOpacity>

      </View>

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
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: '#111115',
    borderBottomWidth: 1,
    borderBottomColor: '#29292F',
  },

  iconButton: {
    width: 43,
    height: 43,
    borderRadius: 13,
    backgroundColor: '#24242A',
    justifyContent: 'center',
    alignItems: 'center',
  },

  headerCenter: {
    flex: 1,
    alignItems: 'center',
  },

  logo: {
    color: '#FFFFFF',
    fontSize: 23,
    fontWeight: '900',
    letterSpacing: 1,
  },

  orange: {
    color: '#FF6500',
  },

  headerSubtitle: {
    color: '#71717A',
    fontSize: 9,
    letterSpacing: 2,
    marginTop: 3,
  },

  scroll: {
    padding: 16,
    paddingBottom: 30,
  },

  imageCard: {
    height: 310,
    backgroundColor: '#18181D',
    borderRadius: 22,
    borderWidth: 1,
    borderColor: '#303038',
    overflow: 'hidden',
    position: 'relative',
  },

  productImage: {
    width: '100%',
    height: '100%',
  },

  fallback: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  fallbackText: {
    color: '#71717A',
    letterSpacing: 4,
    fontWeight: 'bold',
    marginTop: 15,
  },

  discountBadge: {
    position: 'absolute',
    top: 14,
    left: 14,
    backgroundColor: '#FF6500',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 9,
  },

  discountText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '900',
  },

  favoritePosition: {
    position: 'absolute',
    top: 12,
    right: 12,
  },

  favoriteButton: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: '#24242A',
    borderWidth: 1,
    borderColor: '#52525B',
    alignItems: 'center',
    justifyContent: 'center',
  },

  labelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 18,
  },

  saleBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#352015',
    padding: 7,
    borderRadius: 7,
    gap: 5,
  },

  saleText: {
    color: '#FF6500',
    fontSize: 11,
    fontWeight: '900',
  },

  stock: {
    fontSize: 11,
    fontWeight: '700',
  },

  brand: {
    color: '#A1A1AA',
    fontSize: 11,
    letterSpacing: 1.5,
    marginTop: 17,
    fontWeight: '700',
  },

  productName: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: '900',
    marginTop: 8,
    lineHeight: 36,
  },

  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    marginTop: 12,
    flexWrap: 'wrap',
  },

  stars: {
    flexDirection: 'row',
    gap: 2,
  },

  rating: {
    color: '#FACC15',
    fontWeight: 'bold',
    fontSize: 13,
  },

  sold: {
    color: '#A1A1AA',
    fontSize: 12,
  },

  priceCard: {
    backgroundColor: '#201710',
    borderWidth: 1,
    borderColor: '#55301A',
    borderRadius: 17,
    padding: 17,
    marginTop: 20,
  },

  smallLabel: {
    color: '#A1A1AA',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1,
  },

  oldPrice: {
    color: '#71717A',
    textDecorationLine: 'line-through',
    fontSize: 15,
    marginTop: 10,
  },

  price: {
    color: '#FF6500',
    fontSize: 33,
    fontWeight: '900',
    marginTop: 5,
  },

  savingsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    marginTop: 10,
  },

  savingsText: {
    color: '#22C55E',
    fontSize: 13,
    fontWeight: '700',
  },

  serviceRow: {
    flexDirection: 'row',
    gap: 9,
    marginTop: 16,
  },

  serviceCard: {
    flex: 1,
    backgroundColor: '#18181D',
    borderRadius: 13,
    borderWidth: 1,
    borderColor: '#303038',
    paddingVertical: 15,
    alignItems: 'center',
  },

  serviceTitle: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 12,
    marginTop: 9,
  },

  serviceText: {
    color: '#A1A1AA',
    fontSize: 10,
    marginTop: 5,
  },

  demoNote: {
    color: '#71717A',
    fontSize: 10,
    textAlign: 'center',
    marginTop: 7,
  },

  tabRow: {
    flexDirection: 'row',
    backgroundColor: '#18181D',
    borderRadius: 12,
    padding: 5,
    marginTop: 23,
    gap: 5,
  },

  tab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 13,
    borderRadius: 9,
    gap: 7,
  },

  activeTab: {
    backgroundColor: '#FF6500',
  },

  tabText: {
    color: '#A1A1AA',
    fontSize: 13,
    fontWeight: '700',
  },

  activeTabText: {
    color: '#FFFFFF',
  },

  detailCard: {
    backgroundColor: '#18181D',
    borderRadius: 13,
    overflow: 'hidden',
    marginTop: 12,
    borderWidth: 1,
    borderColor: '#303038',
  },

  specRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    gap: 12,
  },

  specAlternate: {
    backgroundColor: '#202026',
  },

  specKey: {
    flex: 1,
    color: '#A1A1AA',
    fontSize: 13,
  },

  specValue: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '600',
    textAlign: 'right',
  },

  description: {
    color: '#D4D4D8',
    fontSize: 15,
    lineHeight: 25,
    padding: 17,
  },

  quantityCard: {
    backgroundColor: '#18181D',
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#303038',
    padding: 16,
    marginTop: 18,
  },

  quantityRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '800',
  },

  quantityNote: {
    color: '#A1A1AA',
    fontSize: 11,
    marginTop: 6,
  },

  quantityControl: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },

  quantityButton: {
    width: 37,
    height: 37,
    backgroundColor: '#FF6500',
    borderRadius: 9,
    justifyContent: 'center',
    alignItems: 'center',
  },

  disabledButton: {
    opacity: 0.4,
  },

  quantityText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '900',
    minWidth: 24,
    textAlign: 'center',
  },

  divider: {
    height: 1,
    backgroundColor: '#303038',
    marginVertical: 17,
  },

  totalPrice: {
    color: '#FF6500',
    fontSize: 26,
    fontWeight: '900',
    marginTop: 8,
  },

  messageBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#10271C',
    borderWidth: 1,
    borderColor: '#166534',
    borderRadius: 12,
    padding: 13,
    marginTop: 15,
    gap: 9,
  },

  messageText: {
    flex: 1,
    color: '#4ADE80',
    fontWeight: '700',
    fontSize: 13,
  },

  bottomBar: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    paddingBottom: 16,
    backgroundColor: '#15151B',
    borderTopWidth: 1,
    borderTopColor: '#303038',
    gap: 9,
  },

  bottomCartButton: {
    alignItems: 'center',
    paddingHorizontal: 6,
  },

  bottomCartText: {
    color: '#A1A1AA',
    fontSize: 10,
    marginTop: 4,
  },

  addButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#FF6500',
    borderRadius: 11,
    paddingVertical: 15,
    gap: 5,
  },

  addButtonText: {
    color: '#FF6500',
    fontSize: 11,
    fontWeight: '900',
    flexShrink: 1,
  },

  buyWrapper: {
    flex: 1,
    borderRadius: 11,
    overflow: 'hidden',
  },

  buyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    gap: 5,
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '900',
  },

  emptyContainer: {
    flex: 1,
    backgroundColor: '#0C0C0E',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 20,
  },

  emptyText: {
    color: '#FFFFFF',
    fontSize: 17,
  },

  backHome: {
    backgroundColor: '#FF6500',
    padding: 15,
    borderRadius: 10,
  },

});
