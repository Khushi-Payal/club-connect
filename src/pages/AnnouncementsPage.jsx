import { useMemo, useState } from 'react';
import { Megaphone, Pin, Search } from 'lucide-react';
import MainLayout from '../components/layout/MainLayout';
import Badge from '../components/common/Badge';
import EmptyState from '../components/common/EmptyState';
import { useData } from '../hooks/useData';
import { formatDate } from '../utils/formatters';

const ANNOUNCEMENT_TYPES = [
  'All',
  'Club Announcement',
  'Meeting Update',
  'Important Notice',
  'Event Reminder',
];

export default function AnnouncementsPage() {
  const { announcements, clubs, users } = useData();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState('All');

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return [...announcements]
      .sort((a, b) => {
        if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;
        return new Date(b.createdAt) - new Date(a.createdAt);
      })
      .filter((item) => {
        const matchesType = selectedType === 'All' || item.type === selectedType;
        const matchesQuery =
          !q ||
          item.title.toLowerCase().includes(q) ||
          item.content.toLowerCase().includes(q);
        return matchesType && matchesQuery;
      });
  }, [announcements, searchQuery, selectedType]);

  const getTypeTone = (type) => {
    if (type === 'Important Notice') return 'red';
    if (type === 'Event Reminder') return 'blue';
    if (type === 'Meeting Update') return 'amber';
    return 'purple';
  };

  return (
    <MainLayout>
      <section className="border-b border-slate-200 bg-gradient-to-r from-primary-50 via-white to-lavender py-12 dark:border-slate-800 dark:from-primary-950/30 dark:via-slate-950 dark:to-slate-900">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-wider text-primary-600 dark:text-primary-400">
            Campus Noticeboard
          </span>
          <h1 className="mt-1 text-3xl font-extrabold text-slate-900 sm:text-4xl dark:text-white">
            Announcements & Meeting Updates
          </h1>
          <p className="mt-2 text-sm text-slate-600 sm:text-base dark:text-slate-300">
            Official bulletins, schedule updates, and reminders from club heads and Student Affairs.
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search announcements..."
                className="input-field pl-10"
              />
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {ANNOUNCEMENT_TYPES.map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setSelectedType(type)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                  selectedType === type
                    ? 'bg-primary-600 text-white shadow-sm'
                    : 'border border-slate-200 bg-white text-slate-600 hover:border-primary-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        {filtered.length === 0 ? (
          <EmptyState
            icon={Megaphone}
            title="No announcements found"
            description="No bulletins match the selected category or search text."
          />
        ) : (
          <div className="space-y-4">
            {filtered.map((item) => {
              const club = item.clubId ? clubs.find((c) => c.id === item.clubId) : null;
              const author = users.find((u) => u.id === item.authorId);
              return (
                <article
                  key={item.id}
                  className="card-surface p-6 transition hover:shadow-card-hover"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge tone={getTypeTone(item.type)}>{item.type}</Badge>
                      <Badge tone="slate">{club ? club.name : 'Campus-Wide Notice'}</Badge>
                      {item.pinned && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-800 dark:bg-amber-900/40 dark:text-amber-300">
                          <Pin className="h-3 w-3" />
                          Pinned
                        </span>
                      )}
                    </div>
                    <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      {formatDate(item.createdAt)}
                    </span>
                  </div>

                  <h2 className="mt-3 text-lg font-bold text-slate-900 dark:text-white">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {item.content}
                  </p>
                  {author && (
                    <p className="mt-4 text-xs font-medium text-slate-500 dark:text-slate-400">
                      Published by {author.fullName}
                    </p>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </section>
    </MainLayout>
  );
}
