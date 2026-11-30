
// ==========================================
// TITAN TECH V2.0 - CATEGORY SCREEN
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
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

// IMPORT COMPONENTS

import Header from '../components/Header';
import CategoryList from '../components/CategoryList';
import SearchBar from '../components/SearchBar';
import ProductCard from '../components/ProductCard';
import BottomMenu from '../components/BottomMenu';

// IMPORT DATA

import {
  PRODUCTS,
  CATEGORIES,
  getCategoryName,
  getProductsByCategory,
  searchProducts,
  sortProducts,
} from '../components/data';

// ==========================================
// CATEGORY SCREEN
// ==========================================

export default function CategoryScreen({

  onNavigate,
  onProduct,
  notificationCount = 3,

}) {

  const [selectedCategory, setSelectedCategory] =
    useState('all');

  const [keyword, setKeyword] =
    useState('');

  const [sortType, setSortType] =
    useState('default');

  const scrollRef = useRef(null);

  const listPosition = useRef(0);

  // ========================================
  // THÔNG TIN DANH MỤC
  // ========================================

  const currentCategory = CATEGORIES.find(
    item => item.id === selectedCategory
  );

  const categoryCount = CATEGORIES.filter(
    item => item.id !== 'all'
  ).length;

  const categoryProducts = useMemo(
    () => getProductsByCategory(
      selectedCategory
    ),
    [selectedCategory]
  );

  // ========================================
  // TÌM KIẾM VÀ SẮP XẾP
  // ========================================

  const filteredProducts = useMemo(() => {

    let result = [...categoryProducts];

    if (keyword.trim()) {

      const matchedIds = new Set(
        searchProducts(keyword).map(
          item => item.id
        )
      );

      result = result.filter(
        item => matchedIds.has(item.id)
      );

    }

    return sortProducts(
      result,
      sortType
    );

  }, [
    categoryProducts,
    keyword,
    sortType,
  ]);

  // ========================================
  // CHỌN DANH MỤC
  // ========================================

  const handleCategory = (categoryId) => {

    setSelectedCategory(categoryId);

    setKeyword('');

  };

  // ========================================
  // ĐẶT LẠI BỘ LỌC
  // ========================================

  const resetFilters = () => {

    setSelectedCategory('all');

    setKeyword('');

    setSortType('default');

  };

  const scrollToProducts = () => {

    scrollRef.current?.scrollTo({
      y: listPosition.current,
      animated: true,
    });

  };

  // ========================================
  // GIAO DIỆN
  // ========================================

  return (

    <View style={styles.container}>

      {/* HEADER */}

      <Header
        onHome={() =>
          onNavigate?.('home')
        }
        onCart={() =>
          onNavigate?.('cart')
        }
        onFavorite={() =>
          onNavigate?.('favorite')
        }
        onNotification={() =>
          onNavigate?.('notification')
        }
        notificationCount={notificationCount}
      />

      <ScrollView
        ref={scrollRef}
        style={styles.scroll}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={
          styles.scrollContent
        }
      >

        {/* TIÊU ĐỀ */}

        <View style={styles.pageHeader}>

          <View style={styles.titleIcon}>

            <Ionicons
              name="grid"
              size={28}
              color="#FF6500"
            />

          </View>

          <View style={{ flex: 1 }}>

            <Text style={styles.pageTitle}>
              DANH MỤC
            </Text>

            <Text style={styles.pageSubtitle}>
              Khám phá thế giới công nghệ
            </Text>

          </View>

        </View>

        {/* BANNER THỐNG KÊ */}

        <LinearGradient
          colors={[
            '#43251A',
            '#211813',
            '#18181D',
          ]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.heroCard}
        >

          <View style={styles.heroHeader}>

            <View style={{ flex: 1 }}>

              <Text style={styles.heroLabel}>
                TITAN TECH COLLECTION
              </Text>

              <Text style={styles.heroTitle}>
                Thế giới công nghệ
              </Text>

              <Text style={styles.heroSubtitle}>
                Tất cả trong một ứng dụng
              </Text>

            </View>

            <Ionicons
              name="hardware-chip-outline"
              size={48}
              color="#FF6500"
            />

          </View>

          <View style={styles.heroDivider} />

          <View style={styles.statsRow}>

            <View style={styles.statItem}>

              <Ionicons
                name="grid-outline"
                size={22}
                color="#FF6500"
              />

              <Text style={styles.statNumber}>
                {String(categoryCount).padStart(2, '0')}
              </Text>

              <Text style={styles.statLabel}>
                Danh mục
              </Text>

            </View>

            <View style={styles.statDivider} />

            <View style={styles.statItem}>

              <Ionicons
                name="cube-outline"
                size={22}
                color="#FF6500"
              />

              <Text style={styles.statNumber}>
                {PRODUCTS.length}
              </Text>

              <Text style={styles.statLabel}>
                Sản phẩm
              </Text>

            </View>

            <View style={styles.statDivider} />

            <View style={styles.statItem}>

              <Ionicons
                name="business-outline"
                size={22}
                color="#FF6500"
              />

              <Text style={styles.statNumber}>
                {
                  new Set(
                    PRODUCTS.map(
                      item => item.brand
                    )
                  ).size
                }
              </Text>

              <Text style={styles.statLabel}>
                Thương hiệu
              </Text>

            </View>

          </View>

        </LinearGradient>

        {/* DANH MỤC DẠNG LƯỚI */}

        <CategoryList
          selectedCategory={selectedCategory}
          onSelectCategory={handleCategory}
          onViewAll={resetFilters}
          horizontal={false}
        />

        {/* NÚT XEM SẢN PHẨM */}

        <TouchableOpacity
          style={styles.exploreWrapper}
          onPress={scrollToProducts}
        >

          <LinearGradient
            colors={[
              '#FF8500',
              '#FF4500',
            ]}
            style={styles.exploreButton}
          >

            <Ionicons
              name="cube-outline"
              size={20}
              color="#FFFFFF"
            />

            <Text style={styles.exploreText}>
              XEM {categoryProducts.length} SẢN PHẨM
            </Text>

            <Ionicons
              name="chevron-down"
              size={18}
              color="#FFFFFF"
            />

          </LinearGradient>

        </TouchableOpacity>

        {/* THANH TÌM KIẾM */}

        <SearchBar
          keyword={keyword}
          onChangeKeyword={setKeyword}
          sortType={sortType}
          onChangeSort={setSortType}
          resultCount={filteredProducts.length}
          showSuggestions={false}
        />

        {/* DANH SÁCH SẢN PHẨM */}

        <View
          style={styles.listSection}
          onLayout={event => {

            listPosition.current =
              event.nativeEvent.layout.y;

          }}
        >

          <View style={styles.listHeader}>

            <View style={styles.categoryIcon}>

              <Ionicons
                name={
                  currentCategory?.icon ||
                  'cube-outline'
                }
                size={25}
                color="#FF6500"
              />

            </View>

            <View style={{ flex: 1 }}>

              <Text style={styles.listTitle}>

                {
                  selectedCategory === 'all'
                    ? 'TẤT CẢ SẢN PHẨM'
                    : getCategoryName(
                        selectedCategory
                      ).toUpperCase()
                }

              </Text>

              <Text style={styles.listSubtitle}>
                {filteredProducts.length} sản phẩm
              </Text>

            </View>

            <TouchableOpacity
              onPress={resetFilters}
              style={styles.resetIcon}
              accessibilityLabel="Đặt lại bộ lọc"
            >

              <Ionicons
                name="refresh-outline"
                size={23}
                color="#FF6500"
              />

            </TouchableOpacity>

          </View>

          {/* HIỂN THỊ BỘ LỌC */}

          {(
            selectedCategory !== 'all' ||
            keyword.trim() !== '' ||
            sortType !== 'default'
          ) && (

            <View style={styles.filterInfo}>

              <Ionicons
                name="filter-outline"
                size={18}
                color="#FF6500"
              />

              <Text style={styles.filterText}>
                Đang áp dụng bộ lọc
              </Text>

              <TouchableOpacity
                onPress={resetFilters}
              >

                <Text style={styles.resetText}>
                  Xóa bộ lọc
                </Text>

              </TouchableOpacity>

            </View>

          )}

          {/* DANH SÁCH SẢN PHẨM */}

          {filteredProducts.length > 0 ? (

            <View style={styles.productGrid}>

              {filteredProducts.map(product => (

                <View
                  key={product.id}
                  style={styles.productWrapper}
                >

                  <ProductCard
                    product={product}
                    onPress={onProduct}
                  />

                </View>

              ))}

            </View>

          ) : (

            /* KHÔNG TÌM THẤY SẢN PHẨM */

            <View style={styles.emptyBox}>

              <View style={styles.emptyIcon}>

                <Ionicons
                  name="search-outline"
                  size={50}
                  color="#FF6500"
                />

              </View>

              <Text style={styles.emptyTitle}>
                Không tìm thấy sản phẩm
              </Text>

              <Text style={styles.emptyText}>
                Hãy thử từ khóa hoặc
                danh mục khác.
              </Text>

              <TouchableOpacity
                style={styles.resetButton}
                onPress={resetFilters}
              >

                <Text style={styles.resetButtonText}>
                  XEM TẤT CẢ SẢN PHẨM
                </Text>

              </TouchableOpacity>

            </View>

          )}

        </View>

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
            NEXT LEVEL TECHNOLOGY
          </Text>

          <TouchableOpacity
            style={styles.backTop}
            onPress={() =>
              scrollRef.current?.scrollTo({
                y: 0,
                animated: true,
              })
            }
          >

            <Ionicons
              name="arrow-up-outline"
              size={18}
              color="#FF6500"
            />

            <Text style={styles.backTopText}>
              Về đầu trang
            </Text>

          </TouchableOpacity>

        </View>

      </ScrollView>

      {/* BOTTOM MENU */}

      <BottomMenu
        activeScreen="category"
        onNavigate={onNavigate}
      />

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

  scroll: {
    flex: 1,
  },

  scrollContent: {
    paddingBottom: 20,
  },

  pageHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 20,
    gap: 12,
  },

  titleIcon: {
    width: 52,
    height: 52,
    backgroundColor: '#352015',
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },

  pageTitle: {
    color: '#FFFFFF',
    fontSize: 25,
    fontWeight: '900',
  },

  pageSubtitle: {
    color: '#A1A1AA',
    fontSize: 12,
    marginTop: 5,
  },

  heroCard: {
    marginHorizontal: 14,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#713000',
    padding: 18,
    marginBottom: 12,
  },

  heroHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },

  heroLabel: {
    color: '#FF6500',
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 1.2,
  },

  heroTitle: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '900',
    marginTop: 8,
  },

  heroSubtitle: {
    color: '#A1A1AA',
    fontSize: 12,
    marginTop: 6,
  },

  heroDivider: {
    height: 1,
    backgroundColor: '#55301A',
    marginVertical: 18,
  },

  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  statItem: {
    flex: 1,
    alignItems: 'center',
  },

  statNumber: {
    color: '#FFFFFF',
    fontSize: 29,
    fontWeight: '900',
    marginTop: 8,
  },

  statLabel: {
    color: '#A1A1AA',
    fontSize: 10,
    marginTop: 5,
  },

  statDivider: {
    width: 1,
    height: 65,
    backgroundColor: '#55301A',
  },

  exploreWrapper: {
    marginHorizontal: 14,
    borderRadius: 12,
    overflow: 'hidden',
  },

  exploreButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 15,
    gap: 9,
  },

  exploreText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '900',
  },

  listSection: {
    marginTop: 18,
  },

  listHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 14,
    marginBottom: 16,
    gap: 10,
  },

  categoryIcon: {
    width: 46,
    height: 46,
    backgroundColor: '#352015',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },

  listTitle: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '900',
  },

  listSubtitle: {
    color: '#A1A1AA',
    fontSize: 12,
    marginTop: 5,
  },

  resetIcon: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: '#18181D',
    alignItems: 'center',
    justifyContent: 'center',
  },

  filterInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 14,
    marginBottom: 15,
    padding: 12,
    borderRadius: 10,
    backgroundColor: '#18181D',
    gap: 8,
  },

  filterText: {
    flex: 1,
    color: '#D4D4D8',
    fontSize: 11,
  },

  resetText: {
    color: '#FF6500',
    fontSize: 11,
    fontWeight: '800',
  },

  productGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
  },

  productWrapper: {
    width: '48.5%',
    marginBottom: 5,
  },

  emptyBox: {
    alignItems: 'center',
    paddingHorizontal: 25,
    paddingVertical: 40,
  },

  emptyIcon: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#352015',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
  },

  emptyTitle: {
    color: '#FFFFFF',
    fontSize: 19,
    fontWeight: '900',
    textAlign: 'center',
  },

  emptyText: {
    color: '#A1A1AA',
    fontSize: 13,
    lineHeight: 21,
    textAlign: 'center',
    marginTop: 10,
  },

  resetButton: {
    backgroundColor: '#FF6500',
    borderRadius: 10,
    paddingHorizontal: 18,
    paddingVertical: 14,
    marginTop: 20,
  },

  resetButtonText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '900',
  },

  footer: {
    backgroundColor: '#15151B',
    borderTopWidth: 1,
    borderTopColor: '#303038',
    alignItems: 'center',
    padding: 25,
    marginTop: 15,
  },

  footerLogo: {
    color: '#FFFFFF',
    fontSize: 23,
    fontWeight: '900',
    letterSpacing: 2,
    marginTop: 8,
  },

  footerText: {
    color: '#FF6500',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.5,
    marginTop: 6,
  },

  backTop: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#FF6500',
    borderRadius: 9,
    paddingHorizontal: 15,
    paddingVertical: 10,
    marginTop: 20,
    gap: 7,
  },

  backTopText: {
    color: '#FF6500',
    fontSize: 12,
    fontWeight: '800',
  },

});
