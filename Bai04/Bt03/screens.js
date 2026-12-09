
import React, { useState, useEffect } from 'react';

import {
  View,
  Text,
  TextInput,
  FlatList,
  ScrollView,
  Pressable,
} from 'react-native';

import {
  C,
  S,
  SORT_OPTIONS,
  RANK_OPTIONS,
  getRank,
  initials,
} from './theme';

import {
  Header,
  StatCard,
  ActionButton,
  StudentCard,
  ClassCard,
  Chips,
  Field,
  Meter,
} from './components';

// 01. DASHBOARD

export function DashboardScreen({
  stats,
  onAddStudent,
  onAddClass,
  onViewStudent,
  onStudents,
}) {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(
      () => setNow(new Date()),
      1000
    );

    return () => clearInterval(timer);
  }, []);

  return (
    <ScrollView contentContainerStyle={S.page}>
      <Header />

      <Text style={[
        S.muted,
        { color: C.cyan, marginBottom: 15 },
      ]}>
        SYSTEM TIME // {now.toLocaleString('vi-VN')}
      </Text>

      <View style={S.grid}>
        <StatCard
          label="TỔNG SINH VIÊN"
          symbol="♟"
          value={String(stats.total).padStart(2, '0')}
        />

        <StatCard
          label="TỔNG LỚP HỌC"
          symbol="▦"
          color={C.orange}
          value={String(stats.classCount).padStart(2, '0')}
        />

        <StatCard
          label="ĐIỂM TRUNG BÌNH"
          symbol="▥"
          color={C.green}
          value={Number(stats.average).toFixed(2)}
        />

        <StatCard
          label="SINH VIÊN ĐIỂM ≥ 8"
          symbol="★"
          color={C.purple}
          value={stats.high_score}
        />
      </View>

      <View style={S.row}>
        <View style={{ flex: 1 }}>
          <ActionButton
            title="＋ SINH VIÊN"
            onPress={onAddStudent}
          />
        </View>

        <View style={{ flex: 1 }}>
          <ActionButton
            title="＋ LỚP HỌC"
            color={C.orange}
            outline
            onPress={onAddClass}
          />
        </View>
      </View>

      <Text style={S.section}>
        01 // THỐNG KÊ LỚP HỌC
      </Text>

      {stats.classes.map((item, index) => (
        <View key={item.id} style={S.card}>
          <View style={S.row}>
            <View style={{ flex: 1 }}>
              <Text style={S.bold}>{item.name}</Text>
              <Text style={S.muted}>
                {item.student_count} sinh viên
              </Text>
            </View>

            <Text style={{
              color: C.orange,
              fontSize: 24,
              fontWeight: '900',
            }}>
              {Number(item.average_score).toFixed(2)}
            </Text>
          </View>

          <Meter
            value={item.average_score}
            color={[
              C.cyan, C.orange, C.purple,
            ][index % 3]}
          />
        </View>
      ))}

      <Text style={S.section}>
        02 // TOP 5 SINH VIÊN
      </Text>

      {stats.top.map((student, index) => (
        <Pressable
          key={student.id}
          style={S.card}
          onPress={() => onViewStudent(student)}
        >
          <View style={S.row}>
            <Text style={{
              color: C.orange,
              fontSize: 26,
              fontWeight: '900',
              width: 36,
            }}>
              {String(index + 1).padStart(2, '0')}
            </Text>

            <View style={{ flex: 1 }}>
              <Text style={S.bold}>
                {student.fullname}
              </Text>
              <Text style={S.muted}>
                {student.code}
              </Text>
            </View>

            <Text style={{
              color: C.green,
              fontSize: 23,
              fontWeight: '900',
            }}>
              {Number(student.score).toFixed(1)}
            </Text>
          </View>
        </Pressable>
      ))}

      <ActionButton
        title="XEM TOÀN BỘ SINH VIÊN"
        outline
        onPress={onStudents}
      />

      <Text style={[
        S.muted,
        {
          textAlign: 'center',
          marginTop: 20,
        },
      ]}>
        CYBER STUDENT X // SQLITE DATABASE
      </Text>
    </ScrollView>
  );
}

// 02. DANH SÁCH SINH VIÊN

