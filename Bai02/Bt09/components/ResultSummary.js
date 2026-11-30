import React, { useEffect, useRef } from 'react';

import {
  View,
  Text,
  Animated,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import { c } from './theme';

export default function ResultSummary({
  deck,
  total,
  remembered,
  review,
  onReview,
  onRestart,
  onHome,
}) {
  const unmarked = Math.max(
    0,
    total - remembered - review
  );

  const percent = total > 0
    ? Math.round(remembered / total * 100)
    : 0;

  const remaining = review + unmarked;

  const scale = useRef(
    new Animated.Value(0)
  ).current;

  const opacity = useRef(
    new Animated.Value(0)
  ).current;

  const progress = useRef(
    new Animated.Value(0)
  ).current;

  const pulse = useRef(
    new Animated.Value(0.4)
  ).current;

  // Hiệu ứng hoàn thành bài học
  useEffect(() => {
    const intro = Animated.parallel([
      Animated.spring(scale, {
        toValue: 1,
        friction: 4,
        tension: 70,
        useNativeDriver: true,
      }),

      Animated.timing(opacity, {
        toValue: 1,
        duration: 900,
        useNativeDriver: true,
      }),

      Animated.timing(progress, {
        toValue: percent,
        duration: 1200,
        useNativeDriver: false,
      }),
    ]);

    intro.start();

    const glow = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),

        Animated.timing(pulse, {
          toValue: 0.4,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    );

    glow.start();

    return () => {
      intro.stop();
      glow.stop();
    };
  }, [percent, scale, opacity, progress, pulse]);

  const progressWidth = progress.interpolate({
    inputRange: [0, 100],
    outputRange: ['0%', '100%'],
  });

  const rank =
    percent === 100
      ? 'S'
      : percent >= 80
      ? 'A'
      : percent >= 60
      ? 'B'
      : percent >= 40
      ? 'C'
      : 'D';

  const rankColor =
    percent >= 80
      ? c.green
      : percent >= 60
      ? c.cyan
      : c.orange;

  const stats = [
    {
      icon: '✓',
      value: remembered,
      label: 'Đã nhớ',
      color: c.green,
      background: c.greenDark,
    },

    {
      icon: '↻',
      value: review,
      label: 'Cần ôn tập',
      color: c.orange,
      background: c.orangeDark,
    },

    {
      icon: '⌛',
      value: unmarked,
      label: 'Chưa đánh dấu',
      color: c.purple,
      background: c.purpleDark,
    },
  ];

  return (
    <Animated.View
      style={[
        styles.container,
        { opacity },
      ]}
    >
      {/* Tiêu đề hoàn thành */}

      <View style={styles.systemBadge}>
        <View style={styles.onlineDot} />

        <Text style={styles.systemText}>
          SESSION COMPLETE
        </Text>
      </View>

      {/* Cúp và hiệu ứng động */}

      <Animated.View
        style={[
          styles.trophyArea,
          {
            transform: [{ scale }],
          },
        ]}
      >
        <Animated.View
          style={[
            styles.outerRing,
            { opacity: pulse },
          ]}
        />

        <View style={styles.middleRing} />

        <View style={styles.trophyCircle}>
          <Text style={styles.trophy}>
            🏆
          </Text>
        </View>

        <Text style={styles.starLeft}>✦</Text>
        <Text style={styles.starRight}>✧</Text>
        <Text style={styles.starTop}>✦</Text>

      </Animated.View>

      <Text style={styles.mission}>
        MISSION COMPLETE
      </Text>

      <Text style={styles.congratulations}>
        Hoàn thành bài học!
      </Text>

      <Text style={styles.deckName}>
        {deck?.icon} {deck?.title}
      </Text>

      <Text style={styles.message}>
        {percent === 100
          ? 'Tuyệt vời! Bạn đã đánh dấu nhớ tất cả từ vựng.'
          : 'Tiếp tục ôn tập để nâng cao khả năng ghi nhớ!'}
      </Text>

      {/* Bảng xếp hạng */}

      <View style={styles.rankCard}>

        <View>
          <Text style={styles.smallLabel}>
            PERFORMANCE RANK
          </Text>

          <Text style={styles.rankTitle}>
            Xếp hạng học tập
          </Text>

          <Text style={styles.rankDescription}>
            Dựa trên tỷ lệ từ đã nhớ
          </Text>
        </View>

        <View
          style={[
            styles.rankBox,
            {
              borderColor: rankColor,
              backgroundColor: rankColor + '15',
              shadowColor: rankColor,
            },
          ]}
        >
          <Text
            style={[
              styles.rankLetter,
              { color: rankColor },
            ]}
          >
            {rank}
          </Text>
        </View>

      </View>

      {/* Vòng tròn tỷ lệ ghi nhớ */}

      <View style={styles.scoreCard}>

        <Text style={styles.smallLabel}>
          MEMORY PERFORMANCE
        </Text>

        <View style={styles.scoreRing}>

          {Array.from(
            { length: 40 },
            (_, index) => (
              <View
                key={index}
                style={[
                  styles.ringSegment,
                  {
                    transform: [
                      {
                        rotate:
                          `${index * 9}deg`,
                      },
                      { translateY: -85 },
                    ],

                    backgroundColor:
                      index < Math.round(
                        percent / 100 * 40
                      )
                        ? c.green
                        : '#203149',
                  },
                ]}
              />
            )
          )}

          <Text style={styles.percent}>
            {percent}%
          </Text>

          <Text style={styles.scoreLabel}>
            TỶ LỆ GHI NHỚ
          </Text>

        </View>

        <View style={styles.track}>
          <Animated.View
            style={[
              styles.fill,
              { width: progressWidth },
            ]}
          />
        </View>

        <Text style={styles.scoreDescription}>
          Đã nhớ {remembered}/{total} từ vựng
        </Text>

      </View>

      {/* Thống kê kết quả */}

      <View style={styles.sectionHeader}>
        <View style={styles.line} />

        <Text style={styles.sectionText}>
          SESSION STATISTICS
        </Text>

        <View style={styles.line} />
      </View>

      <View style={styles.statsRow}>

        {stats.map(item => (
          <View
            key={item.label}
            style={[
              styles.statCard,
              {
                borderColor: item.color,
                backgroundColor: item.background,
              },
            ]}
          >
            <Text
              style={[
                styles.statIcon,
                { color: item.color },
              ]}
            >
              {item.icon}
            </Text>

            <Text
              style={[
                styles.statValue,
                { color: item.color },
              ]}
            >
              {String(item.value).padStart(2, '0')}
            </Text>

            <Text style={styles.statLabel}>
              {item.label}
            </Text>

          </View>
        ))}

      </View>

      {/* Các nút chức năng */}

      <TouchableOpacity
        activeOpacity={0.8}
        disabled={remaining === 0}
        onPress={onReview}
        style={[
          styles.reviewButton,
          {
            opacity: remaining === 0
              ? 0.4
              : 1,
          },
        ]}
      >
        <Text style={styles.reviewIcon}>
          ↻
        </Text>

        <View style={{ flex: 1 }}>
          <Text style={styles.reviewTitle}>
            Ôn tập từ chưa nhớ
          </Text>

          <Text style={styles.reviewSubtitle}>
            {remaining} từ cần luyện tập
          </Text>
        </View>

        <Text style={styles.reviewIcon}>
          →
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        activeOpacity={0.8}
        onPress={onRestart}
        style={styles.restartButton}
      >
        <Text style={styles.restartText}>
          ↻ Học lại bộ từ vựng
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        activeOpacity={0.8}
        onPress={onHome}
        style={styles.homeButton}
      >
        <Text style={styles.homeText}>
          ⌂ Về trang chủ
        </Text>
      </TouchableOpacity>

      <Text style={styles.footer}>
        FLASHORA 2.0 • MISSION FINISHED
      </Text>

    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 20,
    alignItems: 'center',
    width: '100%',
  },

  systemBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: c.greenDark,
    borderWidth: 1,
    borderColor: c.green,
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 30,
  },

  onlineDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: c.green,
  },

  systemText: {
    color: c.green,
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 2,
  },

  trophyArea: {
    width: 210,
    height: 210,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 15,
  },

  outerRing: {
    position: 'absolute',
    width: 200,
    height: 200,
    borderRadius: 100,
    borderWidth: 1.5,
    borderColor: c.cyan,
  },

  middleRing: {
    position: 'absolute',
    width: 170,
    height: 170,
    borderRadius: 85,
    borderWidth: 1,
    borderColor: c.purple,
  },

  trophyCircle: {
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: c.cyanDark,
    borderWidth: 2,
    borderColor: c.cyan,
    alignItems: 'center',
    justifyContent: 'center',

    shadowColor: c.cyan,
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.6,
    shadowRadius: 20,
    elevation: 8,
  },

  trophy: {
    fontSize: 76,
  },

  starLeft: {
    position: 'absolute',
    left: 8,
    top: 45,
    color: c.cyan,
    fontSize: 30,
  },

  starRight: {
    position: 'absolute',
    right: 8,
    bottom: 35,
    color: c.purple,
    fontSize: 32,
  },

  starTop: {
    position: 'absolute',
    top: 0,
    right: 40,
    color: c.orange,
    fontSize: 25,
  },

  mission: {
    color: c.cyan,
    fontSize: 24,
    fontWeight: '900',
    letterSpacing: 2,
    textAlign: 'center',
  },

  congratulations: {
    color: c.white,
    fontSize: 25,
    fontWeight: '900',
    marginTop: 10,
    textAlign: 'center',
  },

  deckName: {
    color: c.purple,
    fontSize: 15,
    fontWeight: 'bold',
    marginTop: 10,
    textAlign: 'center',
  },

  message: {
    color: c.muted,
    fontSize: 13,
    lineHeight: 21,
    textAlign: 'center',
    marginTop: 12,
    marginBottom: 22,
  },

  rankCard: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: c.panel,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: c.border,
    padding: 18,
    marginBottom: 16,
  },

  smallLabel: {
    color: c.cyan,
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 1.5,
  },

  rankTitle: {
    color: c.white,
    fontSize: 17,
    fontWeight: '900',
    marginTop: 8,
  },

  rankDescription: {
    color: c.muted,
    fontSize: 11,
    marginTop: 6,
  },

  rankBox: {
    width: 65,
    height: 65,
    borderRadius: 18,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    shadowOpacity: 0.5,
    shadowRadius: 12,
    shadowOffset: {
      width: 0,
      height: 0,
    },
  },

  rankLetter: {
    fontSize: 40,
    fontWeight: '900',
  },

  scoreCard: {
    width: '100%',
    backgroundColor: c.panel,
    borderWidth: 1,
    borderColor: c.border,
    borderRadius: 24,
    padding: 22,
    alignItems: 'center',
  },

  scoreRing: {
    width: 200,
    height: 200,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 15,
  },

  ringSegment: {
    position: 'absolute',
    width: 5,
    height: 16,
    borderRadius: 3,
  },

  percent: {
    color: c.green,
    fontSize: 45,
    fontWeight: '900',
  },

  scoreLabel: {
    color: c.muted,
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 1.5,
    marginTop: 5,
  },

  track: {
    width: '100%',
    height: 8,
    borderRadius: 10,
    backgroundColor: '#203149',
    overflow: 'hidden',
  },

  fill: {
    height: '100%',
    backgroundColor: c.green,
    borderRadius: 10,
  },

  scoreDescription: {
    color: c.muted,
    fontSize: 13,
    marginTop: 14,
  },

  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginVertical: 25,
  },

  line: {
    flex: 1,
    height: 1,
    backgroundColor: c.border,
  },

  sectionText: {
    color: c.cyan,
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 1.5,
  },

  statsRow: {
    width: '100%',
    flexDirection: 'row',
    gap: 8,
    marginBottom: 25,
  },

  statCard: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 18,
    paddingVertical: 17,
    paddingHorizontal: 5,
    alignItems: 'center',
  },

  statIcon: {
    fontSize: 25,
    fontWeight: 'bold',
  },

  statValue: {
    fontSize: 30,
    fontWeight: '900',
    marginVertical: 8,
  },

  statLabel: {
    color: c.white,
    fontSize: 10,
    textAlign: 'center',
  },

  reviewButton: {
    width: '100%',
    backgroundColor: c.orangeDark,
    borderColor: c.orange,
    borderWidth: 1,
    borderRadius: 18,
    padding: 18,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    marginBottom: 12,
  },

  reviewIcon: {
    color: c.orange,
    fontSize: 26,
    fontWeight: 'bold',
  },

  reviewTitle: {
    color: c.orange,
    fontSize: 15,
    fontWeight: '900',
  },

  reviewSubtitle: {
    color: c.muted,
    fontSize: 11,
    marginTop: 5,
  },

  restartButton: {
    width: '100%',
    backgroundColor: c.cyan,
    padding: 18,
    borderRadius: 17,
    alignItems: 'center',
    marginBottom: 12,
  },

  restartText: {
    color: c.bg,
    fontSize: 15,
    fontWeight: '900',
  },

  homeButton: {
    width: '100%',
    backgroundColor: c.panel,
    borderWidth: 1,
    borderColor: c.purple,
    padding: 18,
    borderRadius: 17,
    alignItems: 'center',
  },

  homeText: {
    color: c.purple,
    fontSize: 15,
    fontWeight: '900',
  },

  footer: {
    color: c.muted,
    fontSize: 9,
    letterSpacing: 2,
    marginTop: 25,
    textAlign: 'center',
  },
});