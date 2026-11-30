
// ==========================================
// TITAN TECH V2.0 - BANNER COMPONENT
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
  StyleSheet,
  TouchableOpacity,
  Animated,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

// ==========================================
// DỮ LIỆU BANNER
// ==========================================

const BANNERS = [

  {
    id: 1,
    badge: 'FLASH SALE',
    title: 'BÙNG NỔ\nCÔNG NGHỆ',
    description:
      'Ưu đãi đến 30% cho sản phẩm công nghệ',
    button: 'Khám phá ngay',
    category: 'all',
    icon: 'flash',
    color: '#FF6500',
    image:
      'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=900&q=80',
    gradient: [
      '#0C0C0E',
      '#321B0E',
      '#713000',
    ],
  },

  {
    id: 2,
    badge: 'GAMING COLLECTION',
    title: 'NÂNG TẦM\nTRẢI NGHIỆM',
    description:
      'Laptop Gaming hiệu năng vượt trội',
    button: 'Xem Laptop',
    category: 'laptop',
    icon: 'game-controller',
    color: '#A78BFA',
    image:
      'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=900&q=80',
    gradient: [
      '#0C0C0E',
      '#241437',
      '#48206E',
    ],
  },

  {
    id: 3,
    badge: 'PREMIUM AUDIO',
    title: 'ĐÁNH THỨC\nÂM THANH',
    description:
      'Khám phá thế giới âm thanh cao cấp',
    button: 'Xem tai nghe',
    category: 'audio',
    icon: 'headset',
    color: '#38BDF8',
    image:
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=900&q=80',
    gradient: [
      '#0C0C0E',
      '#102A3A',
      '#075985',
    ],
  },

];

// ==========================================
// COMPONENT BANNER
// ==========================================

export default function Banner({
  onExplore,
}) {

  const [activeIndex, setActiveIndex] =
    useState(0);

  const [imageError, setImageError] =
    useState(false);

  const fadeAnim = useRef(
    new Animated.Value(1)
  ).current;

  const slideAnim = useRef(
    new Animated.Value(0)
  ).current;

  const banner = BANNERS[activeIndex];

  // ========================================
  // TỰ ĐỘNG CHUYỂN BANNER SAU 5 GIÂY
  // ========================================

  useEffect(() => {

    const timer = setInterval(() => {

      setActiveIndex(current =>
        (current + 1) % BANNERS.length
      );

    }, 5000);

    return () => clearInterval(timer);

  }, [activeIndex]);

  // ========================================
  // HIỆU ỨNG KHI CHUYỂN BANNER
  // ========================================

  useEffect(() => {

    setImageError(false);

    fadeAnim.setValue(0);
    slideAnim.setValue(18);

    const animation = Animated.parallel([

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

    ]);

    animation.start();

    return () => animation.stop();

  }, [activeIndex, fadeAnim, slideAnim]);

  // Chuyển banner tiếp theo
  const nextBanner = () => {

    setActiveIndex(current =>
      (current + 1) % BANNERS.length
    );

  };

  // Quay lại banner trước
  const previousBanner = () => {

    setActiveIndex(current =>
      (
        current - 1 + BANNERS.length
      ) % BANNERS.length
    );

  };

  // ========================================
  // GIAO DIỆN
  // ========================================

  return (

    <View style={styles.container}>

      {/* BANNER QUẢNG CÁO */}

      <LinearGradient
        colors={banner.gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.banner}
      >

        {/* HÌNH ẢNH NỀN */}

        {!imageError && (

          <Image
            key={banner.id}
            source={{ uri: banner.image }}
            style={styles.backgroundImage}
            resizeMode="cover"
            onError={() => setImageError(true)}
          />

        )}

        {/* LỚP PHỦ TỐI */}

        <LinearGradient
          colors={[
            'rgba(0,0,0,0.94)',
            'rgba(0,0,0,0.70)',
            'rgba(0,0,0,0.15)',
          ]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={StyleSheet.absoluteFillObject}
        />

        {/* NỘI DUNG BANNER */}

        <Animated.View
          style={[
            styles.content,
            {
              opacity: fadeAnim,
              transform: [
                { translateX: slideAnim },
              ],
            },
          ]}
        >

          {/* NHÃN QUẢNG CÁO */}

          <View
            style={[
              styles.badge,
              {
                borderColor: banner.color,
              },
            ]}
          >

            <Ionicons
              name={banner.icon}
              size={13}
              color={banner.color}
            />

            <Text
              style={[
                styles.badgeText,
                { color: banner.color },
              ]}
            >
              {banner.badge}
            </Text>

          </View>

          {/* TIÊU ĐỀ */}

          <Text style={styles.title}>
            {banner.title}
          </Text>

          {/* MÔ TẢ */}

          <Text style={styles.description}>
            {banner.description}
          </Text>

          {/* NÚT KHÁM PHÁ */}

          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() =>
              onExplore?.(banner.category)
            }
            style={styles.exploreWrapper}
          >

            <LinearGradient
              colors={[
                '#FF8500',
                '#FF4500',
              ]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.exploreButton}
            >

              <Text style={styles.buttonText}>
                {banner.button}
              </Text>

              <Ionicons
                name="arrow-forward"
                size={16}
                color="#FFFFFF"
              />

            </LinearGradient>

          </TouchableOpacity>

        </Animated.View>

        {/* SỐ THỨ TỰ BANNER */}

        <View style={styles.slideNumber}>

          <Text style={styles.slideNumberText}>
            0{activeIndex + 1} / 03
          </Text>

        </View>

      </LinearGradient>

      {/* ĐIỀU KHIỂN BANNER */}

      <View style={styles.controls}>

        <TouchableOpacity
          style={styles.arrowButton}
          onPress={previousBanner}
          accessibilityLabel="Banner trước"
        >

          <Ionicons
            name="chevron-back"
            size={19}
            color="#FFFFFF"
          />

        </TouchableOpacity>

        <View style={styles.pagination}>

          {BANNERS.map((item, index) => (

            <TouchableOpacity
              key={item.id}
              onPress={() =>
                setActiveIndex(index)
              }
              accessibilityLabel={
                `Banner ${index + 1}`
              }
              style={styles.dotTouch}
            >

              <View
                style={[
                  styles.dot,
                  activeIndex === index
                    && styles.activeDot,
                ]}
              />

            </TouchableOpacity>

          ))}

        </View>

        <TouchableOpacity
          style={styles.arrowButton}
          onPress={nextBanner}
          accessibilityLabel="Banner tiếp theo"
        >

          <Ionicons
            name="chevron-forward"
            size={19}
            color="#FFFFFF"
          />

        </TouchableOpacity>

      </View>

      {/* DỊCH VỤ CỬA HÀNG */}

      <View style={styles.services}>

        {[
          {
            icon: 'car-outline',
            title: 'Miễn phí ship',
            description: 'Toàn quốc',
          },
          {
            icon: 'shield-checkmark-outline',
            title: 'Bảo hành',
            description: 'Chính hãng',
          },
          {
            icon: 'headset-outline',
            title: 'Hỗ trợ 24/7',
            description: 'Tận tâm',
          },
        ].map(item => (

          <View
            key={item.title}
            style={styles.serviceCard}
          >

            <Ionicons
              name={item.icon}
              size={25}
              color="#FF6500"
            />

            <Text style={styles.serviceTitle}>
              {item.title}
            </Text>

            <Text style={styles.serviceText}>
              {item.description}
            </Text>

          </View>

        ))}

      </View>

      <Text style={styles.demoNote}>
        Chương trình và dịch vụ minh họa
      </Text>

    </View>

  );

}

