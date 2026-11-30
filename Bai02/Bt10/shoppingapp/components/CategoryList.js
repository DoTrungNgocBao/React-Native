
// ==========================================
// TITAN TECH V2.0 - CATEGORY LIST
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
  ScrollView,
  Animated,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

import {
  CATEGORIES,
  PRODUCTS,
} from './data';

// ==========================================
// ĐẾM SỐ LƯỢNG SẢN PHẨM
// ==========================================

const getProductCount = (categoryId) => {

  if (categoryId === 'all') {
    return PRODUCTS.length;
  }

  return PRODUCTS.filter(
    product =>
      product.category === categoryId
  ).length;

};

// ==========================================
// COMPONENT CATEGORY ITEM
// ==========================================

function CategoryItem({
  category,
  selected,
  onPress,
  horizontal,
}) {

  const scale = useRef(
    new Animated.Value(1)
  ).current;

  const count = getProductCount(
    category.id
  );

  const handlePress = () => {

    Animated.sequence([

      Animated.timing(scale, {
        toValue: 0.90,
        duration: 100,
        useNativeDriver: true,
      }),

      Animated.spring(scale, {
        toValue: 1,
        friction: 4,
        tension: 120,
        useNativeDriver: true,
      }),

    ]).start();

    onPress?.(category.id);

  };

  return (

    <Animated.View
      style={[
        horizontal
          ? styles.horizontalItem
          : styles.gridItem,
        {
          transform: [{ scale }],
        },
      ]}
    >

      <TouchableOpacity
        activeOpacity={0.8}
        onPress={handlePress}
        accessibilityRole="button"
        accessibilityLabel={category.name}
        accessibilityState={{
          selected: selected,
        }}
        style={[
          styles.categoryCard,
          selected && styles.selectedCard,
        ]}
      >

        {/* BIỂU TƯỢNG DANH MỤC */}

        <LinearGradient
          colors={
            selected
              ? ['#FF8500', '#FF4500']
              : ['#303038', '#202026']
          }
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.iconBox}
        >

          <Ionicons
            name={
              category.icon ||
              'grid-outline'
            }
            size={28}
            color={
              selected
                ? '#FFFFFF'
                : category.color ||
                  '#FF6500'
            }
          />

        </LinearGradient>

        {/* TÊN DANH MỤC */}

        <Text
          numberOfLines={1}
          style={[
            styles.categoryName,
            selected &&
              styles.selectedName,
          ]}
        >
          {category.name}
        </Text>

        {/* SỐ LƯỢNG SẢN PHẨM */}

        <Text style={styles.productCount}>
          {count} sản phẩm
        </Text>

        {/* DẤU TÍCH ĐANG CHỌN */}

        {selected && (

          <View style={styles.checkBadge}>

            <Ionicons
              name="checkmark"
              size={12}
              color="#FFFFFF"
            />

          </View>

        )}

      </TouchableOpacity>

    </Animated.View>

  );

}

// ==========================================
// COMPONENT CATEGORY LIST
// ==========================================

