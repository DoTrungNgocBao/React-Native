import React from 'react';

import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

import { MaterialCommunityIcons } from
  '@expo/vector-icons';

import { colors, common } from './Theme';

export default function EventHistory({
  events,
  onClear,
}) {
  return (
    <View style={common.card}>
      <View style={styles.header}>
        <View style={common.row}>
          <MaterialCommunityIcons
            name="history"
            color={colors.cyan}
            size={22}
          />

          <Text style={common.title}>
            LỊCH SỬ SỰ KIỆN
          </Text>
        </View>

        <View style={styles.badge}>
          <Text style={styles.count}>
            {events.length}/5
          </Text>
        </View>
      </View>

      <Text style={common.caption}>
        Hiển thị năm sự kiện gần nhất
      </Text>

      {events.length === 0 ? (
        <View style={styles.empty}>
          <MaterialCommunityIcons
            name="history"
            color={colors.gray}
            size={42}
          />

          <Text style={styles.emptyText}>
            Chưa có sự kiện nào
          </Text>
        </View>
      ) : (
        events.map((event, index) => (
          <View
            key={event.id}
            style={[
              styles.event,
              index < events.length - 1 &&
                styles.eventBorder,
            ]}
          >
            <View style={styles.iconBox}>
              <MaterialCommunityIcons
                name={event.icon}
                size={24}
                color={event.color}
              />
            </View>

            <View style={styles.content}>
              <Text style={styles.eventTitle}>
                {event.title}
              </Text>

              <Text style={styles.time}>
                {event.time}
              </Text>
            </View>

            <View
              style={[
                styles.dot,
                {
                  backgroundColor: event.color,
                },
              ]}
            />
          </View>
        ))
      )}

      {events.length > 0 && (
        <TouchableOpacity
          style={common.button}
          onPress={onClear}
        >
          <MaterialCommunityIcons
            name="trash-can-outline"
            size={21}
            color={colors.cyan}
          />

          <Text style={common.buttonText}>
            XÓA LỊCH SỬ
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
    gap: 7,
  },
  badge: {
    backgroundColor: '#164E63',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10,
  },
  count: {
    color: colors.cyan,
    fontWeight: 'bold',
  },
  event: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 17,
  },
  eventBorder: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: 11,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flex: 1,
  },
  eventTitle: {
    color: colors.white,
    fontWeight: 'bold',
    fontSize: 13,
    lineHeight: 20,
  },
  time: {
    color: colors.gray,
    fontSize: 11,
    marginTop: 7,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  empty: {
    paddingVertical: 30,
    alignItems: 'center',
  },
  emptyText: {
    color: colors.gray,
    fontSize: 13,
    marginTop: 12,
  },
});