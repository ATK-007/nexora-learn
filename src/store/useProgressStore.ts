// ============================================================
// CyberPath AI — Progress Store
// ============================================================

import { create } from 'zustand';
import type { DailyStreak, JobApplication } from '../types';
import { XP_PER_LESSON, XP_PER_QUIZ, XP_PER_MODULE, STREAK_BONUS_XP } from '../utils/constants';
import { useAuthStore } from './useAuthStore';

interface ProgressState {
  completedLessons: string[];
  completedModules: string[];
  completedQuizzes: Record<string, number>; // quizId -> score
  completedLabs: string[];
  streakHistory: DailyStreak[];
  bookmarks: string[];
  jobApplications: JobApplication[];
  
  completeLesson: (lessonId: string) => void;
  completeModule: (moduleId: string) => void;
  completeQuiz: (quizId: string, score: number) => void;
  completeLab: (labId: string) => void;
  toggleBookmark: (resourceId: string) => void;
  addJobApplication: (app: JobApplication) => void;
  updateJobApplication: (id: string, updates: Partial<JobApplication>) => void;
  removeJobApplication: (id: string) => void;
  recordActivity: () => void;
  getLessonProgress: (moduleId: string, totalLessons: number) => number;
}

const PROGRESS_KEY = 'cyberpath-progress';

function loadProgress() {
  try {
    const data = localStorage.getItem(PROGRESS_KEY);
    return data ? JSON.parse(data) : null;
  } catch { return null; }
}

function saveProgress(state: Partial<ProgressState>) {
  const { completedLessons, completedModules, completedQuizzes, completedLabs, streakHistory, bookmarks, jobApplications } = state as ProgressState;
  localStorage.setItem(PROGRESS_KEY, JSON.stringify({
    completedLessons, completedModules, completedQuizzes, completedLabs, streakHistory, bookmarks, jobApplications,
  }));
}

const saved = loadProgress();

export const useProgressStore = create<ProgressState>((set, get) => ({
  completedLessons: saved?.completedLessons || [],
  completedModules: saved?.completedModules || [],
  completedQuizzes: saved?.completedQuizzes || {},
  completedLabs: saved?.completedLabs || [],
  streakHistory: saved?.streakHistory || [],
  bookmarks: saved?.bookmarks || [],
  jobApplications: saved?.jobApplications || [],

  completeLesson: (lessonId) => {
    const state = get();
    if (state.completedLessons.includes(lessonId)) return;
    const next = { ...state, completedLessons: [...state.completedLessons, lessonId] };
    saveProgress(next);
    set({ completedLessons: next.completedLessons });
    
    const { updateUser, user } = useAuthStore.getState();
    if (user) {
      updateUser({
        xp: user.xp + XP_PER_LESSON,
        completedLessons: next.completedLessons,
      });
    }
    get().recordActivity();
  },

  completeModule: (moduleId) => {
    const state = get();
    if (state.completedModules.includes(moduleId)) return;
    const next = { ...state, completedModules: [...state.completedModules, moduleId] };
    saveProgress(next);
    set({ completedModules: next.completedModules });
    
    const { updateUser, user } = useAuthStore.getState();
    if (user) {
      updateUser({
        xp: user.xp + XP_PER_MODULE,
        completedModules: next.completedModules,
      });
    }
  },

  completeQuiz: (quizId, score) => {
    const next = { ...get(), completedQuizzes: { ...get().completedQuizzes, [quizId]: score } };
    saveProgress(next);
    set({ completedQuizzes: next.completedQuizzes });
    
    const { updateUser, user } = useAuthStore.getState();
    if (user) updateUser({ xp: user.xp + XP_PER_QUIZ });
  },

  completeLab: (labId) => {
    const state = get();
    if (state.completedLabs.includes(labId)) return;
    const next = { ...state, completedLabs: [...state.completedLabs, labId] };
    saveProgress(next);
    set({ completedLabs: next.completedLabs });
  },

  toggleBookmark: (resourceId) => {
    const state = get();
    const bookmarks = state.bookmarks.includes(resourceId)
      ? state.bookmarks.filter(id => id !== resourceId)
      : [...state.bookmarks, resourceId];
    const next = { ...state, bookmarks };
    saveProgress(next);
    set({ bookmarks });
  },

  addJobApplication: (app) => {
    const next = { ...get(), jobApplications: [...get().jobApplications, app] };
    saveProgress(next);
    set({ jobApplications: next.jobApplications });
  },

  updateJobApplication: (id, updates) => {
    const apps = get().jobApplications.map(a => a.id === id ? { ...a, ...updates } : a);
    const next = { ...get(), jobApplications: apps };
    saveProgress(next);
    set({ jobApplications: apps });
  },

  removeJobApplication: (id) => {
    const apps = get().jobApplications.filter(a => a.id !== id);
    const next = { ...get(), jobApplications: apps };
    saveProgress(next);
    set({ jobApplications: apps });
  },

  recordActivity: () => {
    const today = new Date().toISOString().split('T')[0];
    const state = get();
    const existing = state.streakHistory.find(s => s.date === today);
    let streakHistory: DailyStreak[];
    if (existing) {
      streakHistory = state.streakHistory.map(s =>
        s.date === today ? { ...s, lessonsCompleted: s.lessonsCompleted + 1, minutesLearned: s.minutesLearned + 15 } : s
      );
    } else {
      streakHistory = [...state.streakHistory, { date: today, minutesLearned: 15, lessonsCompleted: 1 }];
    }
    const next = { ...state, streakHistory };
    saveProgress(next);
    set({ streakHistory });

    // Update streak
    const { updateUser, user } = useAuthStore.getState();
    if (user) {
      const sorted = [...streakHistory].sort((a, b) => b.date.localeCompare(a.date));
      let streak = 1;
      for (let i = 1; i < sorted.length; i++) {
        const prev = new Date(sorted[i - 1].date).getTime();
        const curr = new Date(sorted[i].date).getTime();
        if (prev - curr <= 86400000 * 1.5) streak++;
        else break;
      }
      updateUser({
        streak,
        longestStreak: Math.max(streak, user.longestStreak),
        xp: user.xp + STREAK_BONUS_XP,
      });
    }
  },

  getLessonProgress: (moduleId, totalLessons) => {
    const completed = get().completedLessons.filter(id => id.startsWith(moduleId)).length;
    return totalLessons > 0 ? Math.round((completed / totalLessons) * 100) : 0;
  },
}));
