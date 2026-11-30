
// ==========================================
// TITAN TECH V2.0 - PRODUCT DATABASE
// Sinh viên: Đỗ Trung Ngọc Bảo
// MSSV: CD-CNTT18A05
// Lớp: CD-CNTT18A
// ==========================================

// DANH MỤC SẢN PHẨM

export const CATEGORIES = [
  {
    id: 'all',
    name: 'Tất cả',
    icon: 'grid-outline',
    color: '#FF6500',
  },
  {
    id: 'phone',
    name: 'Điện thoại',
    icon: 'phone-portrait-outline',
    color: '#60A5FA',
  },
  {
    id: 'laptop',
    name: 'Laptop',
    icon: 'laptop-outline',
    color: '#A78BFA',
  },
  {
    id: 'audio',
    name: 'Tai nghe',
    icon: 'headset-outline',
    color: '#F472B6',
  },
  {
    id: 'watch',
    name: 'Đồng hồ',
    icon: 'watch-outline',
    color: '#22C55E',
  },
  {
    id: 'keyboard',
    name: 'Bàn phím',
    icon: 'keypad-outline',
    color: '#FACC15',
  },
  {
    id: 'mouse',
    name: 'Chuột',
    icon: 'hardware-chip-outline',
    color: '#38BDF8',
  },
  {
    id: 'monitor',
    name: 'Màn hình',
    icon: 'desktop-outline',
    color: '#FB923C',
  },
  {
    id: 'gaming',
    name: 'Gaming',
    icon: 'game-controller-outline',
    color: '#EF4444',
  },
];

// HÌNH ẢNH MINH HỌA

const photo = (id) =>
  `https://images.unsplash.com/${id}?w=600&q=85&fit=crop`;

const IMAGES = {
  phone: photo('photo-1511707171634-5f897ff02aa9'),
  iphone: photo('photo-1603891128711-11b4b03bb138'),
  laptop: photo('photo-1496181133206-80ce9b88a853'),
  gamingLaptop: photo('photo-1603302576837-37561b2e2302'),
  audio: photo('photo-1505740420928-5e560c06d30e'),
  headphones: photo('photo-1618366712010-f4ae9c647dcb'),
  watch: photo('photo-1523275335684-37898b6baf30'),
  keyboard: photo('photo-1587829741301-dc798b83add3'),
  mouse: photo('photo-1527814050087-3793815479db'),
  monitor: photo('photo-1527443224154-c4a3942d3acf'),
  gaming: photo('photo-1606813907291-d86efa9b94db'),
  controller: photo('photo-1593305841991-05c297ba4575'),
};

// ==========================================
// 24 SẢN PHẨM
// ==========================================

