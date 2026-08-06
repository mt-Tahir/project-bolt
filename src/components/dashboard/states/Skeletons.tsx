export function WidgetSkeleton() {
  return (
    <div
      className="rounded-2xl border p-6"
      style={{ borderColor: 'var(--border)', background: 'var(--bg-elevated)' }}
    >
      <div className="flex items-center justify-between">
        <div className="h-4 w-24 rounded-full animate-pulse" style={{ background: 'var(--bg-muted)' }} />
        <div className="h-8 w-8 rounded-lg animate-pulse" style={{ background: 'var(--bg-muted)' }} />
      </div>
      <div className="mt-5 h-8 w-32 rounded-full animate-pulse" style={{ background: 'var(--bg-muted)' }} />
      <div className="mt-3 h-3 w-20 rounded-full animate-pulse" style={{ background: 'var(--bg-muted)' }} />
    </div>
  );
}

export function TableSkeleton({ rows = 6 }: { rows?: number }) {
  return (
    <div className="space-y-3">
      <div className="flex gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-4 flex-1 rounded-full animate-pulse" style={{ background: 'var(--bg-muted)' }} />
        ))}
      </div>
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="flex gap-4">
          {Array.from({ length: 4 }).map((_, j) => (
            <div key={j} className="h-4 flex-1 rounded-full animate-pulse" style={{ background: 'var(--bg-muted)' }} />
          ))}
        </div>
      ))}
    </div>
  );
}

export function SidebarSkeleton() {
  return (
    <div className="flex h-full flex-col gap-2 p-4">
      <div className="h-9 w-36 rounded-full animate-pulse" style={{ background: 'var(--bg-muted)' }} />
      <div className="mt-4 h-10 rounded-xl animate-pulse" style={{ background: 'var(--bg-muted)' }} />
      {Array.from({ length: 12 }).map((_, i) => (
        <div key={i} className="h-9 rounded-lg animate-pulse" style={{ background: 'var(--bg-muted)' }} />
      ))}
    </div>
  );
}

export function DashboardSkeleton() {
  return (
    <div className="space-y-6">
      <div className="h-24 rounded-2xl animate-pulse" style={{ background: 'var(--bg-muted)' }} />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <WidgetSkeleton key={i} />
        ))}
      </div>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="rounded-2xl border p-6 lg:col-span-2" style={{ borderColor: 'var(--border)', background: 'var(--bg-elevated)' }}>
          <div className="h-5 w-32 rounded-full animate-pulse" style={{ background: 'var(--bg-muted)' }} />
          <div className="mt-6 h-48 rounded-xl animate-pulse" style={{ background: 'var(--bg-muted)' }} />
        </div>
        <WidgetSkeleton />
      </div>
      <div className="rounded-2xl border p-6" style={{ borderColor: 'var(--border)', background: 'var(--bg-elevated)' }}>
        <div className="h-5 w-32 rounded-full animate-pulse" style={{ background: 'var(--bg-muted)' }} />
        <div className="mt-6">
          <TableSkeleton />
        </div>
      </div>
    </div>
  );
}
