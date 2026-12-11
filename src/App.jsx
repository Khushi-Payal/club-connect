import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import { DataProvider } from './context/DataContext';
import ProtectedRoute from './routes/ProtectedRoute';

import HomePage from './pages/HomePage';
import LoginPage from './pages/auth/LoginPage';
import RegisterPage from './pages/auth/RegisterPage';
import ExploreClubsPage from './pages/clubs/ExploreClubsPage';
import ClubDetailsPage from './pages/clubs/ClubDetailsPage';
import EventsPage from './pages/events/EventsPage';
import AnnouncementsPage from './pages/AnnouncementsPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import ProfilePage from './pages/ProfilePage';
import StudentDashboardPage from './pages/student/StudentDashboardPage';
import MyClubsPage from './pages/student/MyClubsPage';
import ClubHeadDashboardPage from './pages/clubhead/ClubHeadDashboardPage';
import AdminDashboardPage from './pages/admin/AdminDashboardPage';
import NotFoundPage from './pages/NotFoundPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <DataProvider>
          <BrowserRouter>
            <ScrollToTop />
            <Toaster
              position="top-right"
              toastOptions={{
                duration: 3200,
                style: {
                  borderRadius: '12px',
                  fontSize: '13px',
                  fontWeight: 600,
                },
              }}
            />
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/clubs" element={<ExploreClubsPage />} />
              <Route path="/clubs/:id" element={<ClubDetailsPage />} />
              <Route path="/events" element={<EventsPage />} />
              <Route path="/announcements" element={<AnnouncementsPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />

              <Route
                path="/profile"
                element={
                  <ProtectedRoute allowedRoles={['student', 'clubhead', 'admin']}>
                    <ProfilePage />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/student/dashboard"
                element={
                  <ProtectedRoute allowedRoles={['student']}>
                    <StudentDashboardPage />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/student/my-clubs"
                element={
                  <ProtectedRoute allowedRoles={['student', 'clubhead', 'admin']}>
                    <MyClubsPage />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/clubhead/dashboard"
                element={
                  <ProtectedRoute allowedRoles={['clubhead']}>
                    <ClubHeadDashboardPage />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/admin/dashboard"
                element={
                  <ProtectedRoute allowedRoles={['admin']}>
                    <AdminDashboardPage />
                  </ProtectedRoute>
                }
              />

              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </BrowserRouter>
        </DataProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
