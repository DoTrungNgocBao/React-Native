
// ==========================================
// TITAN TECH V2.0 - SEARCH BAR
// Sinh viên: Đỗ Trung Ngọc Bảo
// MSSV: CD-CNTT18A05
// Lớp: CD-CNTT18A
// ==========================================

import React, {
  useState,
  useRef,
} from 'react';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Modal,
  Animated,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

// ==========================================
// TỪ KHÓA PHỔ BIẾN
// ==========================================

const POPULAR_KEYWORDS = [
  'iPhone',
  'Samsung',
  'Laptop',
  'Sony',
  'Gaming',
  'Apple',
  'Logitech',
  'Tai nghe',
];

// ==========================================
// DANH SÁCH SẮP XẾP
// ==========================================

const SORT_OPTIONS = [

  {
    id: 'default',
    label: 'Mặc định',
    icon: 'grid-outline',
  },

  {
    id: 'price_asc',
    label: 'Giá thấp đến cao',
    icon: 'arrow-up-outline',
  },

  {
    id: 'price_desc',
    label: 'Giá cao đến thấp',
    icon: 'arrow-down-outline',
  },

  {
    id: 'rating',
    label: 'Đánh giá cao nhất',
    icon: 'star-outline',
  },

  {
    id: 'popular',
    label: 'Bán chạy nhất',
    icon: 'trending-up-outline',
  },

  {
    id: 'discount',
    label: 'Giảm giá nhiều nhất',
    icon: 'pricetag-outline',
  },

];

// ==========================================
// COMPONENT SEARCH BAR
// ==========================================

