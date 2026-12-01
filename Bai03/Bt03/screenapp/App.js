
import React, { useState } from 'react';

import {
  View,
  Text,
  Image,
  ScrollView,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  Modal,
  Linking,
  useWindowDimensions,
} from 'react-native';

import Header from './components/Header';
import ScreenInfo from './components/ScreenInfo';
import ProductCard from './components/ProductCard';
import Footer from './components/Footer';

// Lấy ảnh từ Internet
const photo = (name) =>
  'https://commons.wikimedia.org/wiki/Special:FilePath/' +
  encodeURIComponent(name) + '?width=960';

// Danh sách ô tô
const products = [
  {
    id: 1,
    brand: 'TOYOTA',
    name: 'Toyota Camry',
    type: 'Sedan',
    year: 2024,
    gear: 'Tự động',
    price: '1.220.000.000 đ',
    file: '2024 Toyota Camry HEV Premium Luxury.jpg',
    description:
      'Mẫu sedan sang trọng, không gian rộng rãi, phù hợp với gia đình và công việc.',
  },
  {
    id: 2,
    brand: 'HONDA',
    name: 'Honda Civic',
    type: 'Sedan',
    year: 2022,
    gear: 'Tự động',
    price: '789.000.000 đ',
    file: '2022 Honda Civic LX Sedan, front right.jpg',
    description:
      'Thiết kế trẻ trung, thể thao và hiện đại với nội thất tiện nghi.',
  },
  {
    id: 3,
    brand: 'MAZDA',
    name: 'Mazda CX-5',
    type: 'SUV',
    year: 2022,
    gear: 'Tự động',
    price: '749.000.000 đ',
    file: '2022 Mazda CX-5 2.0 front.jpg',
    description:
      'Mẫu SUV đa dụng, thiết kế tinh tế và không gian nội thất thoải mái.',
  },
  {
    id: 4,
    brand: 'FORD',
    name: 'Ford Ranger',
    type: 'Bán tải',
    year: 2023,
    gear: 'Tự động',
    price: '979.000.000 đ',
    file: 'Ford Ranger 4x4 Sport 2023.jpg',
    description:
      'Mẫu xe bán tải có thiết kế mạnh mẽ và khoang chứa đồ rộng rãi.',
  },
  {
    id: 5,
    brand: 'MERCEDES-BENZ',
    name: 'Mercedes C300',
    type: 'Sedan',
    year: 2022,
    gear: 'Tự động',
    price: '2.099.000.000 đ',
    file: 'Mercedes-Benz C300 with black exterior.jpg',
    description:
      'Mẫu sedan cao cấp với phong cách sang trọng và nội thất hiện đại.',
  },
  {
    id: 6,
    brand: 'BMW',
    name: 'BMW 330i',
    type: 'Sedan',
    year: 2019,
    gear: 'Tự động',
    price: '1.899.000.000 đ',
    file: '2019 BMW 330i M Sport.jpg',
    description:
      'Mẫu sedan thể thao với thiết kế đặc trưng của thương hiệu BMW.',
  },
].map((item) => ({
  ...item,
  image: photo(item.file),
}));

const categories = ['Tất cả', 'Sedan', 'SUV', 'Bán tải'];

