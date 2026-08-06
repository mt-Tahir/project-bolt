import { type ReactNode, type ElementType, type RefObject } from 'react';
import { useInView } from '@/hooks/useInView';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: ElementType;
}

export function Reveal({ children, className = '', delay = 0, as }: RevealProps) {
  const { ref, inView } = useInView<HTMLElement>();
  const reduced = usePrefersReducedMotion();

  const Tag = (as ?? 'div') as ElementType;
  return (
    <Tag
      ref={ref as RefObject<HTMLElement>}
      className={`${reduced ? '' : 'reveal'} ${inView ? 'is-visible' : ''} ${className}`}
      style={reduced ? undefined : { transitionDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  );
}
