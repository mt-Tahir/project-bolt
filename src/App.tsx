import { Routes, Route } from 'react-router-dom';
import { useTheme } from '@/hooks/useTheme';
import { AuthProvider } from '@/auth/AuthContext';
import { ProtectedRoute } from '@/auth/ProtectedRoute';
import { AnimatedBackground } from '@/components/background/AnimatedBackground';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Hero } from '@/components/sections/Hero';
import { Features } from '@/components/sections/Features';
import { Benefits } from '@/components/sections/Benefits';
import { Security } from '@/components/sections/Security';
import { Technology } from '@/components/sections/Technology';
import { Testimonials } from '@/components/sections/Testimonials';
import { Pricing } from '@/components/sections/Pricing';
import { Faq } from '@/components/sections/Faq';
import { Contact } from '@/components/sections/Contact';
import { WelcomePage } from '@/pages/auth/WelcomePage';
import { LoginPage } from '@/pages/auth/LoginPage';
import { RegisterPage } from '@/pages/auth/RegisterPage';
import { ForgotPasswordPage } from '@/pages/auth/ForgotPasswordPage';
import { ResetPasswordPage } from '@/pages/auth/ResetPasswordPage';
import { EmailVerificationPage } from '@/pages/auth/EmailVerificationPage';
import { OtpPage } from '@/pages/auth/OtpPage';
import { TwoFactorPage } from '@/pages/auth/TwoFactorPage';
import { BackupCodesPage } from '@/pages/auth/BackupCodesPage';
import { SessionExpiredPage } from '@/pages/auth/SessionExpiredPage';
import { DeviceVerificationPage } from '@/pages/auth/DeviceVerificationPage';
import { PasswordChangedPage } from '@/pages/auth/PasswordChangedPage';
import { AccountLockedPage } from '@/pages/auth/AccountLockedPage';
import { AccountRecoveryPage } from '@/pages/auth/AccountRecoveryPage';
import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import { DashboardPage } from '@/pages/dashboard/DashboardPage';
import { WalletPage } from '@/pages/dashboard/WalletPage';
import { IdentityPage } from '@/pages/dashboard/IdentityPage';
import { CredentialsPage } from '@/pages/dashboard/CredentialsPage';
import { VerificationPage } from '@/pages/dashboard/VerificationPage';
import { OrganizationsPage } from '@/pages/dashboard/OrganizationsPage';
import { AnalyticsPage } from '@/pages/dashboard/AnalyticsPage';
import { SecurityCenterPage } from '@/pages/dashboard/SecurityCenterPage';
import { NotificationsPage } from '@/pages/dashboard/NotificationsPage';
import { DeveloperPage } from '@/pages/dashboard/DeveloperPage';
import { ApiKeysPage } from '@/pages/dashboard/ApiKeysPage';
import { AuditLogsPage } from '@/pages/dashboard/AuditLogsPage';
import { SettingsPage } from '@/pages/dashboard/SettingsPage';
import { HelpPage } from '@/pages/dashboard/HelpPage';
import { NotFoundPage } from '@/pages/NotFoundPage';

function LandingPage() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="relative min-h-screen">
      <AnimatedBackground />
      <Navbar theme={theme} onToggleTheme={toggleTheme} />

      <main>
        <Hero />
        <Features />
        <Benefits />
        <Security />
        <Technology />
        <Testimonials />
        <Pricing />
        <Faq />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

function Protected({ children }: { children: React.ReactNode }) {
  return (
    <DashboardLayout>
      <ProtectedRoute>{children}</ProtectedRoute>
    </DashboardLayout>
  );
}

function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/" element={<LandingPage />} />

        {/* Auth routes */}
        <Route path="/auth/welcome" element={<WelcomePage />} />
        <Route path="/auth/login" element={<LoginPage />} />
        <Route path="/auth/register" element={<RegisterPage />} />
        <Route path="/auth/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/auth/reset-password" element={<ResetPasswordPage />} />
        <Route path="/auth/email-verification" element={<EmailVerificationPage />} />
        <Route path="/auth/otp" element={<OtpPage />} />
        <Route path="/auth/two-factor" element={<TwoFactorPage />} />
        <Route path="/auth/backup-codes" element={<BackupCodesPage />} />
        <Route path="/auth/session-expired" element={<SessionExpiredPage />} />
        <Route path="/auth/device-verification" element={<DeviceVerificationPage />} />
        <Route path="/auth/password-changed" element={<PasswordChangedPage />} />
        <Route path="/auth/account-locked" element={<AccountLockedPage />} />
        <Route path="/auth/account-recovery" element={<AccountRecoveryPage />} />

        {/* Dashboard routes */}
        <Route path="/app" element={<Protected><DashboardPage /></Protected>} />
        <Route path="/app/dashboard" element={<Protected><DashboardPage /></Protected>} />
        <Route path="/app/wallet" element={<Protected><WalletPage /></Protected>} />
        <Route path="/app/identities" element={<Protected><IdentityPage /></Protected>} />
        <Route path="/app/credentials" element={<Protected><CredentialsPage /></Protected>} />
        <Route path="/app/verification" element={<Protected><VerificationPage /></Protected>} />
        <Route path="/app/organizations" element={<Protected><OrganizationsPage /></Protected>} />
        <Route path="/app/analytics" element={<Protected><AnalyticsPage /></Protected>} />
        <Route path="/app/security" element={<Protected><SecurityCenterPage /></Protected>} />
        <Route path="/app/notifications" element={<Protected><NotificationsPage /></Protected>} />
        <Route path="/app/developer" element={<Protected><DeveloperPage /></Protected>} />
        <Route path="/app/api-keys" element={<Protected><ApiKeysPage /></Protected>} />
        <Route path="/app/audit-logs" element={<Protected><AuditLogsPage /></Protected>} />
        <Route path="/app/settings" element={<Protected><SettingsPage /></Protected>} />
        <Route path="/app/help" element={<Protected><HelpPage /></Protected>} />

        {/* 404 */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </AuthProvider>
  );
}

export default App;