export const PRODUCTS = [

  // 01 - ĐIỆN THOẠI

  {
    id: 1,
    name: 'iPhone 16 Pro Max',
    brand: 'Apple',
    category: 'phone',
    price: 29990000,
    oldPrice: 34990000,
    rating: 4.9,
    sold: 1250,
    stock: 50,
    badge: 'BEST SELLER',
    image: IMAGES.iphone,
    icon: 'phone-portrait-outline',
    color: '#60A5FA',
    flashSale: true,
    featured: true,
    description:
      'Điện thoại cao cấp với thiết kế titan, hiệu năng mạnh mẽ và hệ thống camera chuyên nghiệp.',
    specs: {
      'Màn hình': '6.9 inch OLED',
      'Vi xử lý': 'Apple A18 Pro',
      'Bộ nhớ': '256GB',
      'Camera chính': '48MP',
      'Hệ điều hành': 'iOS',
      'Bảo hành mẫu': '12 tháng',
    },
  },

  {
    id: 2,
    name: 'Samsung Galaxy S25 Ultra',
    brand: 'Samsung',
    category: 'phone',
    price: 26990000,
    oldPrice: 31990000,
    rating: 4.9,
    sold: 980,
    stock: 45,
    badge: 'HOT',
    image: IMAGES.phone,
    icon: 'phone-portrait-outline',
    color: '#A78BFA',
    flashSale: true,
    featured: true,
    description:
      'Smartphone cao cấp với Galaxy AI, camera độ phân giải cao và bút S Pen.',
    specs: {
      'Màn hình': '6.9 inch AMOLED',
      'Vi xử lý': 'Snapdragon 8 Elite',
      'RAM': '12GB',
      'Bộ nhớ': '256GB',
      'Camera chính': '200MP',
      'Pin': '5000mAh',
    },
  },

  {
    id: 3,
    name: 'Xiaomi 15 Ultra',
    brand: 'Xiaomi',
    category: 'phone',
    price: 22990000,
    oldPrice: 25990000,
    rating: 4.8,
    sold: 620,
    stock: 35,
    badge: 'NEW',
    image: IMAGES.phone,
    icon: 'phone-portrait-outline',
    color: '#FB923C',
    flashSale: false,
    featured: true,
    description:
      'Điện thoại flagship tập trung vào hiệu năng và trải nghiệm nhiếp ảnh Leica.',
    specs: {
      'Màn hình': '6.73 inch AMOLED',
      'Vi xử lý': 'Snapdragon 8 Elite',
      'RAM': '16GB',
      'Bộ nhớ': '512GB',
      'Camera': 'Leica',
    },
  },

  {
    id: 4,
    name: 'Google Pixel 9 Pro',
    brand: 'Google',
    category: 'phone',
    price: 19990000,
    oldPrice: 22990000,
    rating: 4.7,
    sold: 450,
    stock: 28,
    badge: 'AI PHONE',
    image: IMAGES.phone,
    icon: 'phone-portrait-outline',
    color: '#22C55E',
    flashSale: false,
    featured: false,
    description:
      'Điện thoại Android với các tính năng AI và khả năng xử lý ảnh thông minh.',
    specs: {
      'Màn hình': '6.3 inch OLED',
      'Vi xử lý': 'Google Tensor G4',
      'RAM': '16GB',
      'Bộ nhớ': '256GB',
      'Hệ điều hành': 'Android',
    },
  },

  // 02 - LAPTOP

  {
    id: 5,
    name: 'ASUS ROG Zephyrus G16',
    brand: 'ASUS',
    category: 'laptop',
    price: 42990000,
    oldPrice: 49990000,
    rating: 4.9,
    sold: 320,
    stock: 20,
    badge: 'GAMING',
    image: IMAGES.gamingLaptop,
    icon: 'laptop-outline',
    color: '#EF4444',
    flashSale: true,
    featured: true,
    description:
      'Laptop gaming cao cấp dành cho chơi game, lập trình và sáng tạo nội dung.',
    specs: {
      'CPU': 'Intel Core Ultra 9',
      'GPU': 'RTX 4070',
      'RAM': '32GB',
      'SSD': '1TB',
      'Màn hình': '16 inch OLED',
    },
  },

  {
    id: 6,
    name: 'MacBook Air M4',
    brand: 'Apple',
    category: 'laptop',
    price: 26990000,
    oldPrice: 29990000,
    rating: 4.9,
    sold: 720,
    stock: 40,
    badge: 'PREMIUM',
    image: IMAGES.laptop,
    icon: 'laptop-outline',
    color: '#CBD5E1',
    flashSale: false,
    featured: true,
    description:
      'Laptop mỏng nhẹ với chip Apple M4, phù hợp học tập và làm việc.',
    specs: {
      'CPU': 'Apple M4',
      'RAM': '16GB',
      'SSD': '256GB',
      'Màn hình': '13.6 inch',
      'Hệ điều hành': 'macOS',
    },
  },

  {
    id: 7,
    name: 'Dell XPS 14',
    brand: 'Dell',
    category: 'laptop',
    price: 35990000,
    oldPrice: 39990000,
    rating: 4.8,
    sold: 260,
    stock: 18,
    badge: 'PRO',
    image: IMAGES.laptop,
    icon: 'laptop-outline',
    color: '#38BDF8',
    flashSale: false,
    featured: false,
    description:
      'Laptop thiết kế hiện đại, phù hợp công việc văn phòng và lập trình.',
    specs: {
      'CPU': 'Intel Core Ultra 7',
      'RAM': '16GB',
      'SSD': '512GB',
      'Màn hình': '14.5 inch',
      'Hệ điều hành': 'Windows 11',
    },
  },

  {
    id: 8,
    name: 'Lenovo Legion 5',
    brand: 'Lenovo',
    category: 'laptop',
    price: 29990000,
    oldPrice: 34990000,
    rating: 4.8,
    sold: 380,
    stock: 25,
    badge: 'HOT DEAL',
    image: IMAGES.gamingLaptop,
    icon: 'laptop-outline',
    color: '#A78BFA',
    flashSale: true,
    featured: false,
    description:
      'Laptop gaming với hiệu năng mạnh và hệ thống tản nhiệt phù hợp chơi game.',
    specs: {
      'CPU': 'AMD Ryzen 7',
      'GPU': 'RTX 4060',
      'RAM': '16GB',
      'SSD': '512GB',
      'Màn hình': '16 inch',
    },
  },

  // 03 - TAI NGHE

  {
    id: 9,
    name: 'Sony WH-1000XM5',
    brand: 'Sony',
    category: 'audio',
    price: 7490000,
    oldPrice: 8990000,
    rating: 4.8,
    sold: 890,
    stock: 60,
    badge: 'BEST SELLER',
    image: IMAGES.headphones,
    icon: 'headset-outline',
    color: '#F472B6',
    flashSale: true,
    featured: true,
    description:
      'Tai nghe không dây cao cấp với khả năng chống ồn chủ động.',
    specs: {
      'Kết nối': 'Bluetooth',
      'Chống ồn': 'ANC',
      'Pin': 'Tối đa 30 giờ với ANC',
      'Sạc': 'USB-C',
      'Kiểu tai nghe': 'Over-ear',
    },
  },

  {
    id: 10,
    name: 'Apple AirPods Max',
    brand: 'Apple',
    category: 'audio',
    price: 11990000,
    oldPrice: 13990000,
    rating: 4.8,
    sold: 510,
    stock: 32,
    badge: 'PREMIUM',
    image: IMAGES.audio,
    icon: 'headset-outline',
    color: '#CBD5E1',
    flashSale: false,
    featured: true,
    description:
      'Tai nghe chụp tai cao cấp hỗ trợ âm thanh không gian và chống ồn.',
    specs: {
      'Kết nối': 'Bluetooth',
      'Chip': 'Apple H1',
      'Chống ồn': 'ANC',
      'Pin': 'Tối đa 20 giờ',
      'Âm thanh': 'Spatial Audio',
    },
  },

  {
    id: 11,
    name: 'JBL Tune 770NC',
    brand: 'JBL',
    category: 'audio',
    price: 2490000,
    oldPrice: 3290000,
    rating: 4.6,
    sold: 780,
    stock: 80,
    badge: 'SALE',
    image: IMAGES.audio,
    icon: 'headset-outline',
    color: '#FB923C',
    flashSale: true,
    featured: false,
    description:
      'Tai nghe không dây với âm bass mạnh và thời lượng pin dài.',
    specs: {
      'Kết nối': 'Bluetooth 5.3',
      'Chống ồn': 'Adaptive ANC',
      'Pin': 'Tối đa 70 giờ khi tắt ANC',
      'Sạc': 'USB-C',
    },
  },

  // 04 - ĐỒNG HỒ

  {
    id: 12,
    name: 'Apple Watch Ultra 2',
    brand: 'Apple',
    category: 'watch',
    price: 19990000,
    oldPrice: 22990000,
    rating: 4.9,
    sold: 420,
    stock: 25,
    badge: 'ULTRA',
    image: IMAGES.watch,
    icon: 'watch-outline',
    color: '#FB923C',
    flashSale: false,
    featured: true,
    description:
      'Đồng hồ thông minh cao cấp với vỏ titan và các tính năng theo dõi hoạt động.',
    specs: {
      'Kích thước': '49mm',
      'Chất liệu': 'Titan',
      'Màn hình': 'OLED',
      'GPS': 'GPS tần số kép',
      'Pin': 'Tối đa 36 giờ sử dụng thường',
    },
  },

  {
    id: 13,
    name: 'Samsung Galaxy Watch7',
    brand: 'Samsung',
    category: 'watch',
    price: 5990000,
    oldPrice: 7490000,
    rating: 4.7,
    sold: 550,
    stock: 45,
    badge: 'SMART',
    image: IMAGES.watch,
    icon: 'watch-outline',
    color: '#22C55E',
    flashSale: true,
    featured: false,
    description:
      'Đồng hồ thông minh hỗ trợ thông báo và theo dõi hoạt động hằng ngày.',
    specs: {
      'Màn hình': 'Super AMOLED',
      'Kết nối': 'Bluetooth',
      'Hệ điều hành': 'Wear OS',
      'Kháng nước': '5ATM',
    },
  },

  {
    id: 14,
    name: 'Garmin Venu 3',
    brand: 'Garmin',
    category: 'watch',
    price: 10990000,
    oldPrice: 12990000,
    rating: 4.8,
    sold: 230,
    stock: 22,
    badge: 'SPORT',
    image: IMAGES.watch,
    icon: 'watch-outline',
    color: '#38BDF8',
    flashSale: false,
    featured: false,
    description:
      'Đồng hồ thông minh dành cho theo dõi hoạt động và luyện tập thể thao.',
    specs: {
      'Màn hình': 'AMOLED',
      'GPS': 'Có',
      'Pin': 'Tối đa 14 ngày',
      'Kháng nước': '5ATM',
    },
  },

  // 05 - BÀN PHÍM

  {
    id: 15,
    name: 'Razer BlackWidow V4',
    brand: 'Razer',
    category: 'keyboard',
    price: 3990000,
    oldPrice: 4990000,
    rating: 4.8,
    sold: 460,
    stock: 55,
    badge: 'RGB GAMING',
    image: IMAGES.keyboard,
    icon: 'keypad-outline',
    color: '#22C55E',
    flashSale: true,
    featured: true,
    description:
      'Bàn phím cơ gaming với hệ thống đèn RGB và thiết kế cao cấp.',
    specs: {
      'Loại': 'Bàn phím cơ',
      'Kết nối': 'USB',
      'Đèn': 'RGB Chroma',
      'Layout': 'Full-size',
    },
  },

  {
    id: 16,
    name: 'Keychron K8 Pro',
    brand: 'Keychron',
    category: 'keyboard',
    price: 2190000,
    oldPrice: 2790000,
    rating: 4.7,
    sold: 610,
    stock: 65,
    badge: 'HOT DEAL',
    image: IMAGES.keyboard,
    icon: 'keypad-outline',
    color: '#FACC15',
    flashSale: true,
    featured: false,
    description:
      'Bàn phím cơ không dây phù hợp lập trình, học tập và làm việc.',
    specs: {
      'Layout': 'TKL',
      'Kết nối': 'Bluetooth / USB-C',
      'Firmware': 'QMK/VIA',
      'Switch': 'Mechanical',
    },
  },

  {
    id: 17,
    name: 'Logitech G Pro X TKL',
    brand: 'Logitech',
    category: 'keyboard',
    price: 4490000,
    oldPrice: 5490000,
    rating: 4.8,
    sold: 310,
    stock: 30,
    badge: 'ESPORTS',
    image: IMAGES.keyboard,
    icon: 'keypad-outline',
    color: '#60A5FA',
    flashSale: false,
    featured: false,
    description:
      'Bàn phím gaming không dây thiết kế nhỏ gọn dành cho game thủ.',
    specs: {
      'Layout': 'TKL',
      'Kết nối': 'LIGHTSPEED',
      'Đèn': 'LIGHTSYNC RGB',
      'Switch': 'Mechanical',
    },
  },

  // 06 - CHUỘT

  {
    id: 18,
    name: 'Logitech G502 X',
    brand: 'Logitech',
    category: 'mouse',
    price: 1490000,
    oldPrice: 1990000,
    rating: 4.8,
    sold: 920,
    stock: 90,
    badge: 'BEST SELLER',
    image: IMAGES.mouse,
    icon: 'hardware-chip-outline',
    color: '#60A5FA',
    flashSale: true,
    featured: true,
    description:
      'Chuột gaming với cảm biến chính xác và nhiều nút tùy chỉnh.',
    specs: {
      'Cảm biến': 'HERO 25K',
      'DPI': '25600',
      'Kết nối': 'USB',
      'Switch': 'LIGHTFORCE',
    },
  },

  {
    id: 19,
    name: 'Razer DeathAdder V3 Pro',
    brand: 'Razer',
    category: 'mouse',
    price: 3290000,
    oldPrice: 3990000,
    rating: 4.9,
    sold: 420,
    stock: 35,
    badge: 'PRO GAMING',
    image: IMAGES.mouse,
    icon: 'hardware-chip-outline',
    color: '#22C55E',
    flashSale: false,
    featured: true,
    description:
      'Chuột gaming không dây với thiết kế nhẹ và công thái học.',
    specs: {
      'Cảm biến': 'Focus Pro 30K',
      'DPI': '30000',
      'Kết nối': 'HyperSpeed Wireless',
      'Trọng lượng': 'Khoảng 63g',
    },
  },

  {
    id: 20,
    name: 'Logitech MX Master 3S',
    brand: 'Logitech',
    category: 'mouse',
    price: 2290000,
    oldPrice: 2790000,
    rating: 4.8,
    sold: 570,
    stock: 50,
    badge: 'OFFICE PRO',
    image: IMAGES.mouse,
    icon: 'hardware-chip-outline',
    color: '#CBD5E1',
    flashSale: false,
    featured: false,
    description:
      'Chuột không dây dành cho lập trình, thiết kế và công việc văn phòng.',
    specs: {
      'DPI': '8000',
      'Kết nối': 'Bluetooth / Logi Bolt',
      'Cuộn': 'MagSpeed',
      'Sạc': 'USB-C',
    },
  },

  // 07 - MÀN HÌNH

  {
    id: 21,
    name: 'Samsung Odyssey G9',
    brand: 'Samsung',
    category: 'monitor',
    price: 25990000,
    oldPrice: 31990000,
    rating: 4.9,
    sold: 190,
    stock: 15,
    badge: 'ULTRAWIDE',
    image: IMAGES.monitor,
    icon: 'desktop-outline',
    color: '#A78BFA',
    flashSale: true,
    featured: true,
    description:
      'Màn hình gaming siêu rộng mang đến không gian hiển thị lớn.',
    specs: {
      'Kích thước': '49 inch',
      'Độ phân giải': '5120 x 1440',
      'Tần số quét': '240Hz',
      'Tỷ lệ': '32:9',
    },
  },

  {
    id: 22,
    name: 'LG UltraGear 27GP850',
    brand: 'LG',
    category: 'monitor',
    price: 7990000,
    oldPrice: 9990000,
    rating: 4.7,
    sold: 330,
    stock: 28,
    badge: 'GAMING',
    image: IMAGES.monitor,
    icon: 'desktop-outline',
    color: '#EF4444',
    flashSale: true,
    featured: false,
    description:
      'Màn hình gaming QHD với tần số quét cao và màu sắc sống động.',
    specs: {
      'Kích thước': '27 inch',
      'Độ phân giải': '2560 x 1440',
      'Tần số quét': '165Hz',
      'Tấm nền': 'Nano IPS',
    },
  },

  // 08 - GAMING

  {
    id: 23,
    name: 'Sony PlayStation 5',
    brand: 'Sony',
    category: 'gaming',
    price: 12990000,
    oldPrice: 14990000,
    rating: 4.9,
    sold: 680,
    stock: 30,
    badge: 'NEXT GEN',
    image: IMAGES.gaming,
    icon: 'game-controller-outline',
    color: '#60A5FA',
    flashSale: true,
    featured: true,
    description:
      'Máy chơi game thế hệ mới với ổ SSD tốc độ cao và tay cầm DualSense.',
    specs: {
      'CPU': 'AMD Zen 2',
      'GPU': 'AMD RDNA 2',
      'Bộ nhớ': 'SSD',
      'Đồ họa': 'Hỗ trợ 4K',
      'Tay cầm': 'DualSense',
    },
  },

  {
    id: 24,
    name: 'Xbox Wireless Controller',
    brand: 'Microsoft',
    category: 'gaming',
    price: 1590000,
    oldPrice: 1990000,
    rating: 4.7,
    sold: 540,
    stock: 70,
    badge: 'ACCESSORY',
    image: IMAGES.controller,
    icon: 'game-controller-outline',
    color: '#22C55E',
    flashSale: false,
    featured: false,
    description:
      'Tay cầm chơi game không dây tương thích với Xbox và máy tính.',
    specs: {
      'Kết nối': 'Bluetooth / Xbox Wireless',
      'Tương thích': 'Xbox / Windows',
      'Nguồn': 'Pin AA',
      'Cổng': 'USB-C',
    },
  },
];

