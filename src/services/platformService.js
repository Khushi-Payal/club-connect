import { readDatabase, writeDatabase, sanitizeUser } from './storageService.js';
import { generateId } from '../utils/formatters.js';
import { isSupabaseConfigured, supabase } from './supabaseClient.js';

function pushNotification(db, { userId, title, message, link = '' }) {
  const notification = {
    id: generateId('notif'),
    userId,
    title,
    message,
    link,
    read: false,
    createdAt: new Date().toISOString(),
  };
  return [notification, ...db.notifications];
}

function assertClubPermission(db, clubId, actor) {
  if (!actor) throw new Error('Authentication required.');
  if (actor.role === 'admin') return;
  if (actor.role === 'clubhead') {
    const club = db.clubs.find((c) => c.id === clubId);
    if (!club || club.headId !== actor.id) {
      throw new Error('Access denied: you can only manage clubs assigned to you.');
    }
    return;
  }
  throw new Error('Access denied: insufficient permissions.');
}

// ---------- Profile Avatar Upload (Supabase Storage or Demo DataURL) ----------

export async function uploadProfileAvatar(userId, file) {
  if (!file) throw new Error('No file selected.');
  if (!file.type.startsWith('image/')) {
    throw new Error('Please upload a valid image file (PNG, JPG, or WEBP).');
  }
  if (file.size > 2 * 1024 * 1024) {
    throw new Error('Profile image must be smaller than 2 MB.');
  }

  if (isSupabaseConfigured && supabase) {
    const ext = file.name.split('.').pop() || 'png';
    const filePath = `${userId}/avatar-${Date.now()}.${ext}`;
    const { error } = await supabase.storage.from('avatars').upload(filePath, file, { upsert: true });
    if (!error) {
      const { data } = supabase.storage.from('avatars').getPublicUrl(filePath);
      if (data?.publicUrl) return data.publicUrl;
    }
  }

  // LocalStorage Demo Mode: convert to compressed data URL
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('Failed to read image file.'));
    reader.readAsDataURL(file);
  });
}

// ---------- Membership Applications ----------

export function applyToClub({ clubId, userId, preferredPosition, motivation }) {
  const db = readDatabase();
  const club = db.clubs.find((c) => c.id === clubId);
  if (!club) throw new Error('Club not found.');
  const student = db.users.find((u) => u.id === userId);
  if (!student) throw new Error('Student account not found.');

  const alreadyMember = db.memberships.some(
    (m) => m.clubId === clubId && m.userId === userId && m.status === 'active'
  );
  if (alreadyMember) {
    throw new Error(`You are already an active member of ${club.name}.`);
  }

  const existingPending = db.applications.find(
    (a) => a.clubId === clubId && a.userId === userId && a.status === 'pending'
  );
  if (existingPending) {
    throw new Error(`You already have a pending application for ${club.name}.`);
  }

  const application = {
    id: generateId('app'),
    clubId,
    userId,
    preferredPosition: preferredPosition || 'Member',
    motivation: motivation.trim(),
    status: 'pending',
    createdAt: new Date().toISOString(),
    reviewedAt: null,
    reviewNote: '',
  };

  let notifications = db.notifications;
  if (club.headId) {
    notifications = pushNotification(db, {
      userId: club.headId,
      title: `New Application for ${club.name}`,
      message: `${student.fullName} applied for ${application.preferredPosition}.`,
      link: '/clubhead/dashboard',
    });
  }

  return writeDatabase({
    ...db,
    applications: [application, ...db.applications],
    notifications,
  });
}

export function reviewApplication({ applicationId, decision, reviewNote = '', actor }) {
  const db = readDatabase();
  const appIdx = db.applications.findIndex((a) => a.id === applicationId);
  if (appIdx === -1) throw new Error('Application not found.');
  const application = db.applications[appIdx];

  assertClubPermission(db, application.clubId, actor);

  if (!['approved', 'rejected'].includes(decision)) {
    throw new Error('Invalid application decision.');
  }

  const club = db.clubs.find((c) => c.id === application.clubId);
  const updatedApps = [...db.applications];
  updatedApps[appIdx] = {
    ...application,
    status: decision,
    reviewNote: reviewNote.trim(),
    reviewedAt: new Date().toISOString(),
  };

  let memberships = [...db.memberships];
  if (decision === 'approved') {
    const exists = memberships.some(
      (m) => m.clubId === application.clubId && m.userId === application.userId
    );
    if (!exists) {
      memberships.push({
        id: generateId('mem'),
        clubId: application.clubId,
        userId: application.userId,
        memberRole: application.preferredPosition || 'Member',
        status: 'active',
        joinedAt: new Date().toISOString(),
      });
    }
  }

  const notifications = pushNotification(db, {
    userId: application.userId,
    title:
      decision === 'approved'
        ? `Application Approved: ${club?.name || 'Club'}`
        : `Application Update: ${club?.name || 'Club'}`,
    message:
      decision === 'approved'
        ? `Congratulations! You have been welcomed into ${club?.name} as ${application.preferredPosition || 'Member'}.`
        : `Your application to ${club?.name} was not approved at this time.${reviewNote ? ` Note: ${reviewNote}` : ''}`,
    link: decision === 'approved' ? '/student/my-clubs' : `/clubs/${application.clubId}`,
  });

  return writeDatabase({
    ...db,
    applications: updatedApps,
    memberships,
    notifications,
  });
}

