import { useMemo, useState } from 'react';
import {
  Calendar,
  Check,
  ClipboardCheck,
  FileCheck,
  Megaphone,
  Plus,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import toast from 'react-hot-toast';
import DashboardLayout from '../../components/layout/DashboardLayout';
import StatCard from '../../components/common/StatCard';
import Avatar from '../../components/common/Avatar';
import Badge, { getStatusTone } from '../../components/common/Badge';
import EmptyState from '../../components/common/EmptyState';
import Modal from '../../components/common/Modal';
import { useAuth } from '../../hooks/useAuth';
import { useData } from '../../hooks/useData';
import { MEMBER_ROLES } from '../../services/seedData';
import { formatDate } from '../../utils/formatters';

const TABS = [
  { id: 'applications', label: 'Applications', icon: FileCheck },
  { id: 'members', label: 'Members & Roles', icon: Users },
  { id: 'events', label: 'Club Events', icon: Calendar },
  { id: 'announcements', label: 'Announcements', icon: Megaphone },
  { id: 'attendance', label: 'Attendance', icon: ClipboardCheck },
];

export default function ClubHeadDashboardPage() {
  const { user } = useAuth();
  const {
    clubs,
    users,
    memberships,
    applications,
    events,
    announcements,
    attendanceSessions,
    reviewApplication,
    updateMemberRole,
    createEvent,
    deleteEvent,
    createAnnouncement,
    deleteAnnouncement,
    saveAttendanceSession,
  } = useData();

  // Enforce: Club Heads can ONLY manage clubs assigned to them
  const assignedClubs = useMemo(
    () => clubs.filter((c) => c.headId === user.id),
    [clubs, user.id]
  );

  const [selectedClubId, setSelectedClubId] = useState('all');
  const [activeTab, setActiveTab] = useState('applications');

  // Review note state
  const [reviewNotes, setReviewNotes] = useState({});

  // Create Event modal
  const [eventModalOpen, setEventModalOpen] = useState(false);
  const [eventForm, setEventForm] = useState({
    clubId: assignedClubs[0]?.id || '',
    title: '',
    date: '2027-02-15',
    time: '05:00 PM – 07:00 PM',
    venue: '',
    capacity: 80,
    category: 'Workshop',
    description: '',
  });

  // Create Announcement modal
  const [annModalOpen, setAnnModalOpen] = useState(false);
  const [annForm, setAnnForm] = useState({
    clubId: assignedClubs[0]?.id || '',
    type: 'Club Announcement',
    title: '',
    content: '',
    pinned: false,
  });

  // Attendance form state
  const [attClubId, setAttClubId] = useState(assignedClubs[0]?.id || '');
  const [attTitle, setAttTitle] = useState('');
  const [attDate, setAttDate] = useState(new Date().toISOString().slice(0, 10));
  const [attRecords, setAttRecords] = useState({});

  const assignedClubIds = useMemo(() => new Set(assignedClubs.map((c) => c.id)), [assignedClubs]);

  const filterBySelectedClub = (clubId) =>
    selectedClubId === 'all' ? assignedClubIds.has(clubId) : clubId === selectedClubId;

  const clubMemberships = useMemo(
    () => memberships.filter((m) => filterBySelectedClub(m.clubId) && m.status === 'active'),
    [memberships, selectedClubId, assignedClubIds]
  );

  const clubApplications = useMemo(
    () =>
      applications
        .filter((a) => filterBySelectedClub(a.clubId))
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)),
    [applications, selectedClubId, assignedClubIds]
  );

  const pendingApplications = clubApplications.filter((a) => a.status === 'pending');

  const clubEvents = useMemo(
    () =>
      events
        .filter((e) => filterBySelectedClub(e.clubId))
        .sort((a, b) => new Date(a.date) - new Date(b.date)),
    [events, selectedClubId, assignedClubIds]
  );

  const clubAnnouncements = useMemo(
    () =>
      announcements
        .filter((a) => a.clubId && filterBySelectedClub(a.clubId))
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)),
    [announcements, selectedClubId, assignedClubIds]
  );

  const clubAttendanceSessions = useMemo(
    () =>
      attendanceSessions
        .filter((s) => filterBySelectedClub(s.clubId))
        .sort((a, b) => new Date(b.date) - new Date(a.date)),
    [attendanceSessions, selectedClubId, assignedClubIds]
  );

  const activeAttClubMembers = useMemo(() => {
    const targetId = attClubId || assignedClubs[0]?.id;
    return memberships
      .filter((m) => m.clubId === targetId && m.status === 'active')
      .map((m) => ({
        membership: m,
        student: users.find((u) => u.id === m.userId),
      }))
      .filter((item) => item.student);
  }, [memberships, users, attClubId, assignedClubs]);

  if (assignedClubs.length === 0) {
    return (
      <DashboardLayout
        title="Club Head Console"
        subtitle="Manage your assigned clubs, members, events, and applications."
      >
        <EmptyState
          icon={Users}
          title="No Clubs Assigned Yet"
          description="You don’t currently have any clubs assigned to your account. Contact a Campus Administrator to be assigned as a Club Head."
        />
      </DashboardLayout>
    );
  }

  const handleReview = (applicationId, decision) => {
    try {
      reviewApplication({
        applicationId,
        decision,
        reviewNote: reviewNotes[applicationId] || '',
      });
      toast.success(
        decision === 'approved' ? 'Application approved & member added!' : 'Application rejected.'
      );
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleRoleChange = (membershipId, nextRole) => {
    try {
      updateMemberRole({ membershipId, memberRole: nextRole });
      toast.success(`Member role updated to ${nextRole}.`);
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleCreateEvent = (e) => {
    e.preventDefault();
    const clubId = eventForm.clubId || assignedClubs[0].id;
    try {
      createEvent({ ...eventForm, clubId });
      toast.success('Club event published!');
      setEventModalOpen(false);
      setEventForm({
        clubId: assignedClubs[0].id,
        title: '',
        date: '2027-02-15',
        time: '05:00 PM – 07:00 PM',
        venue: '',
        capacity: 80,
        category: 'Workshop',
        description: '',
      });
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleCreateAnnouncement = (e) => {
    e.preventDefault();
    const clubId = annForm.clubId || assignedClubs[0].id;
    try {
      createAnnouncement({ ...annForm, clubId });
      toast.success('Announcement published to club members!');
      setAnnModalOpen(false);
      setAnnForm({
        clubId: assignedClubs[0].id,
        type: 'Club Announcement',
        title: '',
        content: '',
        pinned: false,
      });
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleSaveAttendance = (e) => {
    e.preventDefault();
    const clubId = attClubId || assignedClubs[0].id;
    if (!attTitle.trim()) {
      toast.error('Please enter a meeting or event session title.');
      return;
    }
    const finalRecords = {};
    activeAttClubMembers.forEach(({ student }) => {
      finalRecords[student.id] = attRecords[student.id] || 'present';
    });

    try {
      saveAttendanceSession({
        clubId,
        title: attTitle,
        date: attDate,
        records: finalRecords,
      });
      toast.success('Attendance session recorded!');
      setAttTitle('');
      setAttRecords({});
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <DashboardLayout
      title="Club Head Console"
      subtitle={`Managing ${assignedClubs.map((c) => c.name).join(', ')}`}
    >
      {/* Club Filter + Quick Create */}
      <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <label htmlFor="club-scope" className="text-xs font-bold uppercase text-slate-500">
            Scope:
          </label>
          <select
            id="club-scope"
            value={selectedClubId}
            onChange={(e) => setSelectedClubId(e.target.value)}
            className="input-field w-auto py-2 text-xs font-semibold"
          >
            <option value="all">All My Assigned Clubs ({assignedClubs.length})</option>
            {assignedClubs.map((club) => (
              <option key={club.id} value={club.id}>
                {club.name}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              setEventForm((p) => ({
                ...p,
                clubId: selectedClubId === 'all' ? assignedClubs[0].id : selectedClubId,
              }));
              setEventModalOpen(true);
            }}
            className="btn-primary px-4 py-2 text-xs"
          >
            <Plus className="h-4 w-4" />
            New Event
          </button>
          <button
            type="button"
            onClick={() => {
              setAnnForm((p) => ({
                ...p,
                clubId: selectedClubId === 'all' ? assignedClubs[0].id : selectedClubId,
              }));
              setAnnModalOpen(true);
            }}
            className="btn-secondary px-4 py-2 text-xs"
          >
            <Megaphone className="h-4 w-4" />
            Publish Notice
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Assigned Clubs"
          value={assignedClubs.length}
          subtitle="Under your leadership"
          icon={Users}
          accent="purple"
        />
        <StatCard
          title="Active Members"
          value={clubMemberships.length}
          subtitle="Across selected scope"
          icon={Users}
          accent="blue"
        />
        <StatCard
          title="Pending Reviews"
          value={pendingApplications.length}
          subtitle="Membership requests"
          icon={FileCheck}
          accent="amber"
        />
        <StatCard
          title="Scheduled Events"
          value={clubEvents.length}
          subtitle={`${clubAttendanceSessions.length} attendance logs`}
          icon={Calendar}
          accent="emerald"
        />
      </div>

      {/* Navigation Tabs */}
      <div className="mt-6 flex flex-wrap gap-2 border-b border-slate-200 pb-3 dark:border-slate-800">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition ${
                isActive
                  ? 'bg-gradient-to-r from-primary-600 to-secondary-600 text-white shadow-sm'
                  : 'bg-white text-slate-600 hover:bg-slate-100 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              <Icon className="h-4 w-4" />
              {tab.label}
              {tab.id === 'applications' && pendingApplications.length > 0 && (
                <span className="rounded-full bg-white/25 px-1.5 py-0.5 text-[10px]">
                  {pendingApplications.length}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      <div className="mt-6">
        {/* Applications */}
        {activeTab === 'applications' && (
          <div className="space-y-4">
            {clubApplications.length === 0 ? (
              <EmptyState
                icon={FileCheck}
                title="No Membership Applications"
                description="Applications submitted by students to your assigned clubs will appear here."
              />
            ) : (
              clubApplications.map((app) => {
                const applicant = users.find((u) => u.id === app.userId);
                const club = clubs.find((c) => c.id === app.clubId);
                return (
                  <div key={app.id} className="card-surface p-5">
                    <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
                      <div className="flex items-start gap-3.5">
                        <Avatar src={applicant?.avatarUrl} name={applicant?.fullName} size="md" />
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="text-base font-bold text-slate-900 dark:text-white">
                              {applicant?.fullName || 'Student'}
                            </h3>
                            <Badge tone="purple">{club?.name}</Badge>
                            <Badge tone={getStatusTone(app.status)} className="capitalize">
                              {app.status}
                            </Badge>
                          </div>
                          <p className="mt-0.5 text-xs text-slate-500">
                            {applicant?.department} • {applicant?.academicYear} • Role:{' '}
                            <span className="font-semibold text-slate-700 dark:text-slate-300">
                              {app.preferredPosition}
                            </span>
                          </p>
                          <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">
                            “{app.motivation}”
                          </p>
                        </div>
                      </div>

                      {app.status === 'pending' && (
                        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                          <input
                            type="text"
                            placeholder="Optional note..."
                            value={reviewNotes[app.id] || ''}
                            onChange={(e) =>
                              setReviewNotes((p) => ({ ...p, [app.id]: e.target.value }))
                            }
                            className="input-field py-1.5 text-xs sm:w-44"
                          />
                          <div className="flex gap-2">
                            <button
                              type="button"
                              onClick={() => handleReview(app.id, 'approved')}
                              className="inline-flex items-center gap-1 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-emerald-700"
                            >
                              <Check className="h-3.5 w-3.5" />
                              Approve
                            </button>
                            <button
                              type="button"
                              onClick={() => handleReview(app.id, 'rejected')}
                              className="inline-flex items-center gap-1 rounded-xl bg-rose-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-rose-700"
                            >
                              <X className="h-3.5 w-3.5" />
                              Reject
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        )}

        {/* Members & Role Assignment */}
        {activeTab === 'members' && (
          <div className="card-surface overflow-hidden">
            {clubMemberships.length === 0 ? (
              <div className="p-8 text-center text-sm text-slate-500">
                No active members found in this scope.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-500 dark:border-slate-800 dark:bg-slate-800/60">
                    <tr>
                      <th className="px-5 py-3.5">Member</th>
                      <th className="px-5 py-3.5">Club</th>
                      <th className="px-5 py-3.5">Department</th>
                      <th className="px-5 py-3.5">Joined</th>
                      <th className="px-5 py-3.5">Assigned Role</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {clubMemberships.map((m) => {
                      const student = users.find((u) => u.id === m.userId);
                      const club = clubs.find((c) => c.id === m.clubId);
                      return (
                        <tr key={m.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                          <td className="px-5 py-3.5">
                            <div className="flex items-center gap-3">
                              <Avatar src={student?.avatarUrl} name={student?.fullName} size="xs" />
                              <div>
                                <p className="font-bold text-slate-900 dark:text-white">
                                  {student?.fullName}
                                </p>
                                <p className="text-xs text-slate-500">{student?.email}</p>
                              </div>
                            </div>
                          </td>
                          <td className="px-5 py-3.5 font-medium">{club?.name}</td>
                          <td className="px-5 py-3.5 text-xs text-slate-600 dark:text-slate-400">
                            {student?.department}
                          </td>
                          <td className="px-5 py-3.5 text-xs text-slate-500">
                            {formatDate(m.joinedAt)}
                          </td>
                          <td className="px-5 py-3.5">
                            <select
                              value={m.memberRole}
                              onChange={(e) => handleRoleChange(m.id, e.target.value)}
                              className="input-field py-1.5 text-xs"
                              aria-label={`Assign role for ${student?.fullName}`}
                            >
                              {MEMBER_ROLES.map((role) => (
                                <option key={role} value={role}>
                                  {role}
                                </option>
                              ))}
                              {!MEMBER_ROLES.includes(m.memberRole) && (
                                <option value={m.memberRole}>{m.memberRole}</option>
                              )}
                            </select>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* Events */}
        {activeTab === 'events' && (
          <div className="space-y-4">
            {clubEvents.length === 0 ? (
              <EmptyState
                icon={Calendar}
                title="No Club Events Yet"
                description="Create workshops, meetings, or competitions for your members."
                action={
                  <button
                    type="button"
                    onClick={() => setEventModalOpen(true)}
                    className="btn-primary text-xs"
                  >
                    Create First Event
                  </button>
                }
              />
            ) : (
              <div className="grid gap-4 md:grid-cols-2">
                {clubEvents.map((evt) => {
                  const club = clubs.find((c) => c.id === evt.clubId);
                  return (
                    <div key={evt.id} className="card-surface flex flex-col justify-between p-5">
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <Badge tone="purple">{club?.name}</Badge>
                          <Badge tone="blue">{evt.category}</Badge>
                        </div>
                        <h3 className="mt-3 text-base font-bold text-slate-900 dark:text-white">
                          {evt.title}
                        </h3>
                        <p className="mt-1 text-xs text-slate-500">
                          {formatDate(evt.date)} • {evt.time} • {evt.venue}
                        </p>
                        <p className="mt-2 text-xs text-slate-600 dark:text-slate-300">
                          {evt.description}
                        </p>
                      </div>
                      <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 dark:border-slate-800">
                        <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                          {evt.registeredUserIds?.length || 0} / {evt.capacity} registered
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            deleteEvent(evt.id);
                            toast.success('Event deleted.');
                          }}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-rose-600 hover:underline"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          Delete
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* Announcements */}
        {activeTab === 'announcements' && (
          <div className="space-y-4">
            {clubAnnouncements.length === 0 ? (
              <EmptyState
                icon={Megaphone}
                title="No Announcements Published"
                description="Share meeting updates or event reminders with your club members."
                action={
                  <button
                    type="button"
                    onClick={() => setAnnModalOpen(true)}
                    className="btn-primary text-xs"
                  >
                    Publish Notice
                  </button>
                }
              />
            ) : (
              clubAnnouncements.map((ann) => {
                const club = clubs.find((c) => c.id === ann.clubId);
                return (
                  <div key={ann.id} className="card-surface p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <Badge tone="purple">{club?.name}</Badge>
                        <Badge tone="blue">{ann.type}</Badge>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          deleteAnnouncement(ann.id);
                          toast.success('Announcement removed.');
                        }}
                        className="text-xs font-semibold text-rose-600 hover:underline"
                      >
                        Delete
                      </button>
                    </div>
                    <h3 className="mt-2.5 text-base font-bold text-slate-900 dark:text-white">
                      {ann.title}
                    </h3>
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{ann.content}</p>
                  </div>
                );
              })
            )}
          </div>
        )}

        {/* Attendance Tracking */}
        {activeTab === 'attendance' && (
          <div className="grid gap-6 lg:grid-cols-12">
            <form onSubmit={handleSaveAttendance} className="card-surface p-6 lg:col-span-7">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Mark Session Attendance
              </h3>
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block text-xs font-semibold">Club</label>
                  <select
                    value={attClubId || assignedClubs[0].id}
                    onChange={(e) => {
                      setAttClubId(e.target.value);
                      setAttRecords({});
                    }}
                    className="input-field py-2 text-xs"
                  >
                    {assignedClubs.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold">Session / Meeting Title</label>
                  <input
                    type="text"
                    value={attTitle}
                    onChange={(e) => setAttTitle(e.target.value)}
                    placeholder="e.g. Weekly Lab #12"
                    className="input-field py-2 text-xs"
                    required
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold">Date</label>
                  <input
                    type="date"
                    value={attDate}
                    onChange={(e) => setAttDate(e.target.value)}
                    className="input-field py-2 text-xs"
                    required
                  />
                </div>
              </div>

              <div className="mt-4 space-y-2">
                {activeAttClubMembers.length === 0 ? (
                  <p className="text-xs text-slate-500">No active members in this club yet.</p>
                ) : (
                  activeAttClubMembers.map(({ student }) => {
                    const current = attRecords[student.id] || 'present';
                    return (
                      <div
                        key={student.id}
                        className="flex flex-col justify-between gap-2 rounded-xl border border-slate-200/80 p-3 sm:flex-row sm:items-center dark:border-slate-800"
                      >
                        <div className="flex items-center gap-2.5">
                          <Avatar src={student.avatarUrl} name={student.fullName} size="xs" />
                          <div>
                            <p className="text-xs font-bold text-slate-900 dark:text-white">
                              {student.fullName}
                            </p>
                            <p className="text-[11px] text-slate-500">{student.studentId}</p>
                          </div>
                        </div>
                        <div className="flex gap-1.5">
                          {['present', 'absent', 'excused'].map((status) => (
                            <button
                              key={status}
                              type="button"
                              onClick={() =>
                                setAttRecords((prev) => ({ ...prev, [student.id]: status }))
                              }
                              className={`rounded-lg px-2.5 py-1 text-[11px] font-bold capitalize transition ${
                                current === status
                                  ? status === 'present'
                                    ? 'bg-emerald-600 text-white'
                                    : status === 'absent'
                                      ? 'bg-rose-600 text-white'
                                      : 'bg-amber-500 text-white'
                                  : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                              }`}
                            >
                              {status}
                            </button>
                          ))}
                        </div>
                      </div>
                    );
                  })
                )}
              </div>

              {activeAttClubMembers.length > 0 && (
                <button type="submit" className="btn-primary mt-5 w-full justify-center text-xs">
                  Save Attendance Record
                </button>
              )}
            </form>

            <div className="card-surface p-6 lg:col-span-5">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Recent Attendance History
              </h3>
              <div className="mt-4 space-y-3">
                {clubAttendanceSessions.length === 0 ? (
                  <p className="text-xs text-slate-500">No attendance sessions logged yet.</p>
                ) : (
                  clubAttendanceSessions.map((session) => {
                    const club = clubs.find((c) => c.id === session.clubId);
                    const values = Object.values(session.records || {});
                    const presentCount = values.filter((v) => v === 'present').length;
                    return (
                      <div
                        key={session.id}
                        className="rounded-xl border border-slate-200/80 p-3.5 dark:border-slate-800"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <Badge tone="purple">{club?.name}</Badge>
                          <span className="text-[11px] text-slate-400">
                            {formatDate(session.date)}
                          </span>
                        </div>
                        <p className="mt-2 text-sm font-bold text-slate-900 dark:text-white">
                          {session.title}
                        </p>
                        <p className="mt-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                          {presentCount} / {values.length} marked present
                        </p>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Create Event Modal */}
      <Modal
        isOpen={eventModalOpen}
        onClose={() => setEventModalOpen(false)}
        title="Create Club Event"
        subtitle="Publish a new event to your club members and the campus calendar."
      >
        <form onSubmit={handleCreateEvent} className="space-y-3.5">
          <div>
            <label className="mb-1 block text-xs font-semibold">Hosting Club</label>
            <select
              value={eventForm.clubId}
              onChange={(e) => setEventForm((p) => ({ ...p, clubId: e.target.value }))}
              className="input-field"
            >
              {assignedClubs.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold">Event Title</label>
            <input
              type="text"
              value={eventForm.title}
              onChange={(e) => setEventForm((p) => ({ ...p, title: e.target.value }))}
              placeholder="e.g. React & Tailwind Hands-On Bootcamp"
              className="input-field"
              required
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-xs font-semibold">Date</label>
              <input
                type="date"
                value={eventForm.date}
                onChange={(e) => setEventForm((p) => ({ ...p, date: e.target.value }))}
                className="input-field"
                required
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold">Time</label>
              <input
                type="text"
                value={eventForm.time}
                onChange={(e) => setEventForm((p) => ({ ...p, time: e.target.value }))}
                className="input-field"
                required
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-xs font-semibold">Venue</label>
              <input
                type="text"
                value={eventForm.venue}
                onChange={(e) => setEventForm((p) => ({ ...p, venue: e.target.value }))}
                placeholder="e.g. Innovation Lab 302"
                className="input-field"
                required
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold">Capacity</label>
              <input
                type="number"
                min={5}
                value={eventForm.capacity}
                onChange={(e) => setEventForm((p) => ({ ...p, capacity: e.target.value }))}
                className="input-field"
                required
              />
            </div>
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold">Description</label>
            <textarea
              rows={3}
              value={eventForm.description}
              onChange={(e) => setEventForm((p) => ({ ...p, description: e.target.value }))}
              className="input-field"
              required
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setEventModalOpen(false)}
              className="btn-secondary text-xs"
            >
              Cancel
            </button>
            <button type="submit" className="btn-primary text-xs">
              Publish Event
            </button>
          </div>
        </form>
      </Modal>

      {/* Create Announcement Modal */}
      <Modal
        isOpen={annModalOpen}
        onClose={() => setAnnModalOpen(false)}
        title="Publish Club Announcement"
      >
        <form onSubmit={handleCreateAnnouncement} className="space-y-3.5">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-xs font-semibold">Club</label>
              <select
                value={annForm.clubId}
                onChange={(e) => setAnnForm((p) => ({ ...p, clubId: e.target.value }))}
                className="input-field"
              >
                {assignedClubs.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold">Category</label>
              <select
                value={annForm.type}
                onChange={(e) => setAnnForm((p) => ({ ...p, type: e.target.value }))}
                className="input-field"
              >
                <option value="Club Announcement">Club Announcement</option>
                <option value="Meeting Update">Meeting Update</option>
                <option value="Important Notice">Important Notice</option>
                <option value="Event Reminder">Event Reminder</option>
              </select>
            </div>
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold">Title</label>
            <input
              type="text"
              value={annForm.title}
              onChange={(e) => setAnnForm((p) => ({ ...p, title: e.target.value }))}
              className="input-field"
              required
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold">Message</label>
            <textarea
              rows={4}
              value={annForm.content}
              onChange={(e) => setAnnForm((p) => ({ ...p, content: e.target.value }))}
              className="input-field"
              required
            />
          </div>
          <label className="flex items-center gap-2 text-xs font-semibold">
            <input
              type="checkbox"
              checked={annForm.pinned}
              onChange={(e) => setAnnForm((p) => ({ ...p, pinned: e.target.checked }))}
              className="h-4 w-4 rounded border-slate-300 text-primary-600"
            />
            Pin to top of announcements board
          </label>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setAnnModalOpen(false)}
              className="btn-secondary text-xs"
            >
              Cancel
            </button>
            <button type="submit" className="btn-primary text-xs">
              Publish Announcement
            </button>
          </div>
        </form>
      </Modal>
    </DashboardLayout>
  );
}
