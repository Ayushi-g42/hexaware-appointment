import React from 'react';

export type Provider = {
  id: string;
  name: string;
  specialty: string;
  category: string;
  rating: number;
  totalReviews: number;
  image?: string;
  description?: string;
  location?: string;
  servicesOffered?: string[];
};

type Props = {
  provider: Provider;
  onSelect?: (p: Provider) => void;
};

const ProviderCard: React.FC<Props> = ({ provider, onSelect }) => {
  return (
    <div className="provider-card" style={{border: '1px solid #e0e0e0', padding: 12, borderRadius: 8, display: 'flex', gap: 12}}>
      <img src={provider.image || 'https://via.placeholder.com/120'} alt={provider.name} style={{width: 120, height: 80, objectFit: 'cover', borderRadius: 6}} />
      <div style={{flex: 1}}>
        <h3 style={{margin: 0}}>{provider.name}</h3>
        <div style={{fontSize: 13, color: '#666'}}>{provider.specialty} • {provider.category}</div>
        <p style={{margin: '8px 0', fontSize: 14}}>{provider.description}</p>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
          <div style={{fontSize: 13, color: '#333'}}>Rating: {provider.rating} ({provider.totalReviews})</div>
          <div>
            <button onClick={() => onSelect && onSelect(provider)} className="primary">Select</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProviderCard;