// ==========================================
// HÀM XỬ LÝ DỮ LIỆU
// ==========================================

// Tính phần trăm giảm giá
export const getDiscount = (product) => {
  if (
    !product.oldPrice ||
    product.oldPrice <= product.price
  ) {
    return 0;
  }

  return Math.round(
    ((product.oldPrice - product.price) /
      product.oldPrice) * 100
  );
};

// Tìm sản phẩm theo ID
export const getProductById = (id) =>
  PRODUCTS.find(
    product => String(product.id) === String(id)
  );

// Lọc sản phẩm theo danh mục
export const getProductsByCategory = (category) => {
  if (!category || category === 'all') {
    return PRODUCTS;
  }

  return PRODUCTS.filter(
    product => product.category === category
  );
};

// Lấy tên danh mục
export const getCategoryName = (id) => {
  const category = CATEGORIES.find(
    item => item.id === id
  );

  return category?.name || id;
};

// Sản phẩm Flash Sale
export const getFlashSaleProducts = () =>
  PRODUCTS.filter(product => product.flashSale);

// Sản phẩm nổi bật
export const getFeaturedProducts = () =>
  PRODUCTS.filter(product => product.featured);

// Tìm kiếm sản phẩm
export const searchProducts = (keyword = '') => {
  const text = keyword.trim().toLowerCase();

  return PRODUCTS.filter(product =>
    product.name.toLowerCase().includes(text) ||
    product.brand.toLowerCase().includes(text) ||
    getCategoryName(product.category)
      .toLowerCase()
      .includes(text)
  );
};

