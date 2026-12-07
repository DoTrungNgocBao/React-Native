import React, { useRef } from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  Animated,
  PanResponder,
  StyleSheet,
} from 'react-native';

import {
  COLORS,
  CATEGORY_COLORS,
} from '../utils/theme';

export default function NoteCard({
  note,
  onEdit,
  onDelete,
  onImportant,
  onCopy,
}) {
  const translateX = useRef(
    new Animated.Value(0)
  ).current;

  const callbacks = useRef({});

  callbacks.current = {
    note,
    onDelete,
    onImportant,
  };

  const resetPosition = () => {
    Animated.spring(translateX, {
      toValue: 0,
      useNativeDriver: true,
      speed: 20,
      bounciness: 4,
    }).start();
  };

  const panResponder = useRef(
    PanResponder.create({

      onMoveShouldSetPanResponder: (_, g) =>
        Math.abs(g.dx) > 12 &&
        Math.abs(g.dx) > Math.abs(g.dy) * 1.3,

      onPanResponderMove: (_, g) => {
        translateX.setValue(
          Math.max(-125, Math.min(125, g.dx))
        );
      },

      onPanResponderRelease: (_, g) => {
        resetPosition();

        const current = callbacks.current;

        if (g.dx < -80) {
          current.onDelete(current.note);
        } else if (g.dx > 80) {
          current.onImportant(current.note.id);
        }
      },

      onPanResponderTerminationRequest: () =>
        true,

      onPanResponderTerminate: () => {
        resetPosition();
      },
    })
  ).current;

  const categoryColor =
    CATEGORY_COLORS[note.category] ||
    COLORS.purple;

  return (
    <View style={styles.wrapper}>

      {/* Nền hiển thị khi vuốt */}
      <View style={styles.swipeBackground}>

        <View style={styles.rightAction}>
          <Text style={styles.actionText}>
            ★ Quan trọng
          </Text>
        </View>

        <View style={styles.leftAction}>
          <Text style={styles.actionText}>
            Xóa ✕
          </Text>
        </View>

      </View>

      <Animated.View
        {...panResponder.panHandlers}
        style={[
          styles.card,
          {
            borderLeftColor: categoryColor,
            transform: [{ translateX }],
          },
        ]}
      >

        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => onEdit(note)}
        >

          <View style={styles.topRow}>

            <View style={styles.categoryBadge}>
              <Text style={{
                color: categoryColor,
                fontSize: 10,
                fontWeight: 'bold',
              }}>
                {note.category.toUpperCase()}
              </Text>
            </View>

            <TouchableOpacity
              onPress={() => onImportant(note.id)}
            >
              <Text style={[
                styles.star,
                {
                  color: note.important
                    ? COLORS.yellow
                    : COLORS.muted,
                },
              ]}>
                {note.important ? '★' : '☆'}
              </Text>
            </TouchableOpacity>

          </View>

          <Text style={styles.title}>
            {note.title}
          </Text>

          <Text
            style={styles.content}
            numberOfLines={3}
          >
            {note.content || 'Không có nội dung'}
          </Text>

        </TouchableOpacity>

        <View style={styles.footer}>

          <Text style={styles.date}>
            {new Date(
              note.updatedAt
            ).toLocaleDateString('vi-VN')}
          </Text>

          <View style={styles.actions}>

            <TouchableOpacity
              onPress={() => onCopy(note.content)}
            >
              <Text style={styles.copy}>
                Sao chép
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => onDelete(note)}
            >
              <Text style={styles.delete}>
                Xóa
              </Text>
            </TouchableOpacity>

          </View>

        </View>

      </Animated.View>

    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    borderRadius: 15,
    overflow: 'hidden',
    marginBottom: 13,
  },

  swipeBackground: {
    ...StyleSheet.absoluteFillObject,
    flexDirection: 'row',
  },

  rightAction: {
    flex: 1,
    backgroundColor: '#166534',
    justifyContent: 'center',
    paddingLeft: 12,
  },

  leftAction: {
    flex: 1,
    backgroundColor: '#991B1B',
    justifyContent: 'center',
    alignItems: 'flex-end',
    paddingRight: 12,
  },

  actionText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },

  card: {
    backgroundColor: COLORS.card,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#443577',
    borderLeftWidth: 4,
    padding: 17,
  },

  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  categoryBadge: {
    backgroundColor: '#343052',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 6,
  },

  star: {
    fontSize: 26,
    paddingHorizontal: 4,
  },

  title: {
    color: COLORS.text,
    fontSize: 17,
    fontWeight: 'bold',
    marginTop: 12,
    marginBottom: 7,
  },

  content: {
    color: '#B5BBD5',
    fontSize: 13,
    lineHeight: 21,
  },

  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 15,
    borderTopWidth: 1,
    borderColor: '#383453',
    paddingTop: 12,
  },

  date: {
    color: COLORS.muted,
    fontSize: 11,
  },

  actions: {
    flexDirection: 'row',
    gap: 15,
  },

  copy: {
    color: COLORS.lightPurple,
    fontSize: 12,
  },

  delete: {
    color: COLORS.red,
    fontSize: 12,
  },
});