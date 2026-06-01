// ============================================================
// CyberPath AI — Main Application (Alignment Fixed)
// ============================================================

import { HashRouter, Routes, Route, Link, useNavigate, useParams, Navigate } from 'react-router-dom';
import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Shield, Terminal, Code, Globe, Skull, Monitor, Activity, Search, Bug,
  Cloud, Server, Siren, Trophy, KeyRound, GitBranch, Scale, Crosshair,
  Plug, Target, Smartphone, Cpu, UserCheck, ShieldAlert, ShieldCheck,
  LayoutDashboard, GraduationCap, Map, FlaskConical, Bot, Users,
  Briefcase, Menu, X, Sun, Moon, ChevronRight, Star, Flame, Zap,
  BookOpen, ExternalLink, Clock, Award, TrendingUp, Play, CheckCircle2,
  Lock, Mail, User, Eye, EyeOff, ArrowRight, Sparkles,
  MessageSquare, ThumbsUp, Send, Trash2,
  ChevronDown, ChevronUp, Layers,
  LogOut, Home, AlertTriangle, FileText,
  Plus, XCircle, HelpCircle, Network
} from 'lucide-react';
import { modules } from './data/modules';
import { roadmaps } from './data/roadmaps';
import { labs } from './data/labs';
import { quizzes } from './data/quizzes';
import { badges, interviewQuestions, forumPosts } from './data/badges';
import { useThemeStore } from './store/useThemeStore';
import { useAuthStore } from './store/useAuthStore';
import { useProgressStore } from './store/useProgressStore';
import { useChatStore } from './store/useChatStore';
import { PLATFORM_STATS, NAV_LINKS, CHATBOT_SUGGESTIONS, MODULE_CATEGORIES } from './utils/constants';
import { getLevelFromXP, getXPProgress, getNextLevel, getDifficultyColor, formatDate, timeAgo, getInitials } from './utils/helpers';

// ============================================================
// Icon Map
// ============================================================
const iconMap: Record<string, React.ElementType> = {
  Network, Terminal, Code, Globe, Skull, Monitor, Activity, Search, Bug,
  Cloud, Server, Siren, Trophy, KeyRound, GitBranch, Scale, Crosshair, Plug, Target,
  Smartphone, Cpu, UserCheck, ShieldAlert, ShieldCheck, Shield, MonitorDot: Monitor,
  Sword: Target, BookOpen, Star, Lightbulb: Sparkles, Layers, MessageSquare,
};
function getIcon(name: string) { return iconMap[name] || Shield; }

// ============================================================
// Animated Counter
// ============================================================
function AnimatedCounter({ target, duration = 2000, suffix = '' }: { target: number; duration?: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.3 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!visible) return;
    let start = 0;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [visible, target, duration]);

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

// ============================================================
// Matrix Rain
// ============================================================
function MatrixRain() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const chars = '01アイウエオカキクケコサシスセソ';
    const fontSize = 14;
    const columns = canvas.width / fontSize;
    const drops: number[] = Array(Math.floor(columns)).fill(1);
    function draw() {
      ctx!.fillStyle = 'rgba(10,14,26,0.05)';
      ctx!.fillRect(0, 0, canvas!.width, canvas!.height);
      ctx!.fillStyle = 'rgba(0,240,255,0.15)';
      ctx!.font = `${fontSize}px monospace`;
      for (let i = 0; i < drops.length; i++) {
        const text = chars[Math.floor(Math.random() * chars.length)];
        ctx!.fillText(text, i * fontSize, drops[i] * fontSize);
        if (drops[i] * fontSize > canvas!.height && Math.random() > 0.975) drops[i] = 0;
        drops[i]++;
      }
    }
    const interval = setInterval(draw, 50);
    const handleResize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    window.addEventListener('resize', handleResize);
    return () => { clearInterval(interval); window.removeEventListener('resize', handleResize); };
  }, []);
  return <canvas ref={canvasRef} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.4, pointerEvents: 'none' }} />;
}

// ============================================================
// Difficulty Badge
// ============================================================
function DiffBadge({ difficulty }: { difficulty: string }) {
  const color = getDifficultyColor(difficulty);
  return (
    <span style={{ background: `${color}20`, color }} className="text-xs px-2 py-0.5 rounded-full font-medium capitalize inline-block">
      {difficulty}
    </span>
  );
}

