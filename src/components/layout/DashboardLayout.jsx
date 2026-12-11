import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  Bell,
  Calendar,
  Compass,
  LayoutDashboard,
  LogOut,
  Megaphone,
  Menu,
  Moon,
  ShieldCheck,
  Sun,
  User,
  Users,
  X,
} from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { useTheme } from '../../hooks/useTheme';
import { useData } from '../../hooks/useData';
import Avatar from '../common/Avatar';
import Badge, { getStatusTone } from '../common/Badge';

export default function DashboardLayout({ title, subtitle, children }) {
  const { user, logout } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const { unreadNotificationsCount } = useData();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const studentNav = [
    { to: '/student/dashboard', label: 'Student Dashboard', icon: LayoutDashboard },
    { to: '/student/my-clubs', label: 'My Clubs', icon: Users },
    { to: '/clubs', label: 'Explore Clubs', icon: Compass },
    { to: '/events', label: 'Campus Events', icon: Calendar },
    { to: '/announcements', label: 'Announcements', icon: Megaphone },
    { to: '/profile', label: 'My Profile', icon: User },
  ];

  const clubHeadNav = [
    { to: '/clubhead/dashboard', label: 'Club Head Console', icon: LayoutDashboard },
    { to: '/clubs', label: 'Explore Clubs', icon: Compass },
    { to: '/events', label: 'Campus Events', icon: Calendar },
    { to: '/announcements', label: 'Announcements', icon: Megaphone },
    { to: '/profile', label: 'My Profile', icon: User },
  ];

  const adminNav = [
    { to: '/admin/dashboard', label: 'Admin Control Center', icon: ShieldCheck },
    { to: '/clubs', label: 'All Clubs', icon: Compass },
    { to: '/events', label: 'All Events', icon: Calendar },
    { to: '/announcements', label: 'Announcements', icon: Megaphone },
    { to: '/profile', label: 'My Profile', icon: User },
  ];

  const navItems =
    user?.role === 'admin' ? adminNav : user?.role === 'clubhead' ? clubHeadNav : studentNav;

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const SidebarContent = () => (
    <div className="flex h-full flex-col justify-between p-4">
      <div>
        <Link to="/" className="mb-6 flex items-center gap-2.5 px-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary-600 to-secondary-600 text-sm font-extrabold text-white">
            CC
          </div>
          <div>
            <span className="block text-sm font-extrabold text-slate-900 dark:text-white">
              Club Connect
            </span>
            <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              University Portal
            </span>
          </div>
        </Link>

        <div className="mb-5 rounded-2xl border border-slate-200/80 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-800/60">
          <div className="flex items-center gap-3">
            <Avatar src={user?.avatarUrl} name={user?.fullName} size="sm" />
            <div className="min-w-0">
              <p className="truncate text-sm font-bold text-slate-900 dark:text-white">
                {user?.fullName}
              </p>
              <Badge tone={getStatusTone(user?.role)} className="mt-1 capitalize">
                {user?.role === 'clubhead' ? 'Club Head' : user?.role}
              </Badge>
            </div>
          </div>
        </div>

        <nav className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-gradient-to-r from-primary-600 to-secondary-600 text-white shadow-sm'
                      : 'text-slate-600 hover:bg-primary-50 hover:text-primary-700 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
                  }`
                }
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>

      <div className="space-y-2 border-t border-slate-200 pt-4 dark:border-slate-800">
        <button
          type="button"
          onClick={toggleTheme}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
        >
          {isDark ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4" />}
          <span>{isDark ? 'Light Mode' : 'Dark Mode'}</span>
        </button>
        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-rose-600 hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-950/40"
        >
          <LogOut className="h-4 w-4" />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-surface dark:bg-slate-950">
      {/* Mobile Header */}
      <div className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-slate-200 bg-white px-4 lg:hidden dark:border-slate-800 dark:bg-slate-900">
        <button
          type="button"
          onClick={() => setSidebarOpen(true)}
          className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
          aria-label="Open sidebar"
        >
          <Menu className="h-5 w-5" />
        </button>
        <Link to="/" className="text-sm font-extrabold text-slate-900 dark:text-white">
          Club Connect
        </Link>
        <Link
          to="/announcements"
          className="relative rounded-lg p-2 text-slate-600 dark:text-slate-300"
          aria-label="Notifications"
        >
          <Bell className="h-5 w-5" />
          {unreadNotificationsCount > 0 && (
            <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-primary-600" />
          )}
        </Link>
      </div>

      <div className="mx-auto flex max-w-[1440px]">
        {/* Desktop Sidebar */}
        <aside className="sticky top-0 hidden h-screen w-64 shrink-0 border-r border-slate-200 bg-white lg:block dark:border-slate-800 dark:bg-slate-900">
          <SidebarContent />
        </aside>

        {/* Mobile Drawer Sidebar */}
        {sidebarOpen && (
          <div className="fixed inset-0 z-50 flex lg:hidden">
            <div
              className="fixed inset-0 bg-slate-950/50 backdrop-blur-sm"
              onClick={() => setSidebarOpen(false)}
            />
            <aside className="relative z-10 h-full w-72 bg-white shadow-2xl dark:bg-slate-900">
              <button
                type="button"
                onClick={() => setSidebarOpen(false)}
                className="absolute right-3 top-3 rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
                aria-label="Close sidebar"
              >
                <X className="h-5 w-5" />
              </button>
              <SidebarContent />
            </aside>
          </div>
        )}

        {/* Main Content */}
        <main className="min-w-0 flex-1 px-4 py-6 sm:px-8 lg:py-8">
          <div className="page-transition mx-auto max-w-6xl">
            {(title || subtitle) && (
              <div className="mb-6 flex flex-col justify-between gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-center dark:border-slate-800">
                <div>
                  <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                    {title}
                  </h1>
                  {subtitle && (
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{subtitle}</p>
                  )}
                </div>
                <Link to="/" className="btn-secondary self-start text-xs sm:self-auto">
                  Public Campus Home
                </Link>
              </div>
            )}
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
