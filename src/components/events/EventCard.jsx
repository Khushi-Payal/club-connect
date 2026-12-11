import { Calendar, CheckCircle2, Clock, MapPin, Users } from 'lucide-react';
import SmartImage from '../common/SmartImage';
import Badge from '../common/Badge';
import { formatDate } from '../../utils/formatters';

export default function EventCard({
  event,
  club,
  organizerName,
  isRegistered,
  onRegister,
  onCancel,
}) {
  const registeredCount = event.registeredUserIds?.length || 0;
  const isFull = registeredCount >= event.capacity;

  return (
    <div className="card-surface group flex flex-col overflow-hidden hover:-translate-y-1 hover:shadow-card-hover">
      <div className="relative h-48 overflow-hidden bg-slate-100 dark:bg-slate-800">
        <SmartImage
          src={event.banner}
          alt={event.title}
          fallbackLabel={event.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          accent="#2563EB"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-transparent" />
        <div className="absolute left-3 top-3 flex gap-2">
          <Badge tone="blue" className="bg-white/95 backdrop-blur-sm dark:bg-slate-900/90">
            {event.category}
          </Badge>
          {club && (
            <Badge tone="purple" className="bg-white/95 backdrop-blur-sm dark:bg-slate-900/90">
              {club.name}
            </Badge>
          )}
        </div>
        <div className="absolute bottom-3 left-3 flex items-center gap-1.5 text-xs font-semibold text-white">
          <Calendar className="h-3.5 w-3.5" />
          <span>{formatDate(event.date)}</span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white">{event.title}</h3>
        <p className="mt-2 line-clamp-2 flex-1 text-sm text-slate-600 dark:text-slate-400">
          {event.description}
        </p>

        <div className="mt-4 space-y-1.5 text-xs text-slate-600 dark:text-slate-400">
          <div className="flex items-center gap-2">
            <Clock className="h-3.5 w-3.5 text-primary-600" />
            <span>{event.time}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5 text-primary-600" />
            <span>{event.venue}</span>
          </div>
          <div className="flex items-center justify-between pt-1">
            <span className="flex items-center gap-1.5">
              <Users className="h-3.5 w-3.5 text-secondary-600" />
              {registeredCount} / {event.capacity} registered
            </span>
            {organizerName && <span className="font-medium">By {organizerName}</span>}
          </div>
        </div>

        <div className="mt-4 border-t border-slate-100 pt-4 dark:border-slate-800">
          {isRegistered ? (
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 className="h-4 w-4" />
                Registered
              </span>
              {onCancel && (
                <button
                  type="button"
                  onClick={() => onCancel(event.id)}
                  className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:border-rose-300 hover:text-rose-600 dark:border-slate-700 dark:text-slate-300"
                >
                  Cancel Spot
                </button>
              )}
            </div>
          ) : (
            <button
              type="button"
              disabled={isFull}
              onClick={() => onRegister(event.id)}
              className="btn-primary w-full justify-center py-2 text-xs"
            >
              {isFull ? 'Event Full' : 'Register for Event'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
