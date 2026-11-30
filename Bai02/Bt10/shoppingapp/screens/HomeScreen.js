
// ==========================================
// TITAN TECH V2.0 - HOME SCREEN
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
import Banner from '../components/Banner';
import SearchBar from '../components/SearchBar';
import CategoryList from '../components/CategoryList';
import ProductCard from '../components/ProductCard';
import BottomMenu from '../components/BottomMenu';

// IMPORT DỮ LIỆU

import {
  PRODUCTS,
  getCategoryName,
  getFlashSaleProducts,
  getFeaturedProducts,
  searchProducts,
  sortProducts,
} from '../components/data';

// ==========================================
// TIÊU ĐỀ TỪNG KHU VỰC
// ==========================================

function SectionHeader({
  title,
  subtitle,
  icon,
  onViewAll,
}) {

  return (

    <View style={styles.sectionHeader}>

      <View style={styles.sectionLeft}>

        <View style={styles.sectionIcon}>

          <Ionicons
            name={icon}
            size={24}
            color="#FF6500"
          />

        </View>

        <View style={{ flex: 1 }}>

          <Text style={styles.sectionTitle}>
            {title}
          </Text>

          {!!subtitle && (

            <Text style={styles.sectionSubtitle}>
              {subtitle}
            </Text>

          )}

        </View>

      </View>

      {onViewAll && (

        <TouchableOpacity
          style={styles.viewAll}
          onPress={onViewAll}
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

  );

}

// ==========================================
// MÀN HÌNH TRANG CHỦ
// ==========================================

export default function HomeScreen({

  onNavigate,
  onProduct,
  notificationCount = 3,

}) {

  const [keyword, setKeyword] =
    useState('');

  const [selectedCategory, setSelectedCategory] =
    useState('all');

  const [sortType, setSortType] =
    useState('default');

  const [flashOnly, setFlashOnly] =
    useState(false);

  const [featuredOnly, setFeaturedOnly] =
    useState(false);

  const scrollRef = useRef(null);

  const productPosition = useRef(0);

  // ========================================
  // DANH SÁCH FLASH SALE
  // ========================================

  const flashProducts = useMemo(
    () => getFlashSaleProducts(),
    []
  );

  // ========================================
  // DANH SÁCH SẢN PHẨM NỔI BẬT
  // ========================================

  const featuredProducts = useMemo(
    () => getFeaturedProducts(),
    []
  );

  // ========================================
  // TÌM KIẾM VÀ LỌC SẢN PHẨM
  // ========================================

  const filteredProducts = useMemo(() => {

    let result = keyword.trim()
      ? searchProducts(keyword)
      : [...PRODUCTS];

    if (selectedCategory !== 'all') {

      result = result.filter(
        item =>
          item.category === selectedCategory
      );

    }

    if (flashOnly) {

      result = result.filter(
        item => item.flashSale
      );

    }

    if (featuredOnly) {

      result = result.filter(
        item => item.featured
      );

    }

    return sortProducts(
      [...result],
      sortType
    );

  }, [
    keyword,
    selectedCategory,
    sortType,
    flashOnly,
    featuredOnly,
  ]);

  const isBrowsing =
    keyword.trim().length > 0 ||
    selectedCategory !== 'all' ||
    sortType !== 'default' ||
    flashOnly ||
    featuredOnly;

  // ========================================
  // CUỘN ĐẾN DANH SÁCH SẢN PHẨM
  // ========================================

  const scrollToProducts = () => {

    requestAnimationFrame(() => {

      scrollRef.current?.scrollTo({
        y: productPosition.current,
        animated: true,
      });

    });

  };

  // ========================================
  // CHỌN DANH MỤC
  // ========================================

  const handleCategory = (categoryId) => {

    setSelectedCategory(categoryId);

    setFlashOnly(false);

    setFeaturedOnly(false);

  };

  const handleExplore = (categoryId) => {

    setKeyword('');

    setSelectedCategory(categoryId);

    setFlashOnly(false);

    setFeaturedOnly(false);

  };

  // ========================================
  // XEM TẤT CẢ FLASH SALE
  // ========================================

  const handleFlashSale = () => {

    setKeyword('');

    setSelectedCategory('all');

    setFeaturedOnly(false);

    setFlashOnly(true);

  };

  // ========================================
  // XEM SẢN PHẨM NỔI BẬT
  // ========================================

  const handleFeatured = () => {

    setKeyword('');

    setSelectedCategory('all');

    setFlashOnly(false);

    setFeaturedOnly(true);

  };

  // ========================================
  // ĐẶT LẠI BỘ LỌC
  // ========================================

  const resetFilters = () => {

    setKeyword('');

    setSelectedCategory('all');

    setSortType('default');

    setFlashOnly(false);

    setFeaturedOnly(false);

  };

  // ========================================
  // TIÊU ĐỀ DANH SÁCH SẢN PHẨM
  // ========================================

  const getListTitle = () => {

    if (keyword.trim()) {
      return 'KẾT QUẢ TÌM KIẾM';
    }

    if (flashOnly) {
      return 'SẢN PHẨM FLASH SALE';
    }

    if (featuredOnly) {
      return 'SẢN PHẨM NỔI BẬT';
    }

    if (selectedCategory !== 'all') {

      return getCategoryName(
        selectedCategory
      ).toUpperCase();

    }

    return 'TẤT CẢ SẢN PHẨM';

  };

  // ========================================
  // GIAO DIỆN TRANG CHỦ
  // ========================================

  return (

    <View style={styles.container}>

      {/* HEADER */}

      <Header
        onHome={() => {

          resetFilters();

          scrollRef.current?.scrollTo({
            y: 0,
            animated: true,
          });

        }}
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

      {/* NỘI DUNG CUỘN */}

      <ScrollView
        ref={scrollRef}
        style={styles.scroll}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={
          styles.scrollContent
        }
      >

        {/* LỜI CHÀO */}

        <View style={styles.welcome}>

          <View style={styles.welcomeBadge}>

            <Ionicons
              name="flash"
              size={14}
              color="#FF6500"
            />

            <Text style={styles.welcomeBadgeText}>
              WELCOME TO TITAN TECH
            </Text>

          </View>

          <Text style={styles.welcomeTitle}>
            Công nghệ đỉnh cao.
          </Text>

          <Text style={styles.welcomeOrange}>
            Trải nghiệm khác biệt.
          </Text>

          <Text style={styles.welcomeText}>
            Khám phá thế giới công nghệ
            hiện đại cùng TITAN TECH.
          </Text>

        </View>

        {/* THANH TÌM KIẾM */}

        <SearchBar
          keyword={keyword}
          onChangeKeyword={setKeyword}
          sortType={sortType}
          onChangeSort={setSortType}
          resultCount={filteredProducts.length}
        />

        {/* BANNER QUẢNG CÁO */}

        {!isBrowsing && (

          <Banner
            onExplore={handleExplore}
          />

        )}

        {/* DANH MỤC SẢN PHẨM */}

        <CategoryList
          selectedCategory={selectedCategory}
          onSelectCategory={handleCategory}
          onViewAll={() =>
            onNavigate?.('category')
          }
          horizontal={true}
        />

        {/* THỐNG KÊ CỬA HÀNG */}

        {!isBrowsing && (

          <View style={styles.statsRow}>

            {[
              {
                icon: 'cube-outline',
                value: PRODUCTS.length,
                label: 'Sản phẩm',
              },
              {
                icon: 'grid-outline',
                value: 8,
                label: 'Danh mục',
              },
              {
                icon: 'flash-outline',
                value: flashProducts.length,
                label: 'Flash Sale',
              },
            ].map(item => (

              <View
                key={item.label}
                style={styles.statCard}
              >

                <Ionicons
                  name={item.icon}
                  size={24}
                  color="#FF6500"
                />

                <Text style={styles.statNumber}>
                  {item.value}
                </Text>

                <Text style={styles.statLabel}>
                  {item.label}
                </Text>

              </View>

            ))}

          </View>

        )}

        {/* KHU VỰC FLASH SALE */}

        {!isBrowsing &&
          flashProducts.length > 0 && (

          <View style={styles.flashSection}>

            <LinearGradient
              colors={[
                '#352015',
                '#18181D',
              ]}
              style={styles.flashHeader}
            >

              <View style={styles.flashTitleRow}>

                <Ionicons
                  name="flash"
                  size={30}
                  color="#FF6500"
                />

                <View style={{ flex: 1 }}>

                  <Text style={styles.flashTitle}>
                    FLASH SALE
                  </Text>

                  <Text style={styles.flashSubtitle}>
                    Giá tốt mỗi ngày
                  </Text>

                </View>

                <TouchableOpacity
                  onPress={handleFlashSale}
                  style={styles.flashAll}
                >

                  <Text style={styles.flashAllText}>
                    Xem tất cả
                  </Text>

                </TouchableOpacity>

              </View>

              <Text style={styles.flashDescription}>
                Khuyến mãi minh họa
                dành cho sản phẩm công nghệ.
              </Text>

            </LinearGradient>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={
                styles.horizontalProducts
              }
            >

              {flashProducts.map(product => (

                <View
                  key={product.id}
                  style={styles.horizontalCard}
                >

                  <ProductCard
                    product={product}
                    onPress={onProduct}
                  />

                </View>

              ))}

            </ScrollView>

          </View>

        )}

        {/* SẢN PHẨM NỔI BẬT */}

        {!isBrowsing &&
          featuredProducts.length > 0 && (

          <View style={styles.section}>

            <SectionHeader
              title="SẢN PHẨM NỔI BẬT"
              subtitle="Lựa chọn dành cho bạn"
              icon="star"
              onViewAll={handleFeatured}
            />

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={
                styles.horizontalProducts
              }
            >

              {featuredProducts.map(product => (

                <View
                  key={product.id}
                  style={styles.horizontalCard}
                >

                  <ProductCard
                    product={product}
                    onPress={onProduct}
                  />

                </View>

              ))}

            </ScrollView>

          </View>

        )}

        {/* DANH SÁCH TẤT CẢ SẢN PHẨM */}

        <View
          style={styles.allSection}
          onLayout={event => {

            productPosition.current =
              event.nativeEvent.layout.y;

          }}
        >

          <SectionHeader
            title={getListTitle()}
            subtitle={
              `${filteredProducts.length} sản phẩm`
            }
            icon="cube-outline"
          />

          {/* BỘ LỌC ĐANG SỬ DỤNG */}

          {isBrowsing && (

            <View style={styles.filterInfo}>

              <View style={styles.filterLeft}>

                <Ionicons
                  name="filter-outline"
                  size={18}
                  color="#FF6500"
                />

                <Text style={styles.filterText}>
                  Đang áp dụng bộ lọc
                </Text>

              </View>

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

            <View style={styles.emptyBox}>

              <View style={styles.emptyIcon}>

                <Ionicons
                  name="search-outline"
                  size={45}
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
            size={30}
            color="#FF6500"
          />

          <Text style={styles.footerLogo}>
            TITAN TECH
          </Text>

          <Text style={styles.footerSlogan}>
            NEXT LEVEL TECHNOLOGY
          </Text>

          <View style={styles.footerLine} />

          <Text style={styles.footerText}>
            Ứng dụng mua sắm React Native
          </Text>

          <Text style={styles.footerText}>
            Quản lý trạng thái bằng Redux
          </Text>

          <Text style={styles.studentName}>
            Đỗ Trung Ngọc Bảo
          </Text>

          <Text style={styles.footerText}>
            MSSV: CD-CNTT18A05
          </Text>

          <Text style={styles.footerText}>
            Lớp: CD-CNTT18A
          </Text>

          <Text style={styles.demoText}>
            Sản phẩm và thanh toán chỉ
            phục vụ bài tập thực hành.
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
              name="arrow-up"
              size={18}
              color="#FF6500"
            />

            <Text style={styles.backTopText}>
              Về đầu trang
            </Text>

          </TouchableOpacity>

        </View>

      </ScrollView>

      {/* THANH MENU PHÍA DƯỚI */}

      <BottomMenu
        activeScreen="home"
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
    paddingBottom: 15,
  },

  welcome: {
    paddingHorizontal: 16,
    paddingTop: 23,
  },

  welcomeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginBottom: 10,
  },

  welcomeBadgeText: {
    color: '#A1A1AA',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.3,
  },

  welcomeTitle: {
    color: '#FFFFFF',
    fontSize: 27,
    fontWeight: '900',
  },

  welcomeOrange: {
    color: '#FF6500',
    fontSize: 26,
    fontWeight: '900',
    marginTop: 3,
  },

  welcomeText: {
    color: '#A1A1AA',
    fontSize: 12,
    lineHeight: 19,
    marginTop: 9,
  },

  statsRow: {
    flexDirection: 'row',
    marginHorizontal: 14,
    gap: 9,
    marginBottom: 22,
  },

  statCard: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: '#18181D',
    borderWidth: 1,
    borderColor: '#303038',
    borderRadius: 13,
    paddingVertical: 15,
  },

  statNumber: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '900',
    marginTop: 7,
  },

  statLabel: {
    color: '#A1A1AA',
    fontSize: 11,
    marginTop: 5,
  },

  section: {
    marginBottom: 20,
  },

  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: 14,
    marginBottom: 15,
    gap: 8,
  },

  sectionLeft: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },

  sectionIcon: {
    width: 43,
    height: 43,
    backgroundColor: '#352015',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },

  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '900',
  },

  sectionSubtitle: {
    color: '#A1A1AA',
    fontSize: 11,
    marginTop: 5,
  },

  viewAll: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  viewAllText: {
    color: '#FF6500',
    fontSize: 11,
    fontWeight: '700',
  },

  flashSection: {
    marginBottom: 23,
  },

  flashHeader: {
    marginHorizontal: 14,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#713000',
    padding: 15,
    marginBottom: 13,
  },

  flashTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
  },

  flashTitle: {
    color: '#FF6500',
    fontSize: 24,
    fontWeight: '900',
    fontStyle: 'italic',
  },

  flashSubtitle: {
    color: '#FFFFFF',
    fontSize: 11,
    marginTop: 4,
  },

  flashAll: {
    backgroundColor: '#FF6500',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 9,
  },

  flashAllText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '800',
  },

  flashDescription: {
    color: '#A1A1AA',
    fontSize: 11,
    marginTop: 12,
    lineHeight: 17,
  },

  horizontalProducts: {
    paddingHorizontal: 14,
    gap: 10,
  },

  horizontalCard: {
    width: 180,
  },

  allSection: {
    marginTop: 8,
    marginBottom: 15,
  },

  productGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
  },

  productWrapper: {
    width: '48.5%',
    marginBottom: 3,
  },

  filterInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: 14,
    marginBottom: 15,
    backgroundColor: '#18181D',
    borderRadius: 10,
    padding: 12,
  },

  filterLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },

  filterText: {
    color: '#D4D4D8',
    fontSize: 11,
  },

  resetText: {
    color: '#FF6500',
    fontSize: 12,
    fontWeight: '800',
  },

  emptyBox: {
    alignItems: 'center',
    paddingVertical: 45,
    paddingHorizontal: 20,
  },

  emptyIcon: {
    width: 85,
    height: 85,
    borderRadius: 43,
    backgroundColor: '#352015',
    justifyContent: 'center',
    alignItems: 'center',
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
    alignItems: 'center',
    backgroundColor: '#15151B',
    borderTopWidth: 1,
    borderTopColor: '#303038',
    padding: 25,
  },

  footerLogo: {
    color: '#FFFFFF',
    fontSize: 25,
    fontWeight: '900',
    letterSpacing: 2,
    marginTop: 8,
  },

  footerSlogan: {
    color: '#FF6500',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 2,
    marginTop: 5,
  },

  footerLine: {
    width: 60,
    height: 2,
    backgroundColor: '#FF6500',
    marginVertical: 18,
  },

  footerText: {
    color: '#A1A1AA',
    fontSize: 12,
    lineHeight: 21,
    textAlign: 'center',
  },

  studentName: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
    marginTop: 15,
    marginBottom: 5,
  },

  demoText: {
    color: '#71717A',
    fontSize: 11,
    textAlign: 'center',
    lineHeight: 17,
    marginTop: 15,
  },

  backTop: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#FF6500',
    borderRadius: 9,
    paddingHorizontal: 15,
    paddingVertical: 10,
    gap: 7,
    marginTop: 20,
  },

  backTopText: {
    color: '#FF6500',
    fontSize: 12,
    fontWeight: '800',
  },

});
