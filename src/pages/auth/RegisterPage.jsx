import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, ShieldCheck, UserPlus } from 'lucide-react';
import toast from 'react-hot-toast';
import MainLayout from '../../components/layout/MainLayout';
import { useAuth } from '../../hooks/useAuth';
import { ACADEMIC_YEARS, DEPARTMENTS } from '../../services/seedData';
import { validateRegistrationForm } from '../../utils/validators';

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    studentId: '',
    department: DEPARTMENTS[0],
    academicYear: ACADEMIC_YEARS[0],
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateRegistrationForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      toast.error('Please fix the highlighted form fields.');
      return;
    }

    setSubmitting(true);
    try {
      await register(form);
      toast.success('Student account created! Welcome to Club Connect.');
      navigate('/student/dashboard', { replace: true });
    } catch (err) {
      toast.error(err.message || 'Registration failed.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <MainLayout>
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <div className="card-surface p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-center dark:border-slate-800">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-primary-600 to-secondary-600 text-white">
                <UserPlus className="h-5 w-5" />
              </div>
              <div>
                <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                  Student Registration
                </h1>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Create your Club Connect profile to join clubs and campus events
                </p>
              </div>
            </div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-primary-50 px-3 py-1 text-xs font-semibold text-primary-700 dark:bg-primary-900/40 dark:text-primary-300">
              <ShieldCheck className="h-3.5 w-3.5" />
              Student Role
            </div>
          </div>

          <form onSubmit={handleSubmit} className="mt-6 grid gap-4 sm:grid-cols-2" noValidate>
            <div className="sm:col-span-2">
              <label htmlFor="reg-fullname" className="mb-1.5 block text-sm font-semibold">
                Full Name
              </label>
              <input
                id="reg-fullname"
                type="text"
                value={form.fullName}
                onChange={(e) => handleChange('fullName', e.target.value)}
                placeholder="e.g. Jordan Rivera"
                className="input-field"
              />
              {errors.fullName && (
                <p className="mt-1 text-xs font-medium text-rose-600">{errors.fullName}</p>
              )}
            </div>

            <div>
              <label htmlFor="reg-email" className="mb-1.5 block text-sm font-semibold">
                University Email
              </label>
              <input
                id="reg-email"
                type="email"
                value={form.email}
                onChange={(e) => handleChange('email', e.target.value)}
                placeholder="jordan.rivera@university.edu"
                className="input-field"
              />
              {errors.email && (
                <p className="mt-1 text-xs font-medium text-rose-600">{errors.email}</p>
              )}
            </div>

            <div>
              <label htmlFor="reg-student-id" className="mb-1.5 block text-sm font-semibold">
                Student ID
              </label>
              <input
                id="reg-student-id"
                type="text"
                value={form.studentId}
                onChange={(e) => handleChange('studentId', e.target.value)}
                placeholder="e.g. CC2026-310"
                className="input-field"
              />
              {errors.studentId && (
                <p className="mt-1 text-xs font-medium text-rose-600">{errors.studentId}</p>
              )}
            </div>

            <div>
              <label htmlFor="reg-department" className="mb-1.5 block text-sm font-semibold">
                Department
              </label>
              <select
                id="reg-department"
                value={form.department}
                onChange={(e) => handleChange('department', e.target.value)}
                className="input-field"
              >
                {DEPARTMENTS.map((dept) => (
                  <option key={dept} value={dept}>
                    {dept}
                  </option>
                ))}
              </select>
              {errors.department && (
                <p className="mt-1 text-xs font-medium text-rose-600">{errors.department}</p>
              )}
            </div>

            <div>
              <label htmlFor="reg-year" className="mb-1.5 block text-sm font-semibold">
                Academic Year
              </label>
              <select
                id="reg-year"
                value={form.academicYear}
                onChange={(e) => handleChange('academicYear', e.target.value)}
                className="input-field"
              >
                {ACADEMIC_YEARS.map((yr) => (
                  <option key={yr} value={yr}>
                    {yr}
                  </option>
                ))}
              </select>
              {errors.academicYear && (
                <p className="mt-1 text-xs font-medium text-rose-600">{errors.academicYear}</p>
              )}
            </div>

            <div>
              <label htmlFor="reg-password" className="mb-1.5 block text-sm font-semibold">
                Password
              </label>
              <div className="relative">
                <input
                  id="reg-password"
                  type={showPassword ? 'text' : 'password'}
                  value={form.password}
                  onChange={(e) => handleChange('password', e.target.value)}
                  placeholder="At least 6 characters"
                  className="input-field pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-700"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              {errors.password && (
                <p className="mt-1 text-xs font-medium text-rose-600">{errors.password}</p>
              )}
            </div>

            <div>
              <label htmlFor="reg-confirm" className="mb-1.5 block text-sm font-semibold">
                Confirm Password
              </label>
              <input
                id="reg-confirm"
                type={showPassword ? 'text' : 'password'}
                value={form.confirmPassword}
                onChange={(e) => handleChange('confirmPassword', e.target.value)}
                placeholder="Re-enter password"
                className="input-field"
              />
              {errors.confirmPassword && (
                <p className="mt-1 text-xs font-medium text-rose-600">{errors.confirmPassword}</p>
              )}
            </div>

            <div className="sm:col-span-2 pt-2">
              <button
                type="submit"
                disabled={submitting}
                className="btn-primary w-full justify-center py-3"
              >
                {submitting ? 'Creating Account...' : 'Create Student Account'}
              </button>
            </div>
          </form>

          <p className="mt-6 text-center text-sm text-slate-600 dark:text-slate-400">
            Already registered?{' '}
            <Link
              to="/login"
              className="font-bold text-primary-600 hover:underline dark:text-primary-400"
            >
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </MainLayout>
  );
}
