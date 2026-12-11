import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, LogOut, Mail, Users } from 'lucide-react';
import toast from 'react-hot-toast';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Badge from '../../components/common/Badge';
import Avatar from '../../components/common/Avatar';
import EmptyState from '../../components/common/EmptyState';
import { useAuth } from '../../hooks/useAuth';
import { useData } from '../../hooks/useData';
import { formatDate } from '../../utils/formatters';

export default function MyClubsPage() {
  const { user } = useAuth();
  const { clubs, memberships, events, getClubHead, leaveClub } = useData();

  const joinedEntries = useMemo(() => {
    return memberships
      .filter((m) => m.userId === user.id && m.status === 'active')
      .map((m) => {
        const club = clubs.find((c) => c.id === m.clubId);
        const clubHead = club ? getClubHead(club.headId) : null;
        const upcomingActivities = events
          .filter((e) => e.clubId === m.clubId)
          .sort((a, b) => new Date(a.date) - new Date(b.date));
        return { membership: m, club, clubHead, upcomingActivities };
      })
      .filter((entry) => entry.club);
  }, [memberships, clubs, events, user.id, getClubHead]);

  const handleLeaveClub = (club) => {
    leaveClub({ clubId: club.id, userId: user.id });
    toast.success(`You have left ${club.name}.`);
  };

  return (
    <DashboardLayout
      title="My Clubs & Societies"
      subtitle="View your active memberships, club leadership contacts, and upcoming activities."
    >
      {joinedEntries.length === 0 ? (
        <EmptyState
          icon={Users}
          title="You haven’t joined any clubs yet"
          description="Browse the campus directory and apply to clubs that match your academic or creative interests."
          action={
            <Link to="/clubs" className="btn-primary text-xs">
              Explore University Clubs
            </Link>
          }
        />
      ) : (
        <div className="space-y-6">
          {joinedEntries.map(({ membership, club, clubHead, upcomingActivities }) => (
            <div key={club.id} className="card-surface overflow-hidden">
              <div className="grid md:grid-cols-12">
                <div className="md:col-span-4">
                  <img
                    src={club.coverImage}
                    alt={club.name}
                    className="h-52 w-full object-cover md:h-full"
                  />
                </div>
                <div className="p-6 md:col-span-8">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge tone="purple">{club.category}</Badge>
                        <Badge tone="green">Active • {membership.memberRole}</Badge>
                      </div>
                      <h2 className="mt-2 text-xl font-extrabold text-slate-900 dark:text-white">
                        {club.name}
                      </h2>
                      <p className="mt-1 text-xs text-slate-500">
                        Joined {formatDate(membership.joinedAt)} • {club.meetingSchedule}
                      </p>
                    </div>

                    <div className="flex gap-2">
                      <Link to={`/clubs/${club.id}`} className="btn-secondary px-3 py-1.5 text-xs">
                        Club Page
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                      <button
                        type="button"
                        onClick={() => handleLeaveClub(club)}
                        className="inline-flex items-center gap-1 rounded-xl border border-rose-200 px-3 py-1.5 text-xs font-semibold text-rose-600 hover:bg-rose-50 dark:border-rose-900 dark:text-rose-400 dark:hover:bg-rose-950/40"
                      >
                        <LogOut className="h-3.5 w-3.5" />
                        Leave
                      </button>
                    </div>
                  </div>

                  <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
                    {club.description}
                  </p>

                  <div className="mt-5 grid gap-4 border-t border-slate-100 pt-4 sm:grid-cols-2 dark:border-slate-800">
                    {/* Club Head */}
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        Club Head
                      </p>
                      {clubHead ? (
                        <div className="mt-2 flex items-center gap-3">
                          <Avatar src={clubHead.avatarUrl} name={clubHead.fullName} size="sm" />
                          <div>
                            <p className="text-sm font-bold text-slate-900 dark:text-white">
                              {clubHead.fullName}
                            </p>
                            <p className="flex items-center gap-1 text-xs text-slate-500">
                              <Mail className="h-3 w-3" />
                              {clubHead.email}
                            </p>
                          </div>
                        </div>
                      ) : (
                        <p className="mt-2 text-xs text-slate-500">Unassigned</p>
                      )}
                    </div>

                    {/* Upcoming Activities */}
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        Upcoming Club Activities
                      </p>
                      {upcomingActivities.length === 0 ? (
                        <p className="mt-2 text-xs text-slate-500">
                          Regular weekly meetings: {club.meetingSchedule}
                        </p>
                      ) : (
                        <ul className="mt-2 space-y-1.5">
                          {upcomingActivities.slice(0, 2).map((evt) => (
                            <li
                              key={evt.id}
                              className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300"
                            >
                              <Calendar className="h-3.5 w-3.5 shrink-0 text-primary-600" />
                              <span className="truncate font-semibold">{evt.title}</span>
                              <span className="shrink-0 text-slate-400">
                                ({formatDate(evt.date)})
                              </span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </DashboardLayout>
  );
}