export function updateMemberRole({ membershipId, memberRole, actor }) {
  const db = readDatabase();
  const idx = db.memberships.findIndex((m) => m.id === membershipId);
  if (idx === -1) throw new Error('Membership record not found.');
  const membership = db.memberships[idx];

  assertClubPermission(db, membership.clubId, actor);

  const updatedMemberships = [...db.memberships];
  updatedMemberships[idx] = { ...membership, memberRole };

  const club = db.clubs.find((c) => c.id === membership.clubId);
  const notifications = pushNotification(db, {
    userId: membership.userId,
    title: 'Club Role Updated',
    message: `Your role in ${club?.name || 'your club'} is now ${memberRole}.`,
    link: '/student/my-clubs',
  });

  return writeDatabase({
    ...db,
    memberships: updatedMemberships,
    notifications,
  });
}

export function leaveClub({ clubId, userId }) {
  const db = readDatabase();
  const memberships = db.memberships.filter(
    (m) => !(m.clubId === clubId && m.userId === userId)
  );
  return writeDatabase({ ...db, memberships });
}

// ---------- Events ----------

export function createEvent({ payload, actor }) {
  const db = readDatabase();
  assertClubPermission(db, payload.clubId, actor);

  const newEvent = {
    id: generateId('evt'),
    clubId: payload.clubId,
    title: payload.title.trim(),
    date: payload.date,
    time: payload.time.trim(),
    venue: payload.venue.trim(),
    description: payload.description.trim(),
    capacity: Number(payload.capacity) || 100,
    registeredUserIds: [],
    banner:
      payload.banner?.trim() ||
      'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1000&q=80',
    category: payload.category || 'Workshop',
  };

  // Notify club members about the new event
  const club = db.clubs.find((c) => c.id === payload.clubId);
  const memberIds = db.memberships
    .filter((m) => m.clubId === payload.clubId && m.status === 'active')
    .map((m) => m.userId);

  let notifications = db.notifications;
  memberIds.forEach((uid) => {
    notifications = pushNotification(
      { ...db, notifications },
      {
        userId: uid,
        title: `New Event: ${newEvent.title}`,
        message: `${club?.name || 'A campus club'} scheduled an event on ${newEvent.date}.`,
        link: '/events',
      }
    );
  });

  return writeDatabase({
    ...db,
    events: [newEvent, ...db.events],
    notifications,
  });
}

export function updateEvent({ eventId, updates, actor }) {
  const db = readDatabase();
  const idx = db.events.findIndex((e) => e.id === eventId);
  if (idx === -1) throw new Error('Event not found.');
  assertClubPermission(db, db.events[idx].clubId, actor);

  const updatedEvents = [...db.events];
  updatedEvents[idx] = { ...updatedEvents[idx], ...updates };
  return writeDatabase({ ...db, events: updatedEvents });
}

export function deleteEvent({ eventId, actor }) {
  const db = readDatabase();
  const existing = db.events.find((e) => e.id === eventId);
  if (!existing) throw new Error('Event not found.');
  assertClubPermission(db, existing.clubId, actor);

  return writeDatabase({
    ...db,
    events: db.events.filter((e) => e.id !== eventId),
  });
}

