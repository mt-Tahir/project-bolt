import { type ReactNode, useMemo, useState } from 'react';
import {
  ChevronUp,
  ChevronDown,
  ChevronsUpDown,
  Search,
  Download,
  Columns3,
  ChevronLeft,
  ChevronRight,
  CheckSquare,
  Square,
} from 'lucide-react';
import { EmptyState } from '@/components/dashboard/states/EmptyState';
import { Search as SearchIcon } from 'lucide-react';

export interface DataTableColumn<T> {
  key: string;
  header: string;
  render: (row: T) => ReactNode;
  sortable?: boolean;
  sortValue?: (row: T) => string | number;
  defaultVisible?: boolean;
  width?: string;
}

interface DataTableProps<T> {
  columns: DataTableColumn<T>[];
  data: T[];
  getRowId: (row: T) => string;
  pageSize?: number;
  searchPlaceholder?: string;
  searchKeys?: (row: T) => string;
  emptyState?: ReactNode;
  exportLabel?: string;
}

export function DataTable<T>({
  columns,
  data,
  getRowId,
  pageSize = 8,
  searchPlaceholder = 'Search...',
  searchKeys,
  emptyState,
  exportLabel = 'Export',
}: DataTableProps<T>) {
  const [search, setSearch] = useState('');
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');
  const [page, setPage] = useState(0);
  const [hiddenCols, setHiddenCols] = useState<Set<string>>(new Set());
  const [showColMenu, setShowColMenu] = useState(false);
  const [selected, setSelected] = useState<Set<string>>(new Set());

  const visibleColumns = columns.filter((c) => !hiddenCols.has(c.key));

  const filtered = useMemo(() => {
    if (!search.trim() || !searchKeys) return data;
    const q = search.toLowerCase();
    return data.filter((row) => searchKeys(row).toLowerCase().includes(q));
  }, [data, search, searchKeys]);

  const sorted = useMemo(() => {
    if (!sortKey) return filtered;
    const col = columns.find((c) => c.key === sortKey);
    if (!col?.sortValue) return filtered;
    const sortedData = [...filtered].sort((a, b) => {
      const av = col.sortValue!(a);
      const bv = col.sortValue!(b);
      if (av < bv) return sortDir === 'asc' ? -1 : 1;
      if (av > bv) return sortDir === 'asc' ? 1 : -1;
      return 0;
    });
    return sortedData;
  }, [filtered, sortKey, sortDir, columns]);

  const totalPages = Math.ceil(sorted.length / pageSize);
  const currentPage = Math.min(page, Math.max(0, totalPages - 1));
  const pageData = sorted.slice(currentPage * pageSize, (currentPage + 1) * pageSize);

  const handleSort = (col: DataTableColumn<T>) => {
    if (!col.sortable) return;
    if (sortKey === col.key) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(col.key);
      setSortDir('asc');
    }
  };

  const toggleColumn = (key: string) => {
    setHiddenCols((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  const toggleSelect = (id: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleSelectAll = () => {
    if (selected.size === pageData.length) {
      setSelected(new Set());
    } else {
      setSelected(new Set(pageData.map(getRowId)));
    }
  };

  const handleExport = () => {
    const headers = visibleColumns.map((c) => c.header).join(',');
    const rows = sorted.map((row) =>
      visibleColumns.map((c) => {
        const val = c.sortValue ? c.sortValue(row) : '';
        return String(val ?? '');
      }).join(',')
    );
    const csv = [headers, ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'export.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="rounded-2xl border" style={{ borderColor: 'var(--border)', background: 'var(--bg-elevated)' }}>
      {/* Toolbar */}
      <div className="flex flex-col gap-3 border-b p-4 sm:flex-row sm:items-center sm:justify-between" style={{ borderColor: 'var(--border)' }}>
        <div className="relative max-w-xs flex-1">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-subtle" />
          <input
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(0);
            }}
            placeholder={searchPlaceholder}
            className="w-full rounded-xl border bg-transparent py-2 pl-10 pr-3 text-sm outline-none transition-colors focus:border-strong"
            style={{ borderColor: 'var(--border-strong)', color: 'var(--text)' }}
          />
        </div>

        <div className="flex items-center gap-2">
          {selected.size > 0 && (
            <span className="rounded-lg px-2.5 py-1.5 text-xs font-semibold" style={{ background: 'rgba(16,185,129,0.1)', color: 'var(--accent-bright)' }}>
              {selected.size} selected
            </span>
          )}
          <div className="relative">
            <button
              onClick={() => setShowColMenu((v) => !v)}
              className="flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-medium transition-colors hover:border-strong"
              style={{ borderColor: 'var(--border-strong)', color: 'var(--text-muted)' }}
            >
              <Columns3 className="h-4 w-4" />
              Columns
            </button>
            {showColMenu && (
              <div
                className="absolute right-0 top-full z-20 mt-1 w-44 rounded-xl border p-2 shadow-card"
                style={{ borderColor: 'var(--border)', background: 'var(--bg)' }}
              >
                {columns.map((col) => (
                  <button
                    key={col.key}
                    onClick={() => toggleColumn(col.key)}
                    className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-sm transition-colors hover:bg-[var(--bg-muted)]"
                  >
                    {hiddenCols.has(col.key) ? <Square className="h-4 w-4 text-subtle" /> : <CheckSquare className="h-4 w-4" style={{ color: 'var(--accent-bright)' }} />}
                    <span style={{ color: hiddenCols.has(col.key) ? 'var(--text-subtle)' : 'var(--text)' }}>{col.header}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
          <button
            onClick={handleExport}
            className="flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-medium transition-colors hover:border-strong"
            style={{ borderColor: 'var(--border-strong)', color: 'var(--text-muted)' }}
          >
            <Download className="h-4 w-4" />
            {exportLabel}
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border)' }}>
              <th className="w-10 px-4 py-3">
                <button onClick={toggleSelectAll} aria-label="Select all">
                  {selected.size === pageData.length && pageData.length > 0 ? (
                    <CheckSquare className="h-4 w-4" style={{ color: 'var(--accent-bright)' }} />
                  ) : (
                    <Square className="h-4 w-4 text-subtle" />
                  )}
                </button>
              </th>
              {visibleColumns.map((col) => (
                <th key={col.key} className="px-4 py-3 text-left" style={{ width: col.width }}>
                  {col.sortable ? (
                    <button
                      onClick={() => handleSort(col)}
                      className="flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-subtle transition-colors hover:text-[var(--text)]"
                    >
                      {col.header}
                      {sortKey === col.key ? (
                        sortDir === 'asc' ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />
                      ) : (
                        <ChevronsUpDown className="h-3.5 w-3.5 opacity-40" />
                      )}
                    </button>
                  ) : (
                    <span className="text-xs font-semibold uppercase tracking-wider text-subtle">{col.header}</span>
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {pageData.map((row) => {
              const id = getRowId(row);
              const isSelected = selected.has(id);
              return (
                <tr key={id} style={{ borderBottom: '1px solid var(--border)' }} className="transition-colors hover:bg-[var(--bg-muted)]">
                  <td className="px-4 py-3">
                    <button onClick={() => toggleSelect(id)} aria-label={`Select row`}>
                      {isSelected ? (
                        <CheckSquare className="h-4 w-4" style={{ color: 'var(--accent-bright)' }} />
                      ) : (
                        <Square className="h-4 w-4 text-subtle" />
                      )}
                    </button>
                  </td>
                  {visibleColumns.map((col) => (
                    <td key={col.key} className="px-4 py-3 text-sm" style={{ color: 'var(--text)' }}>
                      {col.render(row)}
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Empty state */}
      {pageData.length === 0 && (
        emptyState ?? (
          <EmptyState
            variant="table"
            icon={SearchIcon}
            title="No results found"
            description="Try adjusting your search or filters to find what you're looking for."
          />
        )
      )}

      {/* Pagination */}
      {sorted.length > pageSize && (
        <div className="flex items-center justify-between border-t p-4" style={{ borderColor: 'var(--border)' }}>
          <p className="text-xs text-subtle">
            Showing {currentPage * pageSize + 1}–{Math.min((currentPage + 1) * pageSize, sorted.length)} of {sorted.length}
          </p>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setPage((p) => Math.max(0, p - 1))}
              disabled={currentPage === 0}
              className="flex h-8 w-8 items-center justify-center rounded-lg border transition-colors hover:border-strong disabled:opacity-40"
              style={{ borderColor: 'var(--border-strong)' }}
              aria-label="Previous page"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <span className="px-2 text-xs font-medium text-muted">
              {currentPage + 1} / {totalPages}
            </span>
            <button
              onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
              disabled={currentPage >= totalPages - 1}
              className="flex h-8 w-8 items-center justify-center rounded-lg border transition-colors hover:border-strong disabled:opacity-40"
              style={{ borderColor: 'var(--border-strong)' }}
              aria-label="Next page"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