// Sắp xếp sản phẩm
export const sortProducts = (
  products,
  sortType = 'default'
) => {
  const result = [...products];

  switch (sortType) {
    case 'price_asc':
      return result.sort(
        (a, b) => a.price - b.price
      );

    case 'price_desc':
      return result.sort(
        (a, b) => b.price - a.price
      );

    case 'rating':
      return result.sort(
        (a, b) => b.rating - a.rating
      );

    case 'popular':
      return result.sort(
        (a, b) => b.sold - a.sold
      );

    case 'discount':
      return result.sort(
        (a, b) => getDiscount(b) - getDiscount(a)
      );

    default:
      return result;
  }
};

// ==========================================
// MÃ GIẢM GIÁ GIẢ LẬP
// ==========================================

export const COUPONS = [
  {
    code: 'TITAN10',
    discount: 10,
    maxDiscount: 1000000,
    minOrder: 1000000,
  },
  {
    code: 'TECH20',
    discount: 20,
    maxDiscount: 2000000,
    minOrder: 5000000,
  },
  {
    code: 'BAO2026',
    discount: 15,
    maxDiscount: 1500000,
    minOrder: 2000000,
  },
];

// Kiểm tra mã giảm giá
export const applyCoupon = (code, total) => {
  const coupon = COUPONS.find(
    item =>
      item.code === String(code).trim().toUpperCase()
  );

  if (!coupon) {
    return {
      success: false,
      discount: 0,
      message: 'Mã giảm giá không hợp lệ!',
    };
  }

  if (total < coupon.minOrder) {
    return {
      success: false,
      discount: 0,
      message: 'Đơn hàng chưa đủ giá trị tối thiểu!',
    };
  }

  const discount = Math.min(
    Math.round(total * coupon.discount / 100),
    coupon.maxDiscount
  );

  return {
    success: true,
    discount,
    message: 'Áp dụng mã giảm giá thành công!',
  };
};

export default PRODUCTS;
