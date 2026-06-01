// ============================================================
// CyberPath AI — Type Definitions
// ============================================================

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: 'learner' | 'admin';
  joinedAt: string;
  xp: number;
  level: number;
  streak: number;
  longestStreak: number;
  badges: string[];
  completedModules: string[];
  completedLessons: string[];
  activeRoadmap?: string;
  bookmarks: string[];
  notes: Note[];
  lastActive: string;
}

export interface Note {
  id: string;
  moduleId: string;
  lessonId?: string;
  content: string;
  createdAt: string;
}

export interface LearningModule {
  id: string;
  title: string;
  slug: string;
  description: string;
  icon: string;
  category: ModuleCategory;
  difficulty: Difficulty;
  estimatedHours: number;
  lessons: Lesson[];
  resources: Resource[];
  quizId?: string;
  prerequisites?: string[];
  tags: string[];
  color: string;
}

export type ModuleCategory =
  | 'fundamentals'
  | 'programming'
  | 'offensive'
  | 'defensive'
  | 'cloud'
  | 'governance'
  | 'specialization';

export type Difficulty = 'beginner' | 'intermediate' | 'advanced';

export interface Lesson {
  id: string;
  moduleId: string;
  title: string;
  description: string;
  content: string;
  videoUrl?: string;
  duration: number; // minutes
  order: number;
  resources: Resource[];
}

export interface Resource {
  id: string;
  title: string;
  url: string;
  type: ResourceType;
  source: string;
  description: string;
  free: boolean;
  rating?: number;
}

export type ResourceType =
  | 'video'
  | 'article'
  | 'course'
  | 'documentation'
  | 'github'
  | 'lab'
  | 'ctf'
  | 'tool'
  | 'podcast'
  | 'blog'
  | 'community';

export interface CareerRoadmap {
  id: string;
  title: string;
  slug: string;
  description: string;
  icon: string;
  color: string;
  salaryRange: string;
  demandLevel: 'high' | 'very-high' | 'extreme';
  estimatedMonths: number;
  milestones: Milestone[];
  certifications: string[];
  tools: string[];
  companies: string[];
}

export interface Milestone {
  id: string;
  title: string;
  description: string;
  skills: string[];
  resources: string[]; // module IDs
  order: number;
  estimatedWeeks: number;
  projects: string[];
}

export interface Quiz {
  id: string;
  moduleId: string;
  title: string;
  questions: QuizQuestion[];
  passingScore: number;
  timeLimit?: number; // minutes
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  difficulty: Difficulty;
}

export interface Lab {
  id: string;
  title: string;
  description: string;
  platform: string;
  url: string;
  difficulty: Difficulty;
  category: string;
  tags: string[];
  estimatedMinutes: number;
  free: boolean;
  type: 'ctf' | 'lab' | 'challenge' | 'simulation';
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  requirement: string;
  xpReward: number;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  color: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export interface ForumPost {
  id: string;
  title: string;
  content: string;
  author: string;
  authorAvatar?: string;
  category: string;
  likes: number;
  replies: number;
  createdAt: string;
  tags: string[];
}

export interface JobApplication {
  id: string;
  company: string;
  role: string;
  status: 'applied' | 'interviewing' | 'offer' | 'rejected' | 'saved';
  appliedDate: string;
  notes: string;
  url?: string;
}

export interface InterviewQuestion {
  id: string;
  question: string;
  answer: string;
  category: string;
  difficulty: Difficulty;
  role: string;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  unlockedAt?: string;
  progress: number;
  target: number;
}

export interface DailyStreak {
  date: string;
  minutesLearned: number;
  lessonsCompleted: number;
}