export function registerForEvent({ eventId, userId }) {
  const db = readDatabase();
  const idx = db.events.findIndex((e) => e.id === eventId);
  if (idx === -1) throw new Error('Event not found.');
  const event = db.events[idx];

  if (event.registeredUserIds.includes(userId)) {
    throw new Error('You are already registered for this event.');
  }
  if (event.registeredUserIds.length >= event.capacity) {
    throw new Error('This event has reached maximum capacity.');
  }

  const updatedEvents = [...db.events];
  updatedEvents[idx] = {
    ...event,
    registeredUserIds: [...event.registeredUserIds, userId],
  };

  const notifications = pushNotification(db, {
    userId,
    title: 'Event Registration Confirmed',
    message: `You are registered for "${event.title}" on ${event.date} at ${event.venue}.`,
    link: '/events',
  });

  return writeDatabase({
    ...db,
    events: updatedEvents,
    notifications,
  });
}

export function cancelEventRegistration({ eventId, userId }) {
  const db = readDatabase();
  const idx = db.events.findIndex((e) => e.id === eventId);
  if (idx === -1) throw new Error('Event not found.');
  const event = db.events[idx];
  const updatedEvents = [...db.events];
  updatedEvents[idx] = {
    ...event,
    registeredUserIds: event.registeredUserIds.filter((id) => id !== userId),
  };
  return writeDatabase({ ...db, events: updatedEvents });
}

// ---------- Announcements ----------

export function createAnnouncement({ payload, actor }) {
  const db = readDatabase();
  if (payload.clubId) {
    assertClubPermission(db, payload.clubId, actor);
  } else if (actor?.role !== 'admin') {
    throw new Error('Only administrators can publish campus-wide notices.');
  }

  const announcement = {
    id: generateId('ann'),
    clubId: payload.clubId || null,
    authorId: actor.id,
    type: payload.type || 'Club Announcement',
    title: payload.title.trim(),
    content: payload.content.trim(),
    pinned: Boolean(payload.pinned),
    createdAt: new Date().toISOString(),
  };

  let notifications = db.notifications;
  const targetUserIds = payload.clubId
    ? db.memberships.filter((m) => m.clubId === payload.clubId).map((m) => m.userId)
    : db.users.filter((u) => u.role === 'student').map((u) => u.id);

  targetUserIds.forEach((uid) => {
    if (uid !== actor.id) {
      notifications = pushNotification(
        { ...db, notifications },
        {
          userId: uid,
          title: announcement.title,
          message: announcement.content.slice(0, 90) + (announcement.content.length > 90 ? '...' : ''),
          link: '/announcements',
        }
      );
    }
  });

  return writeDatabase({
    ...db,
    announcements: [announcement, ...db.announcements],
    notifications,
  });
}

export function deleteAnnouncement({ announcementId, actor }) {
  const db = readDatabase();
  const target = db.announcements.find((a) => a.id === announcementId);
  if (!target) throw new Error('Announcement not found.');
  if (target.clubId) {
    assertClubPermission(db, target.clubId, actor);
  } else if (actor?.role !== 'admin') {
    throw new Error('Access denied.');
  }

  return writeDatabase({
    ...db,
    announcements: db.announcements.filter((a) => a.id !== announcementId),
  });
}

// ---------- Attendance ----------

export function saveAttendanceSession({ clubId, title, date, records, actor }) {
  const db = readDatabase();
  assertClubPermission(db, clubId, actor);

  const session = {
    id: generateId('att'),
    clubId,
    title: title.trim(),
    date,
    records,
  };

  return writeDatabase({
    ...db,
    attendanceSessions: [session, ...db.attendanceSessions],
  });
}

// ---------- Notifications ----------

export function markNotificationRead(notificationId) {
  const db = readDatabase();
  const notifications = db.notifications.map((n) =>
    n.id === notificationId ? { ...n, read: true } : n
  );
  return writeDatabase({ ...db, notifications });
}

export function markAllNotificationsRead(userId) {
  const db = readDatabase();
  const notifications = db.notifications.map((n) =>
    n.userId === userId ? { ...n, read: true } : n
  );
  return writeDatabase({ ...db, notifications });
}

// ---------- Contact Messages ----------

export function submitContactInquiry(payload) {
  const db = readDatabase();
  const inquiry = {
    id: generateId('msg'),
    name: payload.name.trim(),
    email: payload.email.trim(),
    subject: payload.subject.trim(),
    category: payload.category || 'General Inquiry',
    message: payload.message.trim(),
    createdAt: new Date().toISOString(),
  };
  return writeDatabase({
    ...db,
    contactMessages: [inquiry, ...db.contactMessages],
  });
}

// ---------- Admin Operations ----------

function assertAdmin(actor) {
  if (!actor || actor.role !== 'admin') {
    throw new Error('Administrator privileges required.');
  }
}

