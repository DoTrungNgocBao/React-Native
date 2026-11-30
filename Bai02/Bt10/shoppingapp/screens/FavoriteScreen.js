
// ==========================================
// TITAN TECH V2.0 - FAVORITE SCREEN
// Sinh viên: Đỗ Trung Ngọc Bảo
// MSSV: CD-CNTT18A05
// Lớp: CD-CNTT18A
// ==========================================

import React, {
  useState,
  useMemo,
} from 'react';

import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Modal,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

import {
  useSelector,
  useDispatch,
} from 'react-redux';

// IMPORT COMPONENTS

import Header from '../components/Header';
import ProductCard from '../components/ProductCard';
import SearchBar from '../components/SearchBar';
import BottomMenu from '../components/BottomMenu';

// IMPORT REDUX

import {
  selectFavoriteItems,
  clearFavorites,
} from '../store/favoriteSlice';

// IMPORT DATA

import {
  sortProducts,
  getCategoryName,
} from '../components/data';

// ==========================================
// ĐỊNH DẠNG TIỀN
// ==========================================

const formatPrice = (price) => {

  return Number(price || 0)
    .toLocaleString('vi-VN') + 'đ';

};

// ==========================================
// FAVORITE SCREEN
// ==========================================

export default function FavoriteScreen({

  onNavigate,
  onProduct,
  notificationCount = 3,

}) {

  const dispatch = useDispatch();

  const favorites = useSelector(
    selectFavoriteItems
  );

  const [keyword, setKeyword] =
    useState('');

  const [sortType, setSortType] =
    useState('default');

  const [showConfirm, setShowConfirm] =
    useState(false);

  // ========================================
  // TỔNG GIÁ TRỊ SẢN PHẨM YÊU THÍCH
  // ========================================

  const totalValue = favorites.reduce(
    (total, product) =>
      total + product.price,
    0
  );

  // ========================================
  // TÌM KIẾM VÀ SẮP XẾP
  // ========================================

  const filteredProducts = useMemo(() => {

    const search = keyword
      .trim()
      .toLowerCase();

    const result = favorites.filter(
      product => {

        const text = [
          product.name,
          product.brand,
          getCategoryName(product.category),
        ]
          .join(' ')
          .toLowerCase();

        return text.includes(search);

      }
    );

    return sortProducts(
      [...result],
      sortType
    );

  }, [favorites, keyword, sortType]);

  // ========================================
  // XÓA TOÀN BỘ YÊU THÍCH
  // ========================================

  const handleClearFavorites = () => {

    dispatch(clearFavorites());

    setKeyword('');

    setSortType('default');

    setShowConfirm(false);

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
        style={styles.scroll}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={
          styles.scrollContent
        }
      >

        {/* TIÊU ĐỀ MÀN HÌNH */}

        <View style={styles.pageHeader}>

          <View style={styles.titleIcon}>

            <Ionicons
              name="heart"
              size={28}
              color="#FF6500"
            />

          </View>

          <View style={{ flex: 1 }}>

            <Text style={styles.pageTitle}>
              YÊU THÍCH
            </Text>

            <Text style={styles.pageSubtitle}>
              Bộ sưu tập công nghệ của bạn
            </Text>

          </View>

        </View>

        {/* THỐNG KÊ YÊU THÍCH */}

        <LinearGradient
          colors={[
            '#382015',
            '#211813',
            '#18181D',
          ]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.heroCard}
        >

          <View style={styles.heroTop}>

            <View style={{ flex: 1 }}>

              <Text style={styles.heroLabel}>
                BỘ SƯU TẬP CỦA BẠN
              </Text>

              <Text style={styles.heroNumber}>
                {favorites.length}
              </Text>

              <Text style={styles.heroTitle}>
                Sản phẩm yêu thích
              </Text>

            </View>

            <View style={styles.heroIcon}>

              <Ionicons
                name="heart"
                size={48}
                color="#FF6500"
              />

            </View>

          </View>

          <View style={styles.heroDivider} />

          <Text style={styles.valueLabel}>
            Tổng giá trị bộ sưu tập
          </Text>

          <Text style={styles.totalValue}>
            {formatPrice(totalValue)}
          </Text>

          <Text style={styles.heroDescription}>
            Lưu lại những sản phẩm công nghệ
            bạn quan tâm.
          </Text>

        </LinearGradient>

        {/* KHI CÓ SẢN PHẨM YÊU THÍCH */}

        {favorites.length > 0 ? (

          <>

            {/* TÌM KIẾM */}

            <SearchBar
              keyword={keyword}
              onChangeKeyword={setKeyword}
              sortType={sortType}
              onChangeSort={setSortType}
              resultCount={filteredProducts.length}
              showSuggestions={false}
            />

            {/* TIÊU ĐỀ DANH SÁCH */}

            <View style={styles.listHeader}>

              <View style={styles.listTitleRow}>

                <View style={styles.titleLine} />

                <Text style={styles.listTitle}>
                  DANH SÁCH YÊU THÍCH
                </Text>

              </View>

              <TouchableOpacity
                style={styles.clearButton}
                onPress={() =>
                  setShowConfirm(true)
                }
              >

                <Ionicons
                  name="trash-outline"
                  size={16}
                  color="#EF4444"
                />

                <Text style={styles.clearText}>
                  Xóa tất cả
                </Text>

              </TouchableOpacity>

            </View>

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

                <Ionicons
                  name="search-outline"
                  size={55}
                  color="#FF6500"
                />

                <Text style={styles.emptyTitle}>
                  Không tìm thấy sản phẩm
                </Text>

                <Text style={styles.emptyText}>
                  Hãy thử từ khóa khác.
                </Text>

                <TouchableOpacity
                  style={styles.outlineButton}
                  onPress={() => {

                    setKeyword('');

                    setSortType('default');

                  }}
                >

                  <Text style={styles.outlineText}>
                    XÓA BỘ LỌC
                  </Text>

                </TouchableOpacity>

              </View>

            )}

          </>

        ) : (

          /* DANH SÁCH YÊU THÍCH TRỐNG */

          <View style={styles.emptyBox}>

            <View style={styles.emptyIcon}>

              <Ionicons
                name="heart-outline"
                size={65}
                color="#FF6500"
              />

            </View>

            <Text style={styles.emptyTitle}>
              Chưa có sản phẩm yêu thích
            </Text>

            <Text style={styles.emptyText}>
              Nhấn biểu tượng trái tim trên
              sản phẩm để thêm vào bộ sưu tập
              của bạn.
            </Text>

            <TouchableOpacity
              style={styles.exploreWrapper}
              onPress={() =>
                onNavigate?.('home')
              }
            >

              <LinearGradient
                colors={[
                  '#FF8500',
                  '#FF4500',
                ]}
                style={styles.exploreButton}
              >

                <Ionicons
                  name="compass-outline"
                  size={22}
                  color="#FFFFFF"
                />

                <Text style={styles.exploreText}>
                  KHÁM PHÁ SẢN PHẨM
                </Text>

              </LinearGradient>

            </TouchableOpacity>

          </View>

        )}

        {/* GỢI Ý */}

        <View style={styles.tipBox}>

          <Ionicons
            name="bulb-outline"
            size={24}
            color="#FF6500"
          />

          <View style={{ flex: 1 }}>

            <Text style={styles.tipTitle}>
              Mẹo mua sắm
            </Text>

            <Text style={styles.tipText}>
              Bạn có thể thêm sản phẩm yêu
              thích vào giỏ hàng mà không
              cần mở trang chi tiết.
            </Text>

          </View>

        </View>

      </ScrollView>

      {/* MODAL XÁC NHẬN XÓA */}

      <Modal
        visible={showConfirm}
        transparent
        animationType="fade"
        onRequestClose={() =>
          setShowConfirm(false)
        }
      >

        <View style={styles.modalOverlay}>

          <View style={styles.modalCard}>

            <View style={styles.deleteIcon}>

              <Ionicons
                name="trash-outline"
                size={35}
                color="#EF4444"
              />

            </View>

            <Text style={styles.modalTitle}>
              Xóa tất cả yêu thích?
            </Text>

            <Text style={styles.modalText}>
              Bạn có muốn xóa toàn bộ
              {` ${favorites.length} `}
              sản phẩm khỏi danh sách
              yêu thích không?
            </Text>

            <Text style={styles.modalNote}>
              Thao tác này không ảnh hưởng
              đến giỏ hàng.
            </Text>

            <View style={styles.modalActions}>

              <TouchableOpacity
                style={styles.cancelButton}
                onPress={() =>
                  setShowConfirm(false)
                }
              >

                <Text style={styles.cancelText}>
                  Hủy bỏ
                </Text>

              </TouchableOpacity>

              <TouchableOpacity
                style={styles.deleteButton}
                onPress={handleClearFavorites}
              >

                <Text style={styles.deleteText}>
                  Xóa tất cả
                </Text>

              </TouchableOpacity>

            </View>

          </View>

        </View>

      </Modal>

      {/* BOTTOM MENU */}

      <BottomMenu
        activeScreen="favorite"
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
    paddingBottom: 25,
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
    padding: 20,
  },

  heroTop: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  heroLabel: {
    color: '#A1A1AA',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.5,
  },

  heroNumber: {
    color: '#FF6500',
    fontSize: 48,
    fontWeight: '900',
    marginTop: 5,
  },

  heroTitle: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '800',
  },

  heroIcon: {
    width: 85,
    height: 85,
    borderRadius: 43,
    backgroundColor: '#43251A',
    alignItems: 'center',
    justifyContent: 'center',
  },

  heroDivider: {
    height: 1,
    backgroundColor: '#55301A',
    marginVertical: 18,
  },

  valueLabel: {
    color: '#A1A1AA',
    fontSize: 12,
  },

  totalValue: {
    color: '#FFFFFF',
    fontSize: 25,
    fontWeight: '900',
    marginTop: 7,
  },

  heroDescription: {
    color: '#A1A1AA',
    fontSize: 12,
    lineHeight: 19,
    marginTop: 12,
  },

  listHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: 14,
    marginTop: 15,
    marginBottom: 16,
    gap: 8,
  },

  listTitleRow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },

  titleLine: {
    width: 4,
    height: 25,
    borderRadius: 3,
    backgroundColor: '#FF6500',
  },

  listTitle: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '900',
  },

  clearButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#321B20',
    paddingHorizontal: 9,
    paddingVertical: 9,
    borderRadius: 8,
    gap: 5,
  },

  clearText: {
    color: '#EF4444',
    fontSize: 11,
    fontWeight: '700',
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
    paddingVertical: 45,
  },

  emptyIcon: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#352015',
    borderWidth: 1,
    borderColor: '#713000',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },

  emptyTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '900',
    textAlign: 'center',
    marginTop: 12,
  },

  emptyText: {
    color: '#A1A1AA',
    fontSize: 13,
    lineHeight: 22,
    textAlign: 'center',
    marginTop: 12,
  },

  exploreWrapper: {
    borderRadius: 12,
    overflow: 'hidden',
    marginTop: 25,
  },

  exploreButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    gap: 9,
  },

  exploreText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '900',
  },

  outlineButton: {
    borderWidth: 1,
    borderColor: '#FF6500',
    borderRadius: 10,
    paddingHorizontal: 20,
    paddingVertical: 13,
    marginTop: 20,
  },

  outlineText: {
    color: '#FF6500',
    fontSize: 12,
    fontWeight: '800',
  },

  tipBox: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 14,
    marginTop: 15,
    padding: 15,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: '#55301A',
    backgroundColor: '#211813',
    gap: 12,
  },

  tipTitle: {
    color: '#FF6500',
    fontSize: 13,
    fontWeight: '800',
  },

  tipText: {
    color: '#A1A1AA',
    fontSize: 12,
    lineHeight: 19,
    marginTop: 5,
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.8)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 25,
  },

  modalCard: {
    width: '100%',
    maxWidth: 400,
    backgroundColor: '#18181D',
    borderRadius: 22,
    borderWidth: 1,
    borderColor: '#303038',
    padding: 23,
    alignItems: 'center',
  },

  deleteIcon: {
    width: 75,
    height: 75,
    borderRadius: 38,
    backgroundColor: '#321B20',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
  },

  modalTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '900',
    textAlign: 'center',
  },

  modalText: {
    color: '#D4D4D8',
    fontSize: 13,
    lineHeight: 21,
    textAlign: 'center',
    marginTop: 12,
  },

  modalNote: {
    color: '#A1A1AA',
    fontSize: 11,
    textAlign: 'center',
    marginTop: 10,
  },

  modalActions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 23,
    width: '100%',
  },

  cancelButton: {
    flex: 1,
    backgroundColor: '#303038',
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
  },

  cancelText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },

  deleteButton: {
    flex: 1,
    backgroundColor: '#DC2626',
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
  },

  deleteText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '800',
  },

});
