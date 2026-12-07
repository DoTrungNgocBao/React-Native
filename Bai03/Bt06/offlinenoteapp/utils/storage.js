import AsyncStorage from '@react-native-async-storage/async-storage';

const NOTES_KEY = '@galaxy_notes_v1';
const DRAFT_KEY = '@galaxy_draft_v1';

let queue = Promise.resolve();

function enqueue(action) {
  const task = queue.then(action);
  queue = task.catch(() => {});
  return task;
}

export function saveNotes(notes) {
  const data = JSON.stringify(notes);

  return enqueue(() =>
    AsyncStorage.setItem(NOTES_KEY, data)
  );
}

export async function loadNotes() {
  await queue;

  const data = await AsyncStorage.getItem(NOTES_KEY);

  return data === null ? null : JSON.parse(data);
}

export function saveDraft(draft) {
  const data = JSON.stringify(draft);

  return enqueue(() =>
    AsyncStorage.setItem(DRAFT_KEY, data)
  );
}

export async function loadDraft() {
  await queue;

  const data = await AsyncStorage.getItem(DRAFT_KEY);

  return data ? JSON.parse(data) : null;
}

export function clearDraft() {
  return enqueue(() =>
    AsyncStorage.removeItem(DRAFT_KEY)
  );
}