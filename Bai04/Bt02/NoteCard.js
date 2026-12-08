
import React from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
} from 'react-native';

export const CATEGORY_COLORS = {
  'Học tập': '#22D3EE',
  'Công việc': '#FCEE09',
  'Cá nhân': '#FB7185',
  'Ý tưởng': '#A78BFA',
};

export default function NoteCard({
  note,
  onEdit,
  onDelete,
  disabled,
}) {
  const color =
    CATEGORY_COLORS[note.category] || '#22D3EE';

  return (
    <View style={[
      styles.card,
      { borderLeftColor: color },
    ]}>

      <View style={styles.row}>
        <View style={[
          styles.category,
          { backgroundColor: color + '20' },
        ]}>
          <Text style={{
            color,
            fontWeight: '900',
            fontSize: 11,
          }}>
            {note.category.toUpperCase()}
          </Text>
        </View>

        <Text style={styles.code}>
          #{note.id}
        </Text>
      </View>

      <Text style={styles.title}>
        {note.title}
      </Text>

      <Text style={styles.content}>
        {note.content}
      </Text>

      <View style={styles.line}/>

      <Text style={styles.date}>
        CẬP NHẬT: {
          new Date(note.updatedAt)
            .toLocaleString('vi-VN')
        }
      </Text>

      <View style={styles.actions}>
        <Pressable
          disabled={disabled}
          onPress={() => onEdit(note)}
          style={styles.editButton}
        >
          <Text style={styles.editText}>
            ✎ CHỈNH SỬA
          </Text>
        </Pressable>

        <Pressable
          disabled={disabled}
          onPress={() => onDelete(note)}
          style={styles.deleteButton}
        >
          <Text style={styles.deleteText}>
            ✕ XÓA
          </Text>
        </Pressable>
      </View>

      <View style={[
        styles.corner,
        { backgroundColor: color },
      ]}/>

    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#11191D',
    borderWidth: 1,
    borderColor: '#29383E',
    borderLeftWidth: 4,
    borderRadius: 5,
    padding: 17,
    marginBottom: 14,
    overflow: 'hidden',
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 8,
  },

  category: {
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 3,
  },

  code: {
    color: '#94A3B8',
    fontSize: 10,
    fontWeight: '600',
  },

  title: {
    fontSize: 21,
    fontWeight: '900',
    color: '#F8FAFC',
    marginTop: 14,
  },

  content: {
    color: '#CBD5E1',
    fontSize: 14,
    lineHeight: 23,
    marginTop: 9,
  },

  line: {
    height: 1,
    backgroundColor: '#29383E',
    marginVertical: 15,
  },

  date: {
    fontSize: 10,
    color: '#94A3B8',
  },

  actions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 15,
  },

  editButton: {
    flex: 1,
    backgroundColor: '#FCEE09',
    padding: 13,
    borderRadius: 3,
    alignItems: 'center',
  },

  deleteButton: {
    borderWidth: 1,
    borderColor: '#FB7185',
    padding: 13,
    borderRadius: 3,
  },

  editText: {
    color: '#111111',
    fontWeight: '900',
    fontSize: 12,
  },

  deleteText: {
    color: '#FB7185',
    fontWeight: '900',
    fontSize: 12,
  },

  corner: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: 22,
    height: 4,
  },
});