export default function CategoryList({

  selectedCategory = 'all',
  onSelectCategory,
  onViewAll,
  horizontal = false,
  showHeader = true,

}) {

  const currentCategory = CATEGORIES.find(
    item => item.id === selectedCategory
  );

  const productCount = getProductCount(
    selectedCategory
  );

  const renderItems = () => (

    CATEGORIES.map(category => (

      <CategoryItem
        key={category.id}
        category={category}
        selected={
          selectedCategory === category.id
        }
        onPress={onSelectCategory}
        horizontal={horizontal}
      />

    ))

  );

  return (

    <View style={styles.container}>

      {/* TIÊU ĐỀ DANH MỤC */}

      {showHeader && (

        <View style={styles.header}>

          <View style={styles.headerLeft}>

            <View style={styles.titleLine} />

            <View style={{ flex: 1 }}>

              <Text style={styles.title}>
                DANH MỤC SẢN PHẨM
              </Text>

              <Text style={styles.subtitle}>
                Khám phá thế giới công nghệ
              </Text>

            </View>

          </View>

          {onViewAll && (

            <TouchableOpacity
              onPress={onViewAll}
              style={styles.viewAll}
            >

              <Text style={styles.viewAllText}>
                Xem tất cả
              </Text>

              <Ionicons
                name="chevron-forward"
                size={15}
                color="#FF6500"
              />

            </TouchableOpacity>

          )}

        </View>

      )}

      {/* DANH SÁCH DANH MỤC */}

      {horizontal ? (

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={
            styles.horizontalContent
          }
        >

          {renderItems()}

        </ScrollView>

      ) : (

        <View style={styles.grid}>

          {renderItems()}

        </View>

      )}

      {/* DANH MỤC ĐANG CHỌN */}

      <View style={styles.selectedInfo}>

        <View style={styles.infoIcon}>

          <Ionicons
            name="filter-outline"
            size={20}
            color="#FF6500"
          />

        </View>

        <View style={styles.infoText}>

          <Text style={styles.infoLabel}>
            DANH MỤC ĐANG CHỌN
          </Text>

          <Text style={styles.infoName}>

            {currentCategory?.name ||
              'Tất cả'}

          </Text>

        </View>

        <View style={styles.countBox}>

          <Text style={styles.countNumber}>
            {productCount}
          </Text>

          <Text style={styles.countLabel}>
            Sản phẩm
          </Text>

        </View>

      </View>

    </View>

  );

}

// ==========================================
// STYLE - TITAN TECH DARK ORANGE
// ==========================================

const styles = StyleSheet.create({

  container: {
    marginHorizontal: 14,
    marginTop: 12,
    marginBottom: 20,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 17,
    gap: 8,
  },

  headerLeft: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },

  titleLine: {
    width: 4,
    height: 38,
    borderRadius: 3,
    backgroundColor: '#FF6500',
  },

  title: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '900',
  },

  subtitle: {
    color: '#A1A1AA',
    fontSize: 11,
    marginTop: 5,
  },

  viewAll: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },

  viewAllText: {
    color: '#FF6500',
    fontSize: 11,
    fontWeight: '700',
  },

  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 10,
  },

  gridItem: {
    width: '32%',
  },

  horizontalContent: {
    gap: 10,
    paddingVertical: 5,
  },

  horizontalItem: {
    width: 108,
  },

  categoryCard: {
    minHeight: 135,
    backgroundColor: '#18181D',
    borderWidth: 1,
    borderColor: '#303038',
    borderRadius: 15,
    paddingHorizontal: 5,
    paddingVertical: 15,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },

  selectedCard: {
    backgroundColor: '#302015',
    borderColor: '#FF6500',
    elevation: 3,
    shadowColor: '#FF6500',
    shadowOpacity: 0.2,
    shadowRadius: 7,
    shadowOffset: {
      width: 0,
      height: 3,
    },
  },

  iconBox: {
    width: 52,
    height: 52,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },

  categoryName: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '800',
    marginTop: 11,
  },

  selectedName: {
    color: '#FF6500',
  },

  productCount: {
    color: '#A1A1AA',
    fontSize: 10,
    marginTop: 6,
  },

  checkBadge: {
    position: 'absolute',
    top: 6,
    right: 6,
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: '#FF6500',
    justifyContent: 'center',
    alignItems: 'center',
  },

  selectedInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#18181D',
    borderRadius: 13,
    borderWidth: 1,
    borderColor: '#303038',
    padding: 13,
    marginTop: 15,
    gap: 12,
  },

  infoIcon: {
    width: 42,
    height: 42,
    backgroundColor: '#352015',
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },

  infoText: {
    flex: 1,
  },

  infoLabel: {
    color: '#A1A1AA',
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 0.8,
  },

  infoName: {
    color: '#FF6500',
    fontSize: 16,
    fontWeight: '900',
    marginTop: 5,
  },

  countBox: {
    alignItems: 'center',
    paddingHorizontal: 8,
  },

  countNumber: {
    color: '#FFFFFF',
    fontSize: 25,
    fontWeight: '900',
  },

  countLabel: {
    color: '#A1A1AA',
    fontSize: 10,
  },

});
