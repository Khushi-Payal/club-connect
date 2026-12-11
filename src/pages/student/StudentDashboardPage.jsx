import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Bell,
  Calendar,
  CheckCheck,
  Clock,
  Compass,
  Megaphone,
  User,
  Users,
} from 'lucide-react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import StatCard from '../../components/common/StatCard';
import Avatar from '../../components/common/Avatar';
import Badge, { getStatusTone } from '../../components/common/Badge';
import EmptyState from '../../components/common/EmptyState';
import { useAuth } from '../../hooks/useAuth';
import { useData } from '../../hooks/useData';
import { formatDate, formatRelativeTime } from '../../utils/formatters';

export default function StudentDashboardPage() {
  const { user } = useAuth();
  const {
    clubs,
    memberships,
    applications,
    events,
    announcements,
    userNotifications,
    unreadNotificationsCount,
    markNotificationRead,
    markAllNotificationsRead,
  } = useData();

  const myMemberships = useMemo(
    () => memberships.filter((m) => m.userId === user.id && m.status === 'active'),
    [memberships, user.id]
  );

  const myJoinedClubs = useMemo(
    () =>
      myMemberships
        .map((m) => ({
          membership: m,
          club: clubs.find((c) => c.id === m.clubId),
        }))
        .filter((item) => item.club),
    [myMemberships, clubs]
  );

  const myApplications = useMemo(
    () =>
      applications
        .filter((a) => a.userId === user.id)
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)),
    [applications, user.id]
  );

  const pendingApps = myApplications.filter((a) => a.status === 'pending');

  const myUpcomingEvents = useMemo(
    () =>
      events
        .filter((e) => e.registeredUserIds?.includes(user.id))
        .sort((a, b) => new Date(a.date) - new Date(b.date)),
    [events, user.id]
  );

  const recentAnnouncements = useMemo(() => {
    const joinedClubIds = new Set(myMemberships.map((m) => m.clubId));
    return [...announcements]
      .filter((a) => !a.clubId || joinedClubIds.has(a.clubId))
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, 4);
  }, [announcements, myMemberships]);

  return (
    <DashboardLayout
      title={`Welcome back, ${user.fullName.split(' ')[0]}!`}
      subtitle={`${user.department} • ${user.academicYear} • ID: ${user.studentId}`}
    >
      {/* Top Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Joined Clubs"
          value={myJoinedClubs.length}
          subtitle="Active memberships"
          icon={Users}
          accent="purple"
        />
        <StatCard
          title="Pending Applications"
          value={pendingApps.length}
          subtitle="Awaiting club head review"
          icon={Clock}
          accent="amber"
        />
        <StatCard
          title="Registered Events"
          value={myUpcomingEvents.length}
          subtitle="Upcoming campus RSVPs"
          icon={Calendar}
          accent="blue"
        />
        <StatCard
          title="Notifications"
          value={unreadNotificationsCount}
          subtitle="Unread alerts"
          icon={Bell}
          accent="emerald"
        />
      </div>

      {/* Quick Actions & Student Profile Card */}
      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        <div className="card-surface p-6 lg:col-span-4">
          <div className="flex items-center gap-4">
            <Avatar src={user.avatarUrl} name={user.fullName} size="lg" />
            <div className="min-w-0">
              <h2 className="truncate text-lg font-bold text-slate-900 dark:text-white">
                {user.fullName}
              </h2>
              <p className="truncate text-xs text-slate-500 dark:text-slate-400">{user.email}</p>
              <Badge tone="purple" className="mt-2">
                {user.studentId}
              </Badge>
            </div>
          </div>
          <p className="mt-4 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
            {user.bio || 'Complete your student bio and preferences from your profile settings.'}
          </p>

          <div className="mt-5 grid grid-cols-2 gap-2">
            <Link to="/clubs" className="btn-primary justify-center px-3 py-2 text-xs">
              <Compass className="h-3.5 w-3.5" />
              Explore Clubs
            </Link>
            <Link to="/events" className="btn-secondary justify-center px-3 py-2 text-xs">
              <Calendar className="h-3.5 w-3.5" />
              Browse Events
            </Link>
            <Link to="/student/my-clubs" className="btn-secondary justify-center px-3 py-2 text-xs">
              <Users className="h-3.5 w-3.5" />
              My Clubs
            </Link>
            <Link to="/profile" className="btn-secondary justify-center px-3 py-2 text-xs">
              <User className="h-3.5 w-3.5" />
              Edit Profile
            </Link>
          </div>
        </div>

        {/* Joined Clubs & Pending Applications */}
        <div className="space-y-6 lg:col-span-8">
          <div className="card-surface p-6">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                My Active Clubs
              </h2>
              <Link
                to="/student/my-clubs"
                className="inline-flex items-center gap-1 text-xs font-semibold text-primary-600 hover:underline dark:text-primary-400"
              >
                Manage All <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            {myJoinedClubs.length === 0 ? (
              <EmptyState
                icon={Users}
                title="No clubs joined yet"
                description="Explore campus societies and submit your first membership application."
                action={
                  <Link to="/clubs" className="btn-primary text-xs">
                    Discover Clubs
                  </Link>
                }
              />
            ) : (
              <div className="grid gap-3 sm:grid-cols-2">
                {myJoinedClubs.map(({ club, membership }) => (
                  <Link
                    key={club.id}
                    to={`/clubs/${club.id}`}
                    className="flex items-center gap-3 rounded-xl border border-slate-200/80 p-3 transition hover:border-primary-300 hover:bg-primary-50/40 dark:border-slate-800 dark:hover:border-primary-700 dark:hover:bg-slate-800/60"
                  >
                    <img
                      src={club.coverImage}
                      alt={club.name}
                      className="h-12 w-12 rounded-xl object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-bold text-slate-900 dark:text-white">
                        {club.name}
                      </p>
                      <p className="truncate text-xs text-slate-500">{club.category}</p>
                      <Badge tone="purple" className="mt-1">
                        {membership.memberRole}
                      </Badge>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div className="card-surface p-6">
            <h2 className="mb-4 text-base font-bold text-slate-900 dark:text-white">
              Membership Applications
            </h2>
            {myApplications.length === 0 ? (
              <p className="text-sm text-slate-500">
                You haven’t submitted any club applications yet.
              </p>
            ) : (
              <div className="space-y-3">
                {myApplications.map((app) => {
                  const club = clubs.find((c) => c.id === app.clubId);
                  return (
                    <div
                      key={app.id}
                      className="flex flex-col justify-between gap-3 rounded-xl border border-slate-200/80 p-3.5 sm:flex-row sm:items-center dark:border-slate-800"
                    >
                      <div>
                        <Link
                          to={`/clubs/${app.clubId}`}
                          className="text-sm font-bold text-slate-900 hover:text-primary-600 dark:text-white"
                        >
                          {club?.name || 'University Club'}
                        </Link>
                        <p className="text-xs text-slate-500">
                          Role: {app.preferredPosition} • Applied {formatDate(app.createdAt)}
                        </p>
                      </div>
                      <Badge tone={getStatusTone(app.status)} className="self-start capitalize sm:self-auto">
                        {app.status}
                      </Badge>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Grid: Upcoming Events, Announcements, Notifications */}
      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        {/* Upcoming Events */}
        <div className="card-surface p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white">
              <Calendar className="h-4 w-4 text-secondary-600" />
              My Upcoming Events
            </h2>
            <Link to="/events" className="text-xs font-semibold text-primary-600 hover:underline">
              All Events
            </Link>
          </div>
          {myUpcomingEvents.length === 0 ? (
            <p className="text-sm text-slate-500">
              No event registrations yet. Browse the Events page to RSVP.
            </p>
          ) : (
            <div className="space-y-3">
              {myUpcomingEvents.map((evt) => (
                <div
                  key={evt.id}
                  className="rounded-xl border border-slate-200/80 p-3 dark:border-slate-800"
                >
                  <p className="text-sm font-bold text-slate-900 dark:text-white">{evt.title}</p>
                  <p className="mt-1 text-xs text-slate-500">
                    {formatDate(evt.date)} • {evt.time}
                  </p>
                  <p className="text-xs font-medium text-primary-600 dark:text-primary-400">
                    {evt.venue}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recent Announcements */}
        <div className="card-surface p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white">
              <Megaphone className="h-4 w-4 text-primary-600" />
              Recent Announcements
            </h2>
            <Link
              to="/announcements"
              className="text-xs font-semibold text-primary-600 hover:underline"
            >
              View All
            </Link>
          </div>
          <div className="space-y-3">
            {recentAnnouncements.map((ann) => {
              const club = ann.clubId ? clubs.find((c) => c.id === ann.clubId) : null;
              return (
                <div
                  key={ann.id}
                  className="rounded-xl border border-slate-200/80 p-3 dark:border-slate-800"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold text-primary-600 dark:text-primary-400">
                      {club ? club.name : 'Campus Notice'}
                    </span>
                    <span className="text-[10px] text-slate-400">{formatDate(ann.createdAt)}</span>
                  </div>
                  <p className="mt-1 text-sm font-bold text-slate-900 dark:text-white">
                    {ann.title}
                  </p>
                  <p className="mt-1 line-clamp-2 text-xs text-slate-600 dark:text-slate-400">
                    {ann.content}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Notifications */}
        <div className="card-surface p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white">
              <Bell className="h-4 w-4 text-emerald-600" />
              Notifications
            </h2>
            {unreadNotificationsCount > 0 && (
              <button
                type="button"
                onClick={markAllNotificationsRead}
                className="inline-flex items-center gap-1 text-xs font-semibold text-primary-600 hover:underline"
              >
                <CheckCheck className="h-3.5 w-3.5" />
                Mark all read
              </button>
            )}
          </div>
          {userNotifications.length === 0 ? (
            <p className="text-sm text-slate-500">You are all caught up!</p>
          ) : (
            <div className="space-y-2.5">
              {userNotifications.slice(0, 5).map((notif) => (
                <button
                  key={notif.id}
                  type="button"
                  onClick={() => markNotificationRead(notif.id)}
                  className={`w-full rounded-xl border p-3 text-left transition ${
                    notif.read
                      ? 'border-slate-200/70 opacity-75 dark:border-slate-800'
                      : 'border-primary-200 bg-primary-50/60 dark:border-primary-900 dark:bg-primary-950/40'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-xs font-bold text-slate-900 dark:text-white">
                      {notif.title}
                    </p>
                    <span className="text-[10px] text-slate-400">
                      {formatRelativeTime(notif.createdAt)}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                    {notif.message}
                  </p>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
