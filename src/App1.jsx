import { useMemo, useState } from 'react'
import './App.css'

const products = [
  { id: 1, name: 'ताज़ा दूध', detail: 'अमूल • 500 ml', price: 32, oldPrice: 35, category: 'दूध और डेयरी', icon: '🥛', color: 'blue' },
  { id: 2, name: 'आशीर्वाद आटा', detail: 'गेहूं का आटा • 5 kg', price: 265, oldPrice: 290, category: 'राशन', icon: '🌾', color: 'yellow' },
  { id: 3, name: 'ताज़े केले', detail: 'मीठे और पौष्टिक • 6 पीस', price: 48, oldPrice: 60, category: 'फल और सब्ज़ियां', icon: '🍌', color: 'green' },
  { id: 4, name: 'टाटा नमक', detail: 'आयोडीन युक्त • 1 kg', price: 28, oldPrice: 30, category: 'राशन', icon: '🧂', color: 'pink' },
  { id: 5, name: 'फार्म के अंडे', detail: 'ताज़े अंडे • 6 पीस', price: 54, oldPrice: 60, category: 'दूध और डेयरी', icon: '🥚', color: 'yellow' },
  { id: 6, name: 'लाल टमाटर', detail: 'ताज़े • 500 g', price: 25, oldPrice: 32, category: 'फल और सब्ज़ियां', icon: '🍅', color: 'pink' },
  { id: 7, name: 'मसाला चाय', detail: 'खुशबूदार • 250 g', price: 95, oldPrice: 110, category: 'स्नैक्स', icon: '🍵', color: 'green' },
  { id: 8, name: 'कुरकुरे स्नैक्स', detail: 'मसालेदार • 3 पैक', price: 30, oldPrice: 36, category: 'स्नैक्स', icon: '🥨', color: 'blue' },
]

const categories = [
  { name: 'सभी सामान', icon: '🛍️' },
  { name: 'फल और सब्ज़ियां', icon: '🥬' },
  { name: 'दूध और डेयरी', icon: '🥛' },
  { name: 'राशन', icon: '🍚' },
  { name: 'स्नैक्स', icon: '🍪' },
]

function App1() {
  const [activeCategory, setActiveCategory] = useState('सभी सामान')
  const [search, setSearch] = useState('')
  const [cart, setCart] = useState({})

  const shownProducts = useMemo(() => products.filter((product) => {
    const matchesCategory = activeCategory === 'सभी सामान' || product.category === activeCategory
    const matchesSearch = `${product.name} ${product.detail}`.toLowerCase().includes(search.toLowerCase())
    return matchesCategory && matchesSearch
  }), [activeCategory, search])

  const cartCount = Object.values(cart).reduce((total, quantity) => total + quantity, 0)

  return (
    <div className="shop">
      <div className="topline">🌿 ताज़ा सामान, आपके दरवाज़े तक <span>•</span> सुबह 8 से रात 10 बजे तक</div>
      <header className="site-header">
        <a className="brand" href="#" aria-label="अपनी दुकान होम">
          <span className="brand-mark">🥬</span>
          <span><strong>अपनी दुकान</strong><small>आपकी मोहल्ले वाली दुकान</small></span>
        </a>
        <label className="search-box">
          <span>⌕</span>
          <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="दूध, सब्ज़ी, राशन खोजें..." />
          <kbd>⌘ K</kbd>
        </label>
        <button className="location"><span>⌖</span><span><small>डिलीवरी यहाँ</small><strong>इंदिरा नगर, लखनऊ</strong></span><b>⌄</b></button>
        <button className="cart-button" onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}>
          <span>🛒</span> <b>कार्ट</b><i>{cartCount}</i>
        </button>
      </header>

      <main>
        <section className="hero">
          <div className="hero-copy">
            <span className="eyebrow"><span className="sparkle">✦</span> घर की हर ज़रूरत, बस एक क्लिक</span>
            <h1>ताज़गी और<br /><em>बचत</em> — दोनों साथ।</h1>
            <p>आपकी भरोसेमंद मोहल्ले की दुकान अब ऑनलाइन। रोज़मर्रा का सामान, फटाफट आपके घर।</p>
            <div className="hero-actions">
              <button onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}>खरीदारी शुरू करें <span>→</span></button>
              <span className="delivery-note"><span>⚡</span> 30 मिनट में डिलीवरी</span>
            </div>
            <div className="trust-row"><span>✓ ताज़ा सामान</span><span>✓ सही दाम</span><span>✓ घर जैसी सेवा</span></div>
          </div>
          <div className="hero-art" aria-label="ताज़े फल और सब्ज़ियां">
            <div className="sun-shape" />
            <span className="floating-leaf leaf-one">✦</span><span className="floating-leaf leaf-two">✿</span>
            <div className="basket">🥑<span>🍊</span>🥬<span>🍅</span>🍋</div>
            <div className="offer-tag"><strong>20%</strong><span>तक की बचत</span></div>
            <div className="fresh-stamp">FRESH<br />DAILY</div>
          </div>
          <div className="hero-bottom">आज का ताज़ा स्टॉक <span>✦</span> हर रोज़ आपके लिए</div>
        </section>

        <section className="benefits" aria-label="हमारी सुविधाएं">
          <div><span className="benefit-icon">🚚</span><span><strong>फ्री डिलीवरी</strong><small>₹499 से ऊपर के ऑर्डर पर</small></span></div>
          <div><span className="benefit-icon">🥦</span><span><strong>100% ताज़ा</strong><small>रोज़ मंडी से चुना हुआ</small></span></div>
          <div><span className="benefit-icon">💳</span><span><strong>आसान पेमेंट</strong><small>कैश, UPI और कार्ड</small></span></div>
          <div><span className="benefit-icon">💛</span><span><strong>लोकल दुकान</strong><small>आपका अपना भरोसा</small></span></div>
        </section>

        <section className="products-section" id="products">
          <div className="section-heading">
            <div><span className="section-kicker">आपकी पसंद, हमारी ताज़गी</span><h2>आज क्या चाहिए?</h2></div>
            <a href="#products">सभी सामान देखें <span>→</span></a>
          </div>
          <div className="category-list">
            {categories.map((category) => (
              <button className={activeCategory === category.name ? 'category active' : 'category'} key={category.name} onClick={() => setActiveCategory(category.name)}>
                <span>{category.icon}</span>{category.name}
              </button>
            ))}
          </div>
          <div className="product-grid">
            {shownProducts.map((product) => (
              <article className="product-card" key={product.id}>
                <div className={`product-image ${product.color}`}><span className="discount">बचत</span><span className="product-emoji">{product.icon}</span><button aria-label={`${product.name} कार्ट में जोड़ें`} onClick={() => setCart((current) => ({ ...current, [product.id]: (current[product.id] || 0) + 1 }))}>+</button></div>
                <div className="product-info"><small>{product.detail}</small><h3>{product.name}</h3><div className="price-row"><strong>₹{product.price}</strong><del>₹{product.oldPrice}</del>{cart[product.id] > 0 && <span className="quantity">कार्ट में {cart[product.id]}</span>}</div></div>
              </article>
            ))}
            {shownProducts.length === 0 && <p className="empty-state">कोई सामान नहीं मिला। दूसरा नाम खोजकर देखें।</p>}
          </div>
        </section>
      </main>
      <footer><span>🥬 अपनी दुकान</span><span>आपके अपने मोहल्ले से, प्यार के साथ।</span></footer>
    </div>
  )
}

export default App1
