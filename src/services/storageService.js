import { createInitialSeedData } from './seedData.js';
import { generateId } from '../utils/formatters.js';

const DB_KEY = 'club_connect_db_v1';
const SESSION_KEY = 'club_connect_session_v1';
const THEME_KEY = 'club_connect_theme_v1';

// In-memory fallback for Node/test environments without window.localStorage
const memoryStorage = new Map();

function getStorage() {
  if (typeof window !== 'undefined' && window.localStorage) {
    return window.localStorage;
  }
  return {
    getItem: (key) => (memoryStorage.has(key) ? memoryStorage.get(key) : null),
    setItem: (key, val) => memoryStorage.set(key, String(val)),
    removeItem: (key) => memoryStorage.delete(key),
  };
}

function safeParse(raw, fallback) {
  if (!raw) return fallback;
  try {
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : fallback;
  } catch {
    return fallback;
  }
}

function normalizeDatabase(rawDb) {
  const seed = createInitialSeedData();
  if (!rawDb || typeof rawDb !== 'object') return seed;
  return {
    users: Array.isArray(rawDb.users) && rawDb.users.length ? rawDb.users : seed.users,
    clubs: Array.isArray(rawDb.clubs) && rawDb.clubs.length ? rawDb.clubs : seed.clubs,
    memberships: Array.isArray(rawDb.memberships) ? rawDb.memberships : seed.memberships,
    applications: Array.isArray(rawDb.applications) ? rawDb.applications : seed.applications,
    events: Array.isArray(rawDb.events) ? rawDb.events : seed.events,
    announcements: Array.isArray(rawDb.announcements) ? rawDb.announcements : seed.announcements,
    attendanceSessions: Array.isArray(rawDb.attendanceSessions)
      ? rawDb.attendanceSessions
      : seed.attendanceSessions,
    notifications: Array.isArray(rawDb.notifications) ? rawDb.notifications : seed.notifications,
    contactMessages: Array.isArray(rawDb.contactMessages)
      ? rawDb.contactMessages
      : seed.contactMessages,
  };
}

export function initializeDatabase() {
  const storage = getStorage();
  const existing = safeParse(storage.getItem(DB_KEY), null);
  if (!existing) {
    const seeded = createInitialSeedData();
    storage.setItem(DB_KEY, JSON.stringify(seeded));
    return seeded;
  }
  const normalized = normalizeDatabase(existing);
  storage.setItem(DB_KEY, JSON.stringify(normalized));
  return normalized;
}

export function readDatabase() {
  const storage = getStorage();
  const raw = safeParse(storage.getItem(DB_KEY), null);
  if (!raw) {
    return initializeDatabase();
  }
  return normalizeDatabase(raw);
}

export function writeDatabase(nextDb) {
  const storage = getStorage();
  const normalized = normalizeDatabase(nextDb);
  storage.setItem(DB_KEY, JSON.stringify(normalized));
  return normalized;
}

export function resetDatabase() {
  const storage = getStorage();
  const seed = createInitialSeedData();
  storage.setItem(DB_KEY, JSON.stringify(seed));
  storage.removeItem(SESSION_KEY);
  return seed;
}

export function getStoredTheme() {
  return getStorage().getItem(THEME_KEY) || 'light';
}

export function setStoredTheme(theme) {
  getStorage().setItem(THEME_KEY, theme);
}

export function getSessionUserId() {
  const session = safeParse(getStorage().getItem(SESSION_KEY), null);
  return session?.userId || null;
}

export function setSessionUserId(userId) {
  if (!userId) {
    getStorage().removeItem(SESSION_KEY);
    return;
  }
  getStorage().setItem(SESSION_KEY, JSON.stringify({ userId, loggedInAt: new Date().toISOString() }));
}

export function sanitizeUser(user) {
  if (!user) return null;
  const { password: _password, ...safeUser } = user;
  return safeUser;
}

// ---------- Auth Operations ----------

export function loginDemoUser(email, password) {
  const db = readDatabase();
  const normalizedEmail = String(email || '').trim().toLowerCase();
  const user = db.users.find((u) => u.email.toLowerCase() === normalizedEmail);
  if (!user) {
    throw new Error('No account found with that email address.');
  }
  if (user.status === 'suspended') {
    throw new Error('Your account has been suspended. Please contact Student Affairs.');
  }
  if (user.password !== password) {
    throw new Error('Incorrect password. Please try again or use Forgot Password.');
  }
  setSessionUserId(user.id);
  return sanitizeUser(user);
}

export function registerDemoStudent(payload) {
  const db = readDatabase();
  const normalizedEmail = String(payload.email || '').trim().toLowerCase();
  if (db.users.some((u) => u.email.toLowerCase() === normalizedEmail)) {
    throw new Error('An account with this email already exists.');
  }
  if (
    db.users.some(
      (u) => u.studentId.toLowerCase() === String(payload.studentId || '').trim().toLowerCase()
    )
  ) {
    throw new Error('This Student ID is already registered.');
  }

  // Security rule: public registration ALWAYS enforces 'student' role; never allow privilege escalation
  const newUser = {
    id: generateId('user'),
    fullName: payload.fullName.trim(),
    email: normalizedEmail,
    password: payload.password,
    role: 'student',
    studentId: payload.studentId.trim(),
    department: payload.department,
    academicYear: payload.academicYear,
    phone: '',
    bio: 'New Club Connect student member.',
    avatarUrl: '',
    status: 'active',
    createdAt: new Date().toISOString(),
  };

  const welcomeNotification = {
    id: generateId('notif'),
    userId: newUser.id,
    title: 'Welcome to Club Connect!',
    message: 'Explore 12+ campus clubs and register for upcoming student events.',
    link: '/clubs',
    read: false,
    createdAt: new Date().toISOString(),
  };

  writeDatabase({
    ...db,
    users: [...db.users, newUser],
    notifications: [welcomeNotification, ...db.notifications],
  });

  setSessionUserId(newUser.id);
  return sanitizeUser(newUser);
}

export function resetDemoPassword(email, newPassword) {
  const db = readDatabase();
  const normalizedEmail = String(email || '').trim().toLowerCase();
  const idx = db.users.findIndex((u) => u.email.toLowerCase() === normalizedEmail);
  if (idx === -1) {
    throw new Error('No registered account matches that email address.');
  }
  const updatedUsers = [...db.users];
  updatedUsers[idx] = { ...updatedUsers[idx], password: newPassword };
  writeDatabase({ ...db, users: updatedUsers });
  return true;
}

export function changeUserPassword(userId, currentPassword, newPassword) {
  const db = readDatabase();
  const idx = db.users.findIndex((u) => u.id === userId);
  if (idx === -1) {
    throw new Error('User account not found.');
  }
  if (db.users[idx].password !== currentPassword) {
    throw new Error('Current password is incorrect.');
  }
  const updatedUsers = [...db.users];
  updatedUsers[idx] = { ...updatedUsers[idx], password: newPassword };
  writeDatabase({ ...db, users: updatedUsers });
  return true;
}

export function updateUserProfile(userId, updates) {
  const db = readDatabase();
  const idx = db.users.findIndex((u) => u.id === userId);
  if (idx === -1) {
    throw new Error('User account not found.');
  }
  // Protect role & id from self-modification here
  const { role: _ignoredRole, id: _ignoredId, password: _ignoredPwd, ...safeUpdates } = updates;
  const updatedUsers = [...db.users];
  updatedUsers[idx] = { ...updatedUsers[idx], ...safeUpdates };
  writeDatabase({ ...db, users: updatedUsers });
  return sanitizeUser(updatedUsers[idx]);
}
