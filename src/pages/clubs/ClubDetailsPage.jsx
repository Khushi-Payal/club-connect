import { useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Clock,
  Send,
  Sparkles,
  Target,
  Users,
} from 'lucide-react';
import toast from 'react-hot-toast';
import MainLayout from '../../components/layout/MainLayout';
import SmartImage from '../../components/common/SmartImage';
import Avatar from '../../components/common/Avatar';
import Badge, { getStatusTone } from '../../components/common/Badge';
import Modal from '../../components/common/Modal';
import EventCard from '../../components/events/EventCard';
import EmptyState from '../../components/common/EmptyState';
import { useData } from '../../hooks/useData';
import { useAuth } from '../../hooks/useAuth';

export default function ClubDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const {
    clubs,
    memberships,
    applications,
    events,
    getClubHead,
    getClubMemberCount,
    applyToClub,
    registerForEvent,
    cancelEventRegistration,
  } = useData();

  const club = clubs.find((c) => c.id === id);
  const clubHead = club ? getClubHead(club.headId) : null;
  const memberCount = club ? getClubMemberCount(club.id) : 0;

  const clubEvents = useMemo(
    () =>
      events
        .filter((e) => e.clubId === id)
        .sort((a, b) => new Date(a.date) - new Date(b.date)),
    [events, id]
  );

  const userMembership = useMemo(
    () =>
      user && club
        ? memberships.find(
            (m) => m.clubId === club.id && m.userId === user.id && m.status === 'active'
          )
        : null,
    [memberships, user, club]
  );

  const userPendingApplication = useMemo(
    () =>
      user && club
        ? applications.find(
            (a) => a.clubId === club.id && a.userId === user.id && a.status === 'pending'
          )
        : null,
    [applications, user, club]
  );

  const latestApplication = useMemo(
    () =>
      user && club
        ? applications.find((a) => a.clubId === club.id && a.userId === user.id)
        : null,
    [applications, user, club]
  );

  const [applyOpen, setApplyOpen] = useState(false);
  const [preferredPosition, setPreferredPosition] = useState(
    club?.availablePositions?.[0] || 'Member'
  );
  const [motivation, setMotivation] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (!club) {
    return (
      <MainLayout>
        <div className="mx-auto max-w-3xl px-4 py-16">
          <EmptyState
            icon={Users}
            title="Club Not Found"
            description="The requested university club could not be found or may have been removed."
            action={
              <Link to="/clubs" className="btn-primary text-xs">
                Back to Explore Clubs
              </Link>
            }
          />
        </div>
      </MainLayout>
    );
  }

  const handleOpenApply = () => {
    if (!isAuthenticated) {
      toast.error('Please sign in first to apply for club membership.');
      navigate('/login', { state: { from: `/clubs/${club.id}` } });
      return;
    }
    setPreferredPosition(club.availablePositions?.[0] || 'Member');
    setApplyOpen(true);
  };

  const handleSubmitApplication = (e) => {
    e.preventDefault();
    if (!motivation.trim() || motivation.trim().length < 15) {
      toast.error('Please write at least 15 characters about why you want to join.');
      return;
    }
    setSubmitting(true);
    try {
      applyToClub({
        clubId: club.id,
        userId: user.id,
        preferredPosition,
        motivation,
      });
      toast.success(`Application submitted to ${club.name}!`);
      setApplyOpen(false);
      setMotivation('');
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleRegisterEvent = (eventId) => {
    if (!isAuthenticated) {
      toast.error('Please sign in to register for events.');
      navigate('/login');
      return;
    }
    try {
      registerForEvent(eventId);
      toast.success('Registered for event!');
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <MainLayout>
      {/* Banner */}
      <div className="relative h-72 overflow-hidden bg-slate-900 sm:h-96">
        <SmartImage
          src={club.coverImage}
          alt={club.name}
          fallbackLabel={club.name}
          className="h-full w-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-7xl px-4 pb-8 sm:px-6 lg:px-8">
          <Link
            to="/clubs"
            className="mb-4 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-md hover:bg-white/25"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Clubs
          </Link>

          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <Badge tone="purple" className="bg-white/95 dark:bg-slate-900">
                  {club.category}
                </Badge>
                <span className="rounded-full bg-white/15 px-3 py-0.5 text-xs font-semibold text-white backdrop-blur-sm">
                  {memberCount} {memberCount === 1 ? 'Active Member' : 'Active Members'}
                </span>
              </div>
              <h1 className="mt-3 text-3xl font-extrabold text-white sm:text-4xl">{club.name}</h1>
              {club.tagline && <p className="mt-1 text-sm text-slate-200">{club.tagline}</p>}
            </div>

            <div>
              {userMembership ? (
                <div className="inline-flex items-center gap-2 rounded-xl bg-emerald-500/90 px-5 py-3 text-sm font-bold text-white shadow-lg">
                  <CheckCircle2 className="h-4 w-4" />
                  Active Member ({userMembership.memberRole})
                </div>
              ) : userPendingApplication ? (
                <div className="inline-flex items-center gap-2 rounded-xl bg-amber-500/90 px-5 py-3 text-sm font-bold text-white shadow-lg">
                  <Clock className="h-4 w-4" />
                  Application Pending Review
                </div>
              ) : (
                <button
                  type="button"
                  onClick={handleOpenApply}
                  className="btn-primary px-6 py-3 text-sm shadow-lg"
                >
                  Apply Now
                  <Send className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Details */}
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="space-y-8 lg:col-span-8">
          <div className="card-surface p-6">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">About {club.name}</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {club.description}
            </p>

            <div className="mt-6 rounded-2xl border border-primary-100 bg-primary-50/50 p-5 dark:border-primary-900/50 dark:bg-primary-950/30">
              <div className="flex items-center gap-2 text-sm font-bold text-primary-700 dark:text-primary-300">
                <Target className="h-4 w-4" />
                Our Mission
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {club.mission}
              </p>
            </div>
          </div>

          {/* Activities */}
          <div className="card-surface p-6">
            <h2 className="flex items-center gap-2 text-xl font-bold text-slate-900 dark:text-white">
              <Sparkles className="h-5 w-5 text-primary-600" />
              Core Activities & Programs
            </h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {(club.activities || []).map((activity) => (
                <div
                  key={activity}
                  className="flex items-center gap-3 rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-800/50"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-primary-600" />
                  <span className="text-sm font-medium text-slate-800 dark:text-slate-200">
                    {activity}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Upcoming Club Events */}
          <div>
            <h2 className="mb-4 flex items-center gap-2 text-xl font-bold text-slate-900 dark:text-white">
              <Calendar className="h-5 w-5 text-secondary-600" />
              Upcoming Club Events
            </h2>
            {clubEvents.length === 0 ? (
              <EmptyState
                icon={Calendar}
                title="No upcoming events scheduled"
                description="Check back soon or apply for membership to stay notified of new sessions."
              />
            ) : (
              <div className="grid gap-6 sm:grid-cols-2">
                {clubEvents.map((evt) => (
                  <EventCard
                    key={evt.id}
                    event={evt}
                    club={club}
                    organizerName={clubHead?.fullName}
                    isRegistered={Boolean(user && evt.registeredUserIds?.includes(user.id))}
                    onRegister={handleRegisterEvent}
                    onCancel={(eventId) => {
                      cancelEventRegistration(eventId);
                      toast.success('Registration cancelled.');
                    }}
                  />
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Sidebar Info */}
        <aside className="space-y-6 lg:col-span-4">
          {/* Club Head Card */}
          <div className="card-surface p-6">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Club Leadership
            </h3>
            {clubHead ? (
              <div className="mt-4 flex items-center gap-3.5">
                <Avatar src={clubHead.avatarUrl} name={clubHead.fullName} size="md" />
                <div>
                  <p className="text-base font-bold text-slate-900 dark:text-white">
                    {clubHead.fullName}
                  </p>
                  <p className="text-xs text-primary-600 dark:text-primary-400">
                    Club Head • {clubHead.department}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500">{clubHead.email}</p>
                </div>
              </div>
            ) : (
              <p className="mt-3 text-sm text-slate-500">Club Head assignment pending.</p>
            )}

            <div className="mt-5 space-y-2.5 border-t border-slate-100 pt-4 text-xs text-slate-600 dark:border-slate-800 dark:text-slate-400">
              <div className="flex items-center justify-between">
                <span>Weekly Schedule</span>
                <span className="font-semibold text-slate-900 dark:text-slate-200">
                  {club.meetingSchedule}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span>Founded</span>
                <span className="font-semibold text-slate-900 dark:text-slate-200">
                  {club.foundedYear}
                </span>
              </div>
            </div>
          </div>

          {/* Open Positions */}
          <div className="card-surface p-6">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Available Positions
            </h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {(club.availablePositions || ['Member']).map((pos) => (
                <Badge key={pos} tone="blue">
                  {pos}
                </Badge>
              ))}
            </div>

            {latestApplication && latestApplication.status === 'rejected' && (
              <div className="mt-4 rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs text-rose-700 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-300">
                Previous application status:{' '}
                <Badge tone={getStatusTone(latestApplication.status)}>{latestApplication.status}</Badge>
                {latestApplication.reviewNote && (
                  <p className="mt-1">Feedback: {latestApplication.reviewNote}</p>
                )}
              </div>
            )}

            {!userMembership && !userPendingApplication && (
              <button
                type="button"
                onClick={handleOpenApply}
                className="btn-primary mt-5 w-full justify-center text-xs"
              >
                Apply to Join {club.name}
              </button>
            )}
          </div>
        </aside>
      </div>

      {/* Application Modal */}
      <Modal
        isOpen={applyOpen}
        onClose={() => setApplyOpen(false)}
        title={`Apply to ${club.name}`}
        subtitle="Tell the Club Head which role interests you and how you’d like to contribute."
      >
        <form onSubmit={handleSubmitApplication} className="space-y-4">
          <div>
            <label htmlFor="app-position" className="mb-1.5 block text-sm font-semibold">
              Preferred Position
            </label>
            <select
              id="app-position"
              value={preferredPosition}
              onChange={(e) => setPreferredPosition(e.target.value)}
              className="input-field"
            >
              {(club.availablePositions || ['Member']).map((pos) => (
                <option key={pos} value={pos}>
                  {pos}
                </option>
              ))}
              <option value="General Member">General Member</option>
            </select>
          </div>

          <div>
            <label htmlFor="app-motivation" className="mb-1.5 block text-sm font-semibold">
              Statement of Interest
            </label>
            <textarea
              id="app-motivation"
              rows={4}
              value={motivation}
              onChange={(e) => setMotivation(e.target.value)}
              placeholder="Share your skills, enthusiasm, or ideas for the club..."
              className="input-field"
              required
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setApplyOpen(false)}
              className="btn-secondary text-xs"
            >
              Cancel
            </button>
            <button type="submit" disabled={submitting} className="btn-primary text-xs">
              {submitting ? 'Submitting...' : 'Submit Application'}
            </button>
          </div>
        </form>
      </Modal>
    </MainLayout>
  );
}
