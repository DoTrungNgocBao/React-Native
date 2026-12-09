
import React from 'react';

import {
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  Modal,
} from 'react-native';

import {
  C, S, AUTHOR, getRank, initials,
} from './theme';

export function ActionButton({
  title,
  onPress,
  color = C.cyan,
  outline = false,
  disabled = false,
}) {
  return (
    <Pressable
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => ({
        backgroundColor: outline ? 'transparent' : color,
        borderWidth: 1,
        borderColor: color,
        padding: 13,
        borderRadius: 9,
        marginVertical: 4,
        opacity: disabled ? 0.4 : pressed ? 0.7 : 1,
      })}
    >
      <Text style={{
        color: outline ? color : C.bg,
        fontWeight: '900',
        fontSize: 12,
        textAlign: 'center',
      }}>
        {title}
      </Text>
    </Pressable>
  );
}

export function Header() {
  return (
    <View style={S.hero}>
      <View style={S.row}>
        <Text style={{
          color: C.green,
          fontWeight: '900',
          fontSize: 10,
          flex: 1,
        }}>
          ● SQLITE ONLINE
        </Text>

        <Text style={{ color: C.orange }}>
          V1.0
        </Text>
      </View>

      <Text style={[
        S.section,
        { marginTop: 25 },
      ]}>
        ◈ ACADEMIC CONTROL CENTER
      </Text>

      <Text style={S.heading}>
        CYBER STUDENT X
      </Text>

      <Text style={{
        color: C.orange,
        fontWeight: '900',
        letterSpacing: 4,
        marginTop: 8,
      }}>
        PRO EDITION
      </Text>

      <View style={S.line} />

      <Text style={S.muted}>DEVELOPED BY</Text>
      <Text style={S.bold}>{AUTHOR.name}</Text>

      <Text style={{
        color: C.cyan,
        marginTop: 5,
      }}>
        {AUTHOR.code}
      </Text>
    </View>
  );
}

export function StatCard({
  label,
  value,
  color = C.cyan,
  symbol = '◈',
}) {
  return (
    <View style={[
      S.card,
      {
        width: '48.5%',
        borderColor: color + '70',
      },
    ]}>
      <Text style={{ color, fontSize: 25 }}>
        {symbol}
      </Text>

      <Text style={{
        color,
        fontSize: 32,
        fontWeight: '900',
        marginVertical: 8,
      }}>
        {value}
      </Text>

      <Text style={S.muted}>{label}</Text>
    </View>
  );
}

export function Meter({
  value,
  max = 10,
  color = C.cyan,
}) {
  const percent = max > 0
    ? Math.max(0, Math.min(100, value / max * 100))
    : 0;

  return (
    <View style={S.track}>
      <View style={{
        width: `${percent}%`,
        height: '100%',
        backgroundColor: color,
        borderRadius: 8,
      }} />
    </View>
  );
}

export function StudentCard({
  student,
  onView,
  onEdit,
  onDelete,
}) {
  const rank = getRank(student.score);

  return (
    <View style={[
      S.card,
      {
        borderLeftWidth: 3,
        borderLeftColor: rank.color,
      },
    ]}>
      <Pressable onPress={() => onView(student)}>
        <View style={S.row}>
          <View style={S.avatar}>
            <Text style={{
              color: C.cyan,
              fontWeight: '900',
              fontSize: 20,
            }}>
              {initials(student.fullname)}
            </Text>
          </View>

          <View style={{ flex: 1 }}>
            <Text style={S.bold}>
              {student.fullname}
            </Text>

            <Text style={{
              color: C.cyan,
              fontSize: 12,
              marginTop: 4,
            }}>
              {student.code}
            </Text>

            <Text style={S.muted}>
              {student.class_name}
            </Text>
          </View>

          <View style={{ alignItems: 'flex-end' }}>
            <Text style={{
              color: C.orange,
              fontSize: 27,
              fontWeight: '900',
            }}>
              {Number(student.score).toFixed(1)}
            </Text>

            <Text style={{
              color: rank.color,
              fontSize: 11,
            }}>
              {rank.label}
            </Text>
          </View>
        </View>
      </Pressable>

      <Meter
        value={student.score}
        color={rank.color}
      />

      <View style={S.line} />

      <View style={S.row}>
        <View style={{ flex: 1 }}>
          <ActionButton
            title="HỒ SƠ"
            outline
            onPress={() => onView(student)}
          />
        </View>

        <View style={{ flex: 1 }}>
          <ActionButton
            title="✎ SỬA"
            color={C.orange}
            outline
            onPress={() => onEdit(student)}
          />
        </View>

        <View style={{ flex: 1 }}>
          <ActionButton
            title="✕ XÓA"
            color={C.red}
            outline
            onPress={() => onDelete(student)}
          />
        </View>
      </View>
    </View>
  );
}

