import test from 'node:test';
import assert from 'node:assert/strict';

import {
  changeUserPassword,
  initializeDatabase,
  loginDemoUser,
  readDatabase,
  registerDemoStudent,
  resetDatabase,
  resetDemoPassword,
  updateUserProfile,
} from '../src/services/storageService.js';

import {
  adminAssignClubHead,
  adminCreateOrUpdateClub,
  adminDeleteClub,
  adminUpdateUser,
  applyToClub,
  cancelEventRegistration,
  createAnnouncement,
  createEvent,
  registerForEvent,
  reviewApplication,
  saveAttendanceSession,
  submitContactInquiry,
  updateMemberRole,
} from '../src/services/platformService.js';

import { DEMO_PASSWORD } from '../src/services/seedData.js';

test('Seed data initializes 12 requested clubs, 8+ events, and unique images', () => {
  const db = resetDatabase();
  assert.ok(db.clubs.length >= 12, 'Should have at least 12 clubs');
  assert.ok(db.events.length >= 8, 'Should have at least 8 events');

  const expectedClubs = [
    'Coding Club',
    'Robotics Club',
    'Sports Club',
    'Music Club',
    'Dance Club',
    'Photography Club',
    'Drama Club',
    'Cultural Club',
    'Literary Club',
    'Entrepreneurship Club',
    'Environment Club',
    'Art Club',
  ];
  const clubNames = new Set(db.clubs.map((c) => c.name));
  expectedClubs.forEach((name) => {
    assert.ok(clubNames.has(name), `Missing required club: ${name}`);
  });

  const clubImages = db.clubs.map((c) => c.coverImage);
  assert.equal(new Set(clubImages).size, clubImages.length, 'Club images must be unique');

  const eventBanners = db.events.map((e) => e.banner);
  assert.equal(new Set(eventBanners).size, eventBanners.length, 'Event banners must be unique');
});

test('Demo logins work for student, clubhead, and admin accounts', () => {
  resetDatabase();
  const student = loginDemoUser('student@clubconnect.demo', DEMO_PASSWORD);
  assert.equal(student.role, 'student');

  const head = loginDemoUser('head@clubconnect.demo', DEMO_PASSWORD);
  assert.equal(head.role, 'clubhead');

  const admin = loginDemoUser('admin@clubconnect.demo', DEMO_PASSWORD);
  assert.equal(admin.role, 'admin');

  assert.throws(() => loginDemoUser('student@clubconnect.demo', 'WrongPassword'));
});

test('Public registration creates student role only and prevents duplicates', () => {
  resetDatabase();
  const created = registerDemoStudent({
    fullName: 'Samira Khan',
    email: 'samira@university.edu',
    studentId: 'CC2026-999',
    department: 'Computer Science & Engineering',
    academicYear: '1st Year (Freshman)',
    password: 'Password123',
    role: 'admin', // attempted privilege escalation must be ignored
  });

  assert.equal(created.role, 'student');
  assert.throws(() =>
    registerDemoStudent({
      fullName: 'Duplicate',
      email: 'samira@university.edu',
      studentId: 'CC2026-998',
      department: 'Computer Science & Engineering',
      academicYear: '1st Year (Freshman)',
      password: 'Password123',
    })
  );
});

test('Membership applications prevent duplicates and enforce Club Head scope', () => {
  resetDatabase();
  const student = loginDemoUser('student@clubconnect.demo', DEMO_PASSWORD);
  const head = loginDemoUser('head@clubconnect.demo', DEMO_PASSWORD); // assigned to coding, photography, art

  // Apply to Music Club (unassigned to head-1)
  applyToClub({
    clubId: 'club-music',
    userId: student.id,
    preferredPosition: 'Vocalist',
    motivation: 'I have performed in acoustic bands for 3 years.',
  });

  // Duplicate pending application blocked
  assert.throws(() =>
    applyToClub({
      clubId: 'club-music',
      userId: student.id,
      preferredPosition: 'Vocalist',
      motivation: 'Duplicate attempt.',
    })
  );

  // Already active member of Coding Club blocked
  assert.throws(() =>
    applyToClub({
      clubId: 'club-coding',
      userId: student.id,
      preferredPosition: 'Member',
      motivation: 'Already a member.',
    })
  );

  const db = readDatabase();
  const musicApp = db.applications.find((a) => a.clubId === 'club-music' && a.userId === student.id);
  assert.ok(musicApp);

  // Head 1 CANNOT approve Music Club (belongs to Sofia Alvarez / user-head-3)
  assert.throws(() =>
    reviewApplication({
      applicationId: musicApp.id,
      decision: 'approved',
      actor: head,
    })
  );

  // Head 1 CAN approve Priya Nair's Photography Club application (app-3)
  reviewApplication({
    applicationId: 'app-3',
    decision: 'approved',
    reviewNote: 'Great portfolio!',
    actor: head,
  });

  const updatedDb = readDatabase();
  const approvedApp = updatedDb.applications.find((a) => a.id === 'app-3');
  assert.equal(approvedApp.status, 'approved');
  assert.ok(
    updatedDb.memberships.some(
      (m) => m.clubId === 'club-photography' && m.userId === 'user-student-2'
    )
  );
});

