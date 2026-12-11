import { useMemo, useState } from 'react';
import { Compass, Search } from 'lucide-react';
import MainLayout from '../../components/layout/MainLayout';
import ClubCard from '../../components/clubs/ClubCard';
import EmptyState from '../../components/common/EmptyState';
import { useData } from '../../hooks/useData';
import { CLUB_CATEGORIES } from '../../services/seedData';

export default function ExploreClubsPage() {
  const { clubs, getClubMemberCount } = useData();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredClubs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return clubs.filter((club) => {
      const matchesCat = selectedCategory === 'All' || club.category === selectedCategory;
      const matchesQuery =
        !q ||
        club.name.toLowerCase().includes(q) ||
        club.description.toLowerCase().includes(q) ||
        club.tagline?.toLowerCase().includes(q) ||
        club.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [clubs, searchQuery, selectedCategory]);

  return (
    <MainLayout>
      <section className="border-b border-slate-200 bg-gradient-to-r from-primary-50 via-white to-secondary-50 py-12 dark:border-slate-800 dark:from-primary-950/30 dark:via-slate-950 dark:to-secondary-950/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-wider text-primary-600 dark:text-primary-400">
              Campus Directory
            </span>
            <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              Explore University Clubs & Societies
            </h1>
            <p className="mt-2 text-sm text-slate-600 sm:text-base dark:text-slate-300">
              Browse {clubs.length} active student organizations across technology, arts, athletics,
              literature, and entrepreneurship.
            </p>
          </div>

          <div className="mt-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="relative w-full md:max-w-md">
              <Search className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search clubs by name, interest, or keyword..."
                className="input-field pl-10"
              />
            </div>

            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              Showing {filteredClubs.length} of {clubs.length} clubs
            </p>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {CLUB_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                    active
                      ? 'bg-gradient-to-r from-primary-600 to-secondary-600 text-white shadow-sm'
                      : 'border border-slate-200 bg-white text-slate-600 hover:border-primary-300 hover:text-primary-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {filteredClubs.length === 0 ? (
          <EmptyState
            icon={Compass}
            title="No clubs match your filters"
            description="Try clearing your search keyword or switching to All categories."
            action={
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('All');
                }}
                className="btn-primary text-xs"
              >
                Reset Filters
              </button>
            }
          />
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredClubs.map((club) => (
              <ClubCard key={club.id} club={club} memberCount={getClubMemberCount(club.id)} />
            ))}
          </div>
        )}
      </section>
    </MainLayout>
  );
}
