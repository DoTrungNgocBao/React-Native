
import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

export default function ProductCard({
  product,
  cardWidth,
  isFavorite,
  onFavorite,
  onDetail,
}) {
  return (
    <View style={[styles.card, { width: cardWidth }]}>
      <View style={styles.imageBox}>
        <Image
          source={{ uri: product.image }}
          style={styles.image}
        />

        <View style={styles.badge}>
          <Text style={styles.badgeText}>
            {product.type}
          </Text>
        </View>

        <TouchableOpacity
          style={styles.heart}
          onPress={() => onFavorite(product.id)}
        >
          <Text style={{
            color: isFavorite ? '#ef4444' : '#ffffff',
            fontSize: 25,
          }}>
            {isFavorite ? '♥' : '♡'}
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        <Text style={styles.brand}>{product.brand}</Text>

        <Text style={styles.name}>
          {product.name}
        </Text>

        <View style={styles.specs}>
          <Text style={styles.spec}>
            {product.year}
          </Text>

          <Text style={styles.spec}>5 chỗ</Text>

          <Text style={styles.spec}>
            {product.gear}
          </Text>
        </View>

        <View style={styles.line} />

        <Text style={styles.priceLabel}>
          GIÁ THAM KHẢO
        </Text>

        <Text style={styles.price}>
          {product.price}
        </Text>

        <Text style={styles.status}>
          ● Đang trưng bày
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() => onDetail(product)}
        >
          <Text style={styles.buttonText}>
            XEM CHI TIẾT →
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#151922',
    borderRadius: 15,
    overflow: 'hidden',
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#292f3b',
  },
  imageBox: {
    position: 'relative',
  },
  image: {
    width: '100%',
    aspectRatio: 1.7,
    resizeMode: 'cover',
    backgroundColor: '#20242e',
  },
  badge: {
    position: 'absolute',
    top: 10,
    left: 10,
    backgroundColor: '#dc2626',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  badgeText: {
    color: '#ffffff',
    fontSize: 11,
    fontWeight: 'bold',
  },
  heart: {
    position: 'absolute',
    right: 10,
    top: 10,
    backgroundColor: '#090b10',
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    padding: 15,
  },
  brand: {
    color: '#94a3b8',
    fontSize: 11,
    letterSpacing: 2,
    fontWeight: 'bold',
  },
  name: {
    color: '#ffffff',
    fontSize: 21,
    fontWeight: 'bold',
    marginTop: 5,
  },
  specs: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 7,
    marginTop: 12,
  },
  spec: {
    color: '#cbd5e1',
    backgroundColor: '#252a35',
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 5,
    fontSize: 11,
  },
  line: {
    height: 1,
    backgroundColor: '#292f3b',
    marginVertical: 15,
  },
  priceLabel: {
    color: '#94a3b8',
    fontSize: 10,
    letterSpacing: 1,
  },
  price: {
    color: '#ef4444',
    fontSize: 19,
    fontWeight: '900',
    marginTop: 5,
  },
  status: {
    color: '#22c55e',
    fontSize: 12,
    marginTop: 10,
  },
  button: {
    backgroundColor: '#dc2626',
    borderRadius: 8,
    padding: 13,
    marginTop: 15,
    alignItems: 'center',
  },
  buttonText: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 12,
  },
});
