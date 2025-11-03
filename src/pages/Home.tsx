import { Link } from 'react-router-dom'
import { categories } from '../data/products'
import { useShop } from '../components/ShopContext'

export default function Home() {
  const { products } = useShop();

  // Pick the first product image for each category (fallback to a pattern)
  const coverFor = (category: string) => {
    const p = products.find(pp => pp.category === category);
    return p?.image || '/images/placeholder-pattern.jpg';
  };

  return (
    <div className="grid grid-1">
      <section className="hero">
        <div className="hero-card">
          <div className="kicker">Explore Indian Menswear</div>
          <h1 className="title">More than just shirt & pants.</h1>
          <p className="muted" style={{maxWidth:620}}>
            Discover kurtas, sherwanis, bandhgalas, Nehru jackets, dhotis, Pathani suits, and
            Indo-Western fusion wear—curated for every occasion from festivals to weddings.
          </p>
          <div className="row" style={{marginTop:12}}>
            <Link to="/catalog" className="btn primary">Browse Catalog</Link>
            <a href="#categories" className="btn">See Categories</a>
          </div>
        </div>
        <div className="hero-card">
          {/* Use your own hero image saved under public/images */}
          <img
            style={{width:'100%', borderRadius:16, border:'1px solid var(--border)'}}
            src="/images/hero.jpg"
            alt="Men's Indian outfits hero"
          />
        </div>
      </section>

      <section id="categories" className="section">
        <div className="row" style={{justifyContent:'space-between'}}>
          <h2 style={{margin:0}}>Top Categories</h2>
          <Link to="/catalog" className="btn">View all</Link>
        </div>

        <div className="grid grid-4" style={{marginTop:12}}>
          {categories.map(c => (
            <Link
              key={c}
              to={`/catalog?category=${encodeURIComponent(c)}`}
              className="card"
              style={{textDecoration:'none'}}
            >
              <div
                style={{
                  height:140,
                  borderBottom: '1px solid var(--border)',
                  backgroundImage: `url(${coverFor(c)})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                }}
              />
              <div className="card-body">
                <div style={{fontWeight:700}}>{c}</div>
                <div className="muted">Explore {c} styles</div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
