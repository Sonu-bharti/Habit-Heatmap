export function dateKey(d) {
  return (
    d.getFullYear() +
    "-" +
    String(d.getMonth() + 1).padStart(2, "0") +
    "-" +
    String(d.getDate()).padStart(2, "0")
  );
}

export function todayKey() {
  return dateKey(new Date());
}

export function generateSampleLogs(fillRate) {
  const logs = [];
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  for (let i = 0; i < 120; i++) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    if (Math.random() < fillRate) logs.push(dateKey(d));
  }
  return logs;
}

export function getStreak(logs) {
  const set = new Set(logs);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  let streak = 0;
  const d = new Date(today);
  if (!set.has(dateKey(d))) d.setDate(d.getDate() - 1);
  while (set.has(dateKey(d))) {
    streak++;
    d.setDate(d.getDate() - 1);
  }
  return streak;
}

export function getLongest(logs) {
  const set = new Set(logs);
  const sorted = [...set].sort();
  let max = 0, cur = 1;
  for (let i = 1; i < sorted.length; i++) {
    const prev = new Date(sorted[i - 1]);
    const curr = new Date(sorted[i]);
    const diff = (curr - prev) / 86400000;
    if (diff === 1) { cur++; max = Math.max(max, cur); } else { cur = 1; }
  }
  return Math.max(max, cur, 0);
}

export function getCompletion(logs, days = 30) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const set = new Set(logs);
  let count = 0;
  for (let i = 0; i < days; i++) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    if (set.has(dateKey(d))) count++;
  }
  return Math.round((count / days) * 100);
}

export function buildWeeks(weeks = 18) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const startDay = new Date(today);
  startDay.setDate(today.getDate() - (weeks * 7 - 1));
  const dow = startDay.getDay();
  startDay.setDate(startDay.getDate() - dow);

  const columns = [];
  for (let w = 0; w < weeks + 1; w++) {
    const weekStart = new Date(startDay);
    weekStart.setDate(startDay.getDate() + w * 7);
    const days = [];
    for (let d = 0; d < 7; d++) {
      const day = new Date(weekStart);
      day.setDate(weekStart.getDate() + d);
      days.push(day <= today ? day : null);
    }
    columns.push({ weekStart, days });
  }
  return columns;
}
