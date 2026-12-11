import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  changeUserPassword,
  getSessionUserId,
  initializeDatabase,
  loginDemoUser,
  readDatabase,
  registerDemoStudent,
  resetDemoPassword,
  sanitizeUser,
  setSessionUserId,
  updateUserProfile,
} from '../services/storageService';
import { uploadProfileAvatar } from '../services/platformService';
import { isSupabaseConfigured, supabase } from '../services/supabaseClient';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const syncUserFromStorage = useCallback(() => {
    const db = initializeDatabase();
    const userId = getSessionUserId();
    if (!userId) {
      setUser(null);
      return null;
    }
    const found = db.users.find((u) => u.id === userId && u.status !== 'suspended');
    if (!found) {
      setSessionUserId(null);
      setUser(null);
      return null;
    }
    const safe = sanitizeUser(found);
    setUser(safe);
    return safe;
  }, []);

  useEffect(() => {
    let active = true;
    async function bootstrapAuth() {
      try {
        if (isSupabaseConfigured && supabase) {
          const { data } = await supabase.auth.getSession();
          if (data?.session?.user && active) {
            const { data: profile } = await supabase
              .from('profiles')
              .select('*')
              .eq('id', data.session.user.id)
              .single();
            if (profile && active) {
              setUser({
                id: profile.id,
                fullName: profile.full_name,
                email: profile.email,
                role: profile.role,
                studentId: profile.student_id,
                department: profile.department,
                academicYear: profile.academic_year,
                phone: profile.phone || '',
                bio: profile.bio || '',
                avatarUrl: profile.avatar_url || '',
                status: profile.status || 'active',
                createdAt: profile.created_at,
              });
              setLoading(false);
              return;
            }
          }
        }
        if (active) {
          syncUserFromStorage();
        }
      } finally {
        if (active) setLoading(false);
      }
    }
    bootstrapAuth();
    return () => {
      active = false;
    };
  }, [syncUserFromStorage]);

  const login = async (email, password) => {
    if (isSupabaseConfigured && supabase) {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw new Error(error.message);
      const { data: profile, error: profileErr } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', data.user.id)
        .single();
      if (profileErr || !profile) throw new Error('Profile record not found.');
      const mapped = {
        id: profile.id,
        fullName: profile.full_name,
        email: profile.email,
        role: profile.role,
        studentId: profile.student_id,
        department: profile.department,
        academicYear: profile.academic_year,
        phone: profile.phone || '',
        bio: profile.bio || '',
        avatarUrl: profile.avatar_url || '',
        status: profile.status || 'active',
        createdAt: profile.created_at,
      };
      setUser(mapped);
      return mapped;
    }

    const loggedIn = loginDemoUser(email, password);
    setUser(loggedIn);
    return loggedIn;
  };

  const register = async (formData) => {
    if (isSupabaseConfigured && supabase) {
      const { data, error } = await supabase.auth.signUp({
        email: formData.email,
        password: formData.password,
      });
      if (error) throw new Error(error.message);
      if (data?.user) {
        // Strictly enforce 'student' role on public registration
        const { error: insertErr } = await supabase.from('profiles').insert({
          id: data.user.id,
          full_name: formData.fullName.trim(),
          email: formData.email.trim().toLowerCase(),
          role: 'student',
          student_id: formData.studentId.trim(),
          department: formData.department,
          academic_year: formData.academicYear,
        });
        if (insertErr) throw new Error(insertErr.message);
        const mapped = {
          id: data.user.id,
          fullName: formData.fullName.trim(),
          email: formData.email.trim().toLowerCase(),
          role: 'student',
          studentId: formData.studentId.trim(),
          department: formData.department,
          academicYear: formData.academicYear,
          phone: '',
          bio: '',
          avatarUrl: '',
          status: 'active',
          createdAt: new Date().toISOString(),
        };
        setUser(mapped);
        return mapped;
      }
    }

    const created = registerDemoStudent(formData);
    setUser(created);
    return created;
  };

  const logout = async () => {
    if (isSupabaseConfigured && supabase) {
      await supabase.auth.signOut();
    }
    setSessionUserId(null);
    setUser(null);
  };

  const resetPassword = async (email, newPassword) => {
    if (isSupabaseConfigured && supabase) {
      const { error } = await supabase.auth.resetPasswordForEmail(email);
      if (error) throw new Error(error.message);
      return true;
    }
    return resetDemoPassword(email, newPassword);
  };

  const updateProfile = async (updates) => {
    if (!user) throw new Error('You must be signed in.');
    if (isSupabaseConfigured && supabase) {
      const { error } = await supabase
        .from('profiles')
        .update({
          full_name: updates.fullName ?? user.fullName,
          department: updates.department ?? user.department,
          academic_year: updates.academicYear ?? user.academicYear,
          phone: updates.phone ?? user.phone,
          bio: updates.bio ?? user.bio,
          avatar_url: updates.avatarUrl ?? user.avatarUrl,
        })
        .eq('id', user.id);
      if (error) throw new Error(error.message);
      const next = { ...user, ...updates };
      setUser(next);
      return next;
    }

    const updated = updateUserProfile(user.id, updates);
    setUser(updated);
    return updated;
  };

  const changePassword = async (currentPassword, newPassword) => {
    if (!user) throw new Error('You must be signed in.');
    if (isSupabaseConfigured && supabase) {
      const { error } = await supabase.auth.updateUser({ password: newPassword });
      if (error) throw new Error(error.message);
      return true;
    }
    return changeUserPassword(user.id, currentPassword, newPassword);
  };

  const uploadAvatar = async (file) => {
    if (!user) throw new Error('You must be signed in.');
    const avatarUrl = await uploadProfileAvatar(user.id, file);
    return updateProfile({ avatarUrl });
  };

  const refreshActiveUser = useCallback(() => {
    if (!user) return;
    const db = readDatabase();
    const latest = db.users.find((u) => u.id === user.id);
    if (latest) {
      setUser(sanitizeUser(latest));
    }
  }, [user]);

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAuthenticated: Boolean(user),
        isSupabaseMode: isSupabaseConfigured,
        login,
        register,
        logout,
        resetPassword,
        updateProfile,
        changePassword,
        uploadAvatar,
        refreshActiveUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