export function StudentsScreen({
  students,
  classes,
  total,
  filters,
  onFilter,
  onAdd,
  onEdit,
  onDelete,
  onView,
}) {
  return (
    <FlatList
      data={students}
      keyExtractor={item => String(item.id)}
      contentContainerStyle={S.page}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
      ListHeaderComponent={
        <View>
          <Text style={S.section}>
            SYSTEM // STUDENT DATABASE
          </Text>

          <Text style={S.heading}>
            SINH VIÊN
          </Text>

          <ActionButton
            title="＋ THÊM SINH VIÊN"
            onPress={onAdd}
          />

          <TextInput
            value={filters.search}
            onChangeText={search => onFilter({ search })}
            placeholder="⌕ Tìm mã hoặc họ tên..."
            placeholderTextColor={C.muted}
            style={[
              S.input,
              { marginTop: 12 },
            ]}
          />

          <Text style={S.label}>LỌC THEO LỚP</Text>

          <Chips
            options={[
              [null, 'Tất cả lớp'],
              ...classes.map(c => [c.id, c.name]),
            ]}
            value={filters.classId}
            onChange={classId => onFilter({ classId })}
          />

          <Text style={S.label}>SẮP XẾP</Text>

          <Chips
            options={SORT_OPTIONS}
            value={filters.sort}
            onChange={sort => onFilter({ sort })}
          />

          <Text style={S.label}>LỌC HỌC LỰC</Text>

          <Chips
            options={RANK_OPTIONS}
            value={filters.rank}
            onChange={rank => onFilter({ rank })}
          />

          <ActionButton
            title="↻ ĐẶT LẠI BỘ LỌC"
            outline
            onPress={() => onFilter({
              search: '',
              classId: null,
              sort: 'default',
              rank: 'all',
            })}
          />

          <Text style={[
            S.muted,
            { marginVertical: 14 },
          ]}>
            Hiển thị {students.length}/{total} sinh viên
          </Text>
        </View>
      }
      renderItem={({ item }) => (
        <StudentCard
          student={item}
          onView={onView}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      )}
      ListEmptyComponent={
        <View style={S.card}>
          <Text style={[
            S.bold,
            { textAlign: 'center' },
          ]}>
            KHÔNG TÌM THẤY SINH VIÊN
          </Text>

          <Text style={[
            S.muted,
            { textAlign: 'center', marginTop: 10 },
          ]}>
            Hãy thay đổi từ khóa hoặc bộ lọc.
          </Text>
        </View>
      }
    />
  );
}

// 03. THÊM VÀ SỬA SINH VIÊN

