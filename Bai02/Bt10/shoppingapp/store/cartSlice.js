
// ==========================================
// TITAN TECH - REDUX CART SLICE
// Sinh viên: Đỗ Trung Ngọc Bảo
// MSSV: CD-CNTT18A05
// ==========================================

import { createSlice } from '@reduxjs/toolkit';

// Trạng thái ban đầu
const initialState = {
  items: [],
};

// Tạo Redux Slice
const cartSlice = createSlice({
  name: 'cart',

  initialState,

  reducers: {
    // 1. Thêm sản phẩm vào giỏ hàng
    addToCart: (state, action) => {
      const product = action.payload;

      const existingItem = state.items.find(
        (item) => item.id === product.id
      );

      if (existingItem) {
        if (existingItem.quantity < existingItem.stock) {
          existingItem.quantity += 1;
        }
      } else if (product.stock > 0) {
        state.items.push({
          ...product,
          quantity: 1,
        });
      }
    },

    // 2. Tăng số lượng sản phẩm
    increaseQuantity: (state, action) => {
      const item = state.items.find(
        (item) => item.id === action.payload
      );

      if (item && item.quantity < item.stock) {
        item.quantity += 1;
      }
    },

    // 3. Giảm số lượng sản phẩm
    decreaseQuantity: (state, action) => {
      const item = state.items.find(
        (item) => item.id === action.payload
      );

      if (item && item.quantity > 1) {
        item.quantity -= 1;
      }
    },

    // 4. Xóa sản phẩm khỏi giỏ hàng
    removeFromCart: (state, action) => {
      state.items = state.items.filter(
        (item) => item.id !== action.payload
      );
    },

    // 5. Xóa toàn bộ giỏ hàng
    clearCart: (state) => {
      state.items = [];
    },
  },
});

// Xuất các Action
export const {
  addToCart,
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
  clearCart,
} = cartSlice.actions;

// Lấy danh sách sản phẩm trong giỏ
export const selectCartItems = (state) => {
  return state.cart.items;
};

// Tính tổng số lượng sản phẩm
export const selectTotalQuantity = (state) => {
  return state.cart.items.reduce(
    (total, item) => total + item.quantity,
    0
  );
};

// Tính tổng tiền giỏ hàng
export const selectTotalPrice = (state) => {
  return state.cart.items.reduce(
    (total, item) =>
      total + item.price * item.quantity,
    0
  );
};

// Tính tổng tiền theo giá cũ
export const selectOriginalPrice = (state) => {
  return state.cart.items.reduce(
    (total, item) =>
      total +
      (item.oldPrice || item.price) * item.quantity,
    0
  );
};

// Tính số tiền tiết kiệm
export const selectTotalSavings = (state) => {
  return (
    selectOriginalPrice(state) -
    selectTotalPrice(state)
  );
};

// Xuất Reducer
export default cartSlice.reducer;
