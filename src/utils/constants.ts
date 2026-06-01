// ============================================================
// CyberPath AI — Constants
// ============================================================

export const APP_NAME = 'Nexora Learn';
export const APP_TAGLINE = 'Turn Screen Time Into Skill Time.';
export const APP_DESCRIPTION = 'The ultimate free learning platform to turn screen time into skill time. Learn cybersecurity and programming from curated resources, follow career roadmaps, practice in labs, and get AI-powered mentorship.';

export const XP_PER_LESSON = 50;
export const XP_PER_QUIZ = 100;
export const XP_PER_LAB = 150;
export const XP_PER_MODULE = 500;
export const STREAK_BONUS_XP = 25;

export const LEVELS = [
  { level: 1, title: 'Script Kiddie', minXP: 0, color: '#6B7280' },
  { level: 2, title: 'Novice Hacker', minXP: 200, color: '#10B981' },
  { level: 3, title: 'Apprentice', minXP: 500, color: '#3B82F6' },
  { level: 4, title: 'Practitioner', minXP: 1000, color: '#8B5CF6' },
  { level: 5, title: 'Specialist', minXP: 2000, color: '#EC4899' },
  { level: 6, title: 'Expert', minXP: 4000, color: '#F59E0B' },
  { level: 7, title: 'Master', minXP: 7000, color: '#EF4444' },
  { level: 8, title: 'Elite Hacker', minXP: 12000, color: '#00F0FF' },
  { level: 9, title: 'Cyber Sage', minXP: 20000, color: '#00FF88' },
  { level: 10, title: 'Legendary', minXP: 35000, color: '#FFD700' },
];

export const MODULE_CATEGORIES = {
  fundamentals: { label: 'Fundamentals', color: '#3B82F6', icon: 'BookOpen' },
  programming: { label: 'Programming', color: '#10B981', icon: 'Code' },
  offensive: { label: 'Offensive Security', color: '#EF4444', icon: 'Sword' },
  defensive: { label: 'Defensive Security', color: '#10B981', icon: 'Shield' },
  cloud: { label: 'Cloud Security', color: '#8B5CF6', icon: 'Cloud' },
  governance: { label: 'GRC & Compliance', color: '#F59E0B', icon: 'Scale' },
  specialization: { label: 'Specialization', color: '#EC4899', icon: 'Star' },
};

export const PLATFORM_STATS = {
  learners: 25000,
  modules: 30,
  resources: 500,
  labs: 150,
  roadmaps: 10,
  countries: 120,
};

export const NAV_LINKS = [
  { label: 'Dashboard', path: '/dashboard', icon: 'LayoutDashboard' },
  { label: 'Learning', path: '/learning', icon: 'GraduationCap' },
  { label: 'Roadmaps', path: '/roadmaps', icon: 'Map' },
  { label: 'Labs', path: '/labs', icon: 'FlaskConical' },
  { label: 'AI Mentor', path: '/chatbot', icon: 'Bot' },
  { label: 'Community', path: '/community', icon: 'Users' },
  { label: 'Job Prep', path: '/jobs', icon: 'Briefcase' },
  { label: 'Feedback', path: '/feedback', icon: 'MessageSquare' },
];

export const CHATBOT_SUGGESTIONS = [
  "What's the best way to start learning cybersecurity?",
  "Explain SQL injection in simple terms",
  "How do I prepare for a SOC Analyst interview?",
  "What tools should I learn for penetration testing?",
  "Explain the MITRE ATT&CK framework",
  "How does a firewall work?",
  "What certifications should I get first?",
  "Help me create a cybersecurity study plan",
];