export default function App() {
  // API nhận diện kích thước màn hình
  const { width, height } = useWindowDimensions();

  // Các trạng thái của ứng dụng
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('Tất cả');
  const [favorites, setFavorites] = useState([]);
  const [selectedCar, setSelectedCar] = useState(null);
  const [activeTab, setActiveTab] = useState('home');

  // Tự động thay đổi số cột
  const columns =
    width >= 800 ? 3 : width >= 500 ? 2 : 1;

  const cardWidth =
    (width - 32 - (columns - 1) * 12) / columns;

  // Thêm hoặc xóa yêu thích
  const toggleFavorite = (id) => {
    setFavorites((old) =>
      old.includes(id)
        ? old.filter((item) => item !== id)
        : [...old, id]
    );
  };

  // Tìm kiếm và lọc xe
  const filteredProducts = products.filter((product) => {
    const keyword = search.trim().toLowerCase();

    const matchSearch =
      product.name.toLowerCase().includes(keyword) ||
      product.brand.toLowerCase().includes(keyword);

    const matchCategory =
      category === 'Tất cả' ||
      product.type === category;

    const matchFavorite =
      activeTab !== 'favorite' ||
      favorites.includes(product.id);

    return matchSearch && matchCategory && matchFavorite;
  });

  // Chuyển trang
  const changeTab = (tab) => {
    setActiveTab(tab);
    setSearch('');
    setCategory('Tất cả');
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        barStyle="light-content"
        backgroundColor="#090b10"
      />

      <ScrollView
        key={activeTab}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Header
          favoriteCount={favorites.length}
          onFavorite={() => changeTab('favorite')}
        />

        <ScreenInfo
          width={width}
          height={height}
          columns={columns}
        />

        {activeTab === 'about' ? (
          <View style={styles.about}>
            <Text style={styles.aboutLogo}>AUTO WORLD</Text>

            <Text style={styles.aboutTitle}>
              THÔNG TIN SINH VIÊN
            </Text>

            <Text style={styles.aboutText}>
              Họ và tên: Đỗ Trung Ngọc Bảo
            </Text>

            <Text style={styles.aboutText}>
              Lớp: CD-CNTT18A
            </Text>

            <Text style={styles.aboutText}>
              Môn học: Lập trình React Native
            </Text>

            <Text style={styles.aboutText}>
              Bài 3: Sử dụng các API
            </Text>

            <Text style={styles.aboutText}>
              Ứng dụng: ScreenApp
            </Text>

            <Text style={styles.aboutText}>
              Sử dụng useWindowDimensions để tự động
              thay đổi giao diện theo kích thước màn hình.
            </Text>

            <Text style={styles.aboutText}>
              Giá xe và thông tin trưng bày là dữ liệu
              giả lập phục vụ bài tập.
            </Text>

            <TouchableOpacity
              style={styles.redButton}
              onPress={() => changeTab('home')}
            >
              <Text style={styles.buttonText}>
                VỀ TRANG CHỦ
              </Text>
            </TouchableOpacity>
          </View>
        ) : (
          <>
            <View style={styles.searchBox}>
              <Text style={styles.searchIcon}>⌕</Text>

              <TextInput
                style={styles.input}
                placeholder="Tìm kiếm mẫu xe..."
                placeholderTextColor="#64748b"
                value={search}
                onChangeText={setSearch}
              />

              {search.length > 0 && (
                <TouchableOpacity
                  onPress={() => setSearch('')}
                >
                  <Text style={styles.clear}>×</Text>
                </TouchableOpacity>
              )}
            </View>

            <View style={styles.categories}>
              {categories.map((item) => (
                <TouchableOpacity
                  key={item}
                  style={[
                    styles.category,
                    category === item && styles.activeCategory,
                  ]}
                  onPress={() => setCategory(item)}
                >
                  <Text style={styles.categoryText}>
                    {item}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <View style={styles.section}>
              <Text style={styles.title}>
                {activeTab === 'favorite'
                  ? 'XE YÊU THÍCH'
                  : 'BỘ SƯU TẬP Ô TÔ'}
              </Text>

              <Text style={styles.count}>
                {filteredProducts.length} mẫu xe
              </Text>
            </View>

            <View style={styles.productList}>
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  cardWidth={cardWidth}
                  isFavorite={favorites.includes(product.id)}
                  onFavorite={toggleFavorite}
                  onDetail={setSelectedCar}
                />
              ))}
            </View>

            {filteredProducts.length === 0 && (
              <View style={styles.empty}>
                <Text style={styles.emptyIcon}>
                  {activeTab === 'favorite' ? '♡' : '⌕'}
                </Text>

                <Text style={styles.emptyText}>
                  Không có xe phù hợp
                </Text>

                <TouchableOpacity
                  style={styles.redButton}
                  onPress={() => changeTab('home')}
                >
                  <Text style={styles.buttonText}>
                    XEM TẤT CẢ XE
                  </Text>
                </TouchableOpacity>
              </View>
            )}
          </>
        )}

        <Text style={styles.copyright}>
          AUTO WORLD • Đỗ Trung Ngọc Bảo
        </Text>
      </ScrollView>

      <Footer
        activeTab={activeTab}
        onChangeTab={changeTab}
      />

      {/* Bảng xem chi tiết ô tô */}
      <Modal
        visible={selectedCar !== null}
        animationType="fade"
        transparent={true}
        onRequestClose={() => setSelectedCar(null)}
      >
        <View style={styles.modalOverlay}>
          {selectedCar && (
            <View style={[
              styles.modal,
              { maxHeight: height * 0.9 },
            ]}>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>
                  CHI TIẾT Ô TÔ
                </Text>

                <TouchableOpacity
                  style={styles.closeButton}
                  onPress={() => setSelectedCar(null)}
                >
                  <Text style={styles.closeText}>✕</Text>
                </TouchableOpacity>
              </View>

              <ScrollView>
                <Image
                  source={{ uri: selectedCar.image }}
                  style={styles.detailImage}
                />

                <Text style={styles.detailBrand}>
                  {selectedCar.brand}
                </Text>

                <Text style={styles.detailName}>
                  {selectedCar.name}
                </Text>

                <Text style={styles.detailPrice}>
                  {selectedCar.price}
                </Text>

                <View style={styles.detailBox}>
                  <Text style={styles.detailText}>
                    Loại xe: {selectedCar.type}
                  </Text>

                  <Text style={styles.detailText}>
                    Năm xe: {selectedCar.year}
                  </Text>

                  <Text style={styles.detailText}>
                    Số chỗ: 5
                  </Text>

                  <Text style={styles.detailText}>
                    Hộp số: {selectedCar.gear}
                  </Text>
                </View>

                <Text style={styles.description}>
                  {selectedCar.description}
                </Text>

                <TouchableOpacity
                  onPress={() =>
                    Linking.openURL(
                      'https://commons.wikimedia.org/wiki/File:' +
                      encodeURIComponent(selectedCar.file)
                    ).catch(() => {})
                  }
                >
                  <Text style={styles.source}>
                    Nguồn ảnh và tác giả: Wikimedia Commons
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.redButton}
                  onPress={() =>
                    toggleFavorite(selectedCar.id)
                  }
                >
                  <Text style={styles.buttonText}>
                    {favorites.includes(selectedCar.id)
                      ? '♥ BỎ YÊU THÍCH'
                      : '♡ THÊM YÊU THÍCH'}
                  </Text>
                </TouchableOpacity>
              </ScrollView>

              <TouchableOpacity
                style={styles.backButton}
                onPress={() => setSelectedCar(null)}
              >
                <Text style={styles.buttonText}>
                  ĐÓNG
                </Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#090b10',
  },
  content: {
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#151922',
    borderWidth: 1,
    borderColor: '#292f3b',
    borderRadius: 12,
    paddingHorizontal: 15,
    marginBottom: 15,
  },
  searchIcon: {
    color: '#ef4444',
    fontSize: 26,
    marginRight: 10,
  },
  input: {
    flex: 1,
    color: '#ffffff',
    paddingVertical: 15,
    fontSize: 15,
  },
  clear: {
    color: '#ffffff',
    fontSize: 25,
    paddingLeft: 10,
  },
  categories: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 25,
  },
  category: {
    backgroundColor: '#20242e',
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 20,
  },
  activeCategory: {
    backgroundColor: '#dc2626',
  },
  categoryText: {
    color: '#ffffff',
    fontSize: 13,
    fontWeight: 'bold',
  },
  section: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 8,
    marginBottom: 15,
  },
  title: {
    color: '#ffffff',
    fontSize: 19,
    fontWeight: '900',
  },
  count: {
    color: '#ef4444',
    fontSize: 13,
    fontWeight: 'bold',
  },
  productList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    columnGap: 12,
  },
  empty: {
    alignItems: 'center',
    backgroundColor: '#151922',
    borderRadius: 15,
    padding: 30,
  },
  emptyIcon: {
    color: '#ef4444',
    fontSize: 60,
  },
  emptyText: {
    color: '#94a3b8',
    fontSize: 16,
    marginVertical: 15,
  },
  copyright: {
    color: '#64748b',
    textAlign: 'center',
    fontSize: 12,
    marginTop: 20,
  },
  redButton: {
    backgroundColor: '#dc2626',
    borderRadius: 9,
    padding: 14,
    alignItems: 'center',
    marginTop: 15,
  },
  buttonText: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 13,
  },
  about: {
    padding: 20,
    borderRadius: 15,
    backgroundColor: '#151922',
    borderWidth: 1,
    borderColor: '#292f3b',
  },
  aboutLogo: {
    color: '#ef4444',
    fontSize: 30,
    fontWeight: '900',
    textAlign: 'center',
    marginBottom: 25,
  },
  aboutTitle: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  aboutText: {
    color: '#cbd5e1',
    fontSize: 15,
    lineHeight: 24,
    marginBottom: 10,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.85)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  modal: {
    width: '100%',
    maxWidth: 550,
    backgroundColor: '#151922',
    borderRadius: 18,
    padding: 18,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  modalTitle: {
    color: '#ffffff',
    fontSize: 17,
    fontWeight: 'bold',
  },
  closeButton: {
    backgroundColor: '#dc2626',
    borderRadius: 8,
    padding: 10,
  },
  closeText: {
    color: '#ffffff',
    fontSize: 16,
  },
  detailImage: {
    width: '100%',
    aspectRatio: 1.7,
    resizeMode: 'cover',
    borderRadius: 12,
    backgroundColor: '#20242e',
  },
  detailBrand: {
    color: '#94a3b8',
    fontSize: 13,
    marginTop: 15,
    letterSpacing: 2,
  },
  detailName: {
    color: '#ffffff',
    fontSize: 28,
    fontWeight: '900',
    marginTop: 5,
  },
  detailPrice: {
    color: '#ef4444',
    fontSize: 23,
    fontWeight: 'bold',
    marginVertical: 10,
  },
  detailBox: {
    backgroundColor: '#090b10',
    borderRadius: 10,
    padding: 15,
  },
  detailText: {
    color: '#cbd5e1',
    fontSize: 15,
    marginBottom: 8,
  },
  description: {
    color: '#cbd5e1',
    fontSize: 14,
    lineHeight: 23,
    marginTop: 15,
  },
  source: {
    color: '#94a3b8',
    fontSize: 11,
    marginTop: 10,
    textDecorationLine: 'underline',
  },
  backButton: {
    backgroundColor: '#292f3b',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 12,
  },
});
