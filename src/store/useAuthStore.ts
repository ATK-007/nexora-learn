// ============================================================
// CyberPath AI — Auth Store
// ============================================================

import { create } from 'zustand';
import type { User } from '../types';
import { generateId } from '../utils/helpers';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => boolean;
  signup: (name: string, email: string, password: string) => boolean;
  logout: () => void;
  updateUser: (updates: Partial<User>) => void;
}

const STORAGE_KEY = 'cyberpath-auth';
const USERS_KEY = 'cyberpath-users';

function loadUser(): User | null {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : null;
  } catch { return null; }
}

function saveUser(user: User | null) {
  if (user) localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
  else localStorage.removeItem(STORAGE_KEY);
}

function getUsers(): Record<string, { user: User; password: string }> {
  try {
    const data = localStorage.getItem(USERS_KEY);
    return data ? JSON.parse(data) : {};
  } catch { return {}; }
}

function saveUsers(users: Record<string, { user: User; password: string }>) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export const useAuthStore = create<AuthState>((set) => ({
  user: loadUser(),
  isAuthenticated: !!loadUser(),

  login: (email, password) => {
    const users = getUsers();
    const entry = users[email];
    if (entry && entry.password === password) {
      const user = { ...entry.user, lastActive: new Date().toISOString() };
      saveUser(user);
      set({ user, isAuthenticated: true });
      return true;
    }
    return false;
  },

  signup: (name, email, password) => {
    const users = getUsers();
    if (users[email]) return false;

    const newUser: User = {
      id: generateId(),
      name,
      email,
      role: 'learner',
      joinedAt: new Date().toISOString(),
      xp: 0,
      level: 1,
      streak: 0,
      longestStreak: 0,
      badges: ['welcome'],
      completedModules: [],
      completedLessons: [],
      bookmarks: [],
      notes: [],
      lastActive: new Date().toISOString(),
    };

    users[email] = { user: newUser, password };
    saveUsers(users);
    saveUser(newUser);
    set({ user: newUser, isAuthenticated: true });
    return true;
  },

  logout: () => {
    saveUser(null);
    set({ user: null, isAuthenticated: false });
  },

  updateUser: (updates) =>
    set((state) => {
      if (!state.user) return state;
      const updated = { ...state.user, ...updates };
      saveUser(updated);
      const users = getUsers();
      if (users[updated.email]) {
        users[updated.email].user = updated;
        saveUsers(users);
      }
      return { user: updated };
    }),
}));
