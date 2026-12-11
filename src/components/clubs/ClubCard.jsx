import { Link } from 'react-router-dom';
import { ArrowRight, Users } from 'lucide-react';
import SmartImage from '../common/SmartImage';
import Badge from '../common/Badge';

export default function ClubCard({ club, memberCount }) {
  return (
    <div className="card-surface group flex flex-col overflow-hidden hover:-translate-y-1 hover:shadow-card-hover">
      <div className="relative h-48 overflow-hidden bg-slate-100 dark:bg-slate-800">
        <SmartImage
          src={club.coverImage}
          alt={club.name}
          fallbackLabel={club.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
        <div className="absolute left-3 top-3">
          <Badge tone="purple" className="bg-white/95 backdrop-blur-sm dark:bg-slate-900/90">
            {club.category}
          </Badge>
        </div>
        <div className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-full bg-slate-950/70 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-sm">
          <Users className="h-3.5 w-3.5" />
          <span>
            {memberCount} {memberCount === 1 ? 'member' : 'members'}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-bold text-slate-900 transition-colors group-hover:text-primary-600 dark:text-white dark:group-hover:text-primary-400">
          {club.name}
        </h3>
        <p className="mt-1.5 line-clamp-2 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          {club.description}
        </p>

        <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4 dark:border-slate-800">
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Est. {club.foundedYear}
          </span>
          <Link
            to={`/clubs/${club.id}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary-600 transition-colors hover:text-secondary-600 dark:text-primary-400"
          >
            View Details
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
