
// ==========================================
// TITAN TECH V2.0 - FAVORITE REDUX SLICE
// Sinh viên: Đỗ Trung Ngọc Bảo
// MSSV: CD-CNTT18A05
// Lớp: CD-CNTT18A
// ==========================================

import { createSlice } from '@reduxjs/toolkit';

// Trạng thái ban đầu
const initialState = {
  items: [],
};

// Tạo Redux Slice
const favoriteSlice = createSlice({
  name: 'favorite',

  initialState,

  reducers: {

    // Thêm sản phẩm yêu thích
    addFavorite: (state, action) => {
      const product = action.payload;

      const exists = state.items.find(
        item => item.id === product.id
      );

      if (!exists) {
        state.items.push(product);
      }
    },

    // Xóa sản phẩm yêu thích
    removeFavorite: (state, action) => {
      const id = action.payload;

      state.items = state.items.filter(
        item => item.id !== id
      );
    },

    // Bật hoặc tắt yêu thích
    toggleFavorite: (state, action) => {
      const product = action.payload;

      const exists = state.items.find(
        item => item.id === product.id
      );

      if (exists) {

        state.items = state.items.filter(
          item => item.id !== product.id
        );

      } else {

        state.items.push(product);

      }
    },

    // Xóa toàn bộ danh sách yêu thích
    clearFavorites: (state) => {
      state.items = [];
    },

  },
});

// ==========================================
// EXPORT ACTIONS
// ==========================================

export const {
  addFavorite,
  removeFavorite,
  toggleFavorite,
  clearFavorites,
} = favoriteSlice.actions;

// ==========================================
// SELECTORS
// ==========================================

// Lấy toàn bộ sản phẩm yêu thích
export const selectFavoriteItems = (state) =>
  state.favorite.items;

// Đếm số lượng sản phẩm yêu thích
export const selectFavoriteCount = (state) =>
  state.favorite.items.length;

// Kiểm tra sản phẩm đã được yêu thích chưa
export const selectIsFavorite = (state, id) =>
  state.favorite.items.some(
    item => item.id === id
  );

// Tính tổng giá trị sản phẩm yêu thích
export const selectFavoriteTotal = (state) =>
  state.favorite.items.reduce(
    (total, item) => total + item.price,
    0
  );

// Export reducer
export default favoriteSlice.reducer;