export function ClassCard({
  item,
  onEdit,
  onDelete,
  onView,
}) {
  return (
    <View style={S.card}>
      <Text style={{
        color: C.cyan,
        fontSize: 21,
        fontWeight: '900',
      }}>
        ▦ {item.name}
      </Text>

      <View style={[
        S.row,
        { marginTop: 18 },
      ]}>
        <View style={{ flex: 1 }}>
          <Text style={S.muted}>SINH VIÊN</Text>

          <Text style={{
            color: C.cyan,
            fontWeight: '900',
            fontSize: 29,
          }}>
            {item.student_count}
          </Text>
        </View>

        <View style={{ flex: 1 }}>
          <Text style={S.muted}>ĐIỂM TRUNG BÌNH</Text>

          <Text style={{
            color: C.orange,
            fontWeight: '900',
            fontSize: 29,
          }}>
            {Number(item.average_score).toFixed(2)}
          </Text>
        </View>
      </View>

      <Meter
        value={item.average_score}
        color={C.orange}
      />

      <View style={S.line} />

      <ActionButton
        title="XEM SINH VIÊN TRONG LỚP"
        onPress={() => onView(item.id)}
      />

      <View style={S.row}>
        <View style={{ flex: 1 }}>
          <ActionButton
            title="✎ SỬA LỚP"
            color={C.orange}
            outline
            onPress={() => onEdit(item)}
          />
        </View>

        <View style={{ flex: 1 }}>
          <ActionButton
            title="✕ XÓA LỚP"
            color={C.red}
            outline
            onPress={() => onDelete(item)}
          />
        </View>
      </View>
    </View>
  );
}

export function Field({
  label,
  value,
  onChangeText,
  placeholder,
  keyboardType = 'default',
  autoCapitalize = 'sentences',
}) {
  return (
    <View>
      <Text style={S.label}>{label}</Text>

      <TextInput
        style={S.input}
        value={String(value ?? '')}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={C.muted}
        keyboardType={keyboardType}
        autoCapitalize={autoCapitalize}
      />
    </View>
  );
}

export function Chips({
  options,
  value,
  onChange,
}) {
  return (
    <ScrollView
      horizontal
      keyboardShouldPersistTaps="handled"
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{
        gap: 8,
        paddingVertical: 8,
      }}
    >
      {options.map(([key, label]) => {
        const active = key === value;

        return (
          <Pressable
            key={String(key)}
            onPress={() => onChange(key)}
            style={{
              backgroundColor: active ? C.cyan : C.panel,
              borderWidth: 1,
              borderColor: active ? C.cyan : C.border,
              borderRadius: 8,
              padding: 11,
            }}
          >
            <Text style={{
              color: active ? C.bg : C.muted,
              fontWeight: '800',
              fontSize: 12,
            }}>
              {label}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

export function BottomMenu({ active, onChange }) {
  const tabs = [
    ['home', '◈', 'Tổng quan'],
    ['students', '♟', 'Sinh viên'],
    ['classes', '▦', 'Lớp học'],
    ['stats', '▥', 'Thống kê'],
  ];

  return (
    <View style={S.tabBar}>
      {tabs.map(([key, icon, label]) => {
        const color = active === key
          ? C.cyan
          : C.muted;

        return (
          <Pressable
            key={key}
            onPress={() => onChange(key)}
            style={{
              flex: 1,
              alignItems: 'center',
              paddingVertical: 4,
            }}
          >
            <Text style={{
              color,
              fontSize: 25,
            }}>
              {icon}
            </Text>

            <Text style={{
              color,
              fontSize: 11,
              fontWeight: '800',
            }}>
              {label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

export function SystemDialog({
  dialog,
  onClose,
  onConfirm,
  busy,
}) {
  const color = dialog?.error
    ? C.red
    : dialog?.action ? C.orange : C.green;

  return (
    <Modal
      visible={!!dialog}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={S.overlay}>
        <View style={[
          S.dialog,
          { borderColor: color },
        ]}>
          <Text style={{
            color,
            fontSize: 45,
            textAlign: 'center',
          }}>
            {dialog?.error || dialog?.action ? '!' : '✓'}
          </Text>

          <Text style={[
            S.bold,
            {
              textAlign: 'center',
              color,
              fontSize: 20,
            },
          ]}>
            {dialog?.title}
          </Text>

          <Text style={[
            S.text,
            {
              textAlign: 'center',
              marginVertical: 20,
              lineHeight: 23,
            },
          ]}>
            {dialog?.text}
          </Text>

          {dialog?.action ? (
            <>
              <ActionButton
                title="XÁC NHẬN"
                color={C.orange}
                disabled={busy}
                onPress={onConfirm}
              />

              <ActionButton
                title="HỦY"
                color={C.red}
                outline
                onPress={onClose}
              />
            </>
          ) : (
            <ActionButton
              title="OK"
              onPress={onClose}
            />
          )}
        </View>
      </View>
    </Modal>
  );
}
