
const toRad = (value) => value * Math.PI / 180;

export function getDistance(a, b) {
  const R = 6371000;

  const dLat = toRad(b.latitude - a.latitude);
  const dLon = toRad(b.longitude - a.longitude);

  const lat1 = toRad(a.latitude);
  const lat2 = toRad(b.latitude);

  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1) *
    Math.cos(lat2) *
    Math.sin(dLon / 2) ** 2;

  return 2 * R * Math.asin(
    Math.sqrt(Math.min(1, Math.max(0, h)))
  );
}

export function formatDistance(meters = 0) {
  return (meters / 1000).toFixed(3) + ' km';
}

export function formatDuration(seconds = 0) {
  const total = Math.max(0, Math.floor(seconds));
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;

  return [h, m, s]
    .map(n => String(n).padStart(2, '0'))
    .join(':');
}

export function formatDate(time) {
  if (!time) return '--';

  return new Date(time).toLocaleString('vi-VN');
}
