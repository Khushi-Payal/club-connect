const TONES = {
  purple:
    'bg-primary-100 text-primary-700 dark:bg-primary-900/50 dark:text-primary-300 border-primary-200/70 dark:border-primary-800',
  blue: 'bg-secondary-100 text-secondary-700 dark:bg-secondary-900/50 dark:text-secondary-300 border-secondary-200/70 dark:border-secondary-800',
  green:
    'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300 border-emerald-200/70 dark:border-emerald-800',
  amber:
    'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300 border-amber-200/70 dark:border-amber-800',
  red: 'bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300 border-rose-200/70 dark:border-rose-800',
  slate:
    'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300 border-slate-200 dark:border-slate-700',
};

export default function Badge({ children, tone = 'purple', className = '' }) {
  const toneClass = TONES[tone] || TONES.purple;
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${toneClass} ${className}`}
    >
      {children}
    </span>
  );
}

export function getStatusTone(status) {
  switch (String(status || '').toLowerCase()) {
    case 'approved':
    case 'active':
    case 'present':
      return 'green';
    case 'pending':
    case 'excused':
      return 'amber';
    case 'rejected':
    case 'suspended':
    case 'absent':
      return 'red';
    case 'admin':
      return 'purple';
    case 'clubhead':
      return 'blue';
    default:
      return 'slate';
  }
}
