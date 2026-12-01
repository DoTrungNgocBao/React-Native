
import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

export default function Header({ favoriteCount, onFavorite }) {
  return (
    <View style={styles.container}>
      <View style={styles.top}>
        <View>
          <Text style={styles.logo}>
            AUTO<Text style={styles.red}> WORLD</Text>
          </Text>

          <Text style={styles.slogan}>
            PREMIUM MOTORS
          </Text>
        </View>

        <TouchableOpacity
          style={styles.favorite}
          onPress={onFavorite}
        >
          <Text style={styles.favoriteText}>
            ♥ {favoriteCount}
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.banner}>
        <Image
          source={{
            uri: 'https://commons.wikimedia.org/wiki/Special:FilePath/2019%20BMW%20330i%20M%20Sport.jpg?width=960',
          }}
          style={styles.image}
        />

        <View style={styles.overlay}>
          <Text style={styles.collection}>
            PREMIUM COLLECTION
          </Text>

          <Text style={styles.bannerTitle}>
            BỨT PHÁ GIỚI HẠN
          </Text>

          <Text style={styles.description}>
            Khám phá những mẫu xe nổi bật
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
  },
  top: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 20,
  },
  logo: {
    color: '#ffffff',
    fontSize: 27,
    fontWeight: '900',
    letterSpacing: 1,
  },
  red: {
    color: '#ef4444',
  },
  slogan: {
    color: '#94a3b8',
    fontSize: 11,
    letterSpacing: 4,
    marginTop: 5,
  },
  favorite: {
    backgroundColor: '#20242e',
    borderRadius: 10,
    padding: 12,
  },
  favoriteText: {
    color: '#ef4444',
    fontSize: 17,
    fontWeight: 'bold',
  },
  banner: {
    height: 240,
    borderRadius: 18,
    overflow: 'hidden',
    backgroundColor: '#151922',
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  overlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0,0,0,0.78)',
    padding: 20,
  },
  collection: {
    color: '#ef4444',
    fontSize: 12,
    fontWeight: 'bold',
    letterSpacing: 2,
  },
  bannerTitle: {
    color: '#ffffff',
    fontSize: 24,
    fontWeight: '900',
    marginTop: 6,
  },
  description: {
    color: '#cbd5e1',
    fontSize: 13,
    marginTop: 6,
  },
});