export function StudentFormScreen({
  student,
  classes,
  onSave,
  onBack,
  busy,
}) {
  const [form, setForm] = useState({
    id: student?.id ?? null,
    class_id: student?.class_id ?? classes[0]?.id ?? null,
    code: student?.code ?? '',
    fullname: student?.fullname ?? '',
    email: student?.email ?? '',
    phone: student?.phone ?? '',
    score: student ? String(student.score) : '',
  });

  function change(key, value) {
    setForm(old => ({
      ...old,
      [key]: value,
    }));
  }

  return (
    <ScrollView
      contentContainerStyle={S.page}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={S.section}>
        SYSTEM // STUDENT EDITOR
      </Text>

      <Text style={S.heading}>
        {student ? 'CHỈNH SỬA' : 'THÊM SINH VIÊN'}
      </Text>

      <View style={S.line} />

      <View style={S.card}>
        <Field
          label="01 // MÃ SINH VIÊN"
          value={form.code}
          onChangeText={v => change('code', v)}
          placeholder="CD-CNTT18A..."
          autoCapitalize="characters"
        />

        <Field
          label="02 // HỌ VÀ TÊN"
          value={form.fullname}
          onChangeText={v => change('fullname', v)}
          placeholder="Nhập họ tên"
        />

        <Field
          label="03 // EMAIL"
          value={form.email}
          onChangeText={v => change('email', v)}
          placeholder="student@example.com"
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <Field
          label="04 // SỐ ĐIỆN THOẠI"
          value={form.phone}
          onChangeText={v => change('phone', v)}
          placeholder="Nhập số điện thoại"
          keyboardType="phone-pad"
        />

        <Field
          label="05 // ĐIỂM"
          value={form.score}
          onChangeText={v => change('score', v)}
          placeholder="Điểm từ 0 đến 10"
          keyboardType="decimal-pad"
        />

        <Text style={S.label}>
          06 // CHỌN LỚP HỌC
        </Text>

        <View style={S.wrap}>
          {classes.map(item => {
            const active = item.id === form.class_id;

            return (
              <Pressable
                key={item.id}
                onPress={() => change('class_id', item.id)}
                style={{
                  padding: 12,
                  borderWidth: 1,
                  borderColor: C.cyan,
                  borderRadius: 8,
                  backgroundColor: active ? C.cyan : C.input,
                }}
              >
                <Text style={{
                  color: active ? C.bg : C.cyan,
                  fontWeight: '800',
                }}>
                  {active ? '✓ ' : ''}
                  {item.name}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </View>

      <ActionButton
        title={busy ? 'ĐANG LƯU...' : '✓ LƯU SINH VIÊN'}
        disabled={busy || classes.length === 0}
        onPress={() => onSave(form)}
      />

      <ActionButton
        title="← QUAY LẠI"
        color={C.orange}
        outline
        disabled={busy}
        onPress={onBack}
      />
    </ScrollView>
  );
}

// 04. HỒ SƠ CHI TIẾT

export function ProfileScreen({
  student,
  onEdit,
  onDelete,
  onBack,
}) {
  const rank = getRank(student.score);

  const details = [
    ['MÃ SINH VIÊN', student.code],
    ['EMAIL', student.email],
    ['ĐIỆN THOẠI', student.phone],
    ['LỚP HỌC', student.class_name],
    ['ĐIỂM', `${Number(student.score).toFixed(1)} / 10`],
  ];

  return (
    <ScrollView contentContainerStyle={S.page}>
      <Text style={S.section}>
        SYSTEM // STUDENT PROFILE
      </Text>

      <View style={[
        S.hero,
        { alignItems: 'center' },
      ]}>
        <View style={[
          S.avatar,
          {
            width: 90,
            height: 90,
            borderRadius: 45,
            marginBottom: 16,
          },
        ]}>
          <Text style={{
            color: C.cyan,
            fontSize: 32,
            fontWeight: '900',
          }}>
            {initials(student.fullname)}
          </Text>
        </View>

        <Text style={[
          S.heading,
          {
            textAlign: 'center',
            fontSize: 24,
          },
        ]}>
          {student.fullname}
        </Text>

        <Text style={S.muted}>{student.code}</Text>

        <Text style={{
          color: rank.color,
          fontWeight: '900',
          marginTop: 14,
        }}>
          HỌC LỰC: {rank.label.toUpperCase()}
        </Text>
      </View>

      <View style={S.card}>
        {details.map(([label, value]) => (
          <View key={label}>
            <Text style={S.label}>{label}</Text>
            <Text selectable style={S.text}>{value}</Text>
            <View style={S.line} />
          </View>
        ))}

        <Meter
          value={student.score}
          color={rank.color}
        />
      </View>

      <ActionButton
        title="✎ CHỈNH SỬA HỒ SƠ"
        onPress={() => onEdit(student)}
      />

      <ActionButton
        title="✕ XÓA SINH VIÊN"
        color={C.red}
        outline
        onPress={() => onDelete(student)}
      />

      <ActionButton
        title="← QUAY LẠI"
        color={C.orange}
        outline
        onPress={onBack}
      />
    </ScrollView>
  );
}

// 05. DANH SÁCH LỚP HỌC

export function ClassesScreen({
  classes,
  onAdd,
  onEdit,
  onDelete,
  onView,
}) {
  return (
    <FlatList
      data={classes}
      keyExtractor={item => String(item.id)}
      contentContainerStyle={S.page}
      ListHeaderComponent={
        <View>
          <Text style={S.section}>
            SYSTEM // CLASS MANAGEMENT
          </Text>

          <Text style={S.heading}>
            LỚP HỌC
          </Text>

          <Text style={[
            S.muted,
            { marginBottom: 15 },
          ]}>
            Tổng cộng {classes.length} lớp học
          </Text>

          <ActionButton
            title="＋ THÊM LỚP HỌC"
            onPress={onAdd}
          />
        </View>
      }
      renderItem={({ item }) => (
        <ClassCard
          item={item}
          onEdit={onEdit}
          onDelete={onDelete}
          onView={onView}
        />
      )}
      ListEmptyComponent={
        <Text style={S.muted}>
          Chưa có lớp học.
        </Text>
      }
    />
  );
}

// 06. THÊM VÀ SỬA LỚP HỌC

export function ClassFormScreen({
  item,
  onSave,
  onBack,
  busy,
}) {
  const [name, setName] = useState(
    item?.name ?? ''
  );

  return (
    <ScrollView
      contentContainerStyle={S.page}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={S.section}>
        SYSTEM // CLASS EDITOR
      </Text>

      <Text style={S.heading}>
        {item ? 'CHỈNH SỬA LỚP' : 'THÊM LỚP HỌC'}
      </Text>

      <View style={S.line} />

      <View style={S.card}>
        <Field
          label="01 // TÊN LỚP HỌC"
          value={name}
          onChangeText={setName}
          placeholder="CD-CNTT18B"
          autoCapitalize="characters"
        />
      </View>

      <ActionButton
        title="✓ LƯU LỚP HỌC"
        disabled={busy}
        onPress={() => onSave(name, item?.id ?? null)}
      />

      <ActionButton
        title="← QUAY LẠI"
        outline
        color={C.orange}
        disabled={busy}
        onPress={onBack}
      />
    </ScrollView>
  );
}

// 07. THỐNG KÊ VÀ XẾP HẠNG

export function StatisticsScreen({ stats }) {
  const ranks = [
    ['Xuất sắc', stats.ranks.excellent, C.purple],
    ['Giỏi', stats.ranks.good, C.green],
    ['Khá', stats.ranks.fair, C.cyan],
    ['Trung bình', stats.ranks.average, C.orange],
    ['Yếu', stats.ranks.weak, C.red],
  ];

  const maxCount = Math.max(
    1,
    ...stats.classes.map(c => c.student_count)
  );

  return (
    <ScrollView contentContainerStyle={S.page}>
      <Text style={S.section}>
        SYSTEM // DATA ANALYTICS
      </Text>

      <Text style={S.heading}>
        THỐNG KÊ
      </Text>

      <View style={S.line} />

      <View style={S.grid}>
        <StatCard
          label="TỔNG SINH VIÊN"
          symbol="♟"
          value={stats.total}
        />

        <StatCard
          label="ĐIỂM TRUNG BÌNH"
          symbol="▥"
          color={C.orange}
          value={Number(stats.average).toFixed(2)}
        />
      </View>

      <Text style={S.section}>
        01 // SỐ LƯỢNG SINH VIÊN THEO LỚP
      </Text>

      <View style={S.card}>
        {stats.classes.map(item => (
          <View
            key={item.id}
            style={{ marginBottom: 20 }}
          >
            <View style={S.row}>
              <Text style={[S.text, { flex: 1 }]}>
                {item.name}
              </Text>

              <Text style={{ color: C.cyan }}>
                {item.student_count} SV
              </Text>
            </View>

            <Meter
              value={item.student_count}
              max={maxCount}
            />
          </View>
        ))}
      </View>

      <Text style={S.section}>
        02 // ĐIỂM TRUNG BÌNH TỪNG LỚP
      </Text>

      <View style={S.card}>
        {stats.classes.map(item => (
          <View
            key={item.id}
            style={{ marginBottom: 20 }}
          >
            <View style={S.row}>
              <Text style={[S.text, { flex: 1 }]}>
                {item.name}
              </Text>

              <Text style={{
                color: C.orange,
                fontWeight: '900',
              }}>
                {Number(item.average_score).toFixed(2)}
              </Text>
            </View>

            <Meter
              value={item.average_score}
              color={C.orange}
            />
          </View>
        ))}
      </View>

      <Text style={S.section}>
        03 // PHÂN LOẠI HỌC LỰC
      </Text>

      <View style={S.card}>
        {ranks.map(([label, count, color]) => (
          <View
            key={label}
            style={{ marginBottom: 20 }}
          >
            <View style={S.row}>
              <Text style={{ color, flex: 1 }}>
                {label}
              </Text>

              <Text style={S.text}>
                {count} SV · {
                  stats.total
                    ? (count / stats.total * 100).toFixed(0)
                    : 0
                }%
              </Text>
            </View>

            <Meter
              value={count}
              max={stats.total}
              color={color}
            />
          </View>
        ))}
      </View>

      <Text style={S.section}>
        04 // TOP 5 SINH VIÊN
      </Text>

      {stats.top.map((item, index) => (
        <View key={item.id} style={S.card}>
          <View style={S.row}>
            <Text style={{
              color: C.orange,
              fontWeight: '900',
              fontSize: 26,
            }}>
              #{index + 1}
            </Text>

            <View style={{ flex: 1 }}>
              <Text style={S.bold}>
                {item.fullname}
              </Text>

              <Text style={S.muted}>
                {item.class_name}
              </Text>
            </View>

            <Text style={{
              color: C.green,
              fontWeight: '900',
              fontSize: 23,
            }}>
              {Number(item.score).toFixed(1)}
            </Text>
          </View>
        </View>
      ))}

      <Text style={S.muted}>
        Xếp loại học lực theo quy tắc minh họa của ứng dụng.
      </Text>
    </ScrollView>
  );
}