export function adminCreateOrUpdateClub({ clubData, actor }) {
  assertAdmin(actor);
  const db = readDatabase();
  const activities = Array.isArray(clubData.activities)
    ? clubData.activities
    : String(clubData.activities || '')
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
  const availablePositions = Array.isArray(clubData.availablePositions)
    ? clubData.availablePositions
    : String(clubData.availablePositions || '')
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);

  if (clubData.id) {
    const idx = db.clubs.findIndex((c) => c.id === clubData.id);
    if (idx === -1) throw new Error('Club not found.');
    const updatedClubs = [...db.clubs];
    updatedClubs[idx] = {
      ...updatedClubs[idx],
      ...clubData,
      activities,
      availablePositions,
    };
    return writeDatabase({ ...db, clubs: updatedClubs });
  }

  const newClub = {
    id: generateId('club'),
    name: clubData.name.trim(),
    category: clubData.category,
    tagline: clubData.tagline?.trim() || '',
    description: clubData.description.trim(),
    mission: clubData.mission?.trim() || '',
    activities,
    availablePositions: availablePositions.length ? availablePositions : ['Member'],
    headId: clubData.headId || null,
    meetingSchedule: clubData.meetingSchedule?.trim() || 'Weekly • TBD',
    coverImage:
      clubData.coverImage?.trim() ||
      'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1000&q=80',
    foundedYear: Number(clubData.foundedYear) || new Date().getFullYear(),
    featured: Boolean(clubData.featured),
  };

  return writeDatabase({
    ...db,
    clubs: [newClub, ...db.clubs],
  });
}

export function adminDeleteClub({ clubId, actor }) {
  assertAdmin(actor);
  const db = readDatabase();
  return writeDatabase({
    ...db,
    clubs: db.clubs.filter((c) => c.id !== clubId),
    memberships: db.memberships.filter((m) => m.clubId !== clubId),
    applications: db.applications.filter((a) => a.clubId !== clubId),
    events: db.events.filter((e) => e.clubId !== clubId),
    announcements: db.announcements.filter((a) => a.clubId !== clubId),
    attendanceSessions: db.attendanceSessions.filter((s) => s.clubId !== clubId),
  });
}

export function adminAssignClubHead({ clubId, headId, actor }) {
  assertAdmin(actor);
  const db = readDatabase();
  const clubIdx = db.clubs.findIndex((c) => c.id === clubId);
  if (clubIdx === -1) throw new Error('Club not found.');

  let updatedUsers = [...db.users];
  if (headId) {
    const userIdx = updatedUsers.findIndex((u) => u.id === headId);
    if (userIdx === -1) throw new Error('Selected user not found.');
    if (updatedUsers[userIdx].role === 'student') {
      updatedUsers[userIdx] = { ...updatedUsers[userIdx], role: 'clubhead' };
    }
  }

  const updatedClubs = [...db.clubs];
  updatedClubs[clubIdx] = { ...updatedClubs[clubIdx], headId: headId || null };

  let notifications = db.notifications;
  if (headId) {
    notifications = pushNotification(db, {
      userId: headId,
      title: `Assigned as Club Head`,
      message: `You have been assigned as Club Head of ${updatedClubs[clubIdx].name}.`,
      link: '/clubhead/dashboard',
    });
  }

  return writeDatabase({
    ...db,
    users: updatedUsers,
    clubs: updatedClubs,
    notifications,
  });
}

export function adminUpdateUser({ userId, updates, actor }) {
  assertAdmin(actor);
  const db = readDatabase();
  const idx = db.users.findIndex((u) => u.id === userId);
  if (idx === -1) throw new Error('User not found.');
  if (userId === actor.id && updates.status === 'suspended') {
    throw new Error('You cannot suspend your own administrator account.');
  }
  const updatedUsers = [...db.users];
  updatedUsers[idx] = { ...updatedUsers[idx], ...updates };
  return writeDatabase({ ...db, users: updatedUsers });
}

export function adminDeleteUser({ userId, actor }) {
  assertAdmin(actor);
  if (userId === actor.id) {
    throw new Error('You cannot delete your own administrator account.');
  }
  const db = readDatabase();
  return writeDatabase({
    ...db,
    users: db.users.filter((u) => u.id !== userId),
    memberships: db.memberships.filter((m) => m.userId !== userId),
    applications: db.applications.filter((a) => a.userId !== userId),
    clubs: db.clubs.map((c) => (c.headId === userId ? { ...c, headId: null } : c)),
  });
}

export function getSafeUsers(db) {
  return (db?.users || []).map(sanitizeUser);
}
