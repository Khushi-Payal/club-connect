import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, Search } from 'lucide-react';
import toast from 'react-hot-toast';
import MainLayout from '../../components/layout/MainLayout';
import EventCard from '../../components/events/EventCard';
import EmptyState from '../../components/common/EmptyState';
import { useData } from '../../hooks/useData';
import { useAuth } from '../../hooks/useAuth';

export default function EventsPage() {
  const { events, clubs, getClubHead, registerForEvent, cancelEventRegistration } = useData();
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedClubId, setSelectedClubId] = useState('all');
  const [onlyRegistered, setOnlyRegistered] = useState(false);

  const filteredEvents = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return [...events]
      .sort((a, b) => new Date(a.date) - new Date(b.date))
      .filter((evt) => {
        const clubMatch = selectedClubId === 'all' || evt.clubId === selectedClubId;
        const regMatch = !onlyRegistered || (user && evt.registeredUserIds?.includes(user.id));
        const queryMatch =
          !q ||
          evt.title.toLowerCase().includes(q) ||
          evt.description.toLowerCase().includes(q) ||
          evt.venue.toLowerCase().includes(q) ||
          evt.category.toLowerCase().includes(q);
        return clubMatch && regMatch && queryMatch;
      });
  }, [events, searchQuery, selectedClubId, onlyRegistered, user]);

  const handleRegister = (eventId) => {
    if (!isAuthenticated) {
      toast.error('Please sign in to register for campus events.');
      navigate('/login');
      return;
    }
    try {
      registerForEvent(eventId);
      toast.success('Spot reserved! Confirmation sent to your notifications.');
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleCancel = (eventId) => {
    try {
      cancelEventRegistration(eventId);
      toast.success('Event registration cancelled.');
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <MainLayout>
      <section className="border-b border-slate-200 bg-gradient-to-r from-secondary-50 via-white to-primary-50 py-12 dark:border-slate-800 dark:from-secondary-950/30 dark:via-slate-950 dark:to-primary-950/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-wider text-secondary-600 dark:text-secondary-400">
            Campus Events Calendar
          </span>
          <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Upcoming University Events
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base dark:text-slate-300">
            Discover workshops, hackathons, performances, and competitions hosted by student
            societies across campus.
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-12">
            <div className="relative sm:col-span-6">
              <Search className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search events by title, venue, or category..."
                className="input-field pl-10"
              />
            </div>

            <div className="sm:col-span-4">
              <select
                value={selectedClubId}
                onChange={(e) => setSelectedClubId(e.target.value)}
                className="input-field"
              >
                <option value="all">All Hosting Clubs</option>
                {clubs.map((club) => (
                  <option key={club.id} value={club.id}>
                    {club.name}
                  </option>
                ))}
              </select>
            </div>

            {isAuthenticated && (
              <div className="flex items-center sm:col-span-2">
                <label className="flex cursor-pointer items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300">
                  <input
                    type="checkbox"
                    checked={onlyRegistered}
                    onChange={(e) => setOnlyRegistered(e.target.checked)}
                    className="h-4 w-4 rounded border-slate-300 text-primary-600 focus:ring-primary-500"
                  />
                  My RSVPs
                </label>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {filteredEvents.length === 0 ? (
          <EmptyState
            icon={Calendar}
            title="No events match your criteria"
            description="Adjust your search filter or check back soon for newly published campus events."
          />
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredEvents.map((evt) => {
              const club = clubs.find((c) => c.id === evt.clubId);
              const head = club ? getClubHead(club.headId) : null;
              return (
                <EventCard
                  key={evt.id}
                  event={evt}
                  club={club}
                  organizerName={head?.fullName}
                  isRegistered={Boolean(user && evt.registeredUserIds?.includes(user.id))}
                  onRegister={handleRegister}
                  onCancel={handleCancel}
                />
              );
            })}
          </div>
        )}
      </section>
    </MainLayout>
  );
}
