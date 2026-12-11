import { useRef, useState } from 'react';
import { Camera, KeyRound, Save, UserCheck } from 'lucide-react';
import toast from 'react-hot-toast';
import DashboardLayout from '../components/layout/DashboardLayout';
import Avatar from '../components/common/Avatar';
import Badge, { getStatusTone } from '../components/common/Badge';
import { useAuth } from '../hooks/useAuth';
import { ACADEMIC_YEARS, DEPARTMENTS } from '../services/seedData';
import { validatePassword } from '../utils/validators';

export default function ProfilePage() {
  const { user, updateProfile, changePassword, uploadAvatar } = useAuth();
  const fileInputRef = useRef(null);

  const [profileForm, setProfileForm] = useState({
    fullName: user?.fullName || '',
    phone: user?.phone || '',
    department: user?.department || DEPARTMENTS[0],
    academicYear: user?.academicYear || ACADEMIC_YEARS[0],
    bio: user?.bio || '',
  });
  const [savingProfile, setSavingProfile] = useState(false);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);

  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [changingPassword, setChangingPassword] = useState(false);

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    if (!profileForm.fullName.trim() || profileForm.fullName.trim().length < 2) {
      toast.error('Full name must be at least 2 characters.');
      return;
    }
    setSavingProfile(true);
    try {
      await updateProfile({
        fullName: profileForm.fullName.trim(),
        phone: profileForm.phone.trim(),
        department: profileForm.department,
        academicYear: profileForm.academicYear,
        bio: profileForm.bio.trim(),
      });
      toast.success('Profile updated successfully!');
    } catch (err) {
      toast.error(err.message || 'Failed to update profile.');
    } finally {
      setSavingProfile(false);
    }
  };

  const handleAvatarUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingAvatar(true);
    try {
      await uploadAvatar(file);
      toast.success('Profile picture updated!');
    } catch (err) {
      toast.error(err.message || 'Upload failed.');
    } finally {
      setUploadingAvatar(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    if (!passwordForm.currentPassword) {
      toast.error('Please enter your current password.');
      return;
    }
    const pwdErr = validatePassword(passwordForm.newPassword);
    if (pwdErr) {
      toast.error(pwdErr);
      return;
    }
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      toast.error('New passwords do not match.');
      return;
    }

    setChangingPassword(true);
    try {
      await changePassword(passwordForm.currentPassword, passwordForm.newPassword);
      toast.success('Password changed successfully!');
      setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } catch (err) {
      toast.error(err.message || 'Could not change password.');
    } finally {
      setChangingPassword(false);
    }
  };

  return (
    <DashboardLayout
      title="My Profile & Account Settings"
      subtitle="Manage your personal information, academic details, avatar, and password."
    >
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Profile Overview & Avatar Upload */}
        <div className="card-surface p-6 lg:col-span-4">
          <div className="flex flex-col items-center text-center">
            <div className="relative">
              <Avatar src={user?.avatarUrl} name={user?.fullName} size="xl" />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={uploadingAvatar}
                className="absolute bottom-0 right-0 flex h-8 w-8 items-center justify-center rounded-full bg-primary-600 text-white shadow-md transition hover:bg-primary-700"
                aria-label="Upload profile picture"
                title="Upload new profile picture"
              >
                <Camera className="h-4 w-4" />
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleAvatarUpload}
                className="hidden"
              />
            </div>

            <h2 className="mt-4 text-lg font-extrabold text-slate-900 dark:text-white">
              {user?.fullName}
            </h2>
            <p className="text-xs text-slate-500">{user?.email}</p>
            <div className="mt-2 flex flex-wrap justify-center gap-2">
              <Badge tone={getStatusTone(user?.role)} className="capitalize">
                {user?.role === 'clubhead' ? 'Club Head' : user?.role}
              </Badge>
              <Badge tone="slate">{user?.studentId}</Badge>
            </div>

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={uploadingAvatar}
              className="btn-secondary mt-5 w-full justify-center text-xs"
            >
              {uploadingAvatar ? 'Uploading Picture...' : 'Change Profile Picture'}
            </button>
            <p className="mt-2 text-[11px] text-slate-400">
              Supports PNG, JPG, WEBP up to 2 MB.
            </p>
          </div>
        </div>

        {/* Edit Profile Form */}
        <div className="space-y-6 lg:col-span-8">
          <form onSubmit={handleSaveProfile} className="card-surface p-6">
            <h3 className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white">
              <UserCheck className="h-4 w-4 text-primary-600" />
              Personal & Academic Information
            </h3>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="prof-name" className="mb-1.5 block text-xs font-semibold">
                  Full Name
                </label>
                <input
                  id="prof-name"
                  type="text"
                  value={profileForm.fullName}
                  onChange={(e) => setProfileForm((p) => ({ ...p, fullName: e.target.value }))}
                  className="input-field"
                  required
                />
              </div>

              <div>
                <label htmlFor="prof-phone" className="mb-1.5 block text-xs font-semibold">
                  Phone Number
                </label>
                <input
                  id="prof-phone"
                  type="tel"
                  value={profileForm.phone}
                  onChange={(e) => setProfileForm((p) => ({ ...p, phone: e.target.value }))}
                  placeholder="+1 (555) 000-0000"
                  className="input-field"
                />
              </div>

              <div>
                <label htmlFor="prof-dept" className="mb-1.5 block text-xs font-semibold">
                  Department
                </label>
                <select
                  id="prof-dept"
                  value={profileForm.department}
                  onChange={(e) => setProfileForm((p) => ({ ...p, department: e.target.value }))}
                  className="input-field"
                >
                  {DEPARTMENTS.map((dept) => (
                    <option key={dept} value={dept}>
                      {dept}
                    </option>
                  ))}
                  {!DEPARTMENTS.includes(profileForm.department) && (
                    <option value={profileForm.department}>{profileForm.department}</option>
                  )}
                </select>
              </div>

              <div>
                <label htmlFor="prof-year" className="mb-1.5 block text-xs font-semibold">
                  Academic Year
                </label>
                <select
                  id="prof-year"
                  value={profileForm.academicYear}
                  onChange={(e) => setProfileForm((p) => ({ ...p, academicYear: e.target.value }))}
                  className="input-field"
                >
                  {ACADEMIC_YEARS.map((yr) => (
                    <option key={yr} value={yr}>
                      {yr}
                    </option>
                  ))}
                  {!ACADEMIC_YEARS.includes(profileForm.academicYear) && (
                    <option value={profileForm.academicYear}>{profileForm.academicYear}</option>
                  )}
                </select>
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="prof-bio" className="mb-1.5 block text-xs font-semibold">
                  Bio & Campus Interests
                </label>
                <textarea
                  id="prof-bio"
                  rows={3}
                  value={profileForm.bio}
                  onChange={(e) => setProfileForm((p) => ({ ...p, bio: e.target.value }))}
                  className="input-field"
                  placeholder="Tell clubs about your interests and skills..."
                />
              </div>
            </div>

            <div className="mt-5 flex justify-end">
              <button type="submit" disabled={savingProfile} className="btn-primary text-xs">
                <Save className="h-4 w-4" />
                {savingProfile ? 'Saving Changes...' : 'Save Profile Changes'}
              </button>
            </div>
          </form>

          {/* Change Password */}
          <form onSubmit={handleChangePassword} className="card-surface p-6">
            <h3 className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white">
              <KeyRound className="h-4 w-4 text-secondary-600" />
              Change Password
            </h3>
            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              <div>
                <label htmlFor="pwd-current" className="mb-1.5 block text-xs font-semibold">
                  Current Password
                </label>
                <input
                  id="pwd-current"
                  type="password"
                  value={passwordForm.currentPassword}
                  onChange={(e) =>
                    setPasswordForm((p) => ({ ...p, currentPassword: e.target.value }))
                  }
                  className="input-field"
                  required
                />
              </div>
              <div>
                <label htmlFor="pwd-new" className="mb-1.5 block text-xs font-semibold">
                  New Password
                </label>
                <input
                  id="pwd-new"
                  type="password"
                  value={passwordForm.newPassword}
                  onChange={(e) => setPasswordForm((p) => ({ ...p, newPassword: e.target.value }))}
                  className="input-field"
                  required
                />
              </div>
              <div>
                <label htmlFor="pwd-confirm" className="mb-1.5 block text-xs font-semibold">
                  Confirm New Password
                </label>
                <input
                  id="pwd-confirm"
                  type="password"
                  value={passwordForm.confirmPassword}
                  onChange={(e) =>
                    setPasswordForm((p) => ({ ...p, confirmPassword: e.target.value }))
                  }
                  className="input-field"
                  required
                />
              </div>
            </div>

            <div className="mt-5 flex justify-end">
              <button type="submit" disabled={changingPassword} className="btn-secondary text-xs">
                {changingPassword ? 'Updating...' : 'Update Password'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </DashboardLayout>
  );
}
