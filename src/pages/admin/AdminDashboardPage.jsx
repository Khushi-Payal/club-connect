import { useMemo, useState } from 'react';
import {
  BarChart3,
  Building2,
  Calendar,
  Check,
  FileCheck,
  Megaphone,
  Plus,
  Search,
  ShieldCheck,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import toast from 'react-hot-toast';
import DashboardLayout from '../../components/layout/DashboardLayout';
import StatCard from '../../components/common/StatCard';
import Avatar from '../../components/common/Avatar';
import Badge, { getStatusTone } from '../../components/common/Badge';
import Modal from '../../components/common/Modal';
import { useAuth } from '../../hooks/useAuth';
import { useData } from '../../hooks/useData';
import { CLUB_CATEGORIES } from '../../services/seedData';
import { formatDate } from '../../utils/formatters';

const ADMIN_TABS = [
  { id: 'overview', label: 'Platform Stats', icon: BarChart3 },
  { id: 'clubs', label: 'Manage Clubs & Heads', icon: Building2 },
  { id: 'users', label: 'Manage Accounts', icon: Users },
  { id: 'applications', label: 'Applications', icon: FileCheck },
  { id: 'events', label: 'Events', icon: Calendar },
  { id: 'announcements', label: 'Announcements', icon: Megaphone },
];

export default function AdminDashboardPage() {
  const { user: activeAdmin } = useAuth();
  const {
    users,
    clubs,
    memberships,
    applications,
    events,
    announcements,
    contactMessages,
    getClubMemberCount,
    adminSaveClub,
    adminDeleteClub,
    adminAssignClubHead,
    adminUpdateUser,
    adminDeleteUser,
    reviewApplication,
    createEvent,
    deleteEvent,
    createAnnouncement,
    deleteAnnouncement,
  } = useData();

  const [activeTab, setActiveTab] = useState('overview');
  const [userSearch, setUserSearch] = useState('');

  // Club Modal
  const [clubModalOpen, setClubModalOpen] = useState(false);
  const [clubForm, setClubForm] = useState({
    id: '',
    name: '',
    category: CLUB_CATEGORIES[1],
    tagline: '',
    description: '',
    mission: '',
    activities: '',
    availablePositions: 'Member, Coordinator',
    meetingSchedule: 'Weekly • 5:00 PM',
    headId: '',
    coverImage: '',
    featured: false,
  });

  // Event Modal
  const [eventModalOpen, setEventModalOpen] = useState(false);
  const [eventForm, setEventForm] = useState({
    clubId: clubs[0]?.id || '',
    title: '',
    date: '2027-02-20',
    time: '04:00 PM – 06:00 PM',
    venue: '',
    capacity: 120,
    category: 'Workshop',
    description: '',
  });

  // Announcement Modal
  const [annModalOpen, setAnnModalOpen] = useState(false);
  const [annForm, setAnnForm] = useState({
    clubId: '',
    type: 'Important Notice',
    title: '',
    content: '',
    pinned: true,
  });

  const studentsCount = users.filter((u) => u.role === 'student').length;
  const clubHeadsCount = users.filter((u) => u.role === 'clubhead').length;
  const assignableHeadUsers = users.filter((u) => u.role !== 'admin');

  const filteredUsers = useMemo(() => {
    const q = userSearch.trim().toLowerCase();
    return users.filter(
      (u) =>
        !q ||
        u.fullName.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q) ||
        u.studentId.toLowerCase().includes(q) ||
        u.department.toLowerCase().includes(q)
    );
  }, [users, userSearch]);

  const categoryBreakdown = useMemo(() => {
    const map = {};
    clubs.forEach((c) => {
      map[c.category] = (map[c.category] || 0) + 1;
    });
    return Object.entries(map).sort((a, b) => b[1] - a[1]);
  }, [clubs]);

  const openNewClubModal = () => {
    setClubForm({
      id: '',
      name: '',
      category: CLUB_CATEGORIES[1],
      tagline: '',
      description: '',
      mission: '',
      activities: 'Weekly Meetup, Annual Showcase',
      availablePositions: 'Member, Event Coordinator',
      meetingSchedule: 'Every Wednesday, 5:00 PM',
      headId: '',
      coverImage: '',
      featured: false,
    });
    setClubModalOpen(true);
  };

  const openEditClubModal = (club) => {
    setClubForm({
      ...club,
      activities: (club.activities || []).join(', '),
      availablePositions: (club.availablePositions || []).join(', '),
      headId: club.headId || '',
    });
    setClubModalOpen(true);
  };

  const handleSaveClub = (e) => {
    e.preventDefault();
    try {
      adminSaveClub(clubForm);
      toast.success(clubForm.id ? 'Club updated!' : 'New university club created!');
      setClubModalOpen(false);
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleAssignHead = (clubId, headId) => {
    try {
      adminAssignClubHead(clubId, headId || null);
      toast.success('Club Head assignment updated.');
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleSaveEvent = (e) => {
    e.preventDefault();
    try {
      createEvent({ ...eventForm, clubId: eventForm.clubId || clubs[0]?.id });
      toast.success('Event created successfully!');
      setEventModalOpen(false);
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleSaveAnnouncement = (e) => {
    e.preventDefault();
    try {
      createAnnouncement({ ...annForm, clubId: annForm.clubId || null });
      toast.success('Announcement published!');
      setAnnModalOpen(false);
      setAnnForm({
        clubId: '',
        type: 'Important Notice',
        title: '',
        content: '',
        pinned: true,
      });
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <DashboardLayout
      title="Admin Control Center"
      subtitle="Platform governance, club & leadership management, user accounts, and campus analytics."
    >
      {/* KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Students"
          value={studentsCount}
          subtitle={`${users.length} total accounts`}
          icon={Users}
          accent="purple"
        />
        <StatCard
          title="Total Clubs"
          value={clubs.length}
          subtitle={`${memberships.length} active memberships`}
          icon={Building2}
          accent="blue"
        />
        <StatCard
          title="Club Heads"
          value={clubHeadsCount}
          subtitle="Assigned student leaders"
          icon={ShieldCheck}
          accent="emerald"
        />
        <StatCard
          title="Total Events"
          value={events.length}
          subtitle={`${applications.filter((a) => a.status === 'pending').length} pending apps`}
          icon={Calendar}
          accent="amber"
        />
      </div>

      {/* Tabs */}
      <div className="mt-6 flex flex-wrap gap-2 border-b border-slate-200 pb-3 dark:border-slate-800">
        {ADMIN_TABS.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition ${
                active
                  ? 'bg-gradient-to-r from-primary-600 to-secondary-600 text-white shadow-sm'
                  : 'bg-white text-slate-600 hover:bg-slate-100 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              <Icon className="h-4 w-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="mt-6">
        {/* Overview & Platform Stats */}
        {activeTab === 'overview' && (
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="card-surface p-6 lg:col-span-6">
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                Clubs by Category
              </h2>
              <div className="mt-4 space-y-3">
                {categoryBreakdown.map(([cat, count]) => {
                  const pct = Math.round((count / Math.max(clubs.length, 1)) * 100);
                  return (
                    <div key={cat}>
                      <div className="mb-1 flex justify-between text-xs font-semibold">
                        <span>{cat}</span>
                        <span className="text-primary-600 dark:text-primary-400">
                          {count} clubs ({pct}%)
                        </span>
                      </div>
                      <div className="h-2.5 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-primary-600 to-secondary-600"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="card-surface p-6 lg:col-span-6">
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                Top Clubs by Active Members & Inquiries
              </h2>
              <div className="mt-4 space-y-2.5">
                {[...clubs]
                  .sort((a, b) => getClubMemberCount(b.id) - getClubMemberCount(a.id))
                  .slice(0, 5)
                  .map((c) => (
                    <div
                      key={c.id}
                      className="flex items-center justify-between rounded-xl border border-slate-200/80 px-4 py-2.5 dark:border-slate-800"
                    >
                      <div>
                        <p className="text-sm font-bold text-slate-900 dark:text-white">{c.name}</p>
                        <p className="text-xs text-slate-500">{c.category}</p>
                      </div>
                      <Badge tone="purple">
                        {getClubMemberCount(c.id)}{' '}
                        {getClubMemberCount(c.id) === 1 ? 'member' : 'members'}
                      </Badge>
                    </div>
                  ))}
              </div>
              <p className="mt-4 text-xs text-slate-500">
                Submitted Contact Inquiries: <strong>{contactMessages.length}</strong>
              </p>
            </div>
          </div>
        )}

        {/* Manage Clubs & Assign Club Heads */}
        {activeTab === 'clubs' && (
          <div className="space-y-4">
            <div className="flex justify-end">
              <button type="button" onClick={openNewClubModal} className="btn-primary text-xs">
                <Plus className="h-4 w-4" />
                Create New Club
              </button>
            </div>

            <div className="card-surface overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-500 dark:border-slate-800 dark:bg-slate-800/60">
                  <tr>
                    <th className="px-5 py-3.5">Club</th>
                    <th className="px-5 py-3.5">Category</th>
                    <th className="px-5 py-3.5">Members</th>
                    <th className="px-5 py-3.5">Assigned Club Head</th>
                    <th className="px-5 py-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {clubs.map((club) => (
                    <tr key={club.id}>
                      <td className="px-5 py-3.5 font-bold text-slate-900 dark:text-white">
                        {club.name}
                      </td>
                      <td className="px-5 py-3.5">
                        <Badge tone="purple">{club.category}</Badge>
                      </td>
                      <td className="px-5 py-3.5 text-xs font-semibold">
                        {getClubMemberCount(club.id)}
                      </td>
                      <td className="px-5 py-3.5">
                        <select
                          value={club.headId || ''}
                          onChange={(e) => handleAssignHead(club.id, e.target.value)}
                          className="input-field py-1.5 text-xs"
                          aria-label={`Assign club head for ${club.name}`}
                        >
                          <option value="">Unassigned</option>
                          {assignableHeadUsers.map((u) => (
                            <option key={u.id} value={u.id}>
                              {u.fullName} ({u.role})
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        <div className="inline-flex gap-2">
                          <button
                            type="button"
                            onClick={() => openEditClubModal(club)}
                            className="rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-semibold hover:border-primary-400 dark:border-slate-700"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              adminDeleteClub(club.id);
                              toast.success(`${club.name} removed.`);
                            }}
                            className="rounded-lg border border-rose-200 px-2.5 py-1 text-xs font-semibold text-rose-600 hover:bg-rose-50 dark:border-rose-900 dark:text-rose-400"
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Manage User Accounts */}
        {activeTab === 'users' && (
          <div className="space-y-4">
            <div className="relative max-w-md">
              <Search className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
              <input
                type="search"
                value={userSearch}
                onChange={(e) => setUserSearch(e.target.value)}
                placeholder="Search students, club heads, or IDs..."
                className="input-field pl-10"
              />
            </div>

            <div className="card-surface overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-500 dark:border-slate-800 dark:bg-slate-800/60">
                  <tr>
                    <th className="px-5 py-3.5">User</th>
                    <th className="px-5 py-3.5">Student / Staff ID</th>
                    <th className="px-5 py-3.5">Department</th>
                    <th className="px-5 py-3.5">Role</th>
                    <th className="px-5 py-3.5">Status</th>
                    <th className="px-5 py-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {filteredUsers.map((u) => {
                    const isSelf = u.id === activeAdmin.id;
                    return (
                      <tr key={u.id}>
                        <td className="px-5 py-3.5">
                          <div className="flex items-center gap-3">
                            <Avatar src={u.avatarUrl} name={u.fullName} size="xs" />
                            <div>
                              <p className="font-bold text-slate-900 dark:text-white">
                                {u.fullName}
                              </p>
                              <p className="text-xs text-slate-500">{u.email}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-5 py-3.5 font-mono text-xs">{u.studentId}</td>
                        <td className="px-5 py-3.5 text-xs text-slate-600 dark:text-slate-400">
                          {u.department}
                        </td>
                        <td className="px-5 py-3.5">
                          <select
                            disabled={isSelf}
                            value={u.role}
                            onChange={(e) => {
                              adminUpdateUser(u.id, { role: e.target.value });
                              toast.success(`Updated role for ${u.fullName}.`);
                            }}
                            className="input-field py-1.5 text-xs disabled:opacity-60"
                          >
                            <option value="student">Student</option>
                            <option value="clubhead">Club Head</option>
                            <option value="admin">Admin</option>
                          </select>
                        </td>
                        <td className="px-5 py-3.5">
                          <Badge tone={getStatusTone(u.status)} className="capitalize">
                            {u.status}
                          </Badge>
                        </td>
                        <td className="px-5 py-3.5 text-right">
                          {!isSelf && (
                            <div className="inline-flex gap-2">
                              <button
                                type="button"
                                onClick={() => {
                                  const nextStatus =
                                    u.status === 'active' ? 'suspended' : 'active';
                                  adminUpdateUser(u.id, { status: nextStatus });
                                  toast.success(
                                    `${u.fullName} is now ${nextStatus}.`
                                  );
                                }}
                                className="rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-semibold dark:border-slate-700"
                              >
                                {u.status === 'active' ? 'Suspend' : 'Activate'}
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  adminDeleteUser(u.id);
                                  toast.success(`Removed account ${u.fullName}.`);
                                }}
                                className="rounded-lg border border-rose-200 px-2.5 py-1 text-xs font-semibold text-rose-600 dark:border-rose-900 dark:text-rose-400"
                              >
                                Remove
                              </button>
                            </div>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* All Applications */}
        {activeTab === 'applications' && (
          <div className="space-y-3">
            {applications.map((app) => {
              const applicant = users.find((u) => u.id === app.userId);
              const club = clubs.find((c) => c.id === app.clubId);
              return (
                <div
                  key={app.id}
                  className="card-surface flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-bold text-slate-900 dark:text-white">
                        {applicant?.fullName || 'Student'}
                      </span>
                      <Badge tone="purple">{club?.name}</Badge>
                      <Badge tone={getStatusTone(app.status)} className="capitalize">
                        {app.status}
                      </Badge>
                    </div>
                    <p className="mt-1 text-xs text-slate-500">
                      Position: {app.preferredPosition} • {formatDate(app.createdAt)}
                    </p>
                    <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
                      {app.motivation}
                    </p>
                  </div>
                  {app.status === 'pending' && (
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          reviewApplication({ applicationId: app.id, decision: 'approved' });
                          toast.success('Application approved.');
                        }}
                        className="inline-flex items-center gap-1 rounded-xl bg-emerald-600 px-3 py-2 text-xs font-bold text-white"
                      >
                        <Check className="h-3.5 w-3.5" />
                        Approve
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          reviewApplication({ applicationId: app.id, decision: 'rejected' });
                          toast.success('Application rejected.');
                        }}
                        className="inline-flex items-center gap-1 rounded-xl bg-rose-600 px-3 py-2 text-xs font-bold text-white"
                      >
                        <X className="h-3.5 w-3.5" />
                        Reject
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* Manage Events */}
        {activeTab === 'events' && (
          <div className="space-y-4">
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => {
                  setEventForm((p) => ({ ...p, clubId: clubs[0]?.id || '' }));
                  setEventModalOpen(true);
                }}
                className="btn-primary text-xs"
              >
                <Plus className="h-4 w-4" />
                Add Campus Event
              </button>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {events.map((evt) => {
                const club = clubs.find((c) => c.id === evt.clubId);
                return (
                  <div key={evt.id} className="card-surface flex items-start justify-between gap-4 p-5">
                    <div>
                      <Badge tone="purple">{club?.name || 'Club'}</Badge>
                      <h3 className="mt-2 text-base font-bold text-slate-900 dark:text-white">
                        {evt.title}
                      </h3>
                      <p className="mt-1 text-xs text-slate-500">
                        {formatDate(evt.date)} • {evt.time} • {evt.venue}
                      </p>
                      <p className="mt-1 text-xs font-semibold text-secondary-600">
                        {evt.registeredUserIds?.length || 0} / {evt.capacity} registered
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        deleteEvent(evt.id);
                        toast.success('Event removed.');
                      }}
                      className="rounded-lg p-2 text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40"
                      aria-label="Delete event"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Manage Announcements */}
        {activeTab === 'announcements' && (
          <div className="space-y-4">
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setAnnModalOpen(true)}
                className="btn-primary text-xs"
              >
                <Plus className="h-4 w-4" />
                Publish Campus Notice
              </button>
            </div>
            {announcements.map((ann) => {
              const club = ann.clubId ? clubs.find((c) => c.id === ann.clubId) : null;
              return (
                <div key={ann.id} className="card-surface flex items-start justify-between gap-4 p-5">
                  <div>
                    <div className="flex flex-wrap gap-2">
                      <Badge tone="purple">{club ? club.name : 'Campus-Wide'}</Badge>
                      <Badge tone="blue">{ann.type}</Badge>
                    </div>
                    <h3 className="mt-2 text-base font-bold text-slate-900 dark:text-white">
                      {ann.title}
                    </h3>
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{ann.content}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      deleteAnnouncement(ann.id);
                      toast.success('Announcement deleted.');
                    }}
                    className="rounded-lg p-2 text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40"
                    aria-label="Delete announcement"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Create/Edit Club Modal */}
      <Modal
        isOpen={clubModalOpen}
        onClose={() => setClubModalOpen(false)}
        title={clubForm.id ? `Edit ${clubForm.name}` : 'Create New University Club'}
      >
        <form onSubmit={handleSaveClub} className="space-y-3.5">
          <div>
            <label className="mb-1 block text-xs font-semibold">Club Name</label>
            <input
              type="text"
              value={clubForm.name}
              onChange={(e) => setClubForm((p) => ({ ...p, name: e.target.value }))}
              className="input-field"
              required
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-xs font-semibold">Category</label>
              <select
                value={clubForm.category}
                onChange={(e) => setClubForm((p) => ({ ...p, category: e.target.value }))}
                className="input-field"
              >
                {CLUB_CATEGORIES.filter((c) => c !== 'All').map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold">Assign Club Head</label>
              <select
                value={clubForm.headId}
                onChange={(e) => setClubForm((p) => ({ ...p, headId: e.target.value }))}
                className="input-field"
              >
                <option value="">Unassigned</option>
                {assignableHeadUsers.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.fullName}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold">Description</label>
            <textarea
              rows={3}
              value={clubForm.description}
              onChange={(e) => setClubForm((p) => ({ ...p, description: e.target.value }))}
              className="input-field"
              required
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold">Mission</label>
            <input
              type="text"
              value={clubForm.mission}
              onChange={(e) => setClubForm((p) => ({ ...p, mission: e.target.value }))}
              className="input-field"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold">
              Activities (comma-separated)
            </label>
            <input
              type="text"
              value={clubForm.activities}
              onChange={(e) => setClubForm((p) => ({ ...p, activities: e.target.value }))}
              className="input-field"
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setClubModalOpen(false)}
              className="btn-secondary text-xs"
            >
              Cancel
            </button>
            <button type="submit" className="btn-primary text-xs">
              Save Club
            </button>
          </div>
        </form>
      </Modal>

      {/* Admin Add Event Modal */}
      <Modal
        isOpen={eventModalOpen}
        onClose={() => setEventModalOpen(false)}
        title="Add Campus Event"
      >
        <form onSubmit={handleSaveEvent} className="space-y-3.5">
          <div>
            <label className="mb-1 block text-xs font-semibold">Hosting Club</label>
            <select
              value={eventForm.clubId}
              onChange={(e) => setEventForm((p) => ({ ...p, clubId: e.target.value }))}
              className="input-field"
            >
              {clubs.map((c) => (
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
              <label className="mb-1 block text-xs font-semibold">Venue</label>
              <input
                type="text"
                value={eventForm.venue}
                onChange={(e) => setEventForm((p) => ({ ...p, venue: e.target.value }))}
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
              Create Event
            </button>
          </div>
        </form>
      </Modal>

      {/* Admin Announcement Modal */}
      <Modal
        isOpen={annModalOpen}
        onClose={() => setAnnModalOpen(false)}
        title="Publish Platform Announcement"
      >
        <form onSubmit={handleSaveAnnouncement} className="space-y-3.5">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-xs font-semibold">Scope</label>
              <select
                value={annForm.clubId}
                onChange={(e) => setAnnForm((p) => ({ ...p, clubId: e.target.value }))}
                className="input-field"
              >
                <option value="">Campus-Wide Notice</option>
                {clubs.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold">Type</label>
              <select
                value={annForm.type}
                onChange={(e) => setAnnForm((p) => ({ ...p, type: e.target.value }))}
                className="input-field"
              >
                <option value="Important Notice">Important Notice</option>
                <option value="Club Announcement">Club Announcement</option>
                <option value="Meeting Update">Meeting Update</option>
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
            <label className="mb-1 block text-xs font-semibold">Content</label>
            <textarea
              rows={4}
              value={annForm.content}
              onChange={(e) => setAnnForm((p) => ({ ...p, content: e.target.value }))}
              className="input-field"
              required
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setAnnModalOpen(false)}
              className="btn-secondary text-xs"
            >
              Cancel
            </button>
            <button type="submit" className="btn-primary text-xs">
              Publish
            </button>
          </div>
        </form>
      </Modal>
    </DashboardLayout>
  );
}
