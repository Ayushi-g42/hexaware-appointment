import React from 'react';

type Props = {
  categories: string[];
  value: string;
  onSearch: (q: string) => void;
  onCategoryChange: (cat: string) => void;
  onSortChange: (sortBy: string) => void;
};

const ProviderFilter: React.FC<Props> = ({ categories, value, onSearch, onCategoryChange, onSortChange }) => {
  return (
    <div style={{display: 'flex', gap: 12, alignItems: 'center', marginBottom: 12}}>
      <input
        type="search"
        placeholder="Search providers by name or specialty"
        value={value}
        onChange={(e) => onSearch(e.target.value)}
        style={{flex: 1, padding: '8px 10px', borderRadius: 6, border: '1px solid #ccc'}}
      />

      <select onChange={(e) => onCategoryChange(e.target.value)} style={{padding: '8px 10px', borderRadius: 6}}>
        <option value="">All categories</option>
        {categories.map((c) => (
          <option key={c} value={c}>{c}</option>
        ))}
      </select>

      <select onChange={(e) => onSortChange(e.target.value)} style={{padding: '8px 10px', borderRadius: 6}}>
        <option value="">Sort</option>
        <option value="rating-desc">Rating: High to Low</option>
        <option value="rating-asc">Rating: Low to High</option>
        <option value="reviews-desc">Reviews: High to Low</option>
      </select>
    </div>
  );
};

export default ProviderFilter;
