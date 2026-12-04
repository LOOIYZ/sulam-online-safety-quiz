const LEADERBOARD_KEY = 'sulam_quiz_leaderboard';
const PREFS_KEY = 'sulam_quiz_prefs';

// ---------------------------------------------------------------------------
// Shared (online) leaderboard
// Paste your Google Apps Script "Web app" URL here (see LEADERBOARD_SETUP.md).
// While this is empty the app keeps working with the old per-phone leaderboard.
// ---------------------------------------------------------------------------
export const LEADERBOARD_API_URL = 'https://script.google.com/macros/s/AKfycbz8nAMQAdYZOxZXNXnx9MUlKRJ0LawuI_-qjt6bo1e3JXjc4lVHaW6j4zB4qPkWteCO/exec';

export function isOnlineLeaderboard() {
  return Boolean(LEADERBOARD_API_URL);
}

function formatDate(value) {
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleDateString('ms-MY', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}

// Sends one finished quiz to the shared sheet. Never throws (a failed upload must not break the quiz).
export async function submitScoreOnline(entry) {
  if (!isOnlineLeaderboard()) return;
  try {
    await fetch(LEADERBOARD_API_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({
        name: entry.name,
        mode: entry.mode,
        score: entry.score,
        total: entry.total,
        timeSec: entry.timeSec
      })
    });
  } catch {
    // Ignore: the score is still saved on this phone.
  }
}

// Reads every phone's scores from the shared sheet. Returns null if it cannot be reached.
export async function fetchOnlineLeaderboard() {
  if (!isOnlineLeaderboard()) return null;
  try {
    const res = await fetch(LEADERBOARD_API_URL);
    const rows = await res.json();
    if (!Array.isArray(rows)) return null;
    const records = rows.map((r, i) => {
      const score = Number(r.score) || 0;
      const total = Number(r.total) || 18;
      return {
        id: `${r.time}-${i}`,
        name: r.name || 'Wira PPR',
        score,
        total,
        timeSec: Number(r.timeSec) || null,
        percentage: Math.round((score / total) * 100),
        date: formatDate(r.time)
      };
    });
    records.sort((a, b) => b.score - a.score || (a.timeSec ?? Infinity) - (b.timeSec ?? Infinity));
    return records.slice(0, 50);
  } catch {
    return null;
  }
}

export function getLeaderboard() {
  try {
    const raw = localStorage.getItem(LEADERBOARD_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveScoreToLeaderboard(entry) {
  try {
    const records = getLeaderboard();
    const newEntry = {
      id: Date.now().toString(),
      name: entry.name || 'Wira PPR',
      score: entry.score || 0,
      total: entry.total || 18,
      timeSec: entry.timeSec || null,
      percentage: Math.round(((entry.score || 0) / (entry.total || 18)) * 100),
      date: new Date().toLocaleDateString('ms-MY', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    };
    records.push(newEntry);
    // Highest score first; when scores tie, the faster finish ranks higher
    records.sort((a, b) => b.score - a.score || (a.timeSec ?? Infinity) - (b.timeSec ?? Infinity));
    const topRecords = records.slice(0, 50);
    localStorage.setItem(LEADERBOARD_KEY, JSON.stringify(topRecords));
    return topRecords;
  } catch {
    return [];
  }
}

export function clearLeaderboard() {
  try {
    localStorage.removeItem(LEADERBOARD_KEY);
  } catch {
    // Ignore
  }
}

export function getSavedPreferences() {
  try {
    const raw = localStorage.getItem(PREFS_KEY);
    return raw ? JSON.parse(raw) : { lang: 'ms', soundEnabled: true, lastPlayerName: '' };
  } catch {
    return { lang: 'ms', soundEnabled: true, lastPlayerName: '' };
  }
}

export function savePreferences(prefs) {
  try {
    const existing = getSavedPreferences();
    localStorage.setItem(PREFS_KEY, JSON.stringify({ ...existing, ...prefs }));
  } catch {
    // Ignore
  }
}
