import { Link } from 'react-router-dom';
import { GraduationCap, Mail, MapPin, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link to="/" className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary-600 to-secondary-600 text-white">
                <GraduationCap className="h-5 w-5" />
              </div>
              <span className="text-lg font-extrabold text-slate-900 dark:text-white">
                Club Connect
              </span>
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Unified University Club & Society Management Platform connecting students, club
              leaders, and Student Affairs on one collaborative campus hub.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">Platform</h4>
            <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <Link to="/clubs" className="hover:text-primary-600 dark:hover:text-primary-400">
                  Explore Clubs
                </Link>
              </li>
              <li>
                <Link to="/events" className="hover:text-primary-600 dark:hover:text-primary-400">
                  Campus Events
                </Link>
              </li>
              <li>
                <Link
                  to="/announcements"
                  className="hover:text-primary-600 dark:hover:text-primary-400"
                >
                  Announcements
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-primary-600 dark:hover:text-primary-400">
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">Portals</h4>
            <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <Link to="/login" className="hover:text-primary-600 dark:hover:text-primary-400">
                  Sign In
                </Link>
              </li>
              <li>
                <Link to="/register" className="hover:text-primary-600 dark:hover:text-primary-400">
                  Student Registration
                </Link>
              </li>
              <li>
                <Link
                  to="/student/dashboard"
                  className="hover:text-primary-600 dark:hover:text-primary-400"
                >
                  Student Dashboard
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-primary-600 dark:hover:text-primary-400">
                  Contact Student Affairs
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">Campus Office</h4>
            <ul className="mt-3 space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary-600" />
                <span>Student Union Building, Suite 210, University Campus</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-primary-600" />
                <span>studentaffairs@clubconnect.edu</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-primary-600" />
                <span>+1 (555) 800-1200</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row dark:border-slate-800 dark:text-slate-400">
          <p>© {new Date().getFullYear()} Club Connect University Platform. All rights reserved.</p>
          <p>Built for vibrant campus communities.</p>
        </div>
      </div>
    </footer>
  );
}
