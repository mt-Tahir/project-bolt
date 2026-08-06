import { type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { motion, type Variants } from 'framer-motion';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { useTheme } from '@/hooks/useTheme';
import { Logo } from '@/components/ui/Logo';
import { ThemeSwitcher } from '@/components/ui/ThemeSwitcher';
import { AuthIllustration } from './AuthIllustration';

interface AuthLayoutProps {
  children: ReactNode;
  showIllustration?: boolean;
}

export function AuthLayout({ children, showIllustration = true }: AuthLayoutProps) {
  const reduced = usePrefersReducedMotion();
  const { theme, toggleTheme } = useTheme();

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.4 } },
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 24, scale: 0.98 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <div className="relative flex min-h-screen flex-col bg-[var(--bg)]">
      {/* Ambient gradient */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div
          className="absolute -top-40 left-1/4 h-[36rem] w-[36rem] -translate-x-1/2 rounded-full opacity-20 blur-[120px]"
          style={{ background: 'radial-gradient(circle, rgba(16,185,129,0.4), transparent 70%)' }}
        />
        <div
          className="absolute bottom-0 right-1/4 h-[32rem] w-[32rem] translate-x-1/2 rounded-full opacity-15 blur-[120px]"
          style={{ background: 'radial-gradient(circle, rgba(34,211,238,0.35), transparent 70%)' }}
        />
      </div>

      {/* Top bar */}
      <header className="flex items-center justify-between px-6 py-5 md:px-10">
        <Link to="/" aria-label="Back to home">
          <Logo />
        </Link>
        <ThemeSwitcher theme={theme} onToggle={toggleTheme} />
      </header>

      <motion.div
        variants={containerVariants}
        initial={reduced ? false : 'hidden'}
        animate="visible"
        className="flex flex-1 items-center justify-center px-6 pb-12"
      >
        <div className="grid w-full max-w-5xl items-center gap-12 md:gap-16 lg:grid-cols-2">
          {showIllustration && (
            <div className="hidden lg:block">
              <AuthIllustration />
            </div>
          )}
          <motion.div
            variants={cardVariants}
            initial={reduced ? false : 'hidden'}
            animate="visible"
            className={`mx-auto w-full ${showIllustration ? 'max-w-md' : 'max-w-md'}`}
          >
            {children}
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
