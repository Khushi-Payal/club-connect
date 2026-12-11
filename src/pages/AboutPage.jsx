import { Award, CheckCircle2, Compass, Layers, Shield, Target, Users } from 'lucide-react';
import MainLayout from '../components/layout/MainLayout';
import SmartImage from '../components/common/SmartImage';

export default function AboutPage() {
  const objectives = [
    'Centralize all university club rosters, applications, and leadership records in one accessible portal.',
    'Eliminate duplicate spreadsheets and scattered messaging threads for Club Heads and Student Affairs.',
    'Empower students from every department to discover extracurricular communities aligned with their passions.',
    'Provide transparent event capacity tracking, attendance logs, and verified participation records.',
  ];

  const features = [
    {
      icon: Compass,
      title: 'Smart Discovery',
      desc: 'Category filters and live search across 12+ campus clubs.',
    },
    {
      icon: Users,
      title: 'Application Pipeline',
      desc: 'Apply online, prevent duplicates, and receive instant review notifications.',
    },
    {
      icon: Layers,
      title: 'Event & Attendance Suite',
      desc: 'Publish events, track RSVPs, and log member attendance by session.',
    },
    {
      icon: Shield,
      title: 'Role-Based Access',
      desc: 'Dedicated permissions for Students, Club Heads, and Administrators.',
    },
  ];

  const team = [
    {
      name: 'Dr. Elena Vance',
      role: 'Director of Student Affairs',
      bio: 'Oversees campus society governance, leadership grants, and annual university festivals.',
      avatar:
        'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80',
    },
    {
      name: 'Maya Lin',
      role: 'Student Technical Architect',
      bio: 'Senior CS President leading platform usability and student organization onboarding.',
      avatar:
        'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80',
    },
    {
      name: 'Marcus Sterling',
      role: 'Campus Innovation Lead',
      bio: 'Connects student clubs with alumni mentors, venture workshops, and campus sponsorships.',
      avatar:
        'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
    },
    {
      name: 'Sofia Alvarez',
      role: 'Arts & Culture Council Chair',
      bio: 'Coordinates interdisciplinary showcases across Music, Dance, Drama, and Cultural societies.',
      avatar:
        'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
    },
  ];

  return (
    <MainLayout>
      <section className="bg-gradient-to-b from-primary-50/70 to-white py-14 dark:from-primary-950/30 dark:to-slate-950">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <span className="text-xs font-bold uppercase tracking-wider text-primary-600 dark:text-primary-400">
              About Club Connect
            </span>
            <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl dark:text-white">
              Powering Vibrant Student Life Across Campus
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              Club Connect is a modern university club and society management platform built to
              bridge students, student-led organizations, and campus administration through clean
              digital workflows.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-slate-200 shadow-xl dark:border-slate-800">
              <SmartImage
                src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1000&q=80"
                alt="University campus graduates and students"
                fallbackLabel="Club Connect Mission"
                className="h-64 w-full object-cover sm:h-72"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="card-surface p-7">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-100 text-primary-700 dark:bg-primary-900/50 dark:text-primary-300">
              <Target className="h-5 w-5" />
            </div>
            <h2 className="mt-4 text-xl font-bold text-slate-900 dark:text-white">Our Mission</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Make campus engagement effortless by giving every student transparent access to
              clubs, events, and leadership opportunities while equipping Club Heads with reliable
              operational tools.
            </p>
          </div>

          <div className="card-surface p-7">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-secondary-100 text-secondary-700 dark:bg-secondary-900/50 dark:text-secondary-300">
              <Award className="h-5 w-5" />
            </div>
            <h2 className="mt-4 text-xl font-bold text-slate-900 dark:text-white">Our Vision</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              A connected university ecosystem where every student finds belonging, builds lifelong
              skills outside the lecture hall, and leads impactful campus initiatives.
            </p>
          </div>
        </div>

        {/* Objectives & Benefits */}
        <div className="mt-10 card-surface p-7">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            Core Objectives & Campus Benefits
          </h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {objectives.map((obj) => (
              <div key={obj} className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary-600" />
                <p className="text-sm text-slate-600 dark:text-slate-300">{obj}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Platform Features */}
        <div className="mt-12">
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            Platform Highlights
          </h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((f) => {
              const Icon = f.icon;
              return (
                <div key={f.title} className="card-surface p-5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary-600 to-secondary-600 text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-slate-900 dark:text-white">
                    {f.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">{f.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Team Members */}
        <div className="mt-14">
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            Campus Council & Platform Team
          </h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member) => (
              <div key={member.name} className="card-surface p-5 text-center">
                <img
                  src={member.avatar}
                  alt={member.name}
                  className="mx-auto h-20 w-20 rounded-full object-cover ring-4 ring-primary-100 dark:ring-primary-900/40"
                />
                <h3 className="mt-4 text-base font-bold text-slate-900 dark:text-white">
                  {member.name}
                </h3>
                <p className="text-xs font-semibold text-primary-600 dark:text-primary-400">
                  {member.role}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {member.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
