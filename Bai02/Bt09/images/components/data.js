const make = (id, title, icon, words) => ({
  id,
  title,
  icon,
  words: words.map(([en, vi]) => ({ en, vi })),
});

export default [
  make('it', 'Công nghệ thông tin', '💻', [
    ['Database', 'Cơ sở dữ liệu'],
    ['Algorithm', 'Thuật toán'],
    ['Network', 'Mạng máy tính'],
    ['Server', 'Máy chủ'],
    ['Software', 'Phần mềm'],
    ['Hardware', 'Phần cứng'],
    ['Variable', 'Biến'],
    ['Function', 'Hàm'],
    ['Interface', 'Giao diện'],
    ['Security', 'Bảo mật'],
  ]),

  make('daily', 'Giao tiếp hằng ngày', '💬', [
    ['Hello', 'Xin chào'],
    ['Thanks', 'Cảm ơn'],
    ['Sorry', 'Xin lỗi'],
    ['Welcome', 'Chào mừng'],
    ['Friend', 'Bạn bè'],
    ['Morning', 'Buổi sáng'],
    ['Happy', 'Vui vẻ'],
    ['Help', 'Giúp đỡ'],
    ['Please', 'Làm ơn'],
    ['Goodbye', 'Tạm biệt'],
  ]),

  make('travel', 'Du lịch', '✈️', [
    ['Airport', 'Sân bay'],
    ['Ticket', 'Vé'],
    ['Hotel', 'Khách sạn'],
    ['Passport', 'Hộ chiếu'],
    ['Map', 'Bản đồ'],
    ['Beach', 'Bãi biển'],
    ['Journey', 'Hành trình'],
    ['Luggage', 'Hành lý'],
    ['Station', 'Nhà ga'],
    ['Destination', 'Điểm đến'],
  ]),
];