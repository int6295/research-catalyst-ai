import { Outlet, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { LayoutDashboard, BookOpen, TrendingUp, Search, FlaskConical, FileText, ShieldCheck, MessageSquare, Settings, ChevronLeft, ChevronRight, LogOut, Bell, Sun, Moon, Sparkles, Database, Network } from 'lucide-react';
import { useAppStore } from '@/lib/store';
import { getStoredUser, authApi } from '@/lib/api';
import { Button } from '@/components/ui/button';

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', to: '/dashboard' },
  { icon: Database, label: 'Document AI', to: '/documents' },
  { icon: Network, label: 'Autonomous Crew', to: '/crew' },
  { icon: TrendingUp, label: 'Trend Analysis', to: '/trends' },
  { icon: Search, label: 'Gap Finder', to: '/gaps' },
  { icon: FlaskConical, label: 'Methodology', to: '/methodology' },
  { icon: FileText, label: 'Grant Writer', to: '/grants' },
  { icon: ShieldCheck, label: 'Novelty Scorer', to: '/novelty' },
  { icon: MessageSquare, label: 'AI Chat', to: '/chat' },
];

const pageTitles: Record<string, string> = {
  '/dashboard': 'Dashboard',
  '/documents': 'Document AI (RAG)',
  '/crew': 'Autonomous Crew',
  '/trends': 'Trend Analysis',
  '/gaps': 'Gap Finder',
  '/methodology': 'Methodology Designer',
  '/grants': 'Grant Writer',
  '/novelty': 'Novelty Scorer',
  '/chat': 'AI Chat',
  '/settings': 'Settings',
};

const AppLayout = () => {
  const { sidebarCollapsed, toggleSidebar, theme, setTheme } = useAppStore();
  const location = useLocation();
  const navigate = useNavigate();
  const pageTitle = pageTitles[location.pathname] || 'ResearchForge';
  const storedUser = getStoredUser();
  const userName = storedUser?.full_name || 'User';
  const userRole = storedUser?.role || 'Researcher';

  return (
    <div className="min-h-screen flex bg-background">
      {/* Sidebar */}
      <motion.aside
        animate={{ width: sidebarCollapsed ? 72 : 260 }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        className="fixed left-0 top-0 bottom-0 z-40 border-r border-border bg-card flex flex-col overflow-hidden"
      >
        {/* Logo */}
        <div className="h-16 flex items-center px-4 gap-3 border-b border-border flex-shrink-0">
          <div className="w-9 h-9 rounded-lg bg-gradient-primary flex items-center justify-center flex-shrink-0">
            <Sparkles className="w-5 h-5 text-primary-foreground" />
          </div>
          <AnimatePresence>
            {!sidebarCollapsed && (
              <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="font-display font-bold text-gradient whitespace-nowrap">
                ResearchForge AI
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        {/* Nav */}
        <nav className="flex-1 py-4 px-2 space-y-1 overflow-auto">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 group relative ${
                  isActive
                    ? 'bg-primary/10 text-foreground'
                    : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-6 bg-gradient-primary rounded-r-full" />
                  )}
                  <item.icon className={`w-5 h-5 flex-shrink-0 ${isActive ? 'text-primary' : ''}`} />
                  <AnimatePresence>
                    {!sidebarCollapsed && (
                      <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="whitespace-nowrap">
                        {item.label}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </>
              )}
            </NavLink>
          ))}
          <div className="my-3 mx-3 border-t border-border" />
          <NavLink
            to="/settings"
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                isActive ? 'bg-primary/10 text-foreground' : 'text-muted-foreground hover:bg-muted hover:text-foreground'
              }`
            }
          >
            <Settings className="w-5 h-5 flex-shrink-0" />
            {!sidebarCollapsed && <span>Settings</span>}
          </NavLink>
        </nav>

        {/* User Card */}
        <div className="p-3 border-t border-border flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-gradient-primary flex items-center justify-center text-primary-foreground text-sm font-semibold flex-shrink-0">
              {userName.split(' ').map((n: string) => n[0]).join('').slice(0,2).toUpperCase()}
            </div>
            {!sidebarCollapsed && (
              <div className="min-w-0">
                <p className="text-sm font-medium text-foreground truncate">{userName}</p>
                <p className="text-xs text-muted-foreground truncate">{userRole}</p>
              </div>
            )}
          </div>
        </div>

        {/* Toggle */}
        <button
          onClick={toggleSidebar}
          className="absolute top-5 -right-3 w-6 h-6 rounded-full bg-card border border-border flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors z-50"
        >
          {sidebarCollapsed ? <ChevronRight className="w-3 h-3" /> : <ChevronLeft className="w-3 h-3" />}
        </button>
      </motion.aside>

      {/* Main */}
      <div style={{ marginLeft: sidebarCollapsed ? 72 : 260 }} className="flex-1 flex flex-col transition-all duration-300">
        {/* Top Bar */}
        <header className="h-16 border-b border-border bg-card/80 backdrop-blur-lg flex items-center justify-between px-8 sticky top-0 z-30">
          <div>
            <h1 className="font-display text-xl font-bold text-foreground">{pageTitle}</h1>
          </div>
          <div className="flex items-center gap-3">
            <button className="relative p-2 rounded-lg hover:bg-muted transition-colors text-muted-foreground hover:text-foreground">
              <Bell className="w-5 h-5" />
              <div className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-destructive" />
            </button>
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="p-2 rounded-lg hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
            >
              {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <button onClick={() => authApi.logout()} className="p-2 rounded-lg hover:bg-muted transition-colors text-muted-foreground hover:text-foreground">
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
};

export default AppLayout;
