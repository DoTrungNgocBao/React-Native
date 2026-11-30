import React, { useState, useRef, useEffect } from 'react';

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Animated,
} from 'react-native';

import DeckCard from './components/DeckCard';
import Flashcard from './components/Flashcard';
import ProgressBar from './components/ProgressBar';
import StudyControls from './components/StudyControls';
import ResultSummary from './components/ResultSummary';

import * as vocabulary from './components/data';
import { c } from './components/theme';

// Lấy dữ liệu từ file data.js
const source =
  vocabulary.decks ||
  vocabulary.DECKS ||
  vocabulary.default ||
  Object.values(vocabulary).find(Array.isArray) ||
  [];

const decks = Array.isArray(source)
  ? source.map((item, index) => ({
      ...item,
      id: ['it', 'daily', 'travel'][index] || item.id,
      title: item.title || item.name,
      icon: item.icon || ['💻', '💬', '✈️'][index],
      words: item.words.map(word => ({
        ...word,
        en: word.en || word.english,
        vi: word.vi || word.vietnamese,
      })),
    }))
  : [];

export default function App() {
  const [screen, setScreen] = useState('home');
  const [deck, setDeck] = useState(null);
  const [words, setWords] = useState([]);
  const [index, setIndex] = useState(0);
  const [marks, setMarks] = useState({});
  const [reviewMode, setReviewMode] = useState(false);
  const [session, setSession] = useState(0);

  const scrollRef = useRef(null);

  const pulse = useRef(
    new Animated.Value(0.5)
  ).current;

  // Hiệu ứng đèn neon
  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),

        Animated.timing(pulse, {
          toValue: 0.5,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    );

    animation.start();

    return () => animation.stop();
  }, [pulse]);

  // Cuộn lên đầu khi chuyển màn hình
  useEffect(() => {
    scrollRef.current?.scrollTo({
      y: 0,
      animated: false,
    });
  }, [screen, index, session]);

  const totalVocabulary = decks.reduce(
    (sum, item) => sum + item.words.length,
    0
  );

  const currentWord = words[index];

  const remembered = deck
    ? deck.words.filter(
        word => marks[word.en] === 'remembered'
      ).length
    : 0;

  const review = deck
    ? deck.words.filter(
        word => marks[word.en] === 'review'
      ).length
    : 0;

  // Bắt đầu học
  const startStudy = (selectedDeck) => {
    if (!selectedDeck?.words?.length) return;

    setDeck(selectedDeck);
    setWords(selectedDeck.words);
    setIndex(0);
    setMarks({});
    setReviewMode(false);
    setSession(value => value + 1);
    setScreen('study');
  };

  // Đánh dấu từ vựng
  const markWord = (status) => {
    if (!currentWord) return;

    setMarks(previous => ({
      ...previous,
      [currentWord.en]: status,
    }));
  };

  // Chuyển thẻ tiếp theo
  const nextWord = () => {
    if (index < words.length - 1) {
      setIndex(value => value + 1);
    } else {
      setScreen('result');
    }
  };

  // Quay lại thẻ trước
  const previousWord = () => {
    setIndex(value => Math.max(0, value - 1));
  };

  // Ôn tập các từ chưa nhớ
  const startReview = () => {
    if (!deck) return;

    const remaining = deck.words.filter(
      word => marks[word.en] !== 'remembered'
    );

    if (remaining.length === 0) return;

    setWords(remaining);
    setIndex(0);
    setReviewMode(true);
    setSession(value => value + 1);
    setScreen('study');
  };

  // Học lại toàn bộ
  const restartStudy = () => {
    if (deck) {
      startStudy(deck);
    }
  };

  // Trở về trang chủ
  const goHome = () => {
    setScreen('home');
    setDeck(null);
    setWords([]);
    setIndex(0);
    setMarks({});
    setReviewMode(false);
  };

  // Logo ứng dụng
  const renderHeader = () => (
    <View style={styles.header}>

      <View style={styles.brand}>

        <View style={styles.logo}>
          <Text style={styles.logoIcon}>ϟ</Text>
        </View>

        <View style={{ flex: 1 }}>
          <Text style={styles.brandName}>
            FLASHORA
          </Text>

          <Text style={styles.brandSubtitle}>
            NEXT LEVEL LEARNING
          </Text>
        </View>

      </View>

      <View style={styles.avatar}>
        <Text style={styles.avatarText}>
          NB
        </Text>
      </View>

    </View>
  );

  // Thẻ thống kê trang chủ
  const renderStat = (
    icon,
    number,
    label,
    color
  ) => (
    <View
      style={[
        styles.statCard,
        { borderColor: color },
      ]}
    >
      <Text
        style={[
          styles.statIcon,
          { color },
        ]}
      >
        {icon}
      </Text>

      <Text
        style={[
          styles.statNumber,
          { color },
        ]}
      >
        {String(number).padStart(2, '0')}
      </Text>

      <Text style={styles.statLabel}>
        {label}
      </Text>
    </View>
  );

  // =========================
  // MÀN HÌNH TRANG CHỦ
  // =========================

  const renderHome = () => (
    <>

      <View style={styles.onlineRow}>
        <Animated.View
          style={[
            styles.onlineDot,
            { opacity: pulse },
          ]}
        />

        <Text style={styles.onlineText}>
          LEARNING SYSTEM ONLINE
        </Text>
      </View>

      <Text style={styles.welcome}>
        Nâng cấp kiến thức.
      </Text>

      <Text style={styles.welcomeNeon}>
        Phá vỡ giới hạn.
      </Text>

      <Text style={styles.introduction}>
        Học từ vựng tiếng Anh bằng Flashcard
        tương tác và khám phá những thử thách mới.
      </Text>

      {/* Banner Cyber Neon */}

      <View style={styles.hero}>

        {/* Lưới điện tử */}

        <View
          pointerEvents="none"
          style={StyleSheet.absoluteFillObject}
        >
          {Array.from({ length: 15 }, (_, i) => (
            <View
              key={'vertical' + i}
              style={[
                styles.gridVertical,
                { left: i * 25 },
              ]}
            />
          ))}

          {Array.from({ length: 10 }, (_, i) => (
            <View
              key={'horizontal' + i}
              style={[
                styles.gridHorizontal,
                { top: i * 25 },
              ]}
            />
          ))}
        </View>

        <View style={styles.heroRing} />
        <View style={styles.heroRingSmall} />

        <View style={styles.heroContent}>

          <Text style={styles.heroLabel}>
            VOCABULARY SYSTEM
          </Text>

          <Text style={styles.heroNumber}>
            {totalVocabulary}
          </Text>

          <Text style={styles.heroText}>
            Từ vựng đang chờ bạn
          </Text>

          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => {
              if (decks.length > 0) {
                startStudy(decks[0]);
              }
            }}
            style={styles.heroButton}
          >
            <Text style={styles.heroButtonText}>
              LEVEL UP ϟ
            </Text>
          </TouchableOpacity>

        </View>

        {/* Hai thẻ trang trí */}

        <View style={styles.heroCardBack}>
          <Text style={styles.heroBackText}>
            文
          </Text>
        </View>

        <Animated.View
          style={[
            styles.heroCardFront,
            { opacity: pulse.interpolate({
                inputRange: [0.5, 1],
                outputRange: [0.8, 1],
              }),
            },
          ]}
        >
          <Text style={styles.heroFrontText}>
            Aa
          </Text>

          <Text style={styles.heroCardLabel}>
            ENGLISH
          </Text>
        </Animated.View>

        <Text style={styles.heroVersion}>
          V2.0
        </Text>

      </View>

      {/* Thống kê */}

      <View style={styles.statsRow}>
        {renderStat(
          '▤',
          decks.length,
          'Chủ đề',
          c.cyan
        )}

        {renderStat(
          'ϟ',
          totalVocabulary,
          'Từ vựng',
          c.purple
        )}

        {renderStat(
          '◎',
          2,
          'Chế độ',
          c.green
        )}
      </View>

      {/* Danh sách chủ đề */}

      <View style={styles.sectionHeader}>

        <View>
          <Text style={styles.sectionLabel}>
            SELECT YOUR MISSION
          </Text>

          <Text style={styles.sectionTitle}>
            Chọn thử thách
          </Text>
        </View>

        <View style={styles.levelBadge}>
          <Text style={styles.levelBadgeText}>
            {String(decks.length).padStart(2, '0')} LEVELS
          </Text>
        </View>

      </View>

      <Text style={styles.sectionDescription}>
        Lựa chọn chủ đề và bắt đầu học ngay.
      </Text>

      {decks.length === 0 && (
        <Text style={styles.sectionDescription}>
          Chưa tìm thấy dữ liệu từ vựng.
          Hãy kiểm tra file data.js.
        </Text>
      )}

      {decks.map(item => (
        <DeckCard
          key={item.id}
          deck={item}
          onPress={() => startStudy(item)}
        />
      ))}

      {/* Hướng dẫn học */}

      <View style={styles.guideCard}>

        <Text style={styles.sectionLabel}>
          TRAINING GUIDE
        </Text>

        <Text style={styles.guideTitle}>
          Cách sử dụng FLASHORA
        </Text>

        {[
          'Chọn một bộ từ vựng yêu thích.',
          'Chạm vào Flashcard để xem nghĩa.',
          'Đánh dấu Đã nhớ hoặc Cần ôn tập.',
          'Hoàn thành và xem kết quả học tập.',
        ].map((item, i) => (
          <View
            key={i}
            style={styles.guideRow}
          >
            <View style={styles.guideNumber}>
              <Text style={styles.guideNumberText}>
                {i + 1}
              </Text>
            </View>

            <Text style={styles.guideText}>
              {item}
            </Text>
          </View>
        ))}

      </View>

      {/* Thông tin sinh viên */}

      <View style={styles.studentCard}>

        <View style={styles.studentAvatar}>
          <Text style={styles.studentIcon}>
            {'</>'}
          </Text>
        </View>

        <View style={{ flex: 1 }}>
          <Text style={styles.sectionLabel}>
            DEVELOPED BY
          </Text>

          <Text style={styles.studentName}>
            Đỗ Trung Ngọc Bảo
          </Text>

          <Text style={styles.studentInfo}>
            MSSV: CD-CNTT18A05
          </Text>

          <Text style={styles.studentInfo}>
            Lớp: CD-CNTT18A
          </Text>
        </View>

      </View>

      <Text style={styles.footer}>
        FLASHORA 2.0 • REACT NATIVE
      </Text>

    </>
  );

  // =========================
  // MÀN HÌNH HỌC TỪ VỰNG
  // =========================

  const renderStudy = () => (
    <>

      <View style={styles.studyHeader}>

        <TouchableOpacity
          onPress={goHome}
          style={styles.backButton}
        >
          <Text style={styles.backText}>
            ←
          </Text>
        </TouchableOpacity>

        <View style={styles.studyHeaderContent}>
          <Text style={styles.sectionLabel}>
            {reviewMode
              ? 'REVIEW MODE'
              : 'TRAINING MODE'}
          </Text>

          <Text style={styles.studyTitle}>
            {deck?.title}
          </Text>
        </View>

        <Text style={styles.studyIcon}>
          {deck?.icon}
        </Text>

      </View>

      {reviewMode && (
        <View style={styles.reviewNotice}>
          <Text style={styles.reviewNoticeText}>
            ↻ Chế độ ôn tập từ chưa nhớ
          </Text>
        </View>
      )}

      <ProgressBar
        current={index + 1}
        total={words.length}
      />

      {currentWord && (
        <Flashcard
          key={`${session}-${index}`}
          word={currentWord}
        />
      )}

      {/* Thống kê trong lúc học */}

      <View style={styles.liveStats}>

        <View style={styles.liveStatItem}>
          <Text style={styles.liveRemembered}>
            ✓ {remembered}
          </Text>

          <Text style={styles.liveLabel}>
            Đã nhớ
          </Text>
        </View>

        <View style={styles.liveDivider} />

        <View style={styles.liveStatItem}>
          <Text style={styles.liveReview}>
            ↻ {review}
          </Text>

          <Text style={styles.liveLabel}>
            Cần ôn tập
          </Text>
        </View>

        <View style={styles.liveDivider} />

        <View style={styles.liveStatItem}>
          <Text style={styles.liveTotal}>
            {deck?.words.length || 0}
          </Text>

          <Text style={styles.liveLabel}>
            Tổng số từ
          </Text>
        </View>

      </View>

      <StudyControls
        current={index + 1}
        total={words.length}
        status={marks[currentWord?.en]}
        onRemember={() => markWord('remembered')}
        onReview={() => markWord('review')}
        onPrevious={previousWord}
        onNext={nextWord}
      />

    </>
  );

  // =========================
  // GIAO DIỆN CHÍNH
  // =========================

  return (
    <SafeAreaView style={styles.safeArea}>

      <StatusBar
        barStyle="light-content"
        backgroundColor={c.bg}
      />

      <ScrollView
        ref={scrollRef}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >

        <View style={styles.container}>

          {renderHeader()}

          {screen === 'home' && renderHome()}

          {screen === 'study' && renderStudy()}

          {screen === 'result' && (
            <ResultSummary
              deck={deck}
              total={deck?.words.length || 0}
              remembered={remembered}
              review={review}
              onReview={startReview}
              onRestart={restartStudy}
              onHome={goHome}
            />
          )}

        </View>

      </ScrollView>

    </SafeAreaView>
  );
}

