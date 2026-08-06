import { Reveal } from './Reveal';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
}: SectionHeadingProps) {
  return (
    <Reveal
      className={`flex flex-col gap-4 ${align === 'center' ? 'items-center text-center' : 'items-start text-left'} max-w-3xl ${align === 'center' ? 'mx-auto' : ''}`}
    >
      <span className="eyebrow">
        <span className="h-1.5 w-1.5 rounded-full bg-accent-bright" style={{ background: 'var(--accent-bright)' }} />
        {eyebrow}
      </span>
      <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="text-base leading-relaxed text-muted sm:text-lg max-w-2xl">{description}</p>
      )}
    </Reveal>
  );
}
