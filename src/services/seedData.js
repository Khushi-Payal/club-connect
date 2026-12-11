export const DEMO_PASSWORD = 'Demo@123';

export const DEPARTMENTS = [
  'Computer Science & Engineering',
  'Electrical & Electronics Engineering',
  'Mechanical Engineering',
  'Business Administration',
  'Literature & Humanities',
  'Fine Arts & Design',
  'Environmental Sciences',
  'Media & Communications',
];

export const ACADEMIC_YEARS = [
  '1st Year (Freshman)',
  '2nd Year (Sophomore)',
  '3rd Year (Junior)',
  '4th Year (Senior)',
  'Postgraduate',
];

export const CLUB_CATEGORIES = [
  'All',
  'Technology',
  'Performing Arts',
  'Sports & Athletics',
  'Visual Arts & Media',
  'Literature & Debate',
  'Business & Innovation',
  'Social & Environment',
];

export const MEMBER_ROLES = [
  'Member',
  'Core Coordinator',
  'Event Lead',
  'Technical Lead',
  'Creative Lead',
  'Treasurer',
  'Secretary',
];

export function createInitialSeedData() {
  const users = [
    {
      id: 'user-student-1',
      fullName: 'Aarav Mehta',
      email: 'student@clubconnect.demo',
      password: DEMO_PASSWORD,
      role: 'student',
      studentId: 'CC2026-101',
      department: 'Computer Science & Engineering',
      academicYear: '2nd Year (Sophomore)',
      phone: '+1 (555) 234-8910',
      bio: 'Sophomore CS student passionate about full-stack engineering, AI hackathons, and campus photography.',
      avatarUrl:
        'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=300&q=80',
      status: 'active',
      createdAt: '2026-08-18T09:00:00.000Z',
    },
    {
      id: 'user-head-1',
      fullName: 'Maya Lin',
      email: 'head@clubconnect.demo',
      password: DEMO_PASSWORD,
      role: 'clubhead',
      studentId: 'CC2025-042',
      department: 'Computer Science & Engineering',
      academicYear: '4th Year (Senior)',
      phone: '+1 (555) 390-4412',
      bio: 'President of the Coding Club & Robotics Advisor. Building inclusive developer communities on campus.',
      avatarUrl:
        'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80',
      status: 'active',
      createdAt: '2025-09-02T10:30:00.000Z',
    },
    {
      id: 'user-admin-1',
      fullName: 'Dr. Elena Vance',
      email: 'admin@clubconnect.demo',
      password: DEMO_PASSWORD,
      role: 'admin',
      studentId: 'STAFF-001',
      department: 'Office of Student Affairs',
      academicYear: 'Faculty / Admin',
      phone: '+1 (555) 800-1200',
      bio: 'Director of Campus Life & Student Organizations overseeing 12+ active university societies.',
      avatarUrl:
        'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80',
      status: 'active',
      createdAt: '2024-07-01T08:00:00.000Z',
    },
    {
      id: 'user-head-2',
      fullName: 'Rohan Kapoor',
      email: 'rohan.kapoor@university.edu',
      password: DEMO_PASSWORD,
      role: 'clubhead',
      studentId: 'CC2025-088',
      department: 'Electrical & Electronics Engineering',
      academicYear: '3rd Year (Junior)',
      phone: '+1 (555) 442-1190',
      bio: 'Autonomous systems researcher and Robotics Club Lead.',
      avatarUrl:
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
      status: 'active',
      createdAt: '2025-09-10T12:00:00.000Z',
    },
    {
      id: 'user-head-3',
      fullName: 'Sofia Alvarez',
      email: 'sofia.alvarez@university.edu',
      password: DEMO_PASSWORD,
      role: 'clubhead',
      studentId: 'CC2025-115',
      department: 'Fine Arts & Design',
      academicYear: '4th Year (Senior)',
      phone: '+1 (555) 519-7731',
      bio: 'Choreographer, stage producer, and Performing Arts council representative.',
      avatarUrl:
        'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
      status: 'active',
      createdAt: '2025-09-12T14:15:00.000Z',
    },
    {
      id: 'user-head-4',
      fullName: 'Marcus Sterling',
      email: 'marcus.sterling@university.edu',
      password: DEMO_PASSWORD,
      role: 'clubhead',
      studentId: 'CC2025-167',
      department: 'Business Administration',
      academicYear: '3rd Year (Junior)',
      phone: '+1 (555) 689-3320',
      bio: 'Founder of two campus micro-ventures and Entrepreneurship Club Chair.',
      avatarUrl:
        'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
      status: 'active',
      createdAt: '2025-09-15T11:00:00.000Z',
    },
    {
      id: 'user-student-2',
      fullName: 'Priya Nair',
      email: 'priya.nair@university.edu',
      password: DEMO_PASSWORD,
      role: 'student',
      studentId: 'CC2026-148',
      department: 'Media & Communications',
      academicYear: '2nd Year (Sophomore)',
      phone: '+1 (555) 712-9045',
      bio: 'Visual storyteller, editorial writer, and environmental volunteer.',
      avatarUrl:
        'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=300&q=80',
      status: 'active',
      createdAt: '2026-08-20T09:45:00.000Z',
    },
    {
      id: 'user-student-3',
      fullName: 'Daniel Okafor',
      email: 'daniel.okafor@university.edu',
      password: DEMO_PASSWORD,
      role: 'student',
      studentId: 'CC2026-209',
      department: 'Mechanical Engineering',
      academicYear: '1st Year (Freshman)',
      phone: '+1 (555) 904-6618',
      bio: 'Varsity track athlete and CAD prototyping enthusiast.',
      avatarUrl:
        'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&q=80',
      status: 'active',
      createdAt: '2026-08-25T16:10:00.000Z',
    },
  ];

  const clubs = [
    {
      id: 'club-coding',
      name: 'Coding Club',
      category: 'Technology',
      tagline: 'Build, ship, and compete in software engineering and AI.',
      description:
        'The university’s flagship developer community empowering students through weekly coding sprints, open-source contributions, system design workshops, and national hackathons.',
      mission:
        'Cultivate practical software craftsmanship, collaborative problem-solving, and peer-led technical mentorship across all academic years.',
      activities: [
        'Weekly LeetCode & Algorithms Guild',
        'Annual 36-Hour Campus Hackathon',
        'Open-Source & Git Contribution Nights',
        'Full-Stack & AI Engineering Bootcamps',
      ],
      availablePositions: ['Frontend Developer', 'AI/ML Researcher', 'Workshop Mentor', 'Event Coordinator'],
      headId: 'user-head-1',
      meetingSchedule: 'Every Wednesday, 5:30 PM • Innovation Lab 302',
      coverImage:
        'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=1000&q=80',
      foundedYear: 2018,
      featured: true,
    },
    {
      id: 'club-robotics',
      name: 'Robotics Club',
      category: 'Technology',
      tagline: 'Designing autonomous machines, drones, and embedded systems.',
      description:
        'From PCB fabrication to ROS2 navigation and combat bots, the Robotics Club bridges mechanical design, electronics, and intelligent control.',
      mission:
        'Transform classroom engineering theory into working autonomous hardware ready for regional and international robotics challenges.',
      activities: [
        'Autonomous Rover & Drone Builds',
        'ROS2 & Embedded C++ Lab Sessions',
        '3D Printing & CNC Prototyping',
        'Inter-University RoboWars Qualifier',
      ],
      availablePositions: ['Embedded Systems Lead', 'CAD Designer', 'Control Systems Member'],
      headId: 'user-head-2',
      meetingSchedule: 'Every Thursday, 6:00 PM • Mechatronics Hangar B',
      coverImage:
        'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=1000&q=80',
      foundedYear: 2017,
      featured: true,
    },
    {
      id: 'club-sports',
      name: 'Sports Club',
      category: 'Sports & Athletics',
      tagline: 'Competitive athletics, intramural leagues, and campus fitness.',
      description:
        'Uniting student athletes and weekend enthusiasts across basketball, football, badminton, athletics, and fitness conditioning programs.',
      mission:
        'Promote physical resilience, sportsmanship, and inclusive intramural competition throughout the university.',
      activities: [
        'Inter-Department Basketball & Futsal Leagues',
        'Sunrise Track & Strength Conditioning',
        'Annual Varsity Athletics Meet',
        'Weekend Badminton & Table Tennis Ladders',
      ],
      availablePositions: ['Team Captain', 'Fitness Coordinator', 'Tournament Marshal'],
      headId: 'user-head-2',
      meetingSchedule: 'Tue & Sat, 7:00 AM • University Sports Complex',
      coverImage:
        'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=1000&q=80',
      foundedYear: 2014,
      featured: true,
    },
    {
      id: 'club-music',
      name: 'Music Club',
      category: 'Performing Arts',
      tagline: 'Acoustic jams, live bands, sound production, and campus concerts.',
      description:
        'A creative sanctuary for vocalists, instrumentalists, composers, and audio engineers to collaborate and perform on campus stages.',
      mission:
        'Nurture musical expression and bring live, collaborative acoustic and contemporary performances to university life.',
      activities: [
        'Friday Unplugged Amphitheater Sessions',
        'Digital Audio Production Workshops',
        'Battle of the Campus Bands',
        'Choir & Instrumental Ensemble Rehearsals',
      ],
      availablePositions: ['Vocalist', 'Sound Engineer', 'Instrumentalist', 'Stage Manager'],
      headId: 'user-head-3',
      meetingSchedule: 'Every Friday, 4:30 PM • Performing Arts Studio 1',
      coverImage:
        'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1000&q=80',
      foundedYear: 2016,
      featured: false,
    },
    {
      id: 'club-dance',
      name: 'Dance Club',
      category: 'Performing Arts',
      tagline: 'Contemporary, hip-hop, classical fusion, and stage choreography.',
      description:
        'Bringing energy and movement to every campus festival through disciplined choreography workshops and inter-collegiate dance battles.',
      mission:
        'Build confidence, rhythm, and cross-genre artistic collaboration for dancers of every skill level.',
      activities: [
        'Beginner & Pro Choreography Labs',
        'Freestyle Cypher Evenings',
        'Spring Cultural Gala Showcase',
        'National Collegiate Dance Championship Prep',
      ],
      availablePositions: ['Choreographer', 'Crew Dancer', 'Lighting & Visual Cue Lead'],
      headId: 'user-head-3',
      meetingSchedule: 'Mon & Thu, 6:30 PM • Black Box Movement Studio',
      coverImage:
        'https://images.unsplash.com/photo-1508700929628-666bc8bd84ea?auto=format&fit=crop&w=1000&q=80',
      foundedYear: 2016,
      featured: true,
    },
    {
      id: 'club-photography',
      name: 'Photography Club',
      category: 'Visual Arts & Media',
      tagline: 'Capturing campus stories through lenses, light, and visual craft.',
      description:
        'From street photo walks to studio portrait lighting and darkroom/Lightroom mastery, we document university culture and exhibit fine-art photography.',
      mission:
        'Develop technical camera fluency and visual storytelling while documenting historic campus moments.',
      activities: [
        'Golden Hour Campus Photo Walks',
        'Studio Portrait & Product Lighting Clinics',
        'Annual Fine Art Print Exhibition',
        'Official Event Coverage Team',
      ],
      availablePositions: ['Event Photographer', 'Photo Editor', 'Exhibition Curator'],
      headId: 'user-head-1',
      meetingSchedule: 'Every Saturday, 4:00 PM • Media Commons 204',
      coverImage:
        'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1000&q=80',
      foundedYear: 2019,
      featured: true,
    },
    {
      id: 'club-drama',
      name: 'Drama Club',
      category: 'Performing Arts',
      tagline: 'Theater productions, improv comedy, scriptwriting, and stagecraft.',
      description:
        'Dedicated to dramatic storytelling, experimental black-box plays, improvisational comedy nights, and behind-the-scenes set and lighting design.',
      mission:
        'Inspire empathy, bold stage presence, and original theatrical writing across the university community.',
      activities: [
        'Improv Comedy Open Mic Nights',
        'One-Act Playwriting Workshops',
        'Annual Full-Length Winter Production',
        'Voice Modulation & Stagecraft Labs',
      ],
      availablePositions: ['Actor', 'Scriptwriter', 'Set & Prop Designer'],
      headId: 'user-head-3',
      meetingSchedule: 'Every Tuesday, 6:00 PM • Main Auditorium Green Room',
      coverImage:
        'https://images.unsplash.com/photo-1503095396549-807759245b35?auto=format&fit=crop&w=1000&q=80',
      foundedYear: 2015,
      featured: false,
    },
    {
      id: 'club-cultural',
      name: 'Cultural Club',
      category: 'Performing Arts',
      tagline: 'Celebrating global heritage, traditions, festivals, and diversity.',
      description:
        'Fostering cross-cultural understanding through heritage festivals, culinary showcases, traditional arts, and international student mixers.',
      mission:
        'Celebrate every student’s cultural roots and create a welcoming, globally connected campus environment.',
      activities: [
        'International Food & Heritage Fair',
        'Global Film & Folklore Evenings',
        'Festival of Lights & Cultural Parade',
        'International Buddy Welcome Mixers',
      ],
      availablePositions: ['Cultural Ambassador', 'Logistics Coordinator', 'Outreach Lead'],
      headId: 'user-head-3',
      meetingSchedule: 'Every Wednesday, 4:00 PM • Student Union Atrium',
      coverImage:
        'https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=1000&q=80',
      foundedYear: 2015,
      featured: false,
    },
    {
      id: 'club-literary',
      name: 'Literary Club',
      category: 'Literature & Debate',
      tagline: 'Creative writing, parliamentary debate, book salons, and zines.',
      description:
        'Home to campus writers, poets, debaters, and avid readers producing the semesterly literary journal and hosting spirited policy debates.',
      mission:
        'Sharpen critical discourse, persuasive rhetoric, and literary craftsmanship in a welcoming intellectual forum.',
      activities: [
        'British Parliamentary Debate Sparring',
        'Poetry Slam & Spoken Word Evenings',
        'Campus Literary Magazine Editorial Board',
        'Monthly Author & Book Salon',
      ],
      availablePositions: ['Editorial Writer', 'Varsity Debater', 'Publication Designer'],
      headId: 'user-head-4',
      meetingSchedule: 'Every Monday, 5:00 PM • Humanities Seminar Hall 108',
      coverImage:
        'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1000&q=80',
      foundedYear: 2013,
      featured: false,
    },
    {
      id: 'club-entrepreneurship',
      name: 'Entrepreneurship Club',
      category: 'Business & Innovation',
      tagline: 'Turning student ideas into scalable startups and social ventures.',
      description:
        'Connecting aspiring founders, product thinkers, and designers with alumni mentors, seed pitch competitions, and venture-building workshops.',
      mission:
        'Equip students with real-world venture creation skills, customer discovery habits, and founder networks.',
      activities: [
        'Founder Fireside Chats with Alumni',
        '$10K Campus Seed Pitch Competition',
        'Product Strategy & Financial Modeling Labs',
        'Startup Weekend Ideation Sprint',
      ],
      availablePositions: ['Venture Analyst', 'Product Strategist', 'Partnership Lead'],
      headId: 'user-head-4',
      meetingSchedule: 'Every Thursday, 5:30 PM • Business Incubation Hub',
      coverImage:
        'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1000&q=80',
      foundedYear: 2019,
      featured: true,
    },
    {
      id: 'club-environment',
      name: 'Environment Club',
      category: 'Social & Environment',
      tagline: 'Campus sustainability, zero-waste drives, and climate advocacy.',
      description:
        'Leading practical ecological stewardship on campus through urban gardening, e-waste recycling campaigns, biodiversity walks, and sustainability audits.',
      mission:
        'Drive measurable campus sustainability outcomes and educate the community on climate resilience.',
      activities: [
        'Campus Zero-Waste & E-Waste Drives',
        'Community Rooftop Permaculture Garden',
        'Biodiversity & Birding Morning Walks',
        'Earth Summit Policy Roundtable',
      ],
      availablePositions: ['Sustainability Fellow', 'Campaign Coordinator', 'Field Volunteer'],
      headId: 'user-head-4',
      meetingSchedule: 'Every Friday, 3:30 PM • Eco-Pavilion Courtyard',
      coverImage:
        'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1000&q=80',
      foundedYear: 2018,
      featured: false,
    },
    {
      id: 'club-art',
      name: 'Art Club',
      category: 'Visual Arts & Media',
      tagline: 'Illustration, mural painting, sculpture, and digital concept art.',
      description:
        'A vibrant studio collective for painters, illustrators, ceramicists, and UI/concept artists exploring traditional and digital mediums.',
      mission:
        'Make fine arts accessible to every student and transform campus spaces with collaborative public art.',
      activities: [
        'Watercolor & Acrylic Open Studio',
        'Campus Mural & Installation Projects',
        'Procreate & Digital Illustration Workshops',
        'Semester End Art Fair & Auction',
      ],
      availablePositions: ['Mural Artist', 'Digital Illustrator', 'Workshop Facilitator'],
      headId: 'user-head-1',
      meetingSchedule: 'Every Tuesday, 4:30 PM • Fine Arts Studio 3',
      coverImage:
        'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1000&q=80',
      foundedYear: 2017,
      featured: false,
    },
  ];

  const memberships = [
    {
      id: 'mem-1',
      clubId: 'club-coding',
      userId: 'user-student-1',
      memberRole: 'Core Coordinator',
      status: 'active',
      joinedAt: '2026-08-22T10:00:00.000Z',
    },
    {
      id: 'mem-2',
      clubId: 'club-photography',
      userId: 'user-student-1',
      memberRole: 'Event Photographer',
      status: 'active',
      joinedAt: '2026-09-05T11:30:00.000Z',
    },
    {
      id: 'mem-3',
      clubId: 'club-coding',
      userId: 'user-student-2',
      memberRole: 'Member',
      status: 'active',
      joinedAt: '2026-09-01T09:15:00.000Z',
    },
    {
      id: 'mem-4',
      clubId: 'club-coding',
      userId: 'user-student-3',
      memberRole: 'Technical Lead',
      status: 'active',
      joinedAt: '2026-09-03T14:20:00.000Z',
    },
    {
      id: 'mem-5',
      clubId: 'club-art',
      userId: 'user-student-2',
      memberRole: 'Creative Lead',
      status: 'active',
      joinedAt: '2026-09-12T16:00:00.000Z',
    },
    {
      id: 'mem-6',
      clubId: 'club-robotics',
      userId: 'user-student-3',
      memberRole: 'Member',
      status: 'active',
      joinedAt: '2026-09-14T15:00:00.000Z',
    },
    {
      id: 'mem-7',
      clubId: 'club-sports',
      userId: 'user-student-3',
      memberRole: 'Team Captain',
      status: 'active',
      joinedAt: '2026-09-18T08:30:00.000Z',
    },
    {
      id: 'mem-8',
      clubId: 'club-environment',
      userId: 'user-student-2',
      memberRole: 'Campaign Coordinator',
      status: 'active',
      joinedAt: '2026-09-20T12:45:00.000Z',
    },
  ];

  const applications = [
    {
      id: 'app-1',
      clubId: 'club-robotics',
      userId: 'user-student-1',
      preferredPosition: 'Control Systems Member',
      motivation:
        'I have experience with Python and Raspberry Pi and would love to contribute to the autonomous rover navigation stack.',
      status: 'pending',
      createdAt: '2026-12-08T14:20:00.000Z',
      reviewedAt: null,
      reviewNote: '',
    },
    {
      id: 'app-2',
      clubId: 'club-art',
      userId: 'user-student-1',
      preferredPosition: 'Digital Illustrator',
      motivation: 'Excited to collaborate on poster illustrations and UI zine artwork for the Spring Art Fair.',
      status: 'pending',
      createdAt: '2026-12-09T10:10:00.000Z',
      reviewedAt: null,
      reviewNote: '',
    },
    {
      id: 'app-3',
      clubId: 'club-photography',
      userId: 'user-student-2',
      preferredPosition: 'Photo Editor',
      motivation: 'I run an independent visual blog and use Lightroom daily for campus documentary features.',
      status: 'pending',
      createdAt: '2026-12-10T09:00:00.000Z',
      reviewedAt: null,
      reviewNote: '',
    },
    {
      id: 'app-4',
      clubId: 'club-coding',
      userId: 'user-student-2',
      preferredPosition: 'Frontend Developer',
      motivation: 'Looking forward to building accessible campus web tools with React.',
      status: 'approved',
      createdAt: '2026-08-29T11:00:00.000Z',
      reviewedAt: '2026-09-01T09:15:00.000Z',
      reviewNote: 'Welcome to the web engineering squad!',
    },
  ];

  const events = [
    {
      id: 'evt-1',
      clubId: 'club-coding',
      title: 'HackSprint 2027: Campus AI & Civic Tech Hackathon',
      date: '2027-01-18',
      time: '09:00 AM – 09:00 PM',
      venue: 'Engineering Innovation Atrium',
      description:
        'A high-energy 12-hour buildathon where cross-functional teams prototype AI and full-stack tools for smarter university life. Meals, mentorship, and cloud credits provided.',
      capacity: 150,
      registeredUserIds: ['user-student-1', 'user-student-2'],
      banner:
        'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1000&q=80',
      category: 'Hackathon',
    },
    {
      id: 'evt-2',
      clubId: 'club-robotics',
      title: 'Autonomous Drone & ROS2 Live Demo Day',
      date: '2027-01-24',
      time: '03:00 PM – 06:00 PM',
      venue: 'Mechatronics Hangar & Flight Arena',
      description:
        'Watch student-built quadcopters and ground rovers navigate obstacle courses autonomously, followed by a hands-on soldering and sensor telemetry clinic.',
      capacity: 90,
      registeredUserIds: ['user-student-3'],
      banner:
        'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1000&q=80',
      category: 'Workshop',
    },
    {
      id: 'evt-3',
      clubId: 'club-photography',
      title: 'Golden Hour Architectural Photo Walk & Critique',
      date: '2027-01-29',
      time: '04:30 PM – 07:00 PM',
      venue: 'Clock Tower Quad (Meetup)',
      description:
        'Bring any camera or smartphone for a guided composition walk across historic campus landmarks, ending with an interactive Lightroom editing showcase.',
      capacity: 45,
      registeredUserIds: ['user-student-1'],
      banner:
        'https://images.unsplash.com/photo-1452587925148-ce544e77e70d?auto=format&fit=crop&w=1000&q=80',
      category: 'Field Session',
    },
    {
      id: 'evt-4',
      clubId: 'club-entrepreneurship',
      title: 'Campus Seed Pitch Finals & Venture Showcase',
      date: '2027-02-05',
      time: '05:30 PM – 08:30 PM',
      venue: 'Business School Founders Auditorium',
      description:
        'Eight finalist student startups pitch live to alumni angel investors and faculty judges for $10,000 in non-dilutive micro-grants.',
      capacity: 200,
      registeredUserIds: [],
      banner:
        'https://images.unsplash.com/photo-1559136555-9303baea8ebd?auto=format&fit=crop&w=1000&q=80',
      category: 'Competition',
    },
    {
      id: 'evt-5',
      clubId: 'club-music',
      title: 'Winter Acoustic Sessions: Live Under the Lights',
      date: '2027-02-11',
      time: '06:30 PM – 09:30 PM',
      venue: 'Open-Air Amphitheater',
      description:
        'An evening of original indie songwriting, acoustic duets, and fusion ensembles performed by student musicians under fairy-lit stage acoustics.',
      capacity: 250,
      registeredUserIds: ['user-student-2'],
      banner:
        'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1000&q=80',
      category: 'Concert',
    },
    {
      id: 'evt-6',
      clubId: 'club-sports',
      title: 'Inter-Department Twilight Futsal Invitational',
      date: '2027-02-16',
      time: '05:00 PM – 09:00 PM',
      venue: 'University Sports Complex Turf',
      description:
        'Fast-paced 5-a-side knockout tournament bringing together 16 departmental squads with live commentary and hydration stations.',
      capacity: 180,
      registeredUserIds: ['user-student-3'],
      banner:
        'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=1000&q=80',
      category: 'Tournament',
    },
    {
      id: 'evt-7',
      clubId: 'club-environment',
      title: 'Zero-Waste Campus Summit & E-Waste Drive',
      date: '2027-02-21',
      time: '10:00 AM – 03:00 PM',
      venue: 'Eco-Pavilion & Main Walkway',
      description:
        'Drop off old electronics for certified recycling, swap pre-loved textbooks, and attend lightning talks on sustainable urban campuses.',
      capacity: 120,
      registeredUserIds: ['user-student-2'],
      banner:
        'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=1000&q=80',
      category: 'Community Drive',
    },
    {
      id: 'evt-8',
      clubId: 'club-dance',
      title: 'Rhythm Collective: Contemporary & Street Showcase',
      date: '2027-02-27',
      time: '07:00 PM – 09:30 PM',
      venue: 'Main Cultural Auditorium',
      description:
        'Our spring marquee showcase blending contemporary floorwork, street styles, and live percussion choreography by 40 student performers.',
      capacity: 300,
      registeredUserIds: [],
      banner:
        'https://images.unsplash.com/photo-1547153760-18fc86324498?auto=format&fit=crop&w=1000&q=80',
      category: 'Showcase',
    },
    {
      id: 'evt-9',
      clubId: 'club-literary',
      title: 'Midnight Verse: Spoken Word & Parliamentary Debate',
      date: '2027-03-04',
      time: '06:00 PM – 08:30 PM',
      venue: 'Library Heritage Reading Room',
      description:
        'A spirited evening pairing sharp parliamentary exhibition debates with open-mic slam poetry and launch of the spring literary zine.',
      capacity: 80,
      registeredUserIds: [],
      banner:
        'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=1000&q=80',
      category: 'Cultural',
    },
  ];

  const announcements = [
    {
      id: 'ann-1',
      clubId: 'club-coding',
      authorId: 'user-head-1',
      type: 'Event Reminder',
      title: 'HackSprint 2027 Team Formation Mixer This Wednesday',
      content:
        'Looking for a backend developer or UI designer for HackSprint? Join our 30-minute team speed-matching session right after Wednesday’s Algorithms Guild in Innovation Lab 302.',
      pinned: true,
      createdAt: '2026-12-10T11:30:00.000Z',
    },
    {
      id: 'ann-2',
      clubId: 'club-photography',
      authorId: 'user-head-1',
      type: 'Meeting Update',
      title: 'Studio Lighting Kit Checkout Guidelines Updated',
      content:
        'Active members can now reserve Godox studio strobes and 50mm prime lenses up to 72 hours ahead via the Media Commons desk using their Student ID.',
      pinned: false,
      createdAt: '2026-12-09T15:45:00.000Z',
    },
    {
      id: 'ann-3',
      clubId: 'club-robotics',
      authorId: 'user-head-2',
      type: 'Important Notice',
      title: 'Mandatory Lab Safety Briefing for Spring Rover Builders',
      content:
        'All new and returning members working with LiPo batteries or CNC routers must complete the 20-minute safety orientation this Thursday at 6:00 PM.',
      pinned: true,
      createdAt: '2026-12-08T18:00:00.000Z',
    },
    {
      id: 'ann-4',
      clubId: null,
      authorId: 'user-admin-1',
      type: 'Important Notice',
      title: 'Spring Semester Club Fair & Activity Budget Submissions Open',
      content:
        'All recognized student societies must submit their Spring semester event calendar and venue requests by January 10 through the Club Connect Admin Portal.',
      pinned: true,
      createdAt: '2026-12-07T09:15:00.000Z',
    },
    {
      id: 'ann-5',
      clubId: 'club-art',
      authorId: 'user-head-1',
      type: 'Club Announcement',
      title: 'Call for Mural Sketches – Student Union East Corridor',
      content:
        'The university has approved a 24-foot community mural! Submit concept thumbnails by December 22 to be featured on the lead painting crew.',
      pinned: false,
      createdAt: '2026-12-06T13:20:00.000Z',
    },
    {
      id: 'ann-6',
      clubId: 'club-entrepreneurship',
      authorId: 'user-head-4',
      type: 'Event Reminder',
      title: 'Pitch Deck Office Hours With Alumni Founders',
      content:
        'Teams applying for the $10K Campus Seed Pitch can book 1-on-1 feedback slots every Tuesday afternoon at the Business Incubation Hub.',
      pinned: false,
      createdAt: '2026-12-05T10:00:00.000Z',
    },
  ];

  const attendanceSessions = [
    {
      id: 'att-1',
      clubId: 'club-coding',
      title: 'Algorithms Guild & React Workshop #11',
      date: '2026-12-04',
      records: {
        'user-student-1': 'present',
        'user-student-2': 'present',
        'user-student-3': 'excused',
      },
    },
    {
      id: 'att-2',
      clubId: 'club-photography',
      title: 'Night Exposure & Street Portrait Clinic',
      date: '2026-12-06',
      records: {
        'user-student-1': 'present',
      },
    },
  ];

  const notifications = [
    {
      id: 'notif-1',
      userId: 'user-student-1',
      title: 'HackSprint 2027 Mixer Reminder',
      message: 'Coding Club posted an update about team matching for HackSprint 2027.',
      link: '/announcements',
      read: false,
      createdAt: '2026-12-10T11:35:00.000Z',
    },
    {
      id: 'notif-2',
      userId: 'user-student-1',
      title: 'Event Registration Confirmed',
      message: 'Your spot for Golden Hour Architectural Photo Walk & Critique is confirmed.',
      link: '/events',
      read: false,
      createdAt: '2026-12-09T16:10:00.000Z',
    },
    {
      id: 'notif-3',
      userId: 'user-head-1',
      title: 'New Membership Application',
      message: 'Priya Nair applied for Photo Editor in Photography Club.',
      link: '/clubhead/dashboard',
      read: false,
      createdAt: '2026-12-10T09:05:00.000Z',
    },
  ];

  const contactMessages = [];

  return {
    users,
    clubs,
    memberships,
    applications,
    events,
    announcements,
    attendanceSessions,
    notifications,
    contactMessages,
  };
}
