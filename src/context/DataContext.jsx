import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { initializeDatabase, readDatabase, resetDatabase } from '../services/storageService';
import * as platformService from '../services/platformService';
import { useAuth } from './AuthContext';

const DataContext = createContext(null);

export function DataProvider({ children }) {
  const { user, refreshActiveUser } = useAuth();
  const [db, setDb] = useState(() => initializeDatabase());

  const reloadData = useCallback(() => {
    setDb(readDatabase());
  }, []);

  const runMutation = useCallback(
    (mutationFn) => {
      const nextDb = mutationFn();
      setDb(nextDb);
      refreshActiveUser();
      return nextDb;
    },
    [refreshActiveUser]
  );

  const safeUsers = useMemo(() => platformService.getSafeUsers(db), [db]);

  const userNotifications = useMemo(() => {
    if (!user) return [];
    return db.notifications
      .filter((n) => n.userId === user.id)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }, [db.notifications, user]);

  const unreadNotificationsCount = useMemo(
    () => userNotifications.filter((n) => !n.read).length,
    [userNotifications]
  );

  const getClubMemberCount = useCallback(
    (clubId) => db.memberships.filter((m) => m.clubId === clubId && m.status === 'active').length,
    [db.memberships]
  );

  const getClubHead = useCallback(
    (headId) => safeUsers.find((u) => u.id === headId) || null,
    [safeUsers]
  );

  const actions = useMemo(
    () => ({
      reloadData,
      resetDemoData: () => {
        const fresh = resetDatabase();
        setDb(fresh);
      },
      applyToClub: (payload) => runMutation(() => platformService.applyToClub(payload)),
      reviewApplication: (payload) =>
        runMutation(() => platformService.reviewApplication({ ...payload, actor: user })),
      updateMemberRole: (payload) =>
        runMutation(() => platformService.updateMemberRole({ ...payload, actor: user })),
      leaveClub: (payload) => runMutation(() => platformService.leaveClub(payload)),
      createEvent: (payload) =>
        runMutation(() => platformService.createEvent({ payload, actor: user })),
      updateEvent: (eventId, updates) =>
        runMutation(() => platformService.updateEvent({ eventId, updates, actor: user })),
      deleteEvent: (eventId) =>
        runMutation(() => platformService.deleteEvent({ eventId, actor: user })),
      registerForEvent: (eventId) => {
        if (!user) throw new Error('Please sign in to register for events.');
        return runMutation(() => platformService.registerForEvent({ eventId, userId: user.id }));
      },
      cancelEventRegistration: (eventId) => {
        if (!user) throw new Error('Authentication required.');
        return runMutation(() =>
          platformService.cancelEventRegistration({ eventId, userId: user.id })
        );
      },
      createAnnouncement: (payload) =>
        runMutation(() => platformService.createAnnouncement({ payload, actor: user })),
      deleteAnnouncement: (announcementId) =>
        runMutation(() => platformService.deleteAnnouncement({ announcementId, actor: user })),
      saveAttendanceSession: (payload) =>
        runMutation(() => platformService.saveAttendanceSession({ ...payload, actor: user })),
      markNotificationRead: (id) =>
        runMutation(() => platformService.markNotificationRead(id)),
      markAllNotificationsRead: () => {
        if (!user) return;
        return runMutation(() => platformService.markAllNotificationsRead(user.id));
      },
      submitContactInquiry: (payload) =>
        runMutation(() => platformService.submitContactInquiry(payload)),
      adminSaveClub: (clubData) =>
        runMutation(() => platformService.adminCreateOrUpdateClub({ clubData, actor: user })),
      adminDeleteClub: (clubId) =>
        runMutation(() => platformService.adminDeleteClub({ clubId, actor: user })),
      adminAssignClubHead: (clubId, headId) =>
        runMutation(() => platformService.adminAssignClubHead({ clubId, headId, actor: user })),
      adminUpdateUser: (userId, updates) =>
        runMutation(() => platformService.adminUpdateUser({ userId, updates, actor: user })),
      adminDeleteUser: (userId) =>
        runMutation(() => platformService.adminDeleteUser({ userId, actor: user })),
    }),
    [reloadData, runMutation, user]
  );

  return (
    <DataContext.Provider
      value={{
        ...db,
        users: safeUsers,
        userNotifications,
        unreadNotificationsCount,
        getClubMemberCount,
        getClubHead,
        ...actions,
      }}
    >
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error('useData must be used within DataProvider');
  return ctx;
}