export default function SearchBar({

  keyword = '',
  onChangeKeyword,
  sortType = 'default',
  onChangeSort,
  resultCount,
  showSuggestions = true,

}) {

  const [focused, setFocused] =
    useState(false);

  const [showSort, setShowSort] =
    useState(false);

  const inputRef = useRef(null);

  const scale = useRef(
    new Animated.Value(1)
  ).current;

  const currentSort = SORT_OPTIONS.find(
    item => item.id === sortType
  );

  // ========================================
  // XỬ LÝ TÌM KIẾM
  // ========================================

  const handleSearch = (text) => {

    onChangeKeyword?.(text);

  };

  const clearSearch = () => {

    onChangeKeyword?.('');

    inputRef.current?.focus();

  };

  const selectKeyword = (text) => {

    onChangeKeyword?.(text);

    inputRef.current?.blur();

  };

  // ========================================
  // MỞ BỘ SẮP XẾP
  // ========================================

  const openSort = () => {

    inputRef.current?.blur();

    Animated.sequence([

      Animated.timing(scale, {
        toValue: 0.88,
        duration: 100,
        useNativeDriver: true,
      }),

      Animated.spring(scale, {
        toValue: 1,
        friction: 4,
        useNativeDriver: true,
      }),

    ]).start();

    setShowSort(true);

  };

  const selectSort = (id) => {

    onChangeSort?.(id);

    setShowSort(false);

  };

  const resetFilters = () => {

    onChangeKeyword?.('');

    onChangeSort?.('default');

    setShowSort(false);

  };

  // ========================================
  // GIAO DIỆN
  // ========================================

  return (

    <View style={styles.container}>

      {/* THANH TÌM KIẾM */}

      <View style={styles.searchRow}>

        <View
          style={[
            styles.searchBox,
            focused && styles.focusedBox,
          ]}
        >

          <Ionicons
            name="search-outline"
            size={23}
            color={
              focused
                ? '#FF6500'
                : '#A1A1AA'
            }
          />

          <TextInput
            ref={inputRef}
            style={styles.input}
            value={keyword}
            onChangeText={handleSearch}
            placeholder="Tìm sản phẩm công nghệ..."
            placeholderTextColor="#71717A"
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            returnKeyType="search"
            autoCorrect={false}
            autoCapitalize="none"
            onSubmitEditing={() =>
              inputRef.current?.blur()
            }
          />

          {keyword.length > 0 && (

            <TouchableOpacity
              onPress={clearSearch}
              style={styles.clearButton}
              accessibilityLabel="Xóa tìm kiếm"
            >

              <Ionicons
                name="close-circle"
                size={21}
                color="#A1A1AA"
              />

            </TouchableOpacity>

          )}

        </View>

        {/* NÚT BỘ LỌC */}

        <Animated.View
          style={{
            transform: [{ scale }],
          }}
        >

          <TouchableOpacity
            onPress={openSort}
            activeOpacity={0.8}
            accessibilityLabel="Sắp xếp sản phẩm"
            style={styles.filterWrapper}
          >

            <LinearGradient
              colors={[
                '#FF8500',
                '#FF4500',
              ]}
              style={styles.filterButton}
            >

              <Ionicons
                name="options-outline"
                size={25}
                color="#FFFFFF"
              />

              {sortType !== 'default' && (

                <View style={styles.filterDot} />

              )}

            </LinearGradient>

          </TouchableOpacity>

        </Animated.View>

      </View>

      {/* TỪ KHÓA PHỔ BIẾN */}

      {showSuggestions && (

        <View style={styles.suggestionSection}>

          <View style={styles.suggestionHeader}>

            <Ionicons
              name="trending-up"
              size={17}
              color="#FF6500"
            />

            <Text style={styles.suggestionTitle}>
              TÌM KIẾM PHỔ BIẾN
            </Text>

          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={
              styles.suggestionList
            }
          >

            {POPULAR_KEYWORDS.map(item => (

              <TouchableOpacity
                key={item}
                onPress={() =>
                  selectKeyword(item)
                }
                style={[
                  styles.keywordChip,
                  keyword === item
                    && styles.activeChip,
                ]}
              >

                <Ionicons
                  name="search-outline"
                  size={12}
                  color={
                    keyword === item
                      ? '#FFFFFF'
                      : '#FF6500'
                  }
                />

                <Text
                  style={[
                    styles.keywordText,
                    keyword === item
                      && styles.activeChipText,
                  ]}
                >
                  {item}
                </Text>

              </TouchableOpacity>

            ))}

          </ScrollView>

        </View>

      )}

      {/* KẾT QUẢ VÀ KIỂU SẮP XẾP */}

      <View style={styles.resultRow}>

        <View style={styles.resultInfo}>

          {typeof resultCount === 'number' && (

            <Text style={styles.resultText}>

              Tìm thấy{' '}

              <Text style={styles.resultNumber}>
                {resultCount}
              </Text>

              {' '}sản phẩm

            </Text>

          )}

        </View>

        <TouchableOpacity
          onPress={openSort}
          style={styles.sortLabel}
        >

          <Ionicons
            name="swap-vertical-outline"
            size={17}
            color="#FF6500"
          />

          <Text
            style={styles.sortText}
            numberOfLines={1}
          >

            {currentSort?.label ||
              'Mặc định'}

          </Text>

          <Ionicons
            name="chevron-down"
            size={13}
            color="#A1A1AA"
          />

        </TouchableOpacity>

      </View>

      {/* CỬA SỔ SẮP XẾP */}

      <Modal
        visible={showSort}
        transparent
        animationType="slide"
        onRequestClose={() =>
          setShowSort(false)
        }
      >

        <View style={styles.modalOverlay}>

          <TouchableOpacity
            style={styles.modalBackdrop}
            activeOpacity={1}
            onPress={() =>
              setShowSort(false)
            }
          />

          <View style={styles.modalContent}>

            <View style={styles.handle} />

            {/* TIÊU ĐỀ MODAL */}

            <View style={styles.modalHeader}>

              <View style={styles.modalIcon}>

                <Ionicons
                  name="options-outline"
                  size={26}
                  color="#FF6500"
                />

              </View>

              <View style={{ flex: 1 }}>

                <Text style={styles.modalTitle}>
                  Sắp xếp sản phẩm
                </Text>

                <Text style={styles.modalSubtitle}>
                  Chọn thứ tự hiển thị
                </Text>

              </View>

              <TouchableOpacity
                onPress={() =>
                  setShowSort(false)
                }
                style={styles.closeModal}
              >

                <Ionicons
                  name="close"
                  size={24}
                  color="#FFFFFF"
                />

              </TouchableOpacity>

            </View>

            {/* CÁC LỰA CHỌN */}

            {SORT_OPTIONS.map(item => {

              const active =
                sortType === item.id;

              return (

                <TouchableOpacity
                  key={item.id}
                  onPress={() =>
                    selectSort(item.id)
                  }
                  accessibilityRole="radio"
                  accessibilityState={{
                    checked: active,
                  }}
                  style={[
                    styles.sortOption,
                    active &&
                      styles.activeOption,
                  ]}
                >

                  <Ionicons
                    name={item.icon}
                    size={23}
                    color={
                      active
                        ? '#FF6500'
                        : '#A1A1AA'
                    }
                  />

                  <Text
                    style={[
                      styles.optionText,
                      active &&
                        styles.activeOptionText,
                    ]}
                  >
                    {item.label}
                  </Text>

                  <Ionicons
                    name={
                      active
                        ? 'radio-button-on'
                        : 'radio-button-off'
                    }
                    size={23}
                    color={
                      active
                        ? '#FF6500'
                        : '#52525B'
                    }
                  />

                </TouchableOpacity>

              );

            })}

            {/* ĐẶT LẠI BỘ LỌC */}

            <TouchableOpacity
              onPress={resetFilters}
              style={styles.resetButton}
            >

              <Ionicons
                name="refresh-outline"
                size={20}
                color="#FF6500"
              />

              <Text style={styles.resetText}>
                ĐẶT LẠI BỘ LỌC
              </Text>

            </TouchableOpacity>

            {/* NÚT HOÀN TẤT */}

            <TouchableOpacity
              onPress={() =>
                setShowSort(false)
              }
              style={styles.doneWrapper}
            >

              <LinearGradient
                colors={[
                  '#FF8500',
                  '#FF4500',
                ]}
                style={styles.doneButton}
              >

                <Ionicons
                  name="checkmark-circle-outline"
                  size={22}
                  color="#FFFFFF"
                />

                <Text style={styles.doneText}>
                  HOÀN TẤT
                </Text>

              </LinearGradient>

            </TouchableOpacity>

          </View>

        </View>

      </Modal>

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
    marginBottom: 10,
  },

  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },

  searchBox: {
    flex: 1,
    height: 52,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#18181D',
    borderWidth: 1,
    borderColor: '#35353D',
    borderRadius: 13,
    paddingHorizontal: 12,
    gap: 9,
  },

  focusedBox: {
    borderColor: '#FF6500',
  },

  input: {
    flex: 1,
    minWidth: 0,
    color: '#FFFFFF',
    fontSize: 13,
    paddingVertical: 0,
  },

  clearButton: {
    padding: 3,
  },

  filterWrapper: {
    borderRadius: 13,
    overflow: 'hidden',
  },

  filterButton: {
    width: 52,
    height: 52,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },

  filterDot: {
    position: 'absolute',
    top: 6,
    right: 6,
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: '#FFFFFF',
  },

  suggestionSection: {
    marginTop: 17,
  },

  suggestionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 10,
  },

  suggestionTitle: {
    color: '#A1A1AA',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1,
  },

  suggestionList: {
    gap: 8,
    paddingBottom: 5,
  },

  keywordChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#24242A',
    borderWidth: 1,
    borderColor: '#35353D',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 8,
    gap: 5,
  },

  activeChip: {
    backgroundColor: '#FF6500',
    borderColor: '#FF6500',
  },

  keywordText: {
    color: '#D4D4D8',
    fontSize: 11,
    fontWeight: '600',
  },

  activeChipText: {
    color: '#FFFFFF',
  },

  resultRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 15,
    gap: 8,
  },

  resultInfo: {
    flex: 1,
  },

  resultText: {
    color: '#A1A1AA',
    fontSize: 12,
  },

  resultNumber: {
    color: '#FF6500',
    fontWeight: '900',
  },

  sortLabel: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#18181D',
    borderRadius: 8,
    paddingHorizontal: 9,
    paddingVertical: 8,
    gap: 5,
    maxWidth: '55%',
  },

  sortText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '600',
    flexShrink: 1,
  },

  modalOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.7)',
  },

  modalBackdrop: {
    flex: 1,
  },

  modalContent: {
    backgroundColor: '#15151B',
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    borderWidth: 1,
    borderColor: '#303038',
    padding: 18,
    paddingBottom: 25,
  },

  handle: {
    width: 42,
    height: 5,
    borderRadius: 4,
    backgroundColor: '#52525B',
    alignSelf: 'center',
    marginBottom: 18,
  },

  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 20,
  },

  modalIcon: {
    width: 48,
    height: 48,
    borderRadius: 13,
    backgroundColor: '#352015',
    alignItems: 'center',
    justifyContent: 'center',
  },

  modalTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '900',
  },

  modalSubtitle: {
    color: '#A1A1AA',
    fontSize: 12,
    marginTop: 4,
  },

  closeModal: {
    padding: 5,
  },

  sortOption: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#202026',
    borderWidth: 1,
    borderColor: '#303038',
    borderRadius: 12,
    padding: 13,
    marginBottom: 9,
    gap: 12,
  },

  activeOption: {
    backgroundColor: '#352015',
    borderColor: '#FF6500',
  },

  optionText: {
    flex: 1,
    color: '#D4D4D8',
    fontSize: 14,
    fontWeight: '600',
  },

  activeOptionText: {
    color: '#FF6500',
    fontWeight: '800',
  },

  resetButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#FF6500',
    borderRadius: 11,
    paddingVertical: 13,
    marginTop: 8,
    gap: 8,
  },

  resetText: {
    color: '#FF6500',
    fontSize: 12,
    fontWeight: '900',
  },

  doneWrapper: {
    borderRadius: 11,
    overflow: 'hidden',
    marginTop: 10,
  },

  doneButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 15,
    gap: 8,
  },

  doneText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '900',
  },

});
