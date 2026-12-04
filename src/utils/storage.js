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
// Returns true when the request was sent (or there is nothing to send), false on a network error.
export async function submitScoreOnline(entry) {
  if (!isOnlineLeaderboard()) return true;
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
    return true;
  } catch {
    // The score is still saved on this phone; the app retries sending it.
    return false;
  }
}

// Reads every phone's scores from the shared sheet. Returns null if it cannot be reached.
export async function fetchOnlineLeaderboard() {
  if (!isOnlineLeaderboard()) return null;
  try {
    const res = await fetch(LEADERBOARD_API_URL);
    const rows = await res.json();
    if (!Array.isArray(rows)) return null;
    // Group every submission by name (not case-sensitive, spaces ignored at the ends).
    // A name used by several people (e.g. "Group 1") becomes ONE leaderboard entry showing the
    // AVERAGE score and average time of its members. A name used once is just that person.
    const groups = new Map();
    rows.forEach((r) => {
      const key = String(r.name || '').trim().toLowerCase();
      if (!groups.has(key)) groups.set(key, { name: r.name || 'Wira PPR', list: [], firstTime: r.time });
      groups.get(key).list.push(r);
    });
    const records = [...groups.values()].map((g, i) => {
      const n = g.list.length;
      const total = Number(g.list[0].total) || 18;
      const avgScore = g.list.reduce((sum, r) => sum + (Number(r.score) || 0), 0) / n;
      const timed = g.list.filter((r) => Number(r.timeSec) > 0);
      const avgTime = timed.length
        ? Math.round(timed.reduce((sum, r) => sum + Number(r.timeSec), 0) / timed.length)
        : null;
      const score = Math.round(avgScore * 10) / 10;
      return {
        id: `${g.firstTime}-${i}`,
        name: g.name,
        score,
        total,
        count: n,
        timeSec: avgTime,
        percentage: Math.round((avgScore / total) * 100),
        date: formatDate(g.firstTime)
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


// ---------------------------------------------------------------------------
// Quiz progress: lets a player refresh the page (or lose wifi for a moment)
// and come back to exactly the same question / results screen.
// ---------------------------------------------------------------------------
const SESSION_KEY = 'sulam_quiz_session';
const SESSION_MAX_AGE_MS = 3 * 60 * 60 * 1000; // ignore progress older than 3 hours

export function saveSession(data) {
  try {
    localStorage.setItem(SESSION_KEY, JSON.stringify({ ...data, savedAt: Date.now() }));
  } catch {
    // Ignore (private mode / storage full): the quiz still works, it just cannot be restored.
  }
}

export function loadSession() {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const data = JSON.parse(raw);
    if (!data || Date.now() - (data.savedAt || 0) > SESSION_MAX_AGE_MS) return null;
    return data;
  } catch {
    return null;
  }
}

export function clearSession() {
  try {
    localStorage.removeItem(SESSION_KEY);
  } catch {
    // Ignore
  }
}

// ---------------------------------------------------------------------------
// Unsent scores: a finished score waits here until the shared leaderboard confirms
// it was sent, so wifi lag or a refresh never loses a score.
// ---------------------------------------------------------------------------
const QUEUE_KEY = 'sulam_quiz_unsent_scores';

export function getQueuedScores() {
  try {
    const raw = localStorage.getItem(QUEUE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function writeQueue(list) {
  try {
    localStorage.setItem(QUEUE_KEY, JSON.stringify(list));
  } catch {
    // Ignore
  }
}

export function queueScore(entry) {
  writeQueue([...getQueuedScores(), { ...entry, qid: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}` }]);
}

export function removeQueuedScore(qid) {
  writeQueue(getQueuedScores().filter((e) => e.qid !== qid));
}
