
import AsyncStorage from
  '@react-native-async-storage/async-storage';

const KEY = '@ocean_journey_history_v1';

export async function loadHistory() {
  const data = await AsyncStorage.getItem(KEY);

  if (!data) return [];

  const result = JSON.parse(data);

  return Array.isArray(result) ? result : [];
}

export async function saveHistory(history) {
  await AsyncStorage.setItem(
    KEY,
    JSON.stringify(history)
  );
}
