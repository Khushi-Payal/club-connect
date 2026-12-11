import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  CalendarCheck,
  CheckCircle2,
  Compass,
  Quote,
  ShieldCheck,
  Sparkles,
  Users,
  Zap,
} from 'lucide-react';
import toast from 'react-hot-toast';
import MainLayout from '../components/layout/MainLayout';
import ClubCard from '../components/clubs/ClubCard';
import EventCard from '../components/events/EventCard';
import SmartImage from '../components/common/SmartImage';
import { useData } from '../hooks/useData';
import { useAuth } from '../hooks/useAuth';

export default function HomePage() {
  const { clubs, events, memberships, users, getClubMemberCount, getClubHead, registerForEvent, cancelEventRegistration } =
    useData();
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const popularClubs = clubs.filter((c) => c.featured).slice(0, 6);
  const upcomingEvents = [...events]
    .sort((a, b) => new Date(a.date) - new Date(b.date))
    .slice(0, 3);

  const handleRegisterEvent = (eventId) => {
    if (!isAuthenticated) {
      toast.error('Please sign in to register for campus events.');
      navigate('/login');
      return;
    }
    try {
      registerForEvent(eventId);
      toast.success('Successfully registered for the event!');
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleCancelEvent = (eventId) => {
    try {
      cancelEventRegistration(eventId);
      toast.success('Event registration cancelled.');
    } catch (err) {
      toast.error(err.message);
    }
  };

  const testimonials = [
    {
      name: 'Aarav Mehta',
      role: 'Computer Science • 2nd Year',
      quote:
        'Joining Coding Club and Photography Club through Club Connect transformed my sophomore year. Applying took two minutes and I found my hackathon team the same week.',
      avatar:
        'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=200&q=80',
    },
    {
      name: 'Maya Lin',
      role: 'Coding Club President • Senior',
      quote:
        'Reviewing membership applications, assigning coordinator roles, and tracking workshop attendance used to live in messy spreadsheets. Club Connect puts our entire society in one place.',
      avatar:
        'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
    },
    {
      name: 'Priya Nair',
      role: 'Media & Communications • 2nd Year',
      quote:
        'I love getting instant announcements and one-click event RSVP confirmations without digging through dozens of group chats.',
      avatar:
        'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80',
    },
  ];

  const features = [
    {
      icon: Compass,
      title: 'Unified Club Discovery',
      description:
        'Search and filter across 12+ technical, cultural, sports, and leadership societies with real-time member counts and open roles.',
    },
    {
      icon: CalendarCheck,
      title: 'Seamless Event RSVPs',
      description:
        'Register for campus hackathons, showcases, and workshops in one click with duplicate-registration protection and capacity tracking.',
    },
    {
      icon: ShieldCheck,
      title: 'Role-Based Governance',
      description:
        'Dedicated portals for Students, Club Heads, and Student Affairs Administrators keep approvals, attendance, and rosters secure.',
    },
    {
      icon: Zap,
      title: 'Live Notifications & Updates',
      description:
        'Stay synced with pinned meeting reminders, application decisions, and campus-wide Student Affairs notices.',
    },
  ];

  return (
    <MainLayout>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-primary-50/80 via-white to-white pb-16 pt-12 sm:pt-16 lg:pb-24 lg:pt-20 dark:from-primary-950/30 dark:via-slate-950 dark:to-slate-950">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary-200 bg-lavender/80 px-3.5 py-1.5 text-xs font-bold text-primary-700 dark:border-primary-800 dark:bg-primary-950/70 dark:text-primary-300">
              <Sparkles className="h-3.5 w-3.5" />
              <span>University Club & Society Management Platform</span>
            </div>

            <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white">
              Discover Your{' '}
              <span className="bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
                Campus Community
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
              Club Connect brings every university club, society event, membership application, and
              student leadership workflow into one intuitive digital campus hub.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link to="/clubs" className="btn-primary px-6 py-3 text-sm">
                Explore Clubs
                <ArrowRight className="h-4 w-4" />
              </Link>
              {isAuthenticated ? (
                <Link
                  to={
                    user.role === 'admin'
                      ? '/admin/dashboard'
                      : user.role === 'clubhead'
                        ? '/clubhead/dashboard'
                        : '/student/dashboard'
                  }
                  className="btn-secondary px-6 py-3 text-sm"
                >
                  Open My Dashboard
                </Link>
              ) : (
                <Link to="/register" className="btn-secondary px-6 py-3 text-sm">
                  Create Student Account
                </Link>
              )}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-6 text-xs font-semibold text-slate-600 dark:text-slate-400">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-primary-600" />
                Instant Online Applications
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-secondary-600" />
                Verified Club Leaders
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                Live Event Ticketing
              </span>
            </div>
          </div>

          <div className="relative lg:col-span-6">
            <div className="relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-2 shadow-2xl dark:border-slate-800 dark:bg-slate-900">
              <SmartImage
                src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80"
                alt="University students collaborating on campus"
                fallbackLabel="Campus Community"
                className="h-[340px] w-full rounded-2xl object-cover sm:h-[420px]"
              />
              <div className="absolute bottom-6 left-6 right-6 rounded-2xl border border-white/20 bg-slate-950/75 p-4 text-white backdrop-blur-md sm:flex sm:items-center sm:justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-primary-300">
                    Spring Semester 2027
                  </p>
                  <p className="mt-0.5 text-sm font-bold">
                    {clubs.length} Active Societies • {events.length} Upcoming Events
                  </p>
                </div>
                <Link
                  to="/events"
                  className="mt-3 inline-flex items-center gap-1.5 rounded-xl bg-white px-3.5 py-2 text-xs font-bold text-slate-900 transition hover:bg-primary-50 sm:mt-0"
                >
                  Browse Events
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Platform Statistics */}
      <section className="border-y border-slate-200/80 bg-surface py-10 dark:border-slate-800 dark:bg-slate-900/50">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
          <div className="rounded-2xl bg-white p-5 shadow-sm dark:bg-slate-900">
            <p className="text-3xl font-extrabold text-primary-600">{clubs.length}+</p>
            <p className="mt-1 text-sm font-semibold text-slate-700 dark:text-slate-300">
              Recognized University Clubs
            </p>
          </div>
          <div className="rounded-2xl bg-white p-5 shadow-sm dark:bg-slate-900">
            <p className="text-3xl font-extrabold text-secondary-600">{events.length}+</p>
            <p className="mt-1 text-sm font-semibold text-slate-700 dark:text-slate-300">
              Upcoming Campus Events
            </p>
          </div>
          <div className="rounded-2xl bg-white p-5 shadow-sm dark:bg-slate-900">
            <p className="text-3xl font-extrabold text-primary-600">{memberships.length * 42}+</p>
            <p className="mt-1 text-sm font-semibold text-slate-700 dark:text-slate-300">
              Active Student Memberships
            </p>
          </div>
          <div className="rounded-2xl bg-white p-5 shadow-sm dark:bg-slate-900">
            <p className="text-3xl font-extrabold text-secondary-600">{users.length}+</p>
            <p className="mt-1 text-sm font-semibold text-slate-700 dark:text-slate-300">
              Verified Student Leaders & Profiles
            </p>
          </div>
        </div>
      </section>

      {/* Popular Clubs */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-primary-600 dark:text-primary-400">
              Featured Societies
            </span>
            <h2 className="mt-1 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Popular Campus Clubs
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              Explore thriving technical, creative, athletic, and entrepreneurial student organizations.
            </p>
          </div>
          <Link
            to="/clubs"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-primary-600 hover:text-secondary-600 dark:text-primary-400"
          >
            View all {clubs.length} clubs
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {popularClubs.map((club) => (
            <ClubCard key={club.id} club={club} memberCount={getClubMemberCount(club.id)} />
          ))}
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="bg-surface py-16 dark:bg-slate-900/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-secondary-600 dark:text-secondary-400">
                Campus Calendar
              </span>
              <h2 className="mt-1 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                Upcoming Events
              </h2>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                Reserve your seat for hackathons, photo walks, acoustic nights, and pitch finals.
              </p>
            </div>
            <Link
              to="/events"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-primary-600 hover:text-secondary-600 dark:text-primary-400"
            >
              See all events
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {upcomingEvents.map((evt) => {
              const club = clubs.find((c) => c.id === evt.clubId);
              const head = club ? getClubHead(club.headId) : null;
              const isRegistered = Boolean(user && evt.registeredUserIds?.includes(user.id));
              return (
                <EventCard
                  key={evt.id}
                  event={evt}
                  club={club}
                  organizerName={head?.fullName}
                  isRegistered={isRegistered}
                  onRegister={handleRegisterEvent}
                  onCancel={handleCancelEvent}
                />
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Club Connect */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-wider text-primary-600 dark:text-primary-400">
            Built For Universities
          </span>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Why Choose Club Connect?
          </h2>
          <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">
            Designed with students, society presidents, and campus administrators to eliminate
            fragmented spreadsheets and scattered chats.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feat) => {
            const Icon = feat.icon;
            return (
              <div key={feat.title} className="card-surface p-6 hover:-translate-y-1 hover:shadow-card-hover">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-600 to-secondary-600 text-white shadow-sm">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-4 text-base font-bold text-slate-900 dark:text-white">
                  {feat.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {feat.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Student Testimonials */}
      <section className="bg-gradient-to-br from-primary-900 via-primary-800 to-secondary-900 py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-primary-200">
                <Award className="h-4 w-4" />
                Student Voices
              </span>
              <h2 className="mt-2 text-3xl font-extrabold">Loved Across Campus</h2>
            </div>
            <Link
              to="/about"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary-200 hover:text-white"
            >
              Read our mission
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.map((t) => (
              <div
                key={t.name}
                className="flex flex-col justify-between rounded-2xl border border-white/15 bg-white/10 p-6 backdrop-blur-md"
              >
                <div>
                  <Quote className="h-6 w-6 text-primary-300" />
                  <p className="mt-3 text-sm leading-relaxed text-slate-100">“{t.quote}”</p>
                </div>
                <div className="mt-6 flex items-center gap-3 border-t border-white/15 pt-4">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="h-10 w-10 rounded-full object-cover ring-2 ring-white/30"
                  />
                  <div>
                    <p className="text-sm font-bold">{t.name}</p>
                    <p className="text-xs text-primary-200">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* CTA Banner */}
          <div className="mt-12 flex flex-col items-center justify-between gap-6 rounded-3xl border border-white/20 bg-white/10 p-8 text-center backdrop-blur-md sm:flex-row sm:text-left">
            <div>
              <h3 className="text-xl font-extrabold">Ready to get involved this semester?</h3>
              <p className="mt-1 text-sm text-primary-100">
                Sign in with a demo account or create your student profile in seconds.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/clubs"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-bold text-primary-700 transition hover:bg-primary-50"
              >
                <Users className="h-4 w-4" />
                Browse Societies
              </Link>
              <Link
                to="/login"
                className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-white/10"
              >
                Portal Sign In
              </Link>
            </div>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
