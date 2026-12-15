import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, SearchX } from 'lucide-react';
import Button from '../components/ui/Button';
import { Select } from '../components/ui/FormControls';
import FilterPanel, { EMPTY_FILTERS } from '../components/profile/FilterPanel';
import ProfileGrid from '../components/profile/ProfileGrid';
import LoginPrompt from '../components/ui/LoginPrompt';
import { profileService } from '../services/profileService';
import { SEARCH_SORT } from '../data/options';
import { useAuth } from '../context/AuthContext';

export default function BrowseMatches() {
  const [params] = useSearchParams();
  const { isAuthenticated } = useAuth();
  const [filters, setFilters] = useState({ ...EMPTY_FILTERS, ...Object.fromEntries(params) });
  const [applied, setApplied] = useState(filters);
  const [sort, setSort] = useState('recent');
  const [state, setState] = useState({ items: [], total: 0, loading: true });
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    let live = true;
    setState((s) => ({ ...s, loading: true }));
    profileService.search({ ...applied, sort })
      .then((r) => live && setState({ items: r.items, total: r.total, loading: false }))
      .catch(() => live && setState({ items: [], total: 0, loading: false }));
    return () => { live = false; };
  }, [applied, sort]);

  const clear = () => { setFilters(EMPTY_FILTERS); setApplied(EMPTY_FILTERS); };
  const hasFilters = Object.values(applied).some(Boolean);

  return (
    <>
      <div className="browse-layout">
        <aside className="browse-aside">
          <Button variant="outline" className="browse-toggle mb-3 w-full lg:hidden" onClick={() => setShowFilters((s) => !s)}><SlidersHorizontal />{showFilters ? 'Hide filters' : 'Show filters'}</Button>
          <div className={`${showFilters ? 'block' : 'hidden'} lg:block`}><FilterPanel filters={filters} onChange={setFilters} onApply={() => setApplied(filters)} onClear={clear} /></div>
        </aside>
        <div className="browse-main min-w-0 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div><h1 className="browse-title">Find a match</h1><p className="text-xs text-muted-foreground">Search and filter profiles by what matters to you.</p></div>
            <form onSubmit={(e) => { e.preventDefault(); setApplied(filters); }} className="flex w-full max-w-xl gap-2" role="search">
              <label className="relative flex-1"><span className="sr-only">Search profiles</span>
                <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-muted" />
                <input className="field !pl-11" placeholder="Search by city, profession or education" value={filters.q} onChange={(e) => setFilters({ ...filters, q: e.target.value })} />
              </label>
              <Button type="submit" size="lg" className="h-[50px]">Search</Button>
            </form>
          </div>
          {!isAuthenticated && <LoginPrompt compact title="You are browsing as a visitor — only limited profile previews are shown." />}
          <div className="flex items-center justify-between gap-4">
            <p className="text-xs text-muted-foreground">{state.loading ? 'Searching…' : `${state.total} ${state.total === 1 ? 'profile' : 'profiles'}`}</p>
            <div className="w-48"><Select aria-label="Sort by" value={sort} onChange={(e) => setSort(e.target.value)} options={SEARCH_SORT} placeholder="Sort by" /></div>
          </div>
          {!state.loading && (hasFilters && !state.items.length
            ? <ProfileGrid icon={SearchX} emptyTitle="No profiles match these filters" emptyDescription="Try widening your age range or clearing a filter." action={null} />
            : <ProfileGrid profiles={state.items} emptyDescription="No real profiles have been published yet. They will be listed here as members join." />)}
        </div>
      </div>
    </>
  );
}
