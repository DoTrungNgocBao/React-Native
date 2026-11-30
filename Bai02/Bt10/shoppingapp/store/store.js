
// ==========================================
// TITAN TECH V2.0 - REDUX STORE
// Sinh viên: Đỗ Trung Ngọc Bảo
// MSSV: CD-CNTT18A05
// Lớp: CD-CNTT18A
// ==========================================

import { configureStore } from '@reduxjs/toolkit';

// Import các reducer
import cartReducer from './cartSlice';
import favoriteReducer from './favoriteSlice';
import orderReducer from './orderSlice';

// ==========================================
// KHỞI TẠO REDUX STORE
// ==========================================

export const store = configureStore({

  reducer: {

    // Quản lý giỏ hàng
    cart: cartReducer,

    // Quản lý sản phẩm yêu thích
    favorite: favoriteReducer,

    // Quản lý lịch sử đơn hàng
    order: orderReducer,

  },

  // Middleware mặc định của Redux Toolkit
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware(),

});

// Export Redux Store
export default store;
