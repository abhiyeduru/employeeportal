import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import AdminDashboard from './pages/Admin/AdminDashboard';
import EmployeesPage from './pages/Admin/EmployeesPage';
import AdminStudentsPage from './pages/Admin/StudentsPage';
import AdminAdmissionsPage from './pages/Admin/AdmissionsPage';
import AdminContentPage from './pages/Admin/ContentPage';
import AdminMarketingPage from './pages/Admin/MarketingPage';
import AdminProjectsPage from './pages/Admin/ProjectsPage';
import AdminSocialMediaPage from './pages/Admin/SocialMediaPage';
import AdminActivityLogsPage from './pages/Admin/ActivityLogsPage';
import AdminSettingsPage from './pages/Admin/SettingsPage';
import AdmissionsDashboard from './pages/Admissions/AdmissionsDashboard';
import StudentsPage from './pages/Admissions/StudentsPage';
import StudentProfilePage from './pages/Admissions/StudentProfilePage';
import CallStatusPage from './pages/Admissions/CallStatusPage';
import PaymentsPage from './pages/Admissions/PaymentsPage';
import AdmissionsDailyReportPage from './pages/Admissions/DailyReportPage';
import AdmissionsActivityLogsPage from './pages/Admissions/ActivityLogsPage';
import AdmissionsNotificationsPage from './pages/Admissions/NotificationsPage';
import AdmissionsSettingsPage from './pages/Admissions/SettingsPage';
import ContentDashboard from './pages/Content/ContentDashboard';
import UploadContentPage from './pages/Content/UploadContentPage';
import MyContentPage from './pages/Content/MyContentPage';
import MarketingDashboard from './pages/Marketing/MarketingDashboard';
import ProjectsDashboard from './pages/Projects/ProjectsDashboard';
import ProjectsListPage from './pages/Projects/ProjectsListPage';
import SocialMediaDashboard from './pages/SocialMedia/Dashboard';
import UploadReelPage from './pages/SocialMedia/UploadReelPage';
import UploadPosterPage from './pages/SocialMedia/UploadPosterPage';
import AllUploadsPage from './pages/SocialMedia/AllUploadsPage';
import PerformanceAnalyticsPage from './pages/SocialMedia/PerformanceAnalyticsPage';
import CreativeLibraryPage from './pages/SocialMedia/CreativeLibraryPage';
import DailyReportPage from './pages/SocialMedia/DailyReportPage';
import ActivityLogsPage from './pages/SocialMedia/ActivityLogsPage';
import NotificationsPage from './pages/SocialMedia/NotificationsPage';
import SettingsPage from './pages/SocialMedia/SettingsPage';
import './App.css';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    
    if (token && userData) {
      setUser(JSON.parse(userData));
    }
    setLoading(false);
  }, []);

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login setUser={setUser} />} />
        
        {user ? (
          <>
            {user.role === 'admin' && (
              <>
                <Route path="/admin" element={<AdminDashboard user={user} />} />
                <Route path="/admin/employees" element={<EmployeesPage user={user} />} />
                <Route path="/admin/students" element={<AdminStudentsPage user={user} />} />
                <Route path="/admin/admissions" element={<AdminAdmissionsPage user={user} />} />
                <Route path="/admin/content" element={<AdminContentPage user={user} />} />
                <Route path="/admin/marketing" element={<AdminMarketingPage user={user} />} />
                <Route path="/admin/projects" element={<AdminProjectsPage user={user} />} />
                <Route path="/admin/social-media" element={<AdminSocialMediaPage user={user} />} />
                <Route path="/admin/logs" element={<AdminActivityLogsPage user={user} />} />
                <Route path="/admin/settings" element={<AdminSettingsPage user={user} />} />
              </>
            )}
            {user.role === 'admissions' && (
              <>
                <Route path="/admissions" element={<AdmissionsDashboard user={user} />} />
                <Route path="/admissions/students" element={<StudentsPage user={user} />} />
                <Route path="/admissions/student/:studentId" element={<StudentProfilePage user={user} />} />
                <Route path="/admissions/call-status" element={<CallStatusPage user={user} />} />
                <Route path="/admissions/payments" element={<PaymentsPage user={user} />} />
                <Route path="/admissions/daily-report" element={<AdmissionsDailyReportPage user={user} />} />
                <Route path="/admissions/activity-logs" element={<AdmissionsActivityLogsPage user={user} />} />
                <Route path="/admissions/notifications" element={<AdmissionsNotificationsPage user={user} />} />
                <Route path="/admissions/settings" element={<AdmissionsSettingsPage user={user} />} />
              </>
            )}
            {user.role === 'content' && (
              <>
                <Route path="/content" element={<ContentDashboard user={user} />} />
                <Route path="/content/upload" element={<UploadContentPage user={user} />} />
                <Route path="/content/my-content" element={<MyContentPage user={user} />} />
              </>
            )}
            {user.role === 'marketing' && (
              <>
                <Route path="/marketing" element={<MarketingDashboard user={user} />} />
              </>
            )}
            {user.role === 'projects' && (
              <>
                <Route path="/projects" element={<ProjectsDashboard user={user} />} />
                <Route path="/projects/list" element={<ProjectsListPage user={user} />} />
              </>
            )}
            {user.role === 'social-media' && (
              <>
                <Route path="/social-media" element={<SocialMediaDashboard user={user} />} />
                <Route path="/social-media/upload-reel" element={<UploadReelPage user={user} />} />
                <Route path="/social-media/upload-poster" element={<UploadPosterPage user={user} />} />
                <Route path="/social-media/content" element={<AllUploadsPage user={user} />} />
                <Route path="/social-media/performance" element={<PerformanceAnalyticsPage user={user} />} />
                <Route path="/social-media/library" element={<CreativeLibraryPage user={user} />} />
                <Route path="/social-media/daily-report" element={<DailyReportPage user={user} />} />
                <Route path="/social-media/activity-logs" element={<ActivityLogsPage user={user} />} />
                <Route path="/social-media/notifications" element={<NotificationsPage user={user} />} />
                <Route path="/social-media/settings" element={<SettingsPage user={user} />} />
              </>
            )}
            <Route path="/" element={<Navigate to={`/${user.role}`} />} />
          </>
        ) : (
          <Route path="*" element={<Navigate to="/login" />} />
        )}
      </Routes>
    </Router>
  );
}

export default App;
