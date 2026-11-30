
// ==========================================
// TITAN TECH V2.0 - ORDER REDUX SLICE
// Sinh viên: Đỗ Trung Ngọc Bảo
// MSSV: CD-CNTT18A05
// Lớp: CD-CNTT18A
// ==========================================

import {
  createSlice,
  nanoid,
} from '@reduxjs/toolkit';

// Trạng thái ban đầu
const initialState = {
  orders: [],
};

// ==========================================
// ORDER SLICE
// ==========================================

const orderSlice = createSlice({

  name: 'order',

  initialState,

  reducers: {

    // Tạo đơn hàng mới
    addOrder: {

      reducer: (state, action) => {
        state.orders.unshift(action.payload);
      },

      prepare: (orderData) => {

        const items = orderData.items || [];

        // Tính tổng số lượng
        const quantity = items.reduce(
          (total, item) =>
            total + item.quantity,
          0
        );

        // Tính tổng tiền sản phẩm
        const subtotal = items.reduce(
          (total, item) =>
            total + item.price * item.quantity,
          0
        );

        // Số tiền giảm giá
        const discount = Math.min(
          subtotal,
          Math.max(
            0,
            Number(orderData.discount) || 0
          )
        );

        // Miễn phí vận chuyển giả lập
        const shippingFee = 0;

        // Tổng tiền thanh toán
        const total =
          subtotal - discount + shippingFee;

        // Tạo mã đơn hàng
        const id =
          'TT-' + nanoid(8).toUpperCase();

        return {
          payload: {

            id,

            createdAt:
              new Date().toISOString(),

            items: items.map(item => ({
              ...item,
            })),

            quantity,

            subtotal,

            discount,

            shippingFee,

            total,

            coupon:
              orderData.coupon || '',

            customer: {
              name:
                orderData.customer?.name ||
                'Khách hàng mẫu',

              phone:
                orderData.customer?.phone ||
                '',

              address:
                orderData.customer?.address ||
                '',
            },

            method:
              orderData.method ||
              'COD - Giả lập',
              note: orderData.note || '',
            status: 'completed',

            paymentStatus: 'simulated',

          },
        };
      },
    },

    // Xóa một đơn hàng khỏi lịch sử
    removeOrder: (state, action) => {

      const id = action.payload;

      state.orders = state.orders.filter(
        order => order.id !== id
      );

    },

    // Xóa toàn bộ lịch sử đơn hàng
    clearOrders: (state) => {

      state.orders = [];

    },

  },

});

// ==========================================
// EXPORT ACTIONS
// ==========================================

export const {
  addOrder,
  removeOrder,
  clearOrders,
} = orderSlice.actions;

// ==========================================
// REDUX SELECTORS
// ==========================================

// Lấy toàn bộ đơn hàng
export const selectOrders = (state) =>
  state.order.orders;

// Đếm số lượng đơn hàng
export const selectOrderCount = (state) =>
  state.order.orders.length;

// Lấy đơn hàng gần nhất
export const selectLatestOrder = (state) =>
  state.order.orders[0] || null;

// Tìm đơn hàng theo mã
export const selectOrderById = (state, id) =>
  state.order.orders.find(
    order => order.id === id
  );

// Đếm đơn hàng hoàn thành
export const selectCompletedOrders = (state) =>
  state.order.orders.filter(
    order => order.status === 'completed'
  ).length;

// Tổng số sản phẩm đã mua
export const selectTotalPurchased = (state) =>
  state.order.orders.reduce(
    (total, order) =>
      total + order.quantity,
    0
  );

// Tổng giá trị đơn hàng
export const selectTotalSpent = (state) =>
  state.order.orders.reduce(
    (total, order) =>
      total + order.total,
    0
  );

// Tổng số tiền giảm giá
export const selectTotalOrderSavings = (state) =>
  state.order.orders.reduce(
    (total, order) =>
      total + order.discount,
    0
  );

// ==========================================
// ĐỊNH DẠNG NGÀY ĐẶT HÀNG
// ==========================================

export const formatOrderDate = (date) => {

  return new Date(date).toLocaleString(
    'vi-VN',
    {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }
  );

};

// Export reducer
export default orderSlice.reducer;
