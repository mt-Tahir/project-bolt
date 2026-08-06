import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Moon, Sun, ArrowRight, type LucideIcon } from 'lucide-react';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { DASHBOARD_NAV_ITEMS } from '@/lib/dashboard-nav';
import { EmptyState } from '@/components/dashboard/states/EmptyState';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

interface CommandItem {
  id: string;
  label: string;
  icon: LucideIcon;
  action: () => void;
  group: string;
}

export function CommandPalette({ open, onClose, theme, onToggleTheme }: CommandPaletteProps) {
  const reduced = usePrefersReducedMotion();
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);

  const commands: CommandItem[] = [
    ...DASHBOARD_NAV_ITEMS.map((item) => ({
      id: item.id,
      label: item.label,
      icon: item.icon,
      action: () => navigate(item.path),
      group: 'Navigate',
    })),
    {
      id: 'toggle-theme',
      label: `Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`,
      icon: theme === 'dark' ? Sun : Moon,
      action: onToggleTheme,
      group: 'Actions',
    },
  ];

  const filtered = query.trim()
    ? commands.filter((c) => c.label.toLowerCase().includes(query.toLowerCase()))
    : commands;

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((i) => Math.min(i + 1, filtered.length - 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((i) => Math.max(i - 1, 0));
      } else if (e.key === 'Enter') {
        e.preventDefault();
        const item = filtered[activeIndex];
        if (item) {
          item.action();
          onClose();
        }
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, filtered, activeIndex, onClose]);

  const groups = filtered.reduce<Record<string, CommandItem[]>>((acc, item) => {
    (acc[item.group] ??= []).push(item);
    return acc;
  }, {});

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={reduced ? undefined : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduced ? undefined : { opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="fixed inset-0 z-[70]"
            style={{ background: 'rgba(0,0,0,0.6)' }}
            onClick={onClose}
          />
          <motion.div
            initial={reduced ? undefined : { opacity: 0, y: -20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduced ? undefined : { opacity: 0, y: -20, scale: 0.97 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="fixed left-1/2 top-[20%] z-[80] w-full max-w-xl -translate-x-1/2 overflow-hidden rounded-2xl border shadow-card"
            style={{ borderColor: 'var(--border)', background: 'var(--bg-elevated)' }}
          >
            {/* Search input */}
            <div className="flex items-center gap-3 border-b p-4" style={{ borderColor: 'var(--border)' }}>
              <Search className="h-5 w-5 text-subtle" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command or search..."
                className="flex-1 bg-transparent text-sm outline-none"
                style={{ color: 'var(--text)' }}
              />
              <kbd className="rounded border px-1.5 py-0.5 text-2xs font-mono" style={{ borderColor: 'var(--border-strong)', color: 'var(--text-subtle)' }}>ESC</kbd>
            </div>

            {/* Results */}
            <div className="max-h-[50vh] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <EmptyState variant="search" icon={Search} title="No commands found" description={`No results for "${query}". Try a different search.`} />
              ) : (
                Object.entries(groups).map(([groupLabel, items]) => (
                  <div key={groupLabel} className="mb-2">
                    <p className="px-3 py-1.5 text-2xs font-semibold uppercase tracking-wider text-subtle">{groupLabel}</p>
                    {items.map((item) => {
                      const globalIndex = filtered.indexOf(item);
                      const isActive = globalIndex === activeIndex;
                      const Icon = item.icon;
                      return (
                        <button
                          key={item.id}
                          onClick={() => {
                            item.action();
                            onClose();
                          }}
                          onMouseEnter={() => setActiveIndex(globalIndex)}
                          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-colors"
                          style={{
                            background: isActive ? 'rgba(16,185,129,0.08)' : 'transparent',
                            color: isActive ? 'var(--accent-bright)' : 'var(--text-muted)',
                          }}
                        >
                          <Icon className="h-4 w-4 shrink-0" />
                          <span className="flex-1 font-medium">{item.label}</span>
                          {isActive && <ArrowRight className="h-3.5 w-3.5" />}
                        </button>
                      );
                    })}
                  </div>
                ))
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