test('Club Head can assign member roles, create events, publish announcements, and mark attendance', () => {
  resetDatabase();
  const head = loginDemoUser('head@clubconnect.demo', DEMO_PASSWORD);

  updateMemberRole({
    membershipId: 'mem-3', // user-student-2 in club-coding
    memberRole: 'Event Lead',
    actor: head,
  });

  createEvent({
    payload: {
      clubId: 'club-coding',
      title: 'TypeScript to React Patterns',
      date: '2027-03-10',
      time: '05:00 PM',
      venue: 'Lab 201',
      description: 'Deep dive into React state architecture.',
      capacity: 60,
    },
    actor: head,
  });

  createAnnouncement({
    payload: {
      clubId: 'club-coding',
      type: 'Meeting Update',
      title: 'Room moved to Lab 305',
      content: 'This week we meet in Lab 305.',
    },
    actor: head,
  });

  saveAttendanceSession({
    clubId: 'club-coding',
    title: 'Sprint Session #14',
    date: '2026-12-11',
    records: { 'user-student-1': 'present', 'user-student-2': 'absent' },
    actor: head,
  });

  const db = readDatabase();
  assert.equal(db.memberships.find((m) => m.id === 'mem-3').memberRole, 'Event Lead');
  assert.ok(db.events.some((e) => e.title === 'TypeScript to React Patterns'));
  assert.ok(db.announcements.some((a) => a.title === 'Room moved to Lab 305'));
  assert.ok(db.attendanceSessions.some((s) => s.title === 'Sprint Session #14'));
});

test('Event registration prevents duplicates and supports cancellation', () => {
  resetDatabase();
  const student = loginDemoUser('student@clubconnect.demo', DEMO_PASSWORD);

  registerForEvent({ eventId: 'evt-4', userId: student.id });
  assert.throws(() => registerForEvent({ eventId: 'evt-4', userId: student.id }));

  let db = readDatabase();
  assert.ok(db.events.find((e) => e.id === 'evt-4').registeredUserIds.includes(student.id));

  cancelEventRegistration({ eventId: 'evt-4', userId: student.id });
  db = readDatabase();
  assert.ok(!db.events.find((e) => e.id === 'evt-4').registeredUserIds.includes(student.id));
});

test('Profile editing, password updates, contact form, and Admin controls work end-to-end', () => {
  resetDatabase();
  const student = loginDemoUser('student@clubconnect.demo', DEMO_PASSWORD);

  const updatedProfile = updateUserProfile(student.id, {
    fullName: 'Aarav R. Mehta',
    academicYear: '3rd Year (Junior)',
  });
  assert.equal(updatedProfile.fullName, 'Aarav R. Mehta');
  assert.equal(updatedProfile.academicYear, '3rd Year (Junior)');

  changeUserPassword(student.id, DEMO_PASSWORD, 'NewPass@123');
  assert.equal(loginDemoUser('student@clubconnect.demo', 'NewPass@123').id, student.id);

  resetDemoPassword('student@clubconnect.demo', DEMO_PASSWORD);
  assert.equal(loginDemoUser('student@clubconnect.demo', DEMO_PASSWORD).id, student.id);

  submitContactInquiry({
    name: 'Aarav',
    email: 'student@clubconnect.demo',
    subject: 'New Astronomy Club',
    message: 'We have 18 students interested in forming an Astronomy Club.',
  });

  const admin = loginDemoUser('admin@clubconnect.demo', DEMO_PASSWORD);
  adminCreateOrUpdateClub({
    clubData: {
      name: 'Astronomy Club',
      category: 'Technology',
      description: 'Stargazing and astrophysics student society.',
      activities: 'Telescope Nights, Astrophotography',
    },
    actor: admin,
  });

  let db = readDatabase();
  const astro = db.clubs.find((c) => c.name === 'Astronomy Club');
  assert.ok(astro);

  adminAssignClubHead({ clubId: astro.id, headId: student.id, actor: admin });
  db = readDatabase();
  assert.equal(db.clubs.find((c) => c.id === astro.id).headId, student.id);
  assert.equal(db.users.find((u) => u.id === student.id).role, 'clubhead');

  adminUpdateUser({ userId: 'user-student-3', updates: { status: 'suspended' }, actor: admin });
  assert.throws(() => loginDemoUser('daniel.okafor@university.edu', DEMO_PASSWORD));

  adminDeleteClub({ clubId: astro.id, actor: admin });
  db = readDatabase();
  assert.ok(!db.clubs.some((c) => c.id === astro.id));
  assert.equal(db.contactMessages.length, 1);
});
