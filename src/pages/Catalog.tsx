import { useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { useShop } from '../components/ShopContext';
import { categories as allCategories } from '../data/products';

function useQuery() {
  const { search } = useLocation();
  return useMemo(() => new URLSearchParams(search), [search]);
}

export default function Catalog() {
  const { products } = useShop();
  const q = useQuery();
  const [cat, setCat] = useState(q.get('category') || 'All');
  const [sort, setSort] = useState('relevance');
  const [size, setSize] = useState('All');

  const categories = ['All', ...allCategories];
  const sizes = ['All','S','M','L','XL','XXL','Std'];

  const filtered = products
    .filter(p => (cat === 'All' ? true : p.category === cat))
    .filter(p => (size === 'All' ? true : p.sizes.includes(size)))
    .sort((a,b) => {
      if (sort === 'price-asc') return a.price - b.price;
      if (sort === 'price-desc') return b.price - a.price;
      return a.name.localeCompare(b.name);
    });

  return (
    <div>
      <div className="section" style={{marginBottom:16}}>
        <div className="row" style={{justifyContent:'space-between'}}>
          <h2 style={{margin:0}}>Catalog</h2>
          <div className="row">
            <select value={cat} onChange={e=>setCat(e.target.value)} aria-label="Category filter">
              {categories.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
            <select value={size} onChange={e=>setSize(e.target.value)} aria-label="Size filter">
              {sizes.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
            <select value={sort} onChange={e=>setSort(e.target.value)} aria-label="Sort products">
              <option value="relevance">Sort: Name</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>
      </div>
      <div className="grid grid-3">
        {filtered.map(p => <ProductCard key={p.id} p={p} />)}
      </div>
    </div>
  )
}