// =========================
// THIẾT KẾ CYBER NEON
// =========================

const styles = StyleSheet.create({

  safeArea: {
    flex: 1,
    backgroundColor: c.bg,
  },

  scrollContent: {
    paddingBottom: 30,
  },

  container: {
    width: '100%',
    maxWidth: 650,
    alignSelf: 'center',
    paddingHorizontal: 20,
    paddingTop: 20,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: c.border,
    marginBottom: 25,
  },

  brand: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },

  logo: {
    width: 48,
    height: 48,
    borderRadius: 15,
    backgroundColor: c.cyan,
    alignItems: 'center',
    justifyContent: 'center',

    shadowColor: c.cyan,
    shadowOpacity: 0.5,
    shadowRadius: 12,
    shadowOffset: {
      width: 0,
      height: 0,
    },

    elevation: 5,
  },

  logoIcon: {
    color: c.bg,
    fontSize: 38,
    fontWeight: '900',
  },

  brandName: {
    color: c.cyan,
    fontSize: 23,
    fontWeight: '900',
    letterSpacing: 2,
  },

  brandSubtitle: {
    color: c.muted,
    fontSize: 8,
    fontWeight: 'bold',
    letterSpacing: 1.5,
    marginTop: 4,
  },

  avatar: {
    width: 43,
    height: 43,
    borderRadius: 23,
    borderWidth: 1.5,
    borderColor: c.cyan,
    backgroundColor: c.cyanDark,
    alignItems: 'center',
    justifyContent: 'center',
  },

  avatarText: {
    color: c.cyan,
    fontSize: 14,
    fontWeight: '900',
  },

  onlineRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 14,
  },

  onlineDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: c.green,
  },

  onlineText: {
    color: c.green,
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 1.5,
  },

  welcome: {
    color: c.white,
    fontSize: 29,
    fontWeight: '900',
  },

  welcomeNeon: {
    color: c.cyan,
    fontSize: 29,
    fontWeight: '900',
    marginTop: 5,
  },

  introduction: {
    color: c.muted,
    fontSize: 13,
    lineHeight: 22,
    marginTop: 13,
    marginBottom: 24,
  },

  hero: {
    height: 225,
    backgroundColor: '#10213B',
    borderRadius: 26,
    borderWidth: 1.5,
    borderColor: c.cyan,
    position: 'relative',
    overflow: 'hidden',
    marginBottom: 24,
  },

  gridVertical: {
    position: 'absolute',
    height: '100%',
    width: 1,
    backgroundColor: '#00E5FF12',
  },

  gridHorizontal: {
    position: 'absolute',
    width: '100%',
    height: 1,
    backgroundColor: '#00E5FF12',
  },

  heroRing: {
    position: 'absolute',
    width: 210,
    height: 210,
    borderRadius: 105,
    borderWidth: 1,
    borderColor: '#00E5FF35',
    right: -40,
    top: 5,
  },

  heroRingSmall: {
    position: 'absolute',
    width: 160,
    height: 160,
    borderRadius: 80,
    borderWidth: 1,
    borderColor: '#C084FC55',
    right: -15,
    top: 30,
  },

  heroContent: {
    position: 'absolute',
    top: 23,
    left: 20,
    zIndex: 2,
  },

  heroLabel: {
    color: c.cyan,
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 1.5,
  },

  heroNumber: {
    color: c.white,
    fontSize: 72,
    fontWeight: '900',
    lineHeight: 83,
  },

  heroText: {
    color: c.white,
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 18,
  },

  heroButton: {
    backgroundColor: c.cyan,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 10,
    alignSelf: 'flex-start',
  },

  heroButtonText: {
    color: c.bg,
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 1,
  },

  heroCardBack: {
    position: 'absolute',
    width: 75,
    height: 105,
    borderRadius: 15,
    borderWidth: 2,
    borderColor: c.purple,
    backgroundColor: c.purpleDark,
    right: 14,
    top: 54,
    transform: [{ rotate: '19deg' }],
    alignItems: 'center',
    justifyContent: 'center',
  },

  heroBackText: {
    color: c.purple,
    fontSize: 35,
    fontWeight: '900',
  },

  heroCardFront: {
    position: 'absolute',
    width: 75,
    height: 105,
    borderRadius: 15,
    borderWidth: 2,
    borderColor: c.cyan,
    backgroundColor: c.cyanDark,
    right: 49,
    top: 66,
    transform: [{ rotate: '-13deg' }],
    alignItems: 'center',
    justifyContent: 'center',
  },

  heroFrontText: {
    color: c.cyan,
    fontSize: 34,
    fontWeight: '900',
  },

  heroCardLabel: {
    color: c.cyan,
    fontSize: 7,
    fontWeight: 'bold',
    letterSpacing: 1,
    marginTop: 7,
  },

  heroVersion: {
    position: 'absolute',
    right: 15,
    bottom: 12,
    color: c.purple,
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 2,
  },

  statsRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 30,
  },

  statCard: {
    flex: 1,
    backgroundColor: c.panel,
    borderWidth: 1,
    borderRadius: 18,
    paddingVertical: 17,
    alignItems: 'center',
  },

  statIcon: {
    fontSize: 27,
    fontWeight: '900',
  },

  statNumber: {
    fontSize: 29,
    fontWeight: '900',
    marginVertical: 7,
  },

  statLabel: {
    color: c.muted,
    fontSize: 12,
  },

  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },

  sectionLabel: {
    color: c.cyan,
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 1.5,
  },

  sectionTitle: {
    color: c.white,
    fontSize: 23,
    fontWeight: '900',
    marginTop: 7,
  },

  sectionDescription: {
    color: c.muted,
    fontSize: 12,
    lineHeight: 20,
    marginBottom: 20,
  },

  levelBadge: {
    borderWidth: 1,
    borderColor: c.cyan,
    backgroundColor: c.cyanDark,
    borderRadius: 8,
    padding: 8,
  },

  levelBadgeText: {
    color: c.cyan,
    fontSize: 9,
    fontWeight: '900',
  },

  guideCard: {
    backgroundColor: c.panel,
    borderWidth: 1,
    borderColor: c.border,
    borderRadius: 22,
    padding: 20,
    marginTop: 12,
    marginBottom: 22,
  },

  guideTitle: {
    color: c.white,
    fontSize: 18,
    fontWeight: '900',
    marginTop: 9,
    marginBottom: 20,
  },

  guideRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 14,
  },

  guideNumber: {
    width: 28,
    height: 28,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: c.cyan,
    backgroundColor: c.cyanDark,
    alignItems: 'center',
    justifyContent: 'center',
  },

  guideNumberText: {
    color: c.cyan,
    fontWeight: '900',
    fontSize: 12,
  },

  guideText: {
    color: c.muted,
    fontSize: 12,
    lineHeight: 19,
    flex: 1,
  },

  studentCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    backgroundColor: c.panel,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: c.purple,
    padding: 18,
  },

  studentAvatar: {
    width: 58,
    height: 58,
    borderRadius: 17,
    backgroundColor: c.purpleDark,
    borderWidth: 1,
    borderColor: c.purple,
    alignItems: 'center',
    justifyContent: 'center',
  },

  studentIcon: {
    color: c.purple,
    fontSize: 23,
    fontWeight: '900',
  },

  studentName: {
    color: c.white,
    fontSize: 17,
    fontWeight: '900',
    marginVertical: 7,
  },

  studentInfo: {
    color: c.muted,
    fontSize: 12,
    marginTop: 4,
  },

  footer: {
    color: c.muted,
    fontSize: 9,
    letterSpacing: 2,
    textAlign: 'center',
    marginTop: 25,
  },

  studyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 12,
  },

  backButton: {
    width: 45,
    height: 45,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: c.cyan,
    backgroundColor: c.cyanDark,
    alignItems: 'center',
    justifyContent: 'center',
  },

  backText: {
    color: c.cyan,
    fontSize: 26,
    fontWeight: 'bold',
  },

  studyHeaderContent: {
    flex: 1,
  },

  studyTitle: {
    color: c.white,
    fontSize: 18,
    fontWeight: '900',
    marginTop: 6,
  },

  studyIcon: {
    fontSize: 28,
  },

  reviewNotice: {
    backgroundColor: c.orangeDark,
    borderWidth: 1,
    borderColor: c.orange,
    padding: 13,
    borderRadius: 12,
    marginVertical: 10,
  },

  reviewNoticeText: {
    color: c.orange,
    fontSize: 12,
    fontWeight: 'bold',
    textAlign: 'center',
  },

  liveStats: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: c.panel,
    borderWidth: 1,
    borderColor: c.border,
    borderRadius: 18,
    paddingVertical: 16,
    marginBottom: 10,
  },

  liveStatItem: {
    flex: 1,
    alignItems: 'center',
  },

  liveDivider: {
    width: 1,
    height: 35,
    backgroundColor: c.border,
  },

  liveRemembered: {
    color: c.green,
    fontSize: 21,
    fontWeight: '900',
  },

  liveReview: {
    color: c.orange,
    fontSize: 21,
    fontWeight: '900',
  },

  liveTotal: {
    color: c.purple,
    fontSize: 21,
    fontWeight: '900',
  },

  liveLabel: {
    color: c.muted,
    fontSize: 10,
    marginTop: 7,
  },
});