import React, { useEffect, useMemo, useState } from 'react';
import ProviderCard from './ProviderCard';
import ProviderFilter from './ProviderFilter';
import { useAppDispatch } from '../../../../hooks';
import { selectProvider } from '../../../store/slices/providerSlice';
import { useNavigate } from 'react-router-dom';

const PAGE_SIZE = 5;

const ProviderList: React.FC = () => {
  const [providers, setProviders] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');
  const [sortBy, setSortBy] = useState('');
  const [page, setPage] = useState(1);

  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProviders = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch('/mock-data/api/providers.json');
        if (!res.ok) throw new Error('Failed to load providers');
        const json = await res.json();
        setProviders(json.data || []);
      } catch (err: any) {
        setError(err.message || 'Unknown error');
      } finally {
        setLoading(false);
      }
    };

    fetchProviders();
  }, []);

  const categories = useMemo(() => {
    const set = new Set<string>();
    providers.forEach((p) => set.add(p.category));
    return Array.from(set);
  }, [providers]);

  const filtered = useMemo(() => {
    let list = providers.slice();
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter((p) => p.name.toLowerCase().includes(q) || (p.specialty || '').toLowerCase().includes(q));
    }
    if (category) {
      list = list.filter((p) => p.category === category);
    }

    if (sortBy === 'rating-desc') list.sort((a, b) => b.rating - a.rating);
    if (sortBy === 'rating-asc') list.sort((a, b) => a.rating - b.rating);
    if (sortBy === 'reviews-desc') list.sort((a, b) => (b.totalReviews || 0) - (a.totalReviews || 0));

    return list;
  }, [providers, query, category, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  useEffect(() => {
    if (page > totalPages) setPage(1);
  }, [totalPages, page]);

  const visible = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const handleSelect = (p: any) => {
    dispatch(selectProvider(p));
    navigate('/appointments/book');
  };

  return (
    <div>
      <h2>Find a Provider</h2>

      <ProviderFilter
        categories={categories}
        value={query}
        onSearch={(q) => { setQuery(q); setPage(1); }}
        onCategoryChange={(c) => { setCategory(c); setPage(1); }}
        onSortChange={(s) => { setSortBy(s); setPage(1); }}
      />

      {loading && <div>Loading providers...</div>}
      {error && <div style={{color: 'red'}}>Error: {error}</div>}

      {!loading && !error && (
        <div style={{display: 'grid', gap: 12}}>
          {visible.map((p) => (
            <ProviderCard key={p.id} provider={p} onSelect={handleSelect} />
          ))}

          <div style={{display: 'flex', justifyContent: 'center', gap: 8, marginTop: 12}}>
            <button onClick={() => setPage((s) => Math.max(1, s - 1))} disabled={page === 1}>Prev</button>
            <div style={{padding: '6px 10px'}}>Page {page} / {totalPages}</div>
            <button onClick={() => setPage((s) => Math.min(totalPages, s + 1))} disabled={page === totalPages}>Next</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProviderList;
