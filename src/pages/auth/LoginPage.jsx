import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, GraduationCap, KeyRound, Lock, Mail, Sparkles } from 'lucide-react';
import toast from 'react-hot-toast';
import MainLayout from '../../components/layout/MainLayout';
import Modal from '../../components/common/Modal';
import { useAuth } from '../../hooks/useAuth';
import { getRoleHomePath } from '../../routes/ProtectedRoute';
import { DEMO_PASSWORD } from '../../services/seedData';
import { isValidEmail, validatePassword } from '../../utils/validators';

export default function LoginPage() {
  const { login, resetPassword } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Forgot password modal state
  const [forgotOpen, setForgotOpen] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [resetting, setResetting] = useState(false);

  const demoAccounts = [
    {
      label: 'Student Demo',
      email: 'student@clubconnect.demo',
      role: 'student',
      desc: 'Apply to clubs, RSVP events, track applications',
    },
    {
      label: 'Club Head Demo',
      email: 'head@clubconnect.demo',
      role: 'clubhead',
      desc: 'Review apps, post events, mark attendance',
    },
    {
      label: 'Admin Demo',
      email: 'admin@clubconnect.demo',
      role: 'admin',
      desc: 'Manage all clubs, users, heads & analytics',
    },
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (!isValidEmail(email)) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (!password) {
      setErrorMsg('Please enter your password.');
      return;
    }

    setSubmitting(true);
    try {
      const loggedInUser = await login(email, password);
      toast.success(`Welcome back, ${loggedInUser.fullName}!`);
      const redirectTo = location.state?.from || getRoleHomePath(loggedInUser.role);
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setErrorMsg(err.message || 'Sign in failed.');
      toast.error(err.message || 'Sign in failed.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleQuickFill = (demoEmail) => {
    setEmail(demoEmail);
    setPassword(DEMO_PASSWORD);
    setErrorMsg('');
    toast.success(`Filled credentials for ${demoEmail}`);
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    if (!isValidEmail(resetEmail)) {
      toast.error('Please enter a valid account email.');
      return;
    }
    const pwdErr = validatePassword(newPassword);
    if (pwdErr) {
      toast.error(pwdErr);
      return;
    }
    setResetting(true);
    try {
      await resetPassword(resetEmail, newPassword);
      toast.success('Password updated! You can now sign in with your new password.');
      setEmail(resetEmail);
      setPassword(newPassword);
      setForgotOpen(false);
      setResetEmail('');
      setNewPassword('');
    } catch (err) {
      toast.error(err.message);
    } finally {
      setResetting(false);
    }
  };

  return (
    <MainLayout>
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Login Form */}
        <div className="card-surface p-6 sm:p-8 lg:col-span-7">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-primary-600 to-secondary-600 text-white">
              <GraduationCap className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                Sign In to Club Connect
              </h1>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Access your student, club leadership, or admin workspace
              </p>
            </div>
          </div>

          {errorMsg && (
            <div className="mt-5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700 dark:border-rose-900 dark:bg-rose-950/50 dark:text-rose-300">
              {errorMsg}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
            <div>
              <label htmlFor="login-email" className="mb-1.5 block text-sm font-semibold">
                University Email
              </label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
                <input
                  id="login-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="student@clubconnect.demo"
                  className="input-field pl-10"
                  required
                />
              </div>
            </div>

            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label htmlFor="login-password" className="block text-sm font-semibold">
                  Password
                </label>
                <button
                  type="button"
                  onClick={() => setForgotOpen(true)}
                  className="text-xs font-semibold text-primary-600 hover:underline dark:text-primary-400"
                >
                  Forgot password?
                </button>
              </div>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="input-field pl-10 pr-10"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-3 top-2.5 rounded-lg p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="btn-primary w-full justify-center py-3"
            >
              {submitting ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-600 dark:text-slate-400">
            New to campus?{' '}
            <Link
              to="/register"
              className="font-bold text-primary-600 hover:underline dark:text-primary-400"
            >
              Create a Student Account
            </Link>
          </p>
        </div>

        {/* Demo Credentials Sidebar */}
        <div className="card-surface flex flex-col justify-between bg-gradient-to-br from-primary-50/70 via-white to-secondary-50/70 p-6 sm:p-8 lg:col-span-5 dark:from-slate-900 dark:via-slate-900 dark:to-primary-950/30">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-primary-100 px-3 py-1 text-xs font-bold text-primary-700 dark:bg-primary-900/50 dark:text-primary-300">
              <Sparkles className="h-3.5 w-3.5" />
              Instant Demo Access
            </div>
            <h2 className="mt-3 text-lg font-extrabold text-slate-900 dark:text-white">
              Try Role-Based Accounts
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              Click any role below to autofill demo credentials. Shared demo password:{' '}
              <code className="rounded bg-slate-200 px-1.5 py-0.5 font-mono font-bold text-slate-900 dark:bg-slate-800 dark:text-primary-300">
                {DEMO_PASSWORD}
              </code>
            </p>

            <div className="mt-5 space-y-3">
              {demoAccounts.map((acc) => (
                <button
                  key={acc.email}
                  type="button"
                  onClick={() => handleQuickFill(acc.email)}
                  className="w-full rounded-2xl border border-slate-200 bg-white p-3.5 text-left transition hover:border-primary-400 hover:shadow-md dark:border-slate-700 dark:bg-slate-800/90 dark:hover:border-primary-500"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-slate-900 dark:text-white">
                      {acc.label}
                    </span>
                    <span className="rounded-full bg-lavender px-2 py-0.5 text-[10px] font-bold uppercase text-primary-700 dark:bg-primary-900/60 dark:text-primary-300">
                      Fill
                    </span>
                  </div>
                  <p className="mt-0.5 font-mono text-xs text-secondary-600 dark:text-secondary-400">
                    {acc.email}
                  </p>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{acc.desc}</p>
                </button>
              ))}
            </div>
          </div>

          <p className="mt-6 text-[11px] text-slate-500 dark:text-slate-400">
            Note: Public registration strictly creates Student accounts. Admin and Club Head
            privileges are managed by Student Affairs.
          </p>
        </div>
      </div>

      {/* Forgot Password Modal */}
      <Modal
        isOpen={forgotOpen}
        onClose={() => setForgotOpen(false)}
        title="Reset Account Password"
        subtitle="Enter your registered university email and choose a new password."
      >
        <form onSubmit={handleResetPassword} className="space-y-4">
          <div>
            <label htmlFor="reset-email" className="mb-1.5 block text-sm font-semibold">
              Registered Email
            </label>
            <input
              id="reset-email"
              type="email"
              value={resetEmail}
              onChange={(e) => setResetEmail(e.target.value)}
              placeholder="student@clubconnect.demo"
              className="input-field"
              required
            />
          </div>
          <div>
            <label htmlFor="reset-new-password" className="mb-1.5 block text-sm font-semibold">
              New Password
            </label>
            <div className="relative">
              <KeyRound className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
              <input
                id="reset-new-password"
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Minimum 6 characters"
                className="input-field pl-10"
                required
              />
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setForgotOpen(false)}
              className="btn-secondary text-xs"
            >
              Cancel
            </button>
            <button type="submit" disabled={resetting} className="btn-primary text-xs">
              {resetting ? 'Updating...' : 'Update Password'}
            </button>
          </div>
        </form>
      </Modal>
    </MainLayout>
  );
}
