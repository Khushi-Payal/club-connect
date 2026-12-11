import { Link } from 'react-router-dom';
import { Compass } from 'lucide-react';
import MainLayout from '../components/layout/MainLayout';

export default function NotFoundPage() {
  return (
    <MainLayout>
      <div className="mx-auto flex max-w-xl flex-col items-center px-4 py-24 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-100 text-primary-600 dark:bg-primary-900/40 dark:text-primary-300">
          <Compass className="h-8 w-8" />
        </div>
        <h1 className="mt-6 text-4xl font-extrabold text-slate-900 dark:text-white">404</h1>
        <p className="mt-2 text-lg font-bold text-slate-800 dark:text-slate-200">
          Campus Page Not Found
        </p>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
          The page you are looking for does not exist or has been moved.
        </p>
        <div className="mt-6 flex gap-3">
          <Link to="/" className="btn-primary text-xs">
            Back to Home
          </Link>
          <Link to="/clubs" className="btn-secondary text-xs">
            Explore Clubs
          </Link>
        </div>
      </div>
    </MainLayout>
  );
}
