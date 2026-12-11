# Club Connect – University Club & Society Management Platform

Club Connect is a full-stack React.js university club and society management platform built for students, Club Heads, and Student Affairs administrators. It centralizes club discovery, membership applications, event registrations, announcements, member role assignments, attendance tracking, and campus-wide governance.

---

## Visual Identity & Design System

- **Primary**: Deep Purple (`#6D28D9`)
- **Secondary**: Royal Blue (`#2563EB`)
- **Surface / Background**: Crisp White (`#FFFFFF`) & Light Surface (`#F8FAFC`)
- **Accent**: Soft Lavender (`#EDE9FE`)
- **Themes**: Persistent Light & Dark Mode with smooth page transitions and responsive mobile-first navigation.

---

## Technology Stack

- **Frontend**: React 18 (JavaScript), Vite, Tailwind CSS
- **Routing**: React Router DOM v6 with role-based `ProtectedRoute` guards
- **State Management**: React Context API (`AuthContext`, `DataContext`, `ThemeContext`)
- **Icons & Notifications**: Lucide React Icons, React Hot Toast
- **Backend / Persistence**:
  - **LocalStorage Demo Mode** (zero-config default; initializes realistic sample data on first launch and persists all user changes)
  - **Supabase Mode** (optional via `.env`: Authentication, PostgreSQL database with RLS policies, and Supabase Storage for profile avatars — see [`supabase/schema.sql`](./supabase/schema.sql))

---

## Demo Credentials

All three roles work out of the box in LocalStorage Demo Mode (also available via one-click autofill buttons on `/login`):

| Role | Email | Password | Capabilities |
| :--- | :--- | :--- | :--- |
| **Student** | `student@clubconnect.demo` | `Demo@123` | Explore clubs, apply for membership, register for events, view announcements, manage profile |
| **Club Head** | `head@clubconnect.demo` | `Demo@123` | Manage assigned clubs, approve/reject applications, assign member roles, publish events & notices, mark attendance |
| **Admin** | `admin@clubconnect.demo` | `Demo@123` | View platform stats, manage student accounts, create/edit/delete clubs, assign club heads, oversee events & notices |

> **Security Note**: Public registration (`/register`) strictly creates `student` accounts and never allows self-selection of Admin or Club Head roles.

---

## Implemented Pages & Modules

1. **Home Page (`/`)**: Responsive navbar, hero section, platform statistics, popular clubs, upcoming events, student testimonials, Why Choose Club Connect, and footer.
2. **Authentication (`/login`, `/register`)**: Email/password login with show/hide toggle, forgot-password reset modal, full student registration validation, and demo quick-fill.
3. **Explore Clubs (`/clubs`)**: Live search and category filtering across 12+ university clubs (*Coding, Robotics, Sports, Music, Dance, Photography, Drama, Cultural, Literary, Entrepreneurship, Environment, Art*).
4. **Club Details (`/clubs/:id`)**: Cover banner, mission, activities, Club Head card, open positions, club events, and working Apply Now modal with duplicate application prevention.
5. **Student Dashboard (`/student/dashboard`) & My Clubs (`/student/my-clubs`)**: Personalized overview, joined clubs, application status tracker, upcoming RSVPs, notifications, and quick actions.
6. **Events (`/events`)**: Event banners, schedules, venues, capacities, organizer info, one-click RSVP, and duplicate registration prevention.
7. **Announcements (`/announcements`)**: Searchable and filterable club bulletins, meeting updates, important notices, and event reminders.
8. **About Us (`/about`) & Contact Us (`/contact`)**: Mission, vision, objectives, campus leadership team, validated contact inquiry form with submission persistence.
9. **Profile Settings (`/profile`)**: Edit personal details, update department & academic year, upload profile picture, and change password.
10. **Club Head Dashboard (`/clubhead/dashboard`)**: Scoped exclusively to clubs assigned to the logged-in Club Head — application approvals/rejections, member role assignments, event creation, announcements, and session attendance tracking.
11. **Admin Dashboard (`/admin/dashboard`)**: Protected admin portal with platform statistics, club CRUD, Club Head assignment, user role/status management, and global event/announcement/application oversight.

---

## Project Structure

```text
club-connect-club-management/
├── supabase/
│   └── schema.sql            # PostgreSQL tables, RLS policies & avatar storage setup
├── src/
│   ├── components/
│   │   ├── clubs/            # ClubCard
│   │   ├── common/           # Avatar, Badge, EmptyState, LoadingSpinner, Modal, SmartImage, StatCard
│   │   ├── events/           # EventCard
│   │   └── layout/           # DashboardLayout, Footer, MainLayout, Navbar
│   ├── context/              # AuthContext, DataContext, ThemeContext
│   ├── hooks/                # useAuth, useData, useTheme
│   ├── pages/
│   │   ├── admin/            # AdminDashboardPage
│   │   ├── auth/             # LoginPage, RegisterPage
│   │   ├── clubhead/         # ClubHeadDashboardPage
│   │   ├── clubs/            # ExploreClubsPage, ClubDetailsPage
│   │   ├── events/           # EventsPage
│   │   ├── student/          # StudentDashboardPage, MyClubsPage
│   │   ├── AboutPage.jsx
│   │   ├── AnnouncementsPage.jsx
│   │   ├── ContactPage.jsx
│   │   ├── HomePage.jsx
│   │   ├── NotFoundPage.jsx
│   │   └── ProfilePage.jsx
│   ├── routes/               # ProtectedRoute
│   ├── services/             # seedData.js, storageService.js, platformService.js, supabaseClient.js
│   ├── utils/                # formatters.js, validators.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── tests/
│   └── runTests.mjs          # Automated service & workflow test suite
├── .env.example
├── .gitignore
├── package.json
├── tailwind.config.js
└── vite.config.js
```

---

## Local Setup & Commands

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start development server**
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173` in your browser.

3. **Run automated tests**
   ```bash
   npm test
   ```

4. **Build for production**
   ```bash
   npm run build
   npm run preview
   ```

5. *(Optional)* **Enable live Supabase backend**
   - Copy `.env.example` to `.env` and fill in `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
   - Execute `supabase/schema.sql` inside your Supabase SQL Editor.

---

## Application Screenshots

> Capture screenshots of your running build or host them in `docs/screenshots/` and link them below:
> - **Home & Club Discovery**: Modern Deep Purple & Royal Blue landing page with 12+ university clubs
> - **Student & Club Head Portals**: Responsive sidebar dashboards for applications, events, and attendance
> - **Admin Control Center**: Real-time statistics, club head assignment, and account management

---

## Uploading to GitHub

If pushing to a new GitHub repository named `club-connect-club-management`:

```bash
git branch -M main
git remote add origin https://github.com/<your-username>/club-connect-club-management.git
git push -u origin main
```