// ============================================================
// Navbar
// ============================================================
function Navbar() {
  const { isDark, toggle } = useThemeStore();
  const { user, isAuthenticated, logout } = useAuthStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <nav style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50, borderBottom: '1px solid rgba(0,0,0,0.06)', backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)', background: isDark ? 'rgba(10,14,26,0.85)' : 'rgba(255,255,255,0.85)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '64px' }}>

          {/* Logo */}
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: 'linear-gradient(135deg,#00F0FF,#00FF88)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <Shield size={20} style={{ color: '#0A0E1A' }} />
            </div>
            <span style={{ fontSize: 20, fontWeight: 800, background: 'linear-gradient(135deg,#00F0FF,#00FF88)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Nexora Learn</span>
          </Link>

          {/* Desktop Nav */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 4 }} className="hidden lg:flex">
            {NAV_LINKS.map(link => (
              <Link key={link.path} to={isAuthenticated ? link.path : '/login'}
                style={{ padding: '8px 12px', borderRadius: 8, fontSize: 14, fontWeight: 500, textDecoration: 'none', color: isDark ? '#9CA3AF' : '#4B5563', transition: 'all 0.2s' }}
                onMouseEnter={e => { (e.target as HTMLElement).style.color = '#00F0FF'; (e.target as HTMLElement).style.background = 'rgba(0,240,255,0.06)'; }}
                onMouseLeave={e => { (e.target as HTMLElement).style.color = isDark ? '#9CA3AF' : '#4B5563'; (e.target as HTMLElement).style.background = 'transparent'; }}>
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right side */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            {/* Theme toggle */}
            <button onClick={toggle} style={{ padding: 8, borderRadius: 8, border: 'none', background: 'transparent', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: isDark ? '#FBBF24' : '#6B7280' }}
              aria-label="Toggle theme">
              {isDark ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {isAuthenticated && user ? (
              <div style={{ position: 'relative' }}>
                <button onClick={() => setUserMenuOpen(!userMenuOpen)}
                  style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 12px', borderRadius: 8, border: 'none', background: 'transparent', cursor: 'pointer', color: 'inherit' }}>
                  <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'linear-gradient(135deg,#00F0FF,#00FF88)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 700, color: '#0A0E1A', flexShrink: 0 }}>
                    {getInitials(user.name)}
                  </div>
                  <span style={{ fontSize: 14, fontWeight: 500, display: 'none' }} className="sm:block">{user.name.split(' ')[0]}</span>
                  <ChevronDown size={16} />
                </button>
                {userMenuOpen && (
                  <div onClick={() => setUserMenuOpen(false)} style={{ position: 'absolute', right: 0, top: '100%', marginTop: 8, width: 220, background: isDark ? '#1A1F2E' : '#fff', border: `1px solid ${isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)'}`, borderRadius: 16, boxShadow: '0 20px 60px rgba(0,0,0,0.2)', overflow: 'hidden', zIndex: 100 }}>
                    <div style={{ padding: '12px 16px', borderBottom: `1px solid ${isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)'}` }}>
                      <p style={{ fontWeight: 600, fontSize: 14 }}>{user.name}</p>
                      <p style={{ fontSize: 12, color: '#6B7280', marginTop: 2 }}>{user.email}</p>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginTop: 4 }}>
                        <Zap size={12} style={{ color: '#00F0FF' }} />
                        <span style={{ fontSize: 12, color: '#00F0FF' }}>{user.xp} XP · {getLevelFromXP(user.xp).title}</span>
                      </div>
                    </div>
                    {[
                      { to: '/profile', icon: User, label: 'Profile' },
                      { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
                    ].map(item => (
                      <Link key={item.to} to={item.to} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 16px', fontSize: 14, textDecoration: 'none', color: 'inherit' }}
                        onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.04)'}
                        onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = 'transparent'}>
                        <item.icon size={16} style={{ color: '#6B7280' }} /> {item.label}
                      </Link>
                    ))}
                    <button onClick={() => { logout(); navigate('/'); }}
                      style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 16px', fontSize: 14, color: '#EF4444', background: 'transparent', border: 'none', cursor: 'pointer', width: '100%' }}
                      onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = 'rgba(239,68,68,0.08)'}
                      onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = 'transparent'}>
                      <LogOut size={16} /> Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Link to="/login" style={{ padding: '8px 16px', borderRadius: 10, fontSize: 14, fontWeight: 500, textDecoration: 'none', color: isDark ? '#D1D5DB' : '#4B5563' }}>Sign In</Link>
                <Link to="/signup" className="btn-primary" style={{ fontSize: 14, padding: '8px 18px' }}>Get Started</Link>
              </div>
            )}

            <button onClick={() => setMobileOpen(!mobileOpen)} className="lg:hidden"
              style={{ padding: 8, borderRadius: 8, border: 'none', background: 'transparent', cursor: 'pointer', display: 'flex', alignItems: 'center', color: 'inherit' }}>
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
            style={{ borderTop: `1px solid ${isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)'}`, background: isDark ? '#0A0E1A' : '#fff', overflow: 'hidden' }}>
            <div style={{ padding: '12px 16px', display: 'flex', flexDirection: 'column', gap: 4 }}>
              {NAV_LINKS.map(link => (
                <Link key={link.path} to={isAuthenticated ? link.path : '/login'} onClick={() => setMobileOpen(false)}
                  style={{ padding: '10px 12px', borderRadius: 8, fontSize: 14, fontWeight: 500, textDecoration: 'none', color: isDark ? '#9CA3AF' : '#4B5563' }}>
                  {link.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

// ============================================================
// Footer
// ============================================================
function Footer() {
  const { isDark } = useThemeStore();
  return (
    <footer style={{ borderTop: `1px solid ${isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)'}`, background: isDark ? 'rgba(10,14,26,0.8)' : 'rgba(255,255,255,0.8)', marginTop: 'auto' }}>
      <div className="max-w-7xl mx-auto px-6" style={{ paddingTop: 48, paddingBottom: 48 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(160px,1fr))', gap: 32 }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
              <div style={{ width: 32, height: 32, borderRadius: 8, background: 'linear-gradient(135deg,#00F0FF,#00FF88)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Shield size={16} style={{ color: '#0A0E1A' }} />
              </div>
              <span style={{ fontWeight: 800, fontSize: 16, background: 'linear-gradient(135deg,#00F0FF,#00FF88)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Nexora Learn</span>
            </div>
            <p style={{ fontSize: 13, color: '#6B7280', lineHeight: 1.7 }}>Turn screen time into skill time. Master cybersecurity and programming for free with curated resources, roadmaps, and AI mentorship.</p>
          </div>
          {[
            { title: 'Platform', links: [['Learning', '/learning'], ['Roadmaps', '/roadmaps'], ['Labs', '/labs'], ['AI Mentor', '/chatbot'], ['Community', '/community']] },
            { title: 'Resources', links: [['TryHackMe', '#'], ['HackTheBox', '#'], ['PortSwigger', '#'], ['OWASP', '#'], ['MITRE ATT&CK', '#']] },
            { title: 'Connect', links: [['Discord', '#'], ['Twitter', '#'], ['GitHub', '#'], ['LinkedIn', '#'], ['YouTube', '#']] },
          ].map(col => (
            <div key={col.title}>
              <p style={{ fontWeight: 600, fontSize: 14, marginBottom: 12 }}>{col.title}</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {col.links.map(([label, href]) => (
                  <Link key={label} to={href} style={{ fontSize: 13, color: '#6B7280', textDecoration: 'none', transition: 'color 0.2s' }}
                    onMouseEnter={e => (e.target as HTMLElement).style.color = '#00F0FF'}
                    onMouseLeave={e => (e.target as HTMLElement).style.color = '#6B7280'}>
                    {label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 40, paddingTop: 24, borderTop: `1px solid ${isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)'}`, display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
          <p style={{ fontSize: 13, color: '#6B7280' }}>© 2026 Nexora Learn. All rights reserved. Turn Screen Time Into Skill Time. Built with ❤️ for the learning community.</p>
          <div style={{ display: 'flex', gap: 16 }}>
            {['Privacy', 'Terms', 'Contact'].map(l => (
              <a key={l} href="#" style={{ fontSize: 13, color: '#6B7280', textDecoration: 'none' }}>{l}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

// ============================================================
// HOME PAGE
// ============================================================
function HomePage() {
  const { isAuthenticated } = useAuthStore();
  const navigate = useNavigate();

  const features = [
    { icon: GraduationCap, title: '30+ Learning Modules', desc: 'From networking basics to advanced pentesting', color: '#3B82F6' },
    { icon: Map, title: '10 Career Roadmaps', desc: 'Step-by-step paths to cybersecurity careers', color: '#10B981' },
    { icon: FlaskConical, title: '20+ Free Labs', desc: 'Practice on TryHackMe, HTB, PortSwigger', color: '#8B5CF6' },
    { icon: Bot, title: 'AI Mentor', desc: 'Get instant answers to cybersecurity questions', color: '#EC4899' },
    { icon: Trophy, title: 'Gamified Learning', desc: 'Earn XP, badges, and climb the leaderboard', color: '#F59E0B' },
    { icon: Briefcase, title: 'Job Preparation', desc: 'Resume builder, mock interviews, job tracker', color: '#EF4444' },
  ];

  const domains = [
    { name: 'SOC Analyst', icon: Shield, color: '#10B981' },
    { name: 'Penetration Testing', icon: Target, color: '#EF4444' },
    { name: 'Cloud Security', icon: Cloud, color: '#8B5CF6' },
    { name: 'Malware Analysis', icon: Bug, color: '#EC4899' },
    { name: 'Web Security', icon: Globe, color: '#3B82F6' },
    { name: 'Digital Forensics', icon: Search, color: '#F59E0B' },
    { name: 'Threat Hunting', icon: Crosshair, color: '#0D9488' },
    { name: 'DevSecOps', icon: GitBranch, color: '#14B8A6' },
  ];

  const testimonials = [
    { name: 'Alex Chen', role: 'SOC Analyst at CrowdStrike', text: 'Nexora Learn helped me transition from IT support to a SOC Analyst role in just 6 months. The structured roadmaps are incredible.', avatar: '🧑‍💻' },
    { name: 'Sarah Johnson', role: 'Pentester at NCC Group', text: 'The curated resources saved me hundreds of hours. I passed my OSCP using the Pentester roadmap and free labs.', avatar: '👩‍💻' },
    { name: 'Raj Patel', role: 'Cloud Security Engineer', text: 'The AI mentor is like having a personal tutor 24/7. It explained complex cloud security concepts in ways I could actually understand.', avatar: '🧑‍🔬' },
  ];

  return (
    <div>
      {/* HERO */}
      <section style={{ position: 'relative', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#0A0E1A', overflow: 'hidden' }}>
        <MatrixRain />
        <div style={{ position: 'relative', zIndex: 2, textAlign: 'center', padding: '80px 24px 40px', maxWidth: 800, margin: '0 auto', width: '100%' }}>
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '8px 20px', borderRadius: 100, background: 'linear-gradient(135deg, rgba(0,240,255,0.15), rgba(0,255,136,0.15))', border: '1px solid rgba(0,240,255,0.3)', marginBottom: 24, boxShadow: '0 0 15px rgba(0,240,255,0.1)' }}>
              <Sparkles size={16} style={{ color: '#00FF88' }} />
              <span style={{ fontSize: 14, color: '#fff', fontWeight: 600, letterSpacing: '0.5px' }}>Turn Screen Time Into Skill Time</span>
            </div>
            <h1 style={{ fontSize: 'clamp(2.5rem,6vw,4.5rem)', fontWeight: 900, color: '#fff', lineHeight: 1.15, marginBottom: 24 }}>
              Master <span style={{ background: 'linear-gradient(135deg,#00F0FF,#00FF88)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Cyber & Coding</span><br />Become Job-Ready
            </h1>
            <p style={{ fontSize: 18, color: '#9CA3AF', maxWidth: 560, margin: '0 auto 36px', lineHeight: 1.7 }}>
              Welcome to <strong>Nexora Learn</strong> — the ultimate free ecosystem. Follow structured roadmaps, practice in real labs, get AI mentorship, and turn screen time into valuable career skills.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'center' }}>
              <button onClick={() => navigate(isAuthenticated ? '/dashboard' : '/signup')} className="btn-primary" style={{ fontSize: 16, padding: '14px 32px' }}>
                <Zap size={20} /> Start Learning Free <ArrowRight size={20} />
              </button>
              <button onClick={() => navigate('/roadmaps')} className="btn-secondary" style={{ fontSize: 16, padding: '14px 32px' }}>
                <Map size={20} /> View Roadmaps
              </button>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4 }}
            style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 24, marginTop: 64, maxWidth: 640, marginLeft: 'auto', marginRight: 'auto' }}>
            {[
              { label: 'Learners', value: PLATFORM_STATS.learners, suffix: '+' },
              { label: 'Free Modules', value: PLATFORM_STATS.modules, suffix: '+' },
              { label: 'Practice Labs', value: PLATFORM_STATS.labs, suffix: '+' },
              { label: 'Countries', value: PLATFORM_STATS.countries, suffix: '+' },
            ].map((s, i) => (
              <div key={i} style={{ textAlign: 'center' }}>
                <p style={{ fontSize: 'clamp(1.5rem,3vw,2.25rem)', fontWeight: 800, color: '#fff' }}>
                  <AnimatedCounter target={s.value} suffix={s.suffix} />
                </p>
                <p style={{ fontSize: 13, color: '#6B7280', marginTop: 4 }}>{s.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 120, background: 'linear-gradient(to top,#0A0E1A,transparent)', zIndex: 2 }} />
      </section>

      {/* FEATURES */}
      <section className="cyber-bg" style={{ padding: '80px 24px' }}>
        <div className="max-w-6xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: 56 }}>
            <h2 style={{ fontSize: 'clamp(1.75rem,4vw,2.5rem)', fontWeight: 800, marginBottom: 16 }}>
              Everything You Need to <span className="gradient-text">Succeed</span>
            </h2>
            <p style={{ color: '#6B7280', maxWidth: 480, margin: '0 auto', fontSize: 16 }}>A complete ecosystem for learning cybersecurity — completely free.</p>
          </motion.div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: 20 }}>
            {features.map((f, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                className="glass-card" style={{ padding: 24 }}>
                <div style={{ width: 48, height: 48, borderRadius: 12, background: `${f.color}18`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16, flexShrink: 0 }}>
                  <f.icon size={24} style={{ color: f.color }} />
                </div>
                <h3 style={{ fontWeight: 700, fontSize: 16, marginBottom: 8 }}>{f.title}</h3>
                <p style={{ fontSize: 14, color: '#6B7280', lineHeight: 1.6 }}>{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* DOMAINS */}
      <section style={{ padding: '80px 24px' }}>
        <div className="max-w-6xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: 56 }}>
            <h2 style={{ fontSize: 'clamp(1.75rem,4vw,2.5rem)', fontWeight: 800, marginBottom: 16 }}>
              Explore <span className="gradient-text-purple">Cybersecurity Domains</span>
            </h2>
            <p style={{ color: '#6B7280', maxWidth: 480, margin: '0 auto', fontSize: 16 }}>Choose your specialization from the hottest career paths.</p>
          </motion.div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(180px,1fr))', gap: 16 }}>
            {domains.map((d, i) => (
              <motion.div key={i} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}
                className="glass-card" style={{ padding: 20, textAlign: 'center', cursor: 'pointer' }} onClick={() => navigate('/learning')}>
                <div style={{ width: 56, height: 56, borderRadius: 16, background: `${d.color}18`, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px' }}>
                  <d.icon size={28} style={{ color: d.color }} />
                </div>
                <p style={{ fontSize: 13, fontWeight: 600 }}>{d.name}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="cyber-bg" style={{ padding: '80px 24px' }}>
        <div className="max-w-6xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: 56 }}>
            <h2 style={{ fontSize: 'clamp(1.75rem,4vw,2.5rem)', fontWeight: 800, marginBottom: 16 }}>
              Loved by <span className="gradient-text">Learners</span>
            </h2>
            <p style={{ color: '#6B7280', fontSize: 16 }}>Join thousands who've launched their cybersecurity careers.</p>
          </motion.div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: 20 }}>
            {testimonials.map((t, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.12 }}
                className="glass-card" style={{ padding: 24, display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', gap: 4, marginBottom: 16 }}>
                  {[1,2,3,4,5].map(s => <Star key={s} size={16} style={{ fill: '#FBBF24', color: '#FBBF24' }} />)}
                </div>
                <p style={{ fontSize: 14, lineHeight: 1.7, color: '#6B7280', flex: 1, marginBottom: 16 }}>"{t.text}"</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <span style={{ fontSize: 28 }}>{t.avatar}</span>
                  <div>
                    <p style={{ fontWeight: 600, fontSize: 14 }}>{t.name}</p>
                    <p style={{ fontSize: 12, color: '#6B7280' }}>{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '80px 24px', textAlign: 'center' }}>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="max-w-2xl mx-auto">
          <h2 style={{ fontSize: 'clamp(1.75rem,4vw,2.5rem)', fontWeight: 800, marginBottom: 16 }}>
            Ready for Your <span className="gradient-text">Cyber Journey</span>?
          </h2>
          <p style={{ color: '#6B7280', marginBottom: 32, fontSize: 16 }}>Join 25,000+ learners building their cybersecurity careers for free.</p>
          <button onClick={() => navigate(isAuthenticated ? '/dashboard' : '/signup')} className="btn-primary" style={{ fontSize: 16, padding: '14px 40px' }}>
            <Zap size={20} /> Get Started — It's Free <ArrowRight size={20} />
          </button>
        </motion.div>
      </section>
    </div>
  );
}

// ============================================================
// AUTH PAGES
// ============================================================
function AuthCard({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '80px 16px 40px' }} className="cyber-bg">
      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} className="glass-card" style={{ padding: 36, width: '100%', maxWidth: 440 }}>
        {children}
      </motion.div>
    </div>
  );
}

function InputField({ icon: Icon, type = 'text', value, onChange, placeholder, required }: { icon: React.ElementType; type?: string; value: string; onChange: (v: string) => void; placeholder: string; required?: boolean }) {
  const [showPass, setShowPass] = useState(false);
  const isPassword = type === 'password';
  return (
    <div style={{ position: 'relative' }}>
      <div style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }}>
        <Icon size={16} style={{ color: '#6B7280' }} />
      </div>
      <input
        type={isPassword && showPass ? 'text' : type}
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        required={required}
        style={{ width: '100%', paddingLeft: 42, paddingRight: isPassword ? 42 : 14, paddingTop: 12, paddingBottom: 12, borderRadius: 12, border: '1px solid rgba(0,0,0,0.1)', background: 'rgba(0,0,0,0.04)', fontSize: 14, outline: 'none', transition: 'border-color 0.2s' }}
        onFocus={e => (e.target as HTMLElement).style.borderColor = '#00F0FF'}
        onBlur={e => (e.target as HTMLElement).style.borderColor = 'rgba(0,0,0,0.1)'}
      />
      {isPassword && (
        <button type="button" onClick={() => setShowPass(!showPass)} style={{ position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: '#6B7280' }}>
          {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
        </button>
      )}
    </div>
  );
}

function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login, isAuthenticated } = useAuthStore();
  const navigate = useNavigate();
  if (isAuthenticated) return <Navigate to="/dashboard" />;

  return (
    <AuthCard>
      <div style={{ textAlign: 'center', marginBottom: 28 }}>
        <div style={{ width: 56, height: 56, borderRadius: 16, background: 'linear-gradient(135deg,#00F0FF,#00FF88)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
          <Shield size={28} style={{ color: '#0A0E1A' }} />
        </div>
        <h1 style={{ fontSize: 24, fontWeight: 800, marginBottom: 6 }}>Welcome Back</h1>
        <p style={{ fontSize: 14, color: '#6B7280' }}>Continue your cybersecurity journey</p>
      </div>
      {error && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 14px', borderRadius: 10, background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)', color: '#EF4444', fontSize: 13, marginBottom: 16 }}>
          <AlertTriangle size={14} /> {error}
        </div>
      )}
      <form onSubmit={e => { e.preventDefault(); if (!login(email, password)) setError('Invalid email or password.'); else navigate('/dashboard'); }} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div>
          <label style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 6 }}>Email</label>
          <InputField icon={Mail} type="email" value={email} onChange={setEmail} placeholder="you@example.com" required />
        </div>
        <div>
          <label style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 6 }}>Password</label>
          <InputField icon={Lock} type="password" value={password} onChange={setPassword} placeholder="••••••••" required />
        </div>
        <button type="submit" className="btn-primary" style={{ width: '100%', padding: '13px', fontSize: 15, marginTop: 4 }}>Sign In</button>
      </form>
      <p style={{ textAlign: 'center', fontSize: 13, color: '#6B7280', marginTop: 20 }}>
        Don't have an account? <Link to="/signup" style={{ color: '#00F0FF', fontWeight: 600 }}>Sign up free</Link>
      </p>
    </AuthCard>
  );
}

function SignupPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { signup, isAuthenticated } = useAuthStore();
  const navigate = useNavigate();
  if (isAuthenticated) return <Navigate to="/dashboard" />;

  return (
    <AuthCard>
      <div style={{ textAlign: 'center', marginBottom: 28 }}>
        <div style={{ width: 56, height: 56, borderRadius: 16, background: 'linear-gradient(135deg,#00F0FF,#00FF88)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
          <Shield size={28} style={{ color: '#0A0E1A' }} />
        </div>
        <h1 style={{ fontSize: 24, fontWeight: 800, marginBottom: 6 }}>Create Account</h1>
        <p style={{ fontSize: 14, color: '#6B7280' }}>Start your free cybersecurity learning journey</p>
      </div>
      {error && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 14px', borderRadius: 10, background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)', color: '#EF4444', fontSize: 13, marginBottom: 16 }}>
          <AlertTriangle size={14} /> {error}
        </div>
      )}
      <form onSubmit={e => { e.preventDefault(); if (password.length < 6) { setError('Password must be at least 6 characters'); return; } if (!signup(name, email, password)) setError('Email already exists'); else navigate('/dashboard'); }} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div>
          <label style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 6 }}>Full Name</label>
          <InputField icon={User} value={name} onChange={setName} placeholder="John Doe" required />
        </div>
        <div>
          <label style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 6 }}>Email</label>
          <InputField icon={Mail} type="email" value={email} onChange={setEmail} placeholder="you@example.com" required />
        </div>
        <div>
          <label style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 6 }}>Password</label>
          <InputField icon={Lock} type="password" value={password} onChange={setPassword} placeholder="Min 6 characters" required />
        </div>
        <button type="submit" className="btn-primary" style={{ width: '100%', padding: '13px', fontSize: 15, marginTop: 4 }}>Create Account</button>
      </form>
      <p style={{ textAlign: 'center', fontSize: 13, color: '#6B7280', marginTop: 20 }}>
        Already have an account? <Link to="/login" style={{ color: '#00F0FF', fontWeight: 600 }}>Sign in</Link>
      </p>
    </AuthCard>
  );
}

// ============================================================
// DASHBOARD
// ============================================================
function DashboardPage() {
  const { user } = useAuthStore();
  const { completedLessons, completedModules, streakHistory } = useProgressStore();
  if (!user) return <Navigate to="/login" />;

  const level = getLevelFromXP(user.xp);
  const xpProgress = getXPProgress(user.xp);
  const nextLevel = getNextLevel(user.xp);
  const totalLessons = modules.reduce((a, m) => a + m.lessons.length, 0);

  const stats = [
    { label: 'Total XP', value: user.xp.toLocaleString(), icon: Zap, color: '#00F0FF' },
    { label: 'Day Streak', value: `${user.streak}`, icon: Flame, color: '#F59E0B' },
    { label: 'Lessons Done', value: `${completedLessons.length}/${totalLessons}`, icon: BookOpen, color: '#10B981' },
    { label: 'Modules Done', value: `${completedModules.length}/${modules.length}`, icon: CheckCircle2, color: '#8B5CF6' },
  ];

  const recentModules = modules.filter(m => completedLessons.some(l => l.startsWith(m.id))).slice(0, 4);
  const suggestedModules = modules.filter(m => !completedModules.includes(m.id) && !completedLessons.some(l => l.startsWith(m.id))).slice(0, 3);

  return (
    <div className="cyber-bg" style={{ minHeight: '100vh', paddingTop: 80, paddingBottom: 40 }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">

        {/* Welcome */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ marginBottom: 28 }}>
          <h1 style={{ fontSize: 28, fontWeight: 800, marginBottom: 6 }}>Welcome back, <span className="gradient-text">{user.name.split(' ')[0]}</span> 👋</h1>
          <p style={{ color: '#6B7280', fontSize: 15 }}>Continue your cybersecurity journey. Keep the streak going!</p>
        </motion.div>

        {/* Level Card */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-card" style={{ padding: 24, marginBottom: 24 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 20 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <div style={{ width: 64, height: 64, borderRadius: 16, background: 'linear-gradient(135deg,#00F0FF,#00FF88)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26, fontWeight: 900, color: '#0A0E1A', flexShrink: 0 }}>
                {level.level}
              </div>
              <div>
                <p style={{ fontSize: 18, fontWeight: 700, color: level.color }}>{level.title}</p>
                <p style={{ fontSize: 13, color: '#6B7280' }}>{user.xp} XP · Level {level.level}</p>
              </div>
            </div>
            {nextLevel && (
              <div style={{ minWidth: 220, flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 6 }}>
                  <span style={{ color: '#6B7280' }}>Next: {nextLevel.title}</span>
                  <span style={{ color: '#00F0FF', fontWeight: 600 }}>{xpProgress}%</span>
                </div>
                <div className="progress-bar"><div className="progress-bar-fill" style={{ width: `${xpProgress}%` }} /></div>
                <p style={{ fontSize: 11, color: '#6B7280', marginTop: 4 }}>{nextLevel.minXP - user.xp} XP to next level</p>
              </div>
            )}
          </div>
        </motion.div>

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(160px,1fr))', gap: 16, marginBottom: 32 }}>
          {stats.map((s, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 + i * 0.05 }}
              className="glass-card stat-card" style={{ padding: 20 }}>
              <div style={{ width: 40, height: 40, borderRadius: 10, background: `${s.color}18`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 12 }}>
                <s.icon size={20} style={{ color: s.color }} />
              </div>
              <p style={{ fontSize: 22, fontWeight: 800, marginBottom: 4 }}>{s.value}</p>
              <p style={{ fontSize: 12, color: '#6B7280' }}>{s.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Main + Sidebar */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 24 }} className="lg:grid-cols-[1fr_300px]">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>

            {/* Continue Learning */}
            {recentModules.length > 0 && (
              <div>
                <h2 style={{ fontSize: 17, fontWeight: 700, marginBottom: 14, display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Play size={18} style={{ color: '#00F0FF' }} /> Continue Learning
                </h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {recentModules.map(m => {
                    const progress = Math.round((completedLessons.filter(l => l.startsWith(m.id)).length / m.lessons.length) * 100);
                    const ModIcon = getIcon(m.icon);
                    return (
                      <Link key={m.id} to={`/learning/${m.slug}`} className="glass-card" style={{ padding: 16, display: 'flex', alignItems: 'center', gap: 14, textDecoration: 'none', color: 'inherit' }}>
                        <div style={{ width: 44, height: 44, borderRadius: 12, background: `${m.color}18`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                          <ModIcon size={22} style={{ color: m.color }} />
                        </div>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <p style={{ fontWeight: 600, fontSize: 14, marginBottom: 6, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{m.title}</p>
                          <div className="progress-bar"><div className="progress-bar-fill" style={{ width: `${progress}%` }} /></div>
                        </div>
                        <span style={{ fontSize: 14, fontWeight: 700, color: '#00F0FF', flexShrink: 0 }}>{progress}%</span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Recommended */}
            <div>
              <h2 style={{ fontSize: 17, fontWeight: 700, marginBottom: 14, display: 'flex', alignItems: 'center', gap: 8 }}>
                <Sparkles size={18} style={{ color: '#8B5CF6' }} /> Recommended For You
              </h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: 14 }}>
                {(suggestedModules.length ? suggestedModules : modules.slice(0, 3)).map(m => {
                  const ModIcon = getIcon(m.icon);
                  return (
                    <Link key={m.id} to={`/learning/${m.slug}`} className="glass-card" style={{ padding: 20, textDecoration: 'none', color: 'inherit', display: 'flex', flexDirection: 'column' }}>
                      <div style={{ width: 44, height: 44, borderRadius: 12, background: `${m.color}18`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 12 }}>
                        <ModIcon size={22} style={{ color: m.color }} />
                      </div>
                      <h3 style={{ fontWeight: 700, fontSize: 14, marginBottom: 6 }}>{m.title}</h3>
                      <p style={{ fontSize: 12, color: '#6B7280', flex: 1, marginBottom: 12 }} className="line-clamp-2">{m.description}</p>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                        <DiffBadge difficulty={m.difficulty} />
                        <span style={{ fontSize: 12, color: '#6B7280' }}>{m.estimatedHours}h</span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* Streak */}
            <div>
              <h2 style={{ fontSize: 17, fontWeight: 700, marginBottom: 14, display: 'flex', alignItems: 'center', gap: 8 }}>
                <Flame size={18} style={{ color: '#F59E0B' }} /> Activity Streak
              </h2>
              <div className="glass-card" style={{ padding: 20 }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 3 }}>
                  {Array.from({ length: 84 }, (_, i) => {
                    const date = new Date(Date.now() - (83 - i) * 86400000).toISOString().split('T')[0];
                    const activity = streakHistory.find(s => s.date === date);
                    const intensity = activity ? Math.min(activity.lessonsCompleted / 5, 1) : 0;
                    return <div key={i} className="streak-cell" title={`${date}: ${activity?.lessonsCompleted || 0} lessons`} style={{ background: intensity > 0 ? `rgba(0,240,255,${0.2 + intensity * 0.8})` : 'rgba(128,128,128,0.12)' }} />;
                  })}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 10, fontSize: 12, color: '#6B7280' }}>
                  <span>Less</span>
                  {[0.1, 0.3, 0.5, 0.8, 1].map(v => <div key={v} style={{ width: 12, height: 12, borderRadius: 3, background: `rgba(0,240,255,${0.2 + v * 0.8})` }} />)}
                  <span>More</span>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div className="glass-card" style={{ padding: 20 }}>
              <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
                <Award size={16} style={{ color: '#FBBF24' }} /> Badges Earned
              </h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 10 }}>
                {badges.filter(b => user.badges.includes(b.id)).map(b => (
                  <div key={b.id} title={b.name} style={{ textAlign: 'center', cursor: 'pointer' }}>
                    <div style={{ fontSize: 24, marginBottom: 4 }}>{b.icon}</div>
                    <p style={{ fontSize: 10, color: '#6B7280', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{b.name}</p>
                  </div>
                ))}
                {user.badges.length === 0 && <p style={{ fontSize: 12, color: '#6B7280', gridColumn: '1/-1', textAlign: 'center', padding: '12px 0' }}>Complete lessons to earn badges!</p>}
              </div>
            </div>

            <div className="glass-card" style={{ padding: 20 }}>
              <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 14 }}>Quick Actions</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                {[
                  { label: 'AI Mentor', icon: Bot, path: '/chatbot', color: '#EC4899' },
                  { label: 'Practice Labs', icon: FlaskConical, path: '/labs', color: '#8B5CF6' },
                  { label: 'Career Roadmaps', icon: Map, path: '/roadmaps', color: '#10B981' },
                  { label: 'Job Preparation', icon: Briefcase, path: '/jobs', color: '#F59E0B' },
                ].map(item => (
                  <Link key={item.path} to={item.path} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px', borderRadius: 10, textDecoration: 'none', color: 'inherit', transition: 'background 0.2s' }}
                    onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = 'rgba(0,0,0,0.04)'}
                    onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = 'transparent'}>
                    <item.icon size={18} style={{ color: item.color, flexShrink: 0 }} />
                    <span style={{ fontSize: 14, fontWeight: 500, flex: 1 }}>{item.label}</span>
                    <ChevronRight size={16} style={{ color: '#6B7280' }} />
                  </Link>
                ))}
              </div>
            </div>

            <div className="glass-card" style={{ padding: 20, textAlign: 'center' }}>
              <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
                <TrendingUp size={16} style={{ color: '#00F0FF' }} /> Your Rank
              </h3>
              <p style={{ fontSize: 40, fontWeight: 900, background: 'linear-gradient(135deg,#00F0FF,#00FF88)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: 6 }}>#1</p>
              <p style={{ fontSize: 12, color: '#6B7280' }}>You're the top learner! Keep going! 🚀</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// LEARNING PAGE
// ============================================================
function LearningPage() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [difficulty, setDifficulty] = useState('all');
  const { completedLessons, completedModules } = useProgressStore();
  const { isDark } = useThemeStore();

  const filtered = modules.filter(m => {
    if (search && !m.title.toLowerCase().includes(search.toLowerCase()) && !m.tags.some(t => t.toLowerCase().includes(search.toLowerCase()))) return false;
    if (category !== 'all' && m.category !== category) return false;
    if (difficulty !== 'all' && m.difficulty !== difficulty) return false;
    return true;
  });

  const selectStyle = { padding: '10px 36px 10px 14px', borderRadius: 12, border: `1px solid ${isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'}`, background: isDark ? 'rgba(255,255,255,0.05)' : '#fff', fontSize: 14, outline: 'none', cursor: 'pointer', color: 'inherit', appearance: 'none' as const, WebkitAppearance: 'none' as const, backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%236b7280' d='M2 4l4 4 4-4'/%3E%3C/svg%3E\")", backgroundRepeat: 'no-repeat', backgroundPosition: 'right 12px center' };

  return (
    <div className="cyber-bg" style={{ minHeight: '100vh', paddingTop: 80, paddingBottom: 40 }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ marginBottom: 28 }}>
          <h1 style={{ fontSize: 28, fontWeight: 800, marginBottom: 6 }}>Learning <span className="gradient-text">Modules</span></h1>
          <p style={{ color: '#6B7280', fontSize: 15 }}>Explore 24+ cybersecurity domains with curated free resources.</p>
        </motion.div>

        {/* Filters */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginBottom: 28 }}>
          <div style={{ position: 'relative', flex: '1 1 220px', maxWidth: 380 }}>
            <Search size={16} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: '#6B7280', pointerEvents: 'none' }} />
            <input type="text" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search modules..."
              style={{ width: '100%', paddingLeft: 42, paddingRight: 14, paddingTop: 10, paddingBottom: 10, borderRadius: 12, border: `1px solid ${isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'}`, background: isDark ? 'rgba(255,255,255,0.05)' : '#fff', fontSize: 14, outline: 'none', color: 'inherit' }} />
          </div>
          <select value={category} onChange={e => setCategory(e.target.value)} style={selectStyle}>
            <option value="all">All Categories</option>
            {Object.entries(MODULE_CATEGORIES).map(([key, val]) => <option key={key} value={key}>{val.label}</option>)}
          </select>
          <select value={difficulty} onChange={e => setDifficulty(e.target.value)} style={selectStyle}>
            <option value="all">All Levels</option>
            <option value="beginner">Beginner</option>
            <option value="intermediate">Intermediate</option>
            <option value="advanced">Advanced</option>
          </select>
        </div>

        {/* Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(280px,1fr))', gap: 20 }}>
          {filtered.map((m, i) => {
            const ModIcon = getIcon(m.icon);
            const progress = m.lessons.length > 0 ? Math.round((completedLessons.filter(l => l.startsWith(m.id)).length / m.lessons.length) * 100) : 0;
            const isCompleted = completedModules.includes(m.id);
            return (
              <motion.div key={m.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: Math.min(i * 0.04, 0.4) }}>
                <Link to={`/learning/${m.slug}`} className="glass-card" style={{ padding: 24, display: 'flex', flexDirection: 'column', height: '100%', textDecoration: 'none', color: 'inherit' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
                    <div style={{ width: 48, height: 48, borderRadius: 12, background: `${m.color}18`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <ModIcon size={24} style={{ color: m.color }} />
                    </div>
                    {isCompleted && <CheckCircle2 size={22} style={{ color: '#10B981' }} />}
                  </div>
                  <h3 style={{ fontWeight: 700, fontSize: 15, marginBottom: 8 }}>{m.title}</h3>
                  <p style={{ fontSize: 13, color: '#6B7280', flex: 1, marginBottom: 14, lineHeight: 1.6 }} className="line-clamp-2">{m.description}</p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: progress > 0 ? 12 : 0 }}>
                    <DiffBadge difficulty={m.difficulty} />
                    <span style={{ fontSize: 12, color: '#6B7280', display: 'flex', alignItems: 'center', gap: 4 }}><Clock size={12} />{m.estimatedHours}h</span>
                    <span style={{ fontSize: 12, color: '#6B7280', display: 'flex', alignItems: 'center', gap: 4 }}><BookOpen size={12} />{m.lessons.length} lessons</span>
                  </div>
                  {progress > 0 && (
                    <>
                      <div className="progress-bar"><div className="progress-bar-fill" style={{ width: `${progress}%` }} /></div>
                      <p style={{ fontSize: 11, color: '#6B7280', marginTop: 4 }}>{progress}% complete</p>
                    </>
                  )}
                </Link>
              </motion.div>
            );
          })}
        </div>
        {filtered.length === 0 && (
          <div style={{ textAlign: 'center', padding: '60px 24px' }}>
            <Search size={48} style={{ color: '#D1D5DB', margin: '0 auto 16px' }} />
            <p style={{ color: '#6B7280' }}>No modules found. Try adjusting your filters.</p>
          </div>
        )}
      </div>
    </div>
  );
}

// ============================================================
// MODULE DETAIL PAGE
// ============================================================
function ModulePage() {
  const { slug } = useParams();
  const { isDark } = useThemeStore();
  const mod = modules.find(m => m.slug === slug);
  const { completedLessons, completeLesson } = useProgressStore();
  const [activeTab, setActiveTab] = useState<'lessons' | 'resources' | 'quiz'>('lessons');
  const [activeLesson, setActiveLesson] = useState<string | null>(null);
  const [quizState, setQuizState] = useState({ started: false, current: 0, answers: [] as number[], showResult: false });

  if (!mod) return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 16, paddingTop: 80 }}>
      <h1 style={{ fontSize: 24, fontWeight: 700 }}>Module Not Found</h1>
      <Link to="/learning" className="btn-primary">← Back to Learning</Link>
    </div>
  );

  const ModIcon = getIcon(mod.icon);
  const progress = mod.lessons.length > 0 ? Math.round((completedLessons.filter(l => l.startsWith(mod.id)).length / mod.lessons.length) * 100) : 0;
  const quiz = quizzes.find(q => q.moduleId === mod.id);
  const currentLesson = mod.lessons.find(l => l.id === activeLesson);
  const tabs: ('lessons' | 'resources' | 'quiz')[] = ['lessons', 'resources', ...(quiz ? ['quiz' as const] : [])];

  const [lessonDoubt, setLessonDoubt] = useState('');
  const [lessonChat, setLessonChat] = useState<{ id: string; role: 'user' | 'assistant'; content: string }[]>([]);
  const [lessonChatLoading, setLessonChatLoading] = useState(false);

  useEffect(() => {
    setLessonDoubt('');
    setLessonChat([]);
    setLessonChatLoading(false);
  }, [activeLesson]);

  const handleAskLessonDoubt = () => {
    if (!lessonDoubt.trim() || lessonChatLoading || !currentLesson) return;
    const query = lessonDoubt.trim();
    const queryId = Math.random().toString();
    setLessonChat(prev => [...prev, { id: queryId, role: 'user', content: query }]);
    setLessonDoubt('');
    setLessonChatLoading(true);
    setTimeout(() => {
      let reply = '';
      const lowerQuery = query.toLowerCase();
      if (lowerQuery.includes('explain') || lowerQuery.includes('what is') || lowerQuery.includes('how does')) {
        reply = `Here is a detailed explanation of the core concept in **${currentLesson.title}**:\n\n` +
          `This topic covers the fundamental principles of security operations and technical logic. ` +
          `Specifically, in the context of this lesson: "${currentLesson.description}".\n\n` +
          `Key points to keep in mind:\n` +
          `- **Design Intent**: Ensure validation happens at secure borders.\n` +
          `- **Execution Check**: Verify inputs against a whitelist rather than blacklists.\n` +
          `- **Best Practice**: Always log exceptions but avoid exposing raw debug stack traces to users.\n\n` +
          `Would you like me to walk you through a practical scenario or sample code regarding this?`;
      } else if (lowerQuery.includes('code') || lowerQuery.includes('example') || lowerQuery.includes('program') || lowerQuery.includes('write')) {
        reply = `Sure! Here is a secure programming/implementation example relevant to **${currentLesson.title}**:\n\n` +
          `\`\`\`javascript\n` +
          `// Example demonstration pattern\n` +
          `function secureProcess(inputData) {\n` +
          `  // 1. Strict input validation\n` +
          `  if (!inputData || typeof inputData !== 'string') {\n` +
          `    throw new Error("Invalid Input Type");\n` +
          `  }\n` +
          `  \n` +
          `  // 2. Perform safe operations\n` +
          `  const cleanData = inputData.replace(/[^a-zA-Z0-9]/g, '');\n` +
          `  return cleanData;\n` +
          `}\n` +
          `\`\`\`\n\n` +
          `Notice how we explicitly sanitize the parameters. If you are using C/C++, Java, or Python, we always recommend utilizing language-specific frameworks (like PreparedStatements in Java, or safe subprocess calls in Python) to achieve this.`;
      } else {
        reply = `That's a great question about **${currentLesson.title}**!\n\n` +
          `To resolve this doubt:\n` +
          `1. Recall that **${currentLesson.title}** focuses on: *${currentLesson.description}*.\n` +
          `2. In security engineering, we deal with this by applying the **Principle of Least Privilege** and validating data flow.\n` +
          `3. Make sure to review the external resources linked in this module for step-by-step labs.\n\n` +
          `If you are writing code or configuring a lab, feel free to paste your code/error message here so I can help you debug it directly!`;
      }
      setLessonChat(prev => [...prev, { id: Math.random().toString(), role: 'assistant', content: reply }]);
      setLessonChatLoading(false);
    }, 1000 + Math.random() * 800);
  };

  return (
    <div className="cyber-bg" style={{ minHeight: '100vh', paddingTop: 80, paddingBottom: 40 }}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card" style={{ padding: 28, marginBottom: 24 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 20, alignItems: 'flex-start' }}>
            <div style={{ width: 64, height: 64, borderRadius: 18, background: `${mod.color}18`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <ModIcon size={32} style={{ color: mod.color }} />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8, flexWrap: 'wrap' }}>
                <DiffBadge difficulty={mod.difficulty} />
                <span style={{ fontSize: 12, color: '#6B7280' }}>{mod.category}</span>
              </div>
              <h1 style={{ fontSize: 'clamp(1.25rem,3vw,1.75rem)', fontWeight: 800, marginBottom: 8 }}>{mod.title}</h1>
              <p style={{ fontSize: 14, color: '#6B7280', marginBottom: 16, lineHeight: 1.6 }}>{mod.description}</p>
              <div style={{ display: 'flex', gap: 20, fontSize: 13, color: '#6B7280', flexWrap: 'wrap' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Clock size={14} />{mod.estimatedHours} hours</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><BookOpen size={14} />{mod.lessons.length} lessons</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><ExternalLink size={14} />{mod.resources.length} resources</span>
              </div>
              <div style={{ marginTop: 16 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 6 }}>
                  <span style={{ color: '#6B7280' }}>Progress</span>
                  <span style={{ color: '#00F0FF', fontWeight: 700 }}>{progress}%</span>
                </div>
                <div className="progress-bar"><div className="progress-bar-fill" style={{ width: `${progress}%` }} /></div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Tabs */}
        <div style={{ display: 'flex', borderBottom: '2px solid rgba(0,0,0,0.06)', marginBottom: 20, gap: 0 }}>
          {tabs.map(tab => (
            <button key={tab} onClick={() => { setActiveTab(tab); setActiveLesson(null); }}
              style={{ padding: '12px 20px', border: 'none', background: 'transparent', fontSize: 14, fontWeight: 600, cursor: 'pointer', textTransform: 'capitalize', color: activeTab === tab ? '#00F0FF' : '#6B7280', borderBottom: activeTab === tab ? '2px solid #00F0FF' : '2px solid transparent', marginBottom: -2, transition: 'all 0.2s' }}>
              {tab}
            </button>
          ))}
        </div>

        {/* Lessons List */}
        {activeTab === 'lessons' && !activeLesson && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {mod.lessons.map((lesson, i) => {
              const done = completedLessons.includes(lesson.id);
              return (
                <motion.button key={lesson.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.04 }}
                  onClick={() => setActiveLesson(lesson.id)}
                  className="glass-card"
                  style={{ width: '100%', display: 'flex', alignItems: 'center', gap: 14, padding: 16, border: 'none', cursor: 'pointer', textAlign: 'left', color: 'inherit', background: undefined }}>
                  <div style={{ width: 40, height: 40, borderRadius: 10, background: done ? 'rgba(16,185,129,0.12)' : 'rgba(0,0,0,0.06)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    {done ? <CheckCircle2 size={20} style={{ color: '#10B981' }} /> : <span style={{ fontSize: 13, fontWeight: 700, color: '#6B7280' }}>{i + 1}</span>}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ fontWeight: 600, fontSize: 14, marginBottom: 2 }}>{lesson.title}</p>
                    <p style={{ fontSize: 12, color: '#6B7280', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{lesson.description}</p>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
                    <span style={{ fontSize: 12, color: '#6B7280' }}>{lesson.duration} min</span>
                    <ChevronRight size={16} style={{ color: '#6B7280' }} />
                  </div>
                </motion.button>
              );
            })}
          </div>
        )}

        {/* Active Lesson */}
        {activeTab === 'lessons' && currentLesson && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass-card" style={{ padding: 28 }}>
            <button onClick={() => setActiveLesson(null)} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: '#00F0FF', background: 'none', border: 'none', cursor: 'pointer', marginBottom: 20, padding: 0 }}>
              <ChevronRight size={16} style={{ transform: 'rotate(180deg)' }} /> Back to lessons
            </button>
            <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 20 }}>{currentLesson.title}</h2>
            {currentLesson.videoUrl && (
              <div style={{ borderRadius: 12, overflow: 'hidden', aspectRatio: '16/9', background: '#000', marginBottom: 24 }}>
                <iframe src={currentLesson.videoUrl} style={{ width: '100%', height: '100%', border: 'none' }} allowFullScreen title={currentLesson.title} />
              </div>
            )}
            <p style={{ fontSize: 15, lineHeight: 1.8, color: '#6B7280', marginBottom: 24 }}>{currentLesson.content}</p>
            {completedLessons.includes(currentLesson.id) ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#10B981', fontWeight: 600 }}>
                <CheckCircle2 size={20} /> Completed
              </div>
            ) : (
              <button onClick={() => completeLesson(currentLesson.id)} className="btn-primary" style={{ fontSize: 14 }}>
                <CheckCircle2 size={16} /> Mark as Complete (+50 XP)
              </button>
            )}

            {/* Doubt Solver Section */}
            <div className="glass-card" style={{ marginTop: 32, padding: 24, border: '1px solid rgba(0,240,255,0.15)', background: isDark ? 'rgba(0,240,255,0.02)' : 'rgba(0,240,255,0.01)', borderRadius: 12 }}>
              <h4 style={{ fontSize: 16, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
                <Bot size={20} style={{ color: '#00F0FF' }} /> AI Doubt Solver
              </h4>
              <p style={{ fontSize: 13, color: '#6B7280', marginBottom: 20 }}>
                Stuck or confused? Ask our context-aware AI Mentor about <strong>{currentLesson.title}</strong>:
              </p>
              
              <div style={{ display: 'flex', gap: 10 }}>
                <input 
                  type="text" 
                  value={lessonDoubt} 
                  onChange={e => setLessonDoubt(e.target.value)} 
                  onKeyDown={e => e.key === 'Enter' && handleAskLessonDoubt()}
                  placeholder="Ask about pointers, syntax, exceptions..."
                  style={{ flex: 1, padding: '12px 16px', borderRadius: 12, border: `1px solid ${isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'}`, background: isDark ? 'rgba(255,255,255,0.05)' : '#fff', fontSize: 13, outline: 'none', color: 'inherit' }} 
                />
                <button 
                  onClick={handleAskLessonDoubt} 
                  disabled={!lessonDoubt.trim() || lessonChatLoading} 
                  className="btn-primary" 
                  style={{ padding: '12px 18px', fontSize: 13 }}
                >
                  Ask Doubt
                </button>
              </div>

              {lessonChat.length > 0 && (
                <div style={{ marginTop: 24, display: 'flex', flexDirection: 'column', gap: 16, borderTop: `1px solid ${isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)'}`, paddingTop: 20 }}>
                  {lessonChat.map(msg => (
                    <div key={msg.id} style={{ display: 'flex', flexDirection: 'column', gap: 6, alignItems: msg.role === 'user' ? 'flex-end' : 'flex-start' }}>
                      <span style={{ fontSize: 11, fontWeight: 700, color: msg.role === 'user' ? '#00F0FF' : '#8B5CF6', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                        {msg.role === 'user' ? 'You' : 'AI Mentor'}
                      </span>
                      <div className={`chat-bubble ${msg.role === 'user' ? 'chat-bubble-user' : 'chat-bubble-ai'}`} style={{ maxWidth: '100%', borderRadius: 12, padding: '12px 16px', fontSize: 14 }}>
                        {msg.role === 'assistant' ? (
                          <div className="markdown-content" dangerouslySetInnerHTML={{
                            __html: msg.content
                              .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                              .replace(/### (.*?)$/gm, '<h3>$1</h3>')
                              .replace(/## (.*?)$/gm, '<h2>$1</h2>')
                              .replace(/`([^`]+)`/g, '<code>$1</code>')
                              .replace(/```(\w+)?\n([\s\S]*?)```/g, '<pre><code>$2</code></pre>')
                              .replace(/\n\n/g, '<br/><br/>')
                              .replace(/\n/g, '<br/>')
                          }} />
                        ) : (
                          <p style={{ margin: 0 }}>{msg.content}</p>
                        )}
                      </div>
                    </div>
                  ))}
                  
                  {lessonChatLoading && (
                    <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
                      <div className="chat-bubble chat-bubble-ai" style={{ display: 'flex', alignItems: 'center', gap: 4, padding: '12px 16px', borderRadius: 12 }}>
                        {[0, 150, 300].map(delay => <span key={delay} style={{ width: 6, height: 6, borderRadius: '50%', background: '#00F0FF', display: 'inline-block', animation: 'bounce 1s infinite', animationDelay: `${delay}ms` }} />)}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        )}

        {/* Resources Tab */}
        {activeTab === 'resources' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {mod.resources.map((r, i) => (
              <motion.a key={r.id} href={r.url} target="_blank" rel="noopener noreferrer" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}
                className="glass-card" style={{ padding: 16, display: 'flex', alignItems: 'center', gap: 14, textDecoration: 'none', color: 'inherit' }}>
                <div style={{ width: 40, height: 40, borderRadius: 10, background: 'rgba(0,240,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  {r.type === 'video' ? <Play size={18} style={{ color: '#00F0FF' }} /> : r.type === 'lab' || r.type === 'ctf' ? <FlaskConical size={18} style={{ color: '#8B5CF6' }} /> : <BookOpen size={18} style={{ color: '#00F0FF' }} />}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ fontWeight: 600, fontSize: 14, marginBottom: 2 }}>{r.title}</p>
                  <p style={{ fontSize: 12, color: '#6B7280' }}>{r.source} · {r.type}</p>
                </div>
                <ExternalLink size={16} style={{ color: '#6B7280', flexShrink: 0 }} />
              </motion.a>
            ))}
          </div>
        )}

        {/* Quiz Tab */}
        {activeTab === 'quiz' && quiz && (
          <div className="glass-card" style={{ padding: 28 }}>
            {!quizState.started ? (
              <div style={{ textAlign: 'center', padding: '32px 0' }}>
                <div style={{ width: 64, height: 64, borderRadius: 18, background: 'rgba(0,240,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
                  <HelpCircle size={32} style={{ color: '#00F0FF' }} />
                </div>
                <h2 style={{ fontSize: 20, fontWeight: 800, marginBottom: 8 }}>{quiz.title}</h2>
                <p style={{ fontSize: 14, color: '#6B7280', marginBottom: 24 }}>{quiz.questions.length} questions · {quiz.passingScore}% to pass</p>
                <button onClick={() => setQuizState({ started: true, current: 0, answers: [], showResult: false })} className="btn-primary">Start Quiz</button>
              </div>
            ) : quizState.showResult ? (() => {
              const score = Math.round((quizState.answers.filter((a, i) => a === quiz.questions[i].correctAnswer).length / quiz.questions.length) * 100);
              const passed = score >= quiz.passingScore;
              return (
                <div style={{ textAlign: 'center', padding: '32px 0' }}>
                  <div style={{ width: 80, height: 80, borderRadius: '50%', background: passed ? 'rgba(16,185,129,0.12)' : 'rgba(239,68,68,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
                    {passed ? <CheckCircle2 size={40} style={{ color: '#10B981' }} /> : <XCircle size={40} style={{ color: '#EF4444' }} />}
                  </div>
                  <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 8 }}>{passed ? '🎉 Congratulations!' : 'Keep Learning!'}</h2>
                  <p style={{ fontSize: 48, fontWeight: 900, background: 'linear-gradient(135deg,#00F0FF,#00FF88)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: 8 }}>{score}%</p>
                  <p style={{ fontSize: 14, color: '#6B7280', marginBottom: 24 }}>{quizState.answers.filter((a, i) => a === quiz.questions[i].correctAnswer).length}/{quiz.questions.length} correct</p>
                  <button onClick={() => setQuizState({ started: false, current: 0, answers: [], showResult: false })} className="btn-secondary">Retry Quiz</button>
                </div>
              );
            })() : (
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
                  <span style={{ fontSize: 13, color: '#6B7280' }}>Question {quizState.current + 1} of {quiz.questions.length}</span>
                  <div className="progress-bar" style={{ width: 120 }}><div className="progress-bar-fill" style={{ width: `${((quizState.current + 1) / quiz.questions.length) * 100}%` }} /></div>
                </div>
                <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 20 }}>{quiz.questions[quizState.current].question}</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {quiz.questions[quizState.current].options.map((opt, oi) => (
                    <button key={oi} className="quiz-option" onClick={() => {
                      const newAnswers = [...quizState.answers, oi];
                      if (quizState.current + 1 >= quiz.questions.length) setQuizState({ ...quizState, answers: newAnswers, showResult: true });
                      else setQuizState({ ...quizState, current: quizState.current + 1, answers: newAnswers });
                    }}>
                      <span style={{ width: 32, height: 32, borderRadius: 8, background: 'rgba(0,0,0,0.06)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 700, flexShrink: 0 }}>{String.fromCharCode(65 + oi)}</span>
                      <span style={{ fontSize: 14 }}>{opt}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

// ============================================================
// ROADMAPS PAGE
// ============================================================
function RoadmapsPage() {
  return (
    <div className="cyber-bg" style={{ minHeight: '100vh', paddingTop: 80, paddingBottom: 40 }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ marginBottom: 28 }}>
          <h1 style={{ fontSize: 28, fontWeight: 800, marginBottom: 6 }}>Career <span className="gradient-text">Roadmaps</span></h1>
          <p style={{ color: '#6B7280', fontSize: 15 }}>Choose your cybersecurity career path and follow a structured learning plan.</p>
        </motion.div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(280px,1fr))', gap: 20 }}>
          {roadmaps.map((r, i) => {
            const RIcon = getIcon(r.icon);
            return (
              <motion.div key={r.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                <Link to={`/roadmaps/${r.slug}`} className="glass-card" style={{ padding: 24, display: 'flex', flexDirection: 'column', height: '100%', textDecoration: 'none', color: 'inherit' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
                    <div style={{ width: 48, height: 48, borderRadius: 12, background: `${r.color}18`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <RIcon size={24} style={{ color: r.color }} />
                    </div>
                    <span style={{ fontSize: 11, padding: '4px 10px', borderRadius: 20, fontWeight: 600, flexShrink: 0, background: r.demandLevel === 'extreme' ? 'rgba(239,68,68,0.12)' : r.demandLevel === 'very-high' ? 'rgba(245,158,11,0.12)' : 'rgba(16,185,129,0.12)', color: r.demandLevel === 'extreme' ? '#EF4444' : r.demandLevel === 'very-high' ? '#F59E0B' : '#10B981' }}>
                      {r.demandLevel === 'extreme' ? '🔥 Extreme' : r.demandLevel === 'very-high' ? '📈 High Demand' : '✅ In Demand'}
                    </span>
                  </div>
                  <h3 style={{ fontWeight: 700, fontSize: 16, marginBottom: 8 }}>{r.title}</h3>
                  <p style={{ fontSize: 13, color: '#6B7280', flex: 1, marginBottom: 16, lineHeight: 1.6 }} className="line-clamp-2">{r.description}</p>
                  <div style={{ display: 'flex', gap: 16, fontSize: 12, color: '#6B7280', marginBottom: 12 }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Clock size={12} />{r.estimatedMonths}mo</span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><TrendingUp size={12} />{r.salaryRange}</span>
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
                    {r.certifications.slice(0, 3).map(c => (
                      <span key={c} style={{ fontSize: 10, padding: '3px 8px', borderRadius: 20, background: 'rgba(0,240,255,0.1)', color: '#00F0FF' }}>{c}</span>
                    ))}
                    {r.certifications.length > 3 && <span style={{ fontSize: 10, color: '#6B7280' }}>+{r.certifications.length - 3}</span>}
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ============================================================
// ROADMAP DETAIL PAGE
// ============================================================
function RoadmapDetailPage() {
  const { slug } = useParams();
  const roadmap = roadmaps.find(r => r.slug === slug);
  const { completedModules } = useProgressStore();
  if (!roadmap) return <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', paddingTop: 80 }}><h1 style={{ fontSize: 22, fontWeight: 700 }}>Roadmap not found</h1></div>;

  const RIcon = getIcon(roadmap.icon);
  const completedMilestones = roadmap.milestones.filter(m => m.resources.every(r => completedModules.includes(r))).length;
  const jobReadiness = roadmap.milestones.length > 0 ? Math.round((completedMilestones / roadmap.milestones.length) * 100) : 0;

  return (
    <div className="cyber-bg" style={{ minHeight: '100vh', paddingTop: 80, paddingBottom: 40 }}>
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card" style={{ padding: 28, marginBottom: 28 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 20, alignItems: 'flex-start' }}>
            <div style={{ width: 64, height: 64, borderRadius: 18, background: `${roadmap.color}18`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <RIcon size={32} style={{ color: roadmap.color }} />
            </div>
            <div style={{ flex: 1 }}>
              <h1 style={{ fontSize: 'clamp(1.25rem,3vw,1.75rem)', fontWeight: 800, marginBottom: 8 }}>{roadmap.title}</h1>
              <p style={{ fontSize: 14, color: '#6B7280', marginBottom: 20, lineHeight: 1.6 }}>{roadmap.description}</p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(100px,1fr))', gap: 16, marginBottom: 16 }}>
                {[['Duration', `${roadmap.estimatedMonths} months`], ['Salary', roadmap.salaryRange], ['Steps', `${roadmap.milestones.length}`], ['Ready', `${jobReadiness}%`]].map(([label, val]) => (
                  <div key={label}><p style={{ fontSize: 11, color: '#6B7280', marginBottom: 2 }}>{label}</p><p style={{ fontWeight: 700, fontSize: 14, color: label === 'Salary' ? '#10B981' : label === 'Ready' ? '#00F0FF' : 'inherit' }}>{val}</p></div>
                ))}
              </div>
              <div className="progress-bar"><div className="progress-bar-fill" style={{ width: `${jobReadiness}%` }} /></div>
            </div>
          </div>
          <div style={{ marginTop: 20, display: 'flex', flexWrap: 'wrap', gap: 16 }}>
            <div>
              <p style={{ fontSize: 12, color: '#6B7280', marginBottom: 8 }}>Certifications</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>{roadmap.certifications.map(c => <span key={c} style={{ fontSize: 11, padding: '4px 10px', borderRadius: 20, background: 'rgba(0,240,255,0.1)', color: '#00F0FF' }}>{c}</span>)}</div>
            </div>
            <div>
              <p style={{ fontSize: 12, color: '#6B7280', marginBottom: 8 }}>Tools</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>{roadmap.tools.map(t => <span key={t} style={{ fontSize: 11, padding: '4px 10px', borderRadius: 20, background: 'rgba(139,92,246,0.1)', color: '#8B5CF6' }}>{t}</span>)}</div>
            </div>
          </div>
        </motion.div>

        <div>
          {roadmap.milestones.map((m, i) => {
            const done = m.resources.length > 0 && m.resources.every(r => completedModules.includes(r));
            return (
              <motion.div key={m.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.08 }}
                className="roadmap-node" style={{ paddingBottom: i < roadmap.milestones.length - 1 ? 28 : 0 }}>
                <div className="glass-card" style={{ padding: 20 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8, flexWrap: 'wrap', gap: 8 }}>
                    <h3 style={{ fontWeight: 700, fontSize: 15, display: 'flex', alignItems: 'center', gap: 8 }}>
                      {done && <CheckCircle2 size={18} style={{ color: '#10B981', flexShrink: 0 }} />}
                      Step {i + 1}: {m.title}
                    </h3>
                    <span style={{ fontSize: 12, color: '#6B7280', flexShrink: 0 }}>{m.estimatedWeeks} weeks</span>
                  </div>
                  <p style={{ fontSize: 13, color: '#6B7280', marginBottom: 12, lineHeight: 1.6 }}>{m.description}</p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 12 }}>
                    {m.skills.map(s => <span key={s} style={{ fontSize: 11, padding: '3px 8px', borderRadius: 20, background: 'rgba(0,0,0,0.06)', color: '#6B7280' }}>{s}</span>)}
                  </div>
                  {m.resources.length > 0 && (
                    <div style={{ marginBottom: 12 }}>
                      <p style={{ fontSize: 12, color: '#6B7280', marginBottom: 6 }}>Linked Modules:</p>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                        {m.resources.map(r => { const mod = modules.find(mm => mm.id === r); return mod ? <Link key={r} to={`/learning/${mod.slug}`} style={{ fontSize: 12, color: '#00F0FF', textDecoration: 'none' }}>{mod.title}</Link> : null; })}
                      </div>
                    </div>
                  )}
                  <div>
                    <p style={{ fontSize: 12, color: '#6B7280', marginBottom: 6 }}>Projects:</p>
                    <ul style={{ paddingLeft: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 4 }}>
                      {m.projects.map((p, pi) => (
                        <li key={pi} style={{ fontSize: 13, color: '#6B7280', display: 'flex', alignItems: 'flex-start', gap: 6 }}>
                          <ChevronRight size={14} style={{ color: '#00F0FF', flexShrink: 0, marginTop: 2 }} />{p}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ============================================================
// LABS PAGE
// ============================================================
function LabsPage() {
  const [search, setSearch] = useState('');
  const [diff, setDiff] = useState('all');
  const [cat, setCat] = useState('all');
  const { completedLabs, completeLab } = useProgressStore();
  const { isDark } = useThemeStore();
  const categories = [...new Set(labs.map(l => l.category))];
  const filtered = labs.filter(l => {
    if (search && !l.title.toLowerCase().includes(search.toLowerCase())) return false;
    if (diff !== 'all' && l.difficulty !== diff) return false;
    if (cat !== 'all' && l.category !== cat) return false;
    return true;
  });

  const selectStyle = { padding: '10px 36px 10px 14px', borderRadius: 12, border: `1px solid ${isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'}`, background: isDark ? 'rgba(255,255,255,0.05)' : '#fff', fontSize: 14, outline: 'none', cursor: 'pointer', color: 'inherit', appearance: 'none' as const, WebkitAppearance: 'none' as const, backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%236b7280' d='M2 4l4 4 4-4'/%3E%3C/svg%3E\")", backgroundRepeat: 'no-repeat', backgroundPosition: 'right 12px center' };

  return (
    <div className="cyber-bg" style={{ minHeight: '100vh', paddingTop: 80, paddingBottom: 40 }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ marginBottom: 28 }}>
          <h1 style={{ fontSize: 28, fontWeight: 800, marginBottom: 6 }}>Practice <span className="gradient-text">Labs & CTFs</span></h1>
          <p style={{ color: '#6B7280', fontSize: 15 }}>Hands-on cybersecurity challenges from the best free platforms.</p>
        </motion.div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginBottom: 28 }}>
          <div style={{ position: 'relative', flex: '1 1 220px', maxWidth: 380 }}>
            <Search size={16} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: '#6B7280', pointerEvents: 'none' }} />
            <input type="text" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search labs..."
              style={{ width: '100%', paddingLeft: 42, paddingRight: 14, paddingTop: 10, paddingBottom: 10, borderRadius: 12, border: `1px solid ${isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'}`, background: isDark ? 'rgba(255,255,255,0.05)' : '#fff', fontSize: 14, outline: 'none', color: 'inherit' }} />
          </div>
          <select value={diff} onChange={e => setDiff(e.target.value)} style={selectStyle}>
            <option value="all">All Levels</option>
            <option value="beginner">Beginner</option>
            <option value="intermediate">Intermediate</option>
            <option value="advanced">Advanced</option>
          </select>
          <select value={cat} onChange={e => setCat(e.target.value)} style={selectStyle}>
            <option value="all">All Categories</option>
            {categories.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(280px,1fr))', gap: 20 }}>
          {filtered.map((lab, i) => (
            <motion.div key={lab.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: Math.min(i * 0.04, 0.4) }}
              className="glass-card" style={{ padding: 24, display: 'flex', flexDirection: 'column' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                <span style={{ fontSize: 11, padding: '4px 10px', borderRadius: 20, fontWeight: 600, background: lab.type === 'ctf' ? 'rgba(239,68,68,0.12)' : lab.type === 'simulation' ? 'rgba(139,92,246,0.12)' : 'rgba(0,240,255,0.12)', color: lab.type === 'ctf' ? '#EF4444' : lab.type === 'simulation' ? '#8B5CF6' : '#00F0FF' }}>
                  {lab.type.toUpperCase()}
                </span>
                <DiffBadge difficulty={lab.difficulty} />
              </div>
              <h3 style={{ fontWeight: 700, fontSize: 15, marginBottom: 8 }}>{lab.title}</h3>
              <p style={{ fontSize: 13, color: '#6B7280', flex: 1, marginBottom: 12, lineHeight: 1.6 }} className="line-clamp-2">{lab.description}</p>
              <div style={{ display: 'flex', gap: 8, fontSize: 12, color: '#6B7280', marginBottom: 12 }}>
                <span>{lab.platform}</span><span>·</span><span>{lab.estimatedMinutes} min</span>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, marginBottom: 16 }}>
                {lab.tags.slice(0, 3).map(t => <span key={t} style={{ fontSize: 10, padding: '3px 8px', borderRadius: 20, background: 'rgba(0,0,0,0.06)', color: '#6B7280' }}>{t}</span>)}
              </div>
              <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginTop: 'auto' }}>
                <a href={lab.url} target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ fontSize: 13, padding: '8px 16px' }}>
                  <ExternalLink size={14} /> Open Lab
                </a>
                {completedLabs.includes(lab.id) ? (
                  <span style={{ fontSize: 13, color: '#10B981', display: 'flex', alignItems: 'center', gap: 4 }}><CheckCircle2 size={16} /> Done</span>
                ) : (
                  <button onClick={() => completeLab(lab.id)} className="btn-secondary" style={{ fontSize: 13, padding: '8px 16px' }}>Mark Done</button>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ============================================================
// CHATBOT PAGE
// ============================================================
function ChatbotPage() {
  const { messages, isLoading, sendMessage, clearChat } = useChatStore();
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { isDark } = useThemeStore();

  useEffect(() => { messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

  const handleSend = () => { if (!input.trim() || isLoading) return; sendMessage(input.trim()); setInput(''); };

  return (
    <div style={{ minHeight: '100vh', paddingTop: 64, display: 'flex', flexDirection: 'column' }}>
      <div className="max-w-3xl mx-auto w-full px-4" style={{ flex: 1, display: 'flex', flexDirection: 'column', paddingBottom: 0 }}>
        {/* Header */}
        <div style={{ padding: '16px 0', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: `1px solid ${isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)'}` }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 40, height: 40, borderRadius: 12, background: 'linear-gradient(135deg,#00F0FF,#8B5CF6)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Bot size={20} style={{ color: '#fff' }} />
            </div>
            <div>
              <p style={{ fontWeight: 700, fontSize: 15 }}>AI Mentor</p>
              <p style={{ fontSize: 12, color: '#10B981', display: 'flex', alignItems: 'center', gap: 4 }}>
                <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#10B981', display: 'inline-block' }} /> Online
              </p>
            </div>
          </div>
          <button onClick={clearChat} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: '#6B7280', background: 'none', border: 'none', cursor: 'pointer' }}>
            <Trash2 size={14} /> Clear
          </button>
        </div>

        {/* Messages */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '20px 0', display: 'flex', flexDirection: 'column', gap: 16, minHeight: 0, maxHeight: 'calc(100vh - 200px)' }}>
          {messages.length === 0 && (
            <div style={{ textAlign: 'center', padding: '48px 16px' }}>
              <div style={{ width: 80, height: 80, borderRadius: 24, background: 'linear-gradient(135deg,rgba(0,240,255,0.12),rgba(139,92,246,0.12))', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px' }}>
                <Bot size={40} style={{ color: '#00F0FF' }} />
              </div>
              <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 8 }}>Nexora AI Mentor</h2>
              <p style={{ fontSize: 14, color: '#6B7280', maxWidth: 400, margin: '0 auto 32px', lineHeight: 1.7 }}>Ask me anything about cybersecurity or programming — coding syntax, concepts, tools, career advice, and more.</p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: 10, maxWidth: 520, margin: '0 auto' }}>
                {CHATBOT_SUGGESTIONS.slice(0, 4).map(s => (
                  <button key={s} onClick={() => sendMessage(s)} className="glass-card" style={{ padding: 14, textAlign: 'left', fontSize: 13, cursor: 'pointer', border: 'none', color: '#6B7280', background: undefined }}>
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}
          {messages.map(msg => (
            <div key={msg.id} style={{ display: 'flex', justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start' }}>
              <div className={`chat-bubble ${msg.role === 'user' ? 'chat-bubble-user' : 'chat-bubble-ai'}`}>
                {msg.role === 'assistant' ? (
                  <div className="markdown-content" style={{ fontSize: 14 }} dangerouslySetInnerHTML={{
                    __html: msg.content
                      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                      .replace(/### (.*?)$/gm, '<h3>$1</h3>')
                      .replace(/## (.*?)$/gm, '<h2>$1</h2>')
                      .replace(/`([^`]+)`/g, '<code>$1</code>')
                      .replace(/```(\w+)?\n([\s\S]*?)```/g, '<pre><code>$2</code></pre>')
                      .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>')
                      .replace(/\n\n/g, '<br/><br/>')
                      .replace(/\n/g, '<br/>')
                  }} />
                ) : <p style={{ fontSize: 14 }}>{msg.content}</p>}
              </div>
            </div>
          ))}
          {isLoading && (
            <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
              <div className="chat-bubble chat-bubble-ai" style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                {[0, 150, 300].map(delay => <span key={delay} style={{ width: 8, height: 8, borderRadius: '50%', background: '#00F0FF', display: 'inline-block', animation: 'bounce 1s infinite', animationDelay: `${delay}ms` }} />)}
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div style={{ padding: '16px 0', borderTop: `1px solid ${isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)'}` }}>
          <div style={{ display: 'flex', gap: 10 }}>
            <input type="text" value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleSend()}
              placeholder="Ask me anything about cybersecurity..."
              style={{ flex: 1, padding: '12px 16px', borderRadius: 14, border: `1px solid ${isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'}`, background: isDark ? 'rgba(255,255,255,0.05)' : '#fff', fontSize: 14, outline: 'none', color: 'inherit' }} />
            <button onClick={handleSend} disabled={!input.trim() || isLoading} className="btn-primary" style={{ padding: '12px 16px', flexShrink: 0 }}>
              <Send size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// COMMUNITY PAGE
// ============================================================
function CommunityPage() {
  const [tab, setTab] = useState<'forums' | 'leaderboard'>('forums');
  const { isDark } = useThemeStore();

  return (
    <div className="cyber-bg" style={{ minHeight: '100vh', paddingTop: 80, paddingBottom: 40 }}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ marginBottom: 28 }}>
          <h1 style={{ fontSize: 28, fontWeight: 800, marginBottom: 6 }}>Community <span className="gradient-text">Hub</span></h1>
          <p style={{ color: '#6B7280', fontSize: 15 }}>Connect with learners, share knowledge, grow together.</p>
        </motion.div>

        <div style={{ display: 'flex', borderBottom: `2px solid ${isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)'}`, marginBottom: 24 }}>
          {(['forums', 'leaderboard'] as const).map(t => (
            <button key={t} onClick={() => setTab(t)} style={{ padding: '12px 24px', border: 'none', background: 'transparent', fontSize: 14, fontWeight: 600, cursor: 'pointer', textTransform: 'capitalize', color: tab === t ? '#00F0FF' : '#6B7280', borderBottom: tab === t ? '2px solid #00F0FF' : '2px solid transparent', marginBottom: -2 }}>
              {t}
            </button>
          ))}
        </div>

        {tab === 'forums' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {forumPosts.map((post, i) => (
              <motion.div key={post.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                className="glass-card" style={{ padding: 20 }}>
                <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                  <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'linear-gradient(135deg,rgba(0,240,255,0.2),rgba(139,92,246,0.2))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, fontWeight: 700, flexShrink: 0 }}>
                    {post.author[0]}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <h3 style={{ fontWeight: 600, fontSize: 15, marginBottom: 4, cursor: 'pointer' }}>{post.title}</h3>
                    <p style={{ fontSize: 13, color: '#6B7280', marginBottom: 10, lineHeight: 1.5 }} className="line-clamp-2">{post.content}</p>
                    <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
                      <span style={{ fontSize: 12, color: '#6B7280' }}>{post.author}</span>
                      <span style={{ fontSize: 12, color: '#6B7280' }}>{timeAgo(post.createdAt)}</span>
                      <span style={{ fontSize: 12, color: '#6B7280', display: 'flex', alignItems: 'center', gap: 4 }}><ThumbsUp size={12} />{post.likes}</span>
                      <span style={{ fontSize: 12, color: '#6B7280', display: 'flex', alignItems: 'center', gap: 4 }}><MessageSquare size={12} />{post.replies}</span>
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 8 }}>
                      {post.tags.map(t => <span key={t} style={{ fontSize: 11, padding: '3px 8px', borderRadius: 20, background: 'rgba(0,240,255,0.1)', color: '#00F0FF' }}>{t}</span>)}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {tab === 'leaderboard' && (
          <div className="glass-card" style={{ overflow: 'hidden' }}>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ borderBottom: `1px solid ${isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)'}` }}>
                    {['Rank', 'User', 'Level', 'XP', 'Streak'].map(h => (
                      <th key={h} style={{ padding: '12px 20px', textAlign: h === 'XP' || h === 'Streak' ? 'right' : 'left', fontSize: 12, fontWeight: 600, color: '#6B7280' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[['CyberElite', 'Elite Hacker', 15200, 45], ['HackMaster', 'Master', 12800, 32], ['SecPro', 'Expert', 9400, 28], ['RedTeamer', 'Specialist', 5200, 15], ['BlueDefender', 'Practitioner', 3100, 12]].map((row, i) => (
                    <tr key={i} style={{ borderBottom: `1px solid ${isDark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.04)'}` }}>
                      <td style={{ padding: '14px 20px', fontSize: 18 }}>{['🥇', '🥈', '🥉', `#4`, `#5`][i]}</td>
                      <td style={{ padding: '14px 20px', fontWeight: 600, fontSize: 14 }}>{row[0]}</td>
                      <td style={{ padding: '14px 20px', fontSize: 13, color: '#6B7280' }}>{row[1]}</td>
                      <td style={{ padding: '14px 20px', fontSize: 14, fontWeight: 700, color: '#00F0FF', textAlign: 'right' }}>{(row[2] as number).toLocaleString()}</td>
                      <td style={{ padding: '14px 20px', fontSize: 13, textAlign: 'right' }}>🔥 {row[3]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ============================================================
// JOB PREP PAGE
// ============================================================
function JobPrepPage() {
  const [tab, setTab] = useState<'interview' | 'resume' | 'tracker'>('interview');
  const [roleFilter, setRoleFilter] = useState('all');
  const [expandedQ, setExpandedQ] = useState<string | null>(null);
  const { isDark } = useThemeStore();
  const filteredQuestions = interviewQuestions.filter(q => roleFilter === 'all' || q.role === roleFilter || q.role === 'all');

  return (
    <div className="cyber-bg" style={{ minHeight: '100vh', paddingTop: 80, paddingBottom: 40 }}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ marginBottom: 28 }}>
          <h1 style={{ fontSize: 28, fontWeight: 800, marginBottom: 6 }}>Job <span className="gradient-text">Preparation</span></h1>
          <p style={{ color: '#6B7280', fontSize: 15 }}>Interview prep, resume tips, and job application tracking.</p>
        </motion.div>
        <div style={{ display: 'flex', borderBottom: `2px solid ${isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)'}`, marginBottom: 24 }}>
          {[['interview', 'Interview Prep'], ['resume', 'Resume Tips'], ['tracker', 'Job Tracker']] .map(([key, label]) => (
            <button key={key} onClick={() => setTab(key as typeof tab)} style={{ padding: '12px 20px', border: 'none', background: 'transparent', fontSize: 14, fontWeight: 600, cursor: 'pointer', color: tab === key ? '#00F0FF' : '#6B7280', borderBottom: tab === key ? '2px solid #00F0FF' : '2px solid transparent', marginBottom: -2 }}>
              {label}
            </button>
          ))}
        </div>

        {tab === 'interview' && (
          <>
            <div style={{ marginBottom: 20 }}>
              <select value={roleFilter} onChange={e => setRoleFilter(e.target.value)} style={{ padding: '10px 36px 10px 14px', borderRadius: 12, border: `1px solid ${isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'}`, background: isDark ? 'rgba(255,255,255,0.05)' : '#fff', fontSize: 14, outline: 'none', color: 'inherit', cursor: 'pointer' }}>
                <option value="all">All Roles</option>
                <option value="SOC Analyst">SOC Analyst</option>
                <option value="Pentester">Pentester</option>
                <option value="Cloud Security Engineer">Cloud Security</option>
              </select>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {filteredQuestions.map((q, i) => (
                <motion.div key={q.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.03 }}
                  className="glass-card" style={{ overflow: 'hidden' }}>
                  <button onClick={() => setExpandedQ(expandedQ === q.id ? null : q.id)}
                    style={{ width: '100%', padding: '16px 20px', display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12, border: 'none', background: 'transparent', cursor: 'pointer', textAlign: 'left', color: 'inherit' }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', gap: 8, marginBottom: 6, flexWrap: 'wrap' }}>
                        <DiffBadge difficulty={q.difficulty} />
                        <span style={{ fontSize: 11, color: '#6B7280' }}>{q.category}</span>
                      </div>
                      <p style={{ fontWeight: 600, fontSize: 14 }}>{q.question}</p>
                    </div>
                    {expandedQ === q.id ? <ChevronUp size={18} style={{ color: '#6B7280', flexShrink: 0, marginTop: 4 }} /> : <ChevronDown size={18} style={{ color: '#6B7280', flexShrink: 0, marginTop: 4 }} />}
                  </button>
                  <AnimatePresence>
                    {expandedQ === q.id && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                        style={{ padding: '0 20px 20px', overflow: 'hidden' }}>
                        <div style={{ padding: 16, borderRadius: 12, background: 'rgba(0,240,255,0.05)', border: '1px solid rgba(0,240,255,0.1)', fontSize: 14, lineHeight: 1.7, color: '#6B7280' }}>
                          {q.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>
          </>
        )}

        {tab === 'resume' && (
          <div className="glass-card" style={{ padding: 28 }}>
            <h2 style={{ fontSize: 20, fontWeight: 800, marginBottom: 24 }}>Cybersecurity Resume Guide</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
              {[
                { title: '📋 Resume Structure', icon: FileText, color: '#00F0FF', items: ['Contact Info — Name, email, LinkedIn, GitHub', 'Professional Summary — 2-3 sentences highlighting cybersecurity focus', 'Technical Skills — Group by category (tools, OS, frameworks)', 'Certifications — List with dates obtained', 'Projects / Home Lab — Most important for beginners!', 'Experience — Relevant work/internships', 'Education — Degree, relevant courses'] },
                { title: '✅ Do\'s', icon: CheckCircle2, color: '#10B981', items: ['Include home lab projects — shows initiative and passion', 'List specific tools: Wireshark, Splunk, Nmap, Burp Suite, Metasploit', 'Quantify achievements: "Analyzed 500+ security alerts"', 'Use action verbs: Configured, Monitored, Investigated, Deployed', 'Include TryHackMe/HTB profile links'] },
                { title: '❌ Don\'ts', icon: XCircle, color: '#EF4444', items: ['Don\'t list "ethical hacking" without context or proof', 'Avoid generic skills like "Microsoft Office"', 'Don\'t include irrelevant work experience', 'Avoid walls of text — keep bullets concise'] },
              ].map(section => (
                <div key={section.title}>
                  <h3 style={{ fontWeight: 700, fontSize: 16, marginBottom: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
                    <section.icon size={18} style={{ color: section.color }} /> {section.title}
                  </h3>
                  <ul style={{ display: 'flex', flexDirection: 'column', gap: 8, paddingLeft: 0, listStyle: 'none' }}>
                    {section.items.map((item, idx) => (
                      <li key={idx} style={{ display: 'flex', gap: 8, fontSize: 14, color: '#6B7280', lineHeight: 1.6 }}>
                        <ChevronRight size={14} style={{ color: section.color, flexShrink: 0, marginTop: 4 }} />{item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              <div style={{ padding: 20, borderRadius: 12, background: 'rgba(0,240,255,0.06)', border: '1px solid rgba(0,240,255,0.12)' }}>
                <h4 style={{ fontWeight: 700, marginBottom: 12 }}>💡 Pro Tip: Projects for Your Resume</h4>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: 8, paddingLeft: 0, listStyle: 'none' }}>
                  {['Built a SIEM home lab with Splunk/ELK Stack', 'Completed 50+ TryHackMe rooms (link your profile)', 'Set up Active Directory lab environment', 'Wrote custom Python security automation scripts', 'Participated in CTF competitions'].map((p, i) => (
                    <li key={i} style={{ display: 'flex', gap: 8, fontSize: 14, color: '#6B7280' }}>
                      <span style={{ color: '#00F0FF', fontWeight: 700, flexShrink: 0 }}>{i + 1}.</span>{p}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        {tab === 'tracker' && (
          <div className="glass-card" style={{ padding: 40, textAlign: 'center' }}>
            <Briefcase size={48} style={{ color: '#D1D5DB', margin: '0 auto 16px' }} />
            <h3 style={{ fontWeight: 700, fontSize: 18, marginBottom: 8 }}>Job Application Tracker</h3>
            <p style={{ fontSize: 14, color: '#6B7280', marginBottom: 24, maxWidth: 360, margin: '0 auto 24px' }}>Track your cybersecurity job applications, companies, and status.</p>
            <button className="btn-primary" style={{ fontSize: 14 }}><Plus size={16} /> Add Application</button>
          </div>
        )}
      </div>
    </div>
  );
}

// ============================================================
// PROFILE PAGE
// ============================================================
function ProfilePage() {
  const { user } = useAuthStore();
  const { completedLessons, completedModules, completedLabs } = useProgressStore();
  if (!user) return <Navigate to="/login" />;
  const level = getLevelFromXP(user.xp);

  return (
    <div className="cyber-bg" style={{ minHeight: '100vh', paddingTop: 80, paddingBottom: 40 }}>
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card" style={{ padding: 32, textAlign: 'center', marginBottom: 24 }}>
          <div style={{ width: 88, height: 88, borderRadius: 24, background: 'linear-gradient(135deg,#00F0FF,#00FF88)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 36, fontWeight: 900, color: '#0A0E1A', margin: '0 auto 20px' }}>
            {getInitials(user.name)}
          </div>
          <h1 style={{ fontSize: 24, fontWeight: 800, marginBottom: 4 }}>{user.name}</h1>
          <p style={{ fontSize: 14, color: '#6B7280', marginBottom: 8 }}>{user.email}</p>
          <p style={{ fontSize: 15, fontWeight: 600, marginBottom: 4, color: level.color }}>Level {level.level} · {level.title}</p>
          <p style={{ fontSize: 13, color: '#6B7280' }}>Member since {formatDate(user.joinedAt)}</p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(130px,1fr))', gap: 16, marginBottom: 24 }}>
          {[['Total XP', user.xp.toLocaleString(), '#00F0FF'], ['Lessons', completedLessons.length.toString(), '#10B981'], ['Modules', completedModules.length.toString(), '#8B5CF6'], ['Labs', completedLabs.length.toString(), '#F59E0B']].map(([label, val, color]) => (
            <div key={label} className="glass-card" style={{ padding: 20, textAlign: 'center' }}>
              <p style={{ fontSize: 26, fontWeight: 900, color: color as string, marginBottom: 4 }}>{val}</p>
              <p style={{ fontSize: 12, color: '#6B7280' }}>{label}</p>
            </div>
          ))}
        </div>

        <div className="glass-card" style={{ padding: 24 }}>
          <h2 style={{ fontWeight: 700, fontSize: 16, marginBottom: 20, display: 'flex', alignItems: 'center', gap: 8 }}>
            <Award size={18} style={{ color: '#FBBF24' }} /> Badges ({user.badges.length})
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(70px,1fr))', gap: 20 }}>
            {badges.map(b => {
              const earned = user.badges.includes(b.id);
              return (
                <div key={b.id} title={`${b.name}: ${b.description}`} style={{ textAlign: 'center', opacity: earned ? 1 : 0.3, filter: earned ? 'none' : 'grayscale(1)' }}>
                  <div style={{ fontSize: 32, marginBottom: 6 }}>{b.icon}</div>
                  <p style={{ fontSize: 10, color: '#6B7280' }}>{b.name}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// ADMIN PAGE
// ============================================================
function AdminPage() {
  return (
    <div className="cyber-bg" style={{ minHeight: '100vh', paddingTop: 80, paddingBottom: 40 }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ marginBottom: 28 }}>
          <h1 style={{ fontSize: 28, fontWeight: 800, marginBottom: 6 }}>Admin <span className="gradient-text">Dashboard</span></h1>
          <p style={{ color: '#6B7280', fontSize: 15 }}>Manage platform resources, users, and analytics.</p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(180px,1fr))', gap: 16, marginBottom: 28 }}>
          {([['Total Users', '25,432', Users, '#3B82F6', '+12%'], ['Active Today', '1,847', Activity, '#10B981', '+5%'], ['Modules', String(modules.length), BookOpen, '#8B5CF6', `+${modules.length}`], ['Resources', '500+', Layers, '#F59E0B', '+15']] as [string, string, React.ElementType, string, string][]).map(([label, val, StatIcon, color, change]) => (
            <div key={label} className="glass-card stat-card" style={{ padding: 20 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                <StatIcon size={20} style={{ color }} />
                <span style={{ fontSize: 12, color: '#10B981', fontWeight: 600 }}>{change}</span>
              </div>
              <p style={{ fontSize: 26, fontWeight: 900, marginBottom: 4 }}>{val}</p>
              <p style={{ fontSize: 12, color: '#6B7280' }}>{label}</p>
            </div>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))', gap: 20 }}>
          <div className="glass-card" style={{ padding: 24 }}>
            <h3 style={{ fontWeight: 700, fontSize: 16, marginBottom: 20 }}>Recent Users</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {['Alice Chen', 'Bob Smith', 'Carol Williams', 'David Lee', 'Eve Johnson'].map((name, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '8px 12px', borderRadius: 10 }}>
                  <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'linear-gradient(135deg,rgba(0,240,255,0.2),rgba(139,92,246,0.2))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 700, flexShrink: 0 }}>{getInitials(name)}</div>
                  <div style={{ flex: 1 }}>
                    <p style={{ fontSize: 14, fontWeight: 600 }}>{name}</p>
                    <p style={{ fontSize: 12, color: '#6B7280' }}>Joined {i + 1} day{i > 0 ? 's' : ''} ago</p>
                  </div>
                  <span style={{ fontSize: 12, color: '#10B981' }}>Active</span>
                </div>
              ))}
            </div>
          </div>
          <div className="glass-card" style={{ padding: 24 }}>
            <h3 style={{ fontWeight: 700, fontSize: 16, marginBottom: 20 }}>Popular Modules</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {modules.slice(0, 5).map((m, i) => {
                const ModIcon = getIcon(m.icon);
                return (
                  <div key={m.id} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '8px 12px' }}>
                    <span style={{ fontSize: 13, fontWeight: 700, color: '#6B7280', width: 20 }}>{i + 1}</span>
                    <div style={{ width: 32, height: 32, borderRadius: 8, background: `${m.color}18`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <ModIcon size={16} style={{ color: m.color }} />
                    </div>
                    <p style={{ fontSize: 14, fontWeight: 600, flex: 1 }}>{m.title}</p>
                    <span style={{ fontSize: 12, color: '#6B7280' }}>{1000 - i * 150} learners</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// FEEDBACK PAGE
// ============================================================
interface FeedbackItem {
  id: string;
  name: string;
  rating: number;
  category: string;
  comment: string;
  date: string;
}

const PRELOADED_FEEDBACKS: FeedbackItem[] = [
  { id: 'f1', name: 'Sarah J.', rating: 5, category: 'Content', comment: 'The new programming modules are exactly what I needed! The Rust ownership concepts are explained so clearly with interactive examples.', date: '2026-05-30' },
  { id: 'f2', name: 'David L.', rating: 4, category: 'Doubt Solver', comment: 'The inline AI Doubt Solver in the lessons is incredibly useful. I\'d love it if it could write and run code snippets directly.', date: '2026-05-28' },
  { id: 'f3', name: 'Emma W.', rating: 5, category: 'UI/UX', comment: 'Absolutely gorgeous design! The dark mode, matrix rain, and glassmorphism make it feel like a premium learning portal.', date: '2026-05-27' },
  { id: 'f4', name: 'Marcus K.', rating: 5, category: 'Labs', comment: 'Finished the Web Security PortSwigger labs. High quality recommendations. Please add more reverse engineering labs!', date: '2026-05-25' },
  { id: 'f5', name: 'Alex C.', rating: 4, category: 'Feature Request', comment: 'Could we get a mobile app or better offline support? I love studying during my commute. Tagline fits perfectly!', date: '2026-05-24' },
];

function FeedbackPage() {
  const { user } = useAuthStore();
  const { isDark } = useThemeStore();
  const [feedbacks, setFeedbacks] = useState<FeedbackItem[]>(() => {
    const saved = localStorage.getItem('nexora-feedbacks');
    return saved ? JSON.parse(saved) : PRELOADED_FEEDBACKS;
  });

  const [name, setName] = useState(user?.name || '');
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState<number | null>(null);
  const [category, setCategory] = useState('Content');
  const [comment, setComment] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [activeCategoryFilter, setActiveCategoryFilter] = useState('All');
  const [activeRatingFilter, setActiveRatingFilter] = useState('All');

  useEffect(() => {
    if (user && !name) {
      setName(user.name);
    }
  }, [user]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!comment.trim()) return;

    const newFeedback: FeedbackItem = {
      id: 'fb-' + Date.now(),
      name: name.trim() || 'Anonymous Learner',
      rating,
      category,
      comment: comment.trim(),
      date: new Date().toISOString().split('T')[0],
    };

    const updated = [newFeedback, ...feedbacks];
    setFeedbacks(updated);
    localStorage.setItem('nexora-feedbacks', JSON.stringify(updated));
    setComment('');
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  const totalCount = feedbacks.length;
  const avgRating = totalCount > 0 ? (feedbacks.reduce((acc, f) => acc + f.rating, 0) / totalCount).toFixed(1) : '0.0';

  const ratingCounts = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
  feedbacks.forEach(f => {
    const r = f.rating as 5 | 4 | 3 | 2 | 1;
    if (ratingCounts[r] !== undefined) ratingCounts[r]++;
  });

  const filteredFeedbacks = feedbacks.filter(f => {
    const matchCat = activeCategoryFilter === 'All' || f.category === activeCategoryFilter;
    const matchRate = activeRatingFilter === 'All' || f.rating === parseInt(activeRatingFilter);
    return matchCat && matchRate;
  });

  const categories = ['Content', 'UI/UX', 'Labs', 'Doubt Solver', 'Feature Request', 'Other'];

  return (
    <div className="cyber-bg" style={{ minHeight: '100vh', paddingTop: 90, paddingBottom: 60 }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} style={{ textAlign: 'center', marginBottom: 40 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '6px 16px', borderRadius: 100, background: 'rgba(0,240,255,0.1)', border: '1px solid rgba(0,240,255,0.2)', marginBottom: 16 }}>
            <MessageSquare size={16} style={{ color: '#00F0FF' }} />
            <span style={{ fontSize: 13, color: '#00F0FF', fontWeight: 600 }}>Feedback Hub</span>
          </div>
          <h1 style={{ fontSize: 'clamp(2rem,4vw,3rem)', fontWeight: 900, color: '#fff', marginBottom: 12 }}>
            Help Us Shape <span className="gradient-text">Nexora Learn</span>
          </h1>
          <p style={{ color: '#9CA3AF', fontSize: 16, maxWidth: 600, margin: '0 auto', lineHeight: 1.6 }}>
            Your suggestions drive our platform updates. Rate your experience and tell us what you'd like to see next!
          </p>
        </motion.div>

        {/* Dashboard & Form Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 24, marginBottom: 48 }}>
          
          {/* Feedback Form */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="glass-card" style={{ padding: 28, position: 'relative' }}>
            <h2 style={{ fontSize: 20, fontWeight: 800, marginBottom: 20, display: 'flex', alignItems: 'center', gap: 10 }}>
              <Send size={20} style={{ color: '#00FF88' }} /> Share Your Thoughts
            </h2>

            {submitted ? (
              <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
                style={{ textAlign: 'center', padding: '40px 10px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'rgba(0,255,136,0.1)', border: '2px solid #00FF88', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 20 }}>
                  <CheckCircle2 size={32} style={{ color: '#00FF88' }} />
                </div>
                <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>Thank You!</h3>
                <p style={{ color: '#9CA3AF', fontSize: 14, lineHeight: 1.5, maxWidth: 300 }}>
                  Your feedback has been received. We review every suggestion to make Nexora Learn better!
                </p>
                <button onClick={() => setSubmitted(false)} className="btn-secondary" style={{ marginTop: 24, padding: '8px 20px', fontSize: 13 }}>
                  Submit Another Response
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                {/* Name */}
                <div>
                  <label style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 8 }}>Your Name</label>
                  <input
                    type="text"
                    value={name}
                    onChange={e => setName(e.target.value)}
                    placeholder="Anonymous Learner"
                    style={{ width: '100%', padding: '12px 14px', borderRadius: 12, border: `1px solid ${isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.1)'}`, background: isDark ? 'rgba(0,0,0,0.2)' : 'rgba(0,0,0,0.02)', color: 'inherit', fontSize: 14, outline: 'none' }}
                  />
                </div>

                {/* Rating */}
                <div>
                  <label style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 8 }}>Rating</label>
                  <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                    {[1, 2, 3, 4, 5].map(star => {
                      const isActive = hoverRating !== null ? star <= hoverRating : star <= rating;
                      return (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setRating(star)}
                          onMouseEnter={() => setHoverRating(star)}
                          onMouseLeave={() => setHoverRating(null)}
                          style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4 }}
                        >
                          <Star
                            size={28}
                            style={{
                              fill: isActive ? '#FFB800' : 'none',
                              color: isActive ? '#FFB800' : '#4B5563',
                              transition: 'transform 0.1s, color 0.1s',
                              transform: hoverRating === star ? 'scale(1.15)' : 'none',
                            }}
                          />
                        </button>
                      );
                    })}
                    <span style={{ fontSize: 14, color: '#9CA3AF', marginLeft: 12, fontWeight: 500 }}>
                      {rating === 5 && '😍 Excellent'}
                      {rating === 4 && '😊 Very Good'}
                      {rating === 3 && '😐 Average'}
                      {rating === 2 && '🙁 Below Average'}
                      {rating === 1 && '😡 Poor'}
                    </span>
                  </div>
                </div>

                {/* Category */}
                <div>
                  <label style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 8 }}>Category</label>
                  <select
                    value={category}
                    onChange={e => setCategory(e.target.value)}
                    style={{ width: '100%', padding: '12px 14px', borderRadius: 12, border: `1px solid ${isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.1)'}`, background: isDark ? '#1A1F2E' : '#fff', color: 'inherit', fontSize: 14, outline: 'none', cursor: 'pointer' }}
                  >
                    {categories.map(cat => (
                      <option key={cat} value={cat} style={{ background: isDark ? '#1A1F2E' : '#fff', color: 'inherit' }}>{cat}</option>
                    ))}
                  </select>
                </div>

                {/* Suggestions */}
                <div>
                  <label style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 8 }}>Suggestions & Comments</label>
                  <textarea
                    rows={4}
                    value={comment}
                    onChange={e => setComment(e.target.value)}
                    placeholder="Tell us what you like or what we should add/change..."
                    required
                    style={{ width: '100%', padding: '12px 14px', borderRadius: 12, border: `1px solid ${isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.1)'}`, background: isDark ? 'rgba(0,0,0,0.2)' : 'rgba(0,0,0,0.02)', color: 'inherit', fontSize: 14, outline: 'none', resize: 'vertical' }}
                  />
                </div>

                {/* Submit */}
                <button type="submit" className="btn-primary" style={{ width: '100%', padding: 13, fontSize: 15, fontWeight: 600 }}>
                  <Send size={16} /> Submit Feedback
                </button>
              </form>
            )}
          </motion.div>

          {/* Feedback Statistics */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="glass-card" style={{ padding: 28, display: 'flex', flexDirection: 'column' }}>
            <h2 style={{ fontSize: 20, fontWeight: 800, marginBottom: 20, display: 'flex', alignItems: 'center', gap: 10 }}>
              <Award size={20} style={{ color: '#00F0FF' }} /> Platform Rating Stats
            </h2>

            {/* Overall Rating Display */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 28, padding: '16px 20px', borderRadius: 16, background: 'rgba(0,240,255,0.04)', border: '1px solid rgba(0,240,255,0.08)' }}>
              <div style={{ fontSize: 44, fontWeight: 900, color: '#fff', lineHeight: 1 }}>{avgRating}</div>
              <div>
                <div style={{ display: 'flex', gap: 3, marginBottom: 4 }}>
                  {[1, 2, 3, 4, 5].map(star => {
                    const diff = Math.min(Math.max(parseFloat(avgRating) - star + 1, 0), 1);
                    return (
                      <Star
                        key={star}
                        size={16}
                        style={{
                          fill: diff >= 0.8 ? '#FFB800' : 'none',
                          color: diff >= 0.8 ? '#FFB800' : '#4B5563',
                        }}
                      />
                    );
                  })}
                </div>
                <div style={{ fontSize: 13, color: '#9CA3AF' }}>Based on {totalCount} submissions</div>
              </div>
            </div>

            {/* Progress Bars */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, flex: 1, justifyContent: 'center' }}>
              {([5, 4, 3, 2, 1] as const).map(num => {
                const count = ratingCounts[num];
                const percentage = totalCount > 0 ? (count / totalCount) * 100 : 0;
                return (
                  <div key={num} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <span style={{ fontSize: 13, width: 24, fontWeight: 600, color: '#9CA3AF' }}>{num}★</span>
                    <div style={{ flex: 1, height: 8, background: 'rgba(255,255,255,0.05)', borderRadius: 10, overflow: 'hidden' }}>
                      <div style={{ height: '100%', width: `${percentage}%`, background: num >= 4 ? '#00FF88' : num === 3 ? '#FFB800' : '#EF4444', borderRadius: 10 }} />
                    </div>
                    <span style={{ fontSize: 12, width: 28, textAlign: 'right', color: '#6B7280' }}>{count}</span>
                  </div>
                );
              })}
            </div>

            {/* Quick Note */}
            <div style={{ marginTop: 24, padding: 12, borderRadius: 10, background: 'rgba(255,255,255,0.02)', fontSize: 12, color: '#6B7280', textAlign: 'center', lineHeight: 1.5 }}>
              Nexora Learn is 100% community-driven. Feedbacks are cached locally in your browser.
            </div>
          </motion.div>
        </div>

        {/* Community Feed / Explorer */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 16, marginBottom: 20 }}>
            <h2 style={{ fontSize: 22, fontWeight: 800 }}>Community Feedback Feed ({filteredFeedbacks.length})</h2>
            
            {/* Filters */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {/* Category Filter */}
              <select
                value={activeCategoryFilter}
                onChange={e => setActiveCategoryFilter(e.target.value)}
                style={{ padding: '8px 12px', borderRadius: 8, border: `1px solid ${isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.1)'}`, background: isDark ? '#1A1F2E' : '#fff', color: 'inherit', fontSize: 13, outline: 'none', cursor: 'pointer' }}
              >
                <option value="All">All Categories</option>
                {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
              </select>

              {/* Rating Filter */}
              <select
                value={activeRatingFilter}
                onChange={e => setActiveRatingFilter(e.target.value)}
                style={{ padding: '8px 12px', borderRadius: 8, border: `1px solid ${isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.1)'}`, background: isDark ? '#1A1F2E' : '#fff', color: 'inherit', fontSize: 13, outline: 'none', cursor: 'pointer' }}
              >
                <option value="All">All Ratings</option>
                {[5, 4, 3, 2, 1].map(num => <option key={num} value={String(num)}>{num}★</option>)}
              </select>
            </div>
          </div>

          {/* Feed List */}
          {filteredFeedbacks.length === 0 ? (
            <div className="glass-card" style={{ padding: '48px 20px', textAlign: 'center', color: '#6B7280' }}>
              No feedbacks match the selected filters. Try choosing a different filter combination!
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {filteredFeedbacks.map(item => (
                <motion.div
                  layout
                  key={item.id}
                  className="glass-card"
                  style={{ padding: 20, display: 'flex', gap: 16, flexDirection: 'column' }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    {/* User Initials Circle */}
                    <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'linear-gradient(135deg, rgba(0,240,255,0.15), rgba(0,255,136,0.15))', border: '1px solid rgba(0,240,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 700, color: '#00F0FF', flexShrink: 0 }}>
                      {getInitials(item.name)}
                    </div>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <span style={{ fontWeight: 700, fontSize: 14 }}>{item.name}</span>
                        <span style={{ fontSize: 11, color: '#6B7280' }}>{item.date}</span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 4 }}>
                        <div style={{ display: 'flex', gap: 2 }}>
                          {[1, 2, 3, 4, 5].map(star => (
                            <Star
                              key={star}
                              size={12}
                              style={{
                                fill: star <= item.rating ? '#FFB800' : 'none',
                                color: star <= item.rating ? '#FFB800' : '#4B5563',
                              }}
                            />
                          ))}
                        </div>
                        <span style={{ fontSize: 11, borderRadius: 100, background: 'rgba(255,255,255,0.05)', color: '#9CA3AF', padding: '1px 8px' }}>
                          {item.category}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div style={{ fontSize: 14, color: '#D1D5DB', lineHeight: 1.6, paddingLeft: 4 }}>
                    "{item.comment}"
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}

// ============================================================
// 404 PAGE
// ============================================================
function NotFoundPage() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 16, padding: 24, textAlign: 'center' }} className="cyber-bg">
      <h1 style={{ fontSize: 'clamp(4rem,15vw,8rem)', fontWeight: 900, background: 'linear-gradient(135deg,#00F0FF,#00FF88)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', lineHeight: 1 }}>404</h1>
      <p style={{ fontSize: 18, color: '#6B7280', maxWidth: 400 }}>This page has been hacked... or maybe it just doesn't exist.</p>
      <Link to="/" className="btn-primary" style={{ fontSize: 15 }}><Home size={18} /> Go Home</Link>
    </div>
  );
}

// ============================================================
// APP ROOT
// ============================================================
export default function App() {
  useThemeStore(); // Applies dark class to <html>

  return (
    <HashRouter>
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <Navbar />
        <main style={{ flex: 1 }}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/learning" element={<LearningPage />} />
            <Route path="/learning/:slug" element={<ModulePage />} />
            <Route path="/roadmaps" element={<RoadmapsPage />} />
            <Route path="/roadmaps/:slug" element={<RoadmapDetailPage />} />
            <Route path="/labs" element={<LabsPage />} />
            <Route path="/chatbot" element={<ChatbotPage />} />
            <Route path="/community" element={<CommunityPage />} />
            <Route path="/jobs" element={<JobPrepPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/admin" element={<AdminPage />} />
            <Route path="/feedback" element={<FeedbackPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </HashRouter>
  );
}