// ==========================================
// STYLE - TITAN TECH V2.0
// ==========================================

const styles = StyleSheet.create({

  container: {
    marginHorizontal: 14,
    marginTop: 16,
    marginBottom: 15,
  },

  banner: {
    minHeight: 245,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#55301A',
    overflow: 'hidden',
    position: 'relative',
    justifyContent: 'center',
  },

  backgroundImage: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    opacity: 0.8,
  },

  content: {
    padding: 19,
    paddingBottom: 35,
    alignItems: 'flex-start',
  },

  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(0,0,0,0.6)',
    borderWidth: 1,
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 5,
    gap: 5,
    marginBottom: 12,
  },

  badgeText: {
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 1,
  },

  title: {
    color: '#FFFFFF',
    fontSize: 29,
    fontWeight: '900',
    lineHeight: 35,
    letterSpacing: 0.5,
  },

  description: {
    color: '#D4D4D8',
    fontSize: 12,
    lineHeight: 19,
    maxWidth: 230,
    marginTop: 9,
  },

  exploreWrapper: {
    borderRadius: 9,
    overflow: 'hidden',
    marginTop: 16,
  },

  exploreButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 11,
    gap: 9,
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '800',
  },

  slideNumber: {
    position: 'absolute',
    bottom: 10,
    right: 12,
    backgroundColor: 'rgba(0,0,0,0.6)',
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 6,
  },

  slideNumberText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 2,
  },

  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 10,
  },

  arrowButton: {
    width: 30,
    height: 30,
    borderRadius: 9,
    backgroundColor: '#24242A',
    alignItems: 'center',
    justifyContent: 'center',
  },

  pagination: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  dotTouch: {
    padding: 5,
  },

  dot: {
    width: 7,
    height: 7,
    borderRadius: 5,
    backgroundColor: '#52525B',
  },

  activeDot: {
    width: 25,
    backgroundColor: '#FF6500',
  },

  services: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 15,
  },

  serviceCard: {
    flex: 1,
    backgroundColor: '#18181D',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#303038',
    paddingVertical: 14,
    alignItems: 'center',
  },

  serviceTitle: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '800',
    marginTop: 8,
  },

  serviceText: {
    color: '#A1A1AA',
    fontSize: 10,
    marginTop: 4,
  },

  demoNote: {
    color: '#71717A',
    fontSize: 10,
    textAlign: 'center',
    marginTop: 7,
  },

});
