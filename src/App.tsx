import { useMemo, useState } from 'react'

type Product = {
  id: number
  name: string
  category: string
  price: number
  image: string
  badge?: string
}

const products: Product[] = [
  { id: 1, name: 'Luna Linen Blazer', category: 'Outerwear', price: 899000, image: 'https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=900&q=85', badge: 'Best Seller' },
  { id: 2, name: 'Sienna Silk Dress', category: 'Dresses', price: 749000, image: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=900&q=85', badge: 'New' },
  { id: 3, name: 'Noir Pleated Trouser', category: 'Bottoms', price: 599000, image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=900&q=85' },
  { id: 4, name: 'Muse Everyday Tote', category: 'Accessories', price: 479000, image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85', badge: 'Limited' },
  { id: 5, name: 'Ivory Satin Shirt', category: 'Tops', price: 429000, image: 'https://images.unsplash.com/photo-1605763240000-7e93b172d754?auto=format&fit=crop&w=900&q=85' },
  { id: 6, name: 'Aster Leather Heel', category: 'Shoes', price: 679000, image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=900&q=85' },
]

const formatPrice = (value: number) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(value)

export default function App() {
  const [category, setCategory] = useState('All')
  const [query, setQuery] = useState('')
  const [cartCount, setCartCount] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)

  const categories = ['All', ...Array.from(new Set(products.map((product) => product.category)))]
  const visibleProducts = useMemo(() => products.filter((product) => {
    const matchesCategory = category === 'All' || product.category === category
    return matchesCategory && product.name.toLowerCase().includes(query.toLowerCase())
  }), [category, query])

  return (
    <div className="app">
      <div className="announcement">Complimentary shipping on orders over Rp1.000.000</div>
      <header>
        <button className="menu-button" aria-label="Toggle menu" onClick={() => setMenuOpen(!menuOpen)}>☰</button>
        <a className="brand" href="#">ATELIER</a>
        <nav className={menuOpen ? 'nav open' : 'nav'}>
          <a href="#new">New</a>
          <a href="#shop">Shop</a>
          <a href="#journal">Journal</a>
          <a href="#about">About</a>
        </nav>
        <div className="header-actions">
          <label className="search"><span>⌕</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search" /></label>
          <button className="cart">Bag <b>{cartCount}</b></button>
        </div>
      </header>

      <main>
        <section className="hero" id="new">
          <div className="hero-copy">
            <p className="eyebrow">The Autumn Edit · 2026</p>
            <h1>Quiet confidence,<br />in every detail.</h1>
            <p>Modern essentials shaped with effortless silhouettes and considered materials.</p>
            <a className="primary-button" href="#shop">Discover the collection <span>→</span></a>
          </div>
          <div className="hero-image" role="img" aria-label="Fashion model in an elegant autumn outfit">
            <span>01 / 04</span>
          </div>
        </section>

        <section className="collection" id="shop">
          <div className="section-heading">
            <div><p className="eyebrow">Selected pieces</p><h2>New arrivals</h2></div>
            <div className="filters">
              {categories.map((item) => <button key={item} className={category === item ? 'active' : ''} onClick={() => setCategory(item)}>{item}</button>)}
            </div>
          </div>

          {visibleProducts.length ? <div className="product-grid">
            {visibleProducts.map((product) => <article className="product-card" key={product.id}>
              <div className="product-image">
                {product.badge && <span className="badge">{product.badge}</span>}
                <img src={product.image} alt={product.name} />
                <button onClick={() => setCartCount((count) => count + 1)}>Add to bag</button>
              </div>
              <p className="category">{product.category}</p>
              <div className="product-info"><h3>{product.name}</h3><strong>{formatPrice(product.price)}</strong></div>
            </article>)}
          </div> : <p className="empty">No pieces found.</p>}
        </section>

        <section className="philosophy" id="about">
          <p className="eyebrow">Our philosophy</p>
          <h2>Fewer, better things.<br />Made for the life you live.</h2>
          <a href="#journal">Read our story →</a>
        </section>
      </main>

      <footer><a className="brand" href="#">ATELIER</a><p>© 2026 Atelier Studio</p></footer>
    </div>
  )
}
