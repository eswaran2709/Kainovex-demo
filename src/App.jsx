import { useState, useEffect } from 'react'
import { ShoppingBag, Search, Menu, X, Phone, Mail, MapPin, MessageCircle, Plus, Minus, Trash2, Sparkles, Truck, ShieldCheck, Heart, LayoutDashboard, Package, Tags, ClipboardList, Boxes, Image as ImIcon, ArrowRight, Pencil, Check } from 'lucide-react'

/* ---------- helpers ---------- */
const inr = n => '₹' + Number(n).toLocaleString('en-IN')
const go = p => { location.hash = p }
const useHash = () => {
  const [h, s] = useState(location.hash.slice(1) || '/')
  useEffect(() => { const f = () => { s(location.hash.slice(1) || '/'); scrollTo(0, 0) }; addEventListener('hashchange', f); return () => removeEventListener('hashchange', f) }, [])
  return h
}
const useLS = (k, d) => {
  const [v, s] = useState(() => { try { return JSON.parse(localStorage.getItem(k)) ?? d } catch { return d } })
  useEffect(() => { try { localStorage.setItem(k, JSON.stringify(v)) } catch {} }, [k, v])
  return [v, s]
}

/* ---------- sample data (images: Unsplash; replace with client photos) ---------- */
const POOL = ['photo-1610030469983-98e550d6193c', 'photo-1583391733956-6c78276477e2', 'photo-1617627143750-d86bc21e42bb', 'photo-1595777457583-95e059d581b8', 'photo-1594633312681-425c7b97ccd1', 'photo-1585487000160-6ebcfceb0d03', 'photo-1622122201714-77da0ca7a1ad', 'photo-1503944583220-79d8926ad5e2', 'photo-1617137968427-85924c800a22', 'photo-1602810318383-e386cc2a3ccf']
const u = (i, w = 900) => `https://images.unsplash.com/${POOL[i % POOL.length]}?auto=format&fit=crop&w=${w}&q=70`
const CATS = ['Kasavu Sarees', 'Kerala Sarees', 'Set Mundu', 'Onam Collection', "Women's Dresses", "Men's Wear", 'Kids Traditional']
const defs = c => c === "Women's Dresses" ? { sizes: ['S', 'M', 'L', 'XL'], colors: ['Maroon', 'Emerald', 'Mustard'] }
  : c === "Men's Wear" ? { sizes: ['M', 'L', 'XL', 'XXL'], colors: ['Cream', 'Gold', 'Maroon'] }
  : c === 'Kids Traditional' ? { sizes: ['2-3Y', '4-5Y', '6-7Y', '8-9Y'], colors: ['Gold', 'Red', 'Green'] }
  : { sizes: ['Free Size'], colors: ['Cream & Gold', 'Maroon & Gold', 'Green & Gold'] }
const SEED = [
  ['Kerala Kasavu Cotton Saree', 'Kasavu Sarees', 2450, 2900, 0, 14, 'f'],
  ['Handloom Kasavu with Zari Border', 'Kasavu Sarees', 4850, 5600, 1, 8, 'f'],
  ['Gold Tissue Kasavu Saree', 'Kasavu Sarees', 6200, 0, 5, 5, 'n'],
  ['Kuthampully Handloom Saree', 'Kerala Sarees', 3800, 4300, 2, 10, 'f'],
  ['Balaramapuram Cotton Saree', 'Kerala Sarees', 2150, 0, 0, 20, 'n'],
  ['Kerala Silk Temple Border Saree', 'Kerala Sarees', 7900, 8900, 1, 3, 'f'],
  ['Classic Set Mundu – Cream & Gold', 'Set Mundu', 1850, 0, 5, 25, 'n'],
  ['Set Mundu with Maroon Border', 'Set Mundu', 2100, 2400, 2, 12, 'f'],
  ['Onam Special Festive Saree', 'Onam Collection', 3350, 3900, 0, 9, 'f'],
  ['Onam Pookalam Printed Set Mundu', 'Onam Collection', 2250, 0, 1, 0, 'n'],
  ['Anarkali Kurta Set', "Women's Dresses", 2990, 3490, 3, 11, 'f'],
  ['Cotton Palazzo Kurti Set', "Women's Dresses", 1790, 0, 4, 18, 'n'],
  ["Men's Kasavu Mundu & Shirt Set", "Men's Wear", 2350, 2700, 8, 7, 'f'],
  ["Men's Silk Kurta", "Men's Wear", 1990, 0, 9, 15, 'n'],
  ['Kids Pattu Pavada', 'Kids Traditional', 1450, 1700, 7, 13, 'f'],
  ['Boys Mundu & Kurta Set', 'Kids Traditional', 1250, 0, 6, 16, 'n']
].map((r, i) => ({ id: i + 1, name: r[0], cat: r[1], price: r[2], old: r[3], img: u(r[4]), stock: r[5], tag: r[6], ...defs(r[1]),
  desc: `${r[0]} — thoughtfully crafted in fine fabric with authentic detailing. A timeless Kerala-inspired piece for festivals, weddings and everyday elegance.` }))
const BAN = [
  { id: 1, title: 'Onam Collection 2026', sub: 'Pure Kasavu & handloom sarees, woven for your festive season.', img: u(0, 1600), cta: 'Shop Onam', link: '/shop/Onam Collection' },
  { id: 2, title: 'The Kasavu Edit', sub: 'Heritage gold borders. Timeless Kerala elegance.', img: u(1, 1600), cta: 'Explore Kasavu', link: '/shop/Kasavu Sarees' },
  { id: 3, title: 'Festive Flat 15% Off', sub: 'On set mundu, kids wear & men’s traditional collections.', img: u(5, 1600), cta: 'View Offers', link: '/shop' }
]
const ORD = [
  { id: 'AB1001', name: 'Meera Nair', phone: '9876543210', email: 'meera@example.com', addr: 'Kochi, Kerala', items: [{ name: 'Kerala Kasavu Cotton Saree', qty: 2, price: 2450 }], total: 4900, status: 'Delivered', date: '2026-11-18' },
  { id: 'AB1002', name: 'Anjali Menon', phone: '9847012345', email: 'anjali@example.com', addr: 'Thrissur, Kerala', items: [{ name: 'Set Mundu with Maroon Border', qty: 1, price: 2100 }], total: 2100, status: 'Shipped', date: '2026-11-22' },
  { id: 'AB1003', name: 'Rahul Varma', phone: '9995551234', email: 'rahul@example.com', addr: 'Bengaluru, Karnataka', items: [{ name: "Men's Silk Kurta", qty: 1, price: 1990 }], total: 1990, status: 'Pending', date: '2026-11-24' }
]
const STATUS = ['Pending', 'Confirmed', 'Shipped', 'Delivered', 'Cancelled']
const PHONE = '+91 98765 43210', WA = 'https://wa.me/919876543210', MAIL = 'hello@ananyaboutique.in', ADDR = 'MG Road, Ernakulam, Kochi, Kerala 682016'
const inp = 'w-full border border-gold/40 bg-white rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-gold'
const btn = 'inline-flex items-center justify-center gap-2 bg-maroon text-cream px-6 py-3 rounded-full hover:bg-gold hover:text-maroon transition duration-300 font-medium disabled:opacity-40 disabled:pointer-events-none'

/* ---------- small components ---------- */
const Img = ({ src, alt = 'A', className = '' }) => {
  const [e, setE] = useState(false)
  return e || !src
    ? <div className={`bg-gradient-to-br from-maroon to-[#3a0710] flex items-center justify-center text-gold font-serif text-5xl ${className}`}>{alt[0]}</div>
    : <img src={src} alt={alt} loading="lazy" onError={() => setE(true)} className={`object-cover ${className}`} />
}
const Sec = ({ t, sub, children, bg = '' }) => (
  <section className={`py-16 ${bg}`}><div className="max-w-7xl mx-auto px-5">
    <div className="text-center mb-10"><p className="text-gold tracking-[.3em] text-xs uppercase">{sub}</p><h2 className="font-serif text-3xl md:text-4xl text-maroon mt-2">{t}</h2><div className="w-20 h-px bg-gold mx-auto mt-4" /></div>
    {children}</div></section>
)
const Grid = ({ list, add }) => <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">{list.map(p => <Card key={p.id} p={p} add={add} />)}</div>
const Card = ({ p, add }) => (
  <div className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition duration-500">
    <a href={`#/product/${p.id}`} className="block overflow-hidden relative">
      <Img src={p.img} alt={p.name} className="w-full h-56 md:h-72 group-hover:scale-110 transition duration-700" />
      {p.old > 0 && <span className="absolute top-3 left-3 bg-maroon text-gold text-xs px-2.5 py-1 rounded-full">{Math.round(100 - p.price / p.old * 100)}% OFF</span>}
      {p.stock === 0 && <span className="absolute inset-0 bg-white/70 flex items-center justify-center font-medium text-maroon">Out of stock</span>}
    </a>
    <div className="p-4">
      <p className="text-[10px] text-gold uppercase tracking-widest">{p.cat}</p>
      <a href={`#/product/${p.id}`} className="font-serif text-base md:text-lg block truncate">{p.name}</a>
      <div className="flex items-center justify-between mt-2">
        <span><b className="text-maroon">{inr(p.price)}</b>{p.old > 0 && <s className="text-xs text-neutral-400 ml-2">{inr(p.old)}</s>}</span>
        <button aria-label="Add to cart" disabled={!p.stock} onClick={() => add(p, p.sizes[0], p.colors[0])} className="p-2 rounded-full bg-maroon text-cream hover:bg-gold hover:text-maroon transition disabled:opacity-30"><ShoppingBag size={16} /></button>
      </div>
    </div>
  </div>
)

/* ---------- storefront layout ---------- */
function Header({ count }) {
  const [o, setO] = useState(false)
  const L = [['Home', '/'], ['Shop', '/shop'], ['About', '/about'], ['Contact', '/contact']]
  return (
    <header className="sticky top-0 z-40 bg-cream/95 backdrop-blur border-b border-gold/30">
      <div className="bg-maroon text-gold text-xs text-center py-1.5 tracking-widest">ONAM FESTIVE SALE • FREE DELIVERY ACROSS KERALA • DEMO WEBSITE BY KAINOVEX</div>
      <div className="max-w-7xl mx-auto px-5 h-16 flex items-center justify-between">
        <a href="#/" className="font-serif text-2xl text-maroon">Ananya <span className="text-gold">Boutique</span></a>
        <nav className="hidden md:flex gap-8 text-sm">{L.map(([n, p]) => <a key={n} href={'#' + p} className="hover:text-gold transition">{n}</a>)}</nav>
        <div className="flex items-center gap-3">
          <a href="#/admin" className="hidden sm:flex items-center gap-1 text-xs border border-maroon text-maroon px-3 py-1.5 rounded-full hover:bg-maroon hover:text-cream transition"><LayoutDashboard size={14} />Demo Admin</a>
          <a href="#/cart" className="relative p-2"><ShoppingBag className="text-maroon" />{count > 0 && <span className="absolute -top-0.5 -right-0.5 bg-gold text-maroon text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-semibold">{count}</span>}</a>
          <button className="md:hidden p-2" onClick={() => setO(!o)}>{o ? <X /> : <Menu />}</button>
        </div>
      </div>
      {o && <div className="md:hidden border-t border-gold/30 bg-cream px-5 py-3 flex flex-col gap-3" onClick={() => setO(false)}>{[...L, ['Demo Admin', '/admin']].map(([n, p]) => <a key={n} href={'#' + p}>{n}</a>)}</div>}
    </header>
  )
}
const Footer = () => (
  <footer className="bg-maroon text-cream/80 mt-10"><div className="max-w-7xl mx-auto px-5 py-12 grid md:grid-cols-3 gap-8">
    <div><h3 className="font-serif text-2xl text-gold">Ananya Boutique</h3><p className="text-sm mt-3">Kerala’s finest sarees, set mundu and traditional wear — crafted with heritage and love.</p></div>
    <div className="text-sm space-y-2"><h4 className="text-gold font-serif text-lg">Quick Links</h4>{[['Shop', '/shop'], ['About', '/about'], ['Contact', '/contact'], ['Cart', '/cart']].map(([n, p]) => <a key={n} href={'#' + p} className="block hover:text-gold">{n}</a>)}</div>
    <div className="text-sm space-y-2"><h4 className="text-gold font-serif text-lg">Visit Us</h4><p>{ADDR}</p><p>{PHONE}</p><p>{MAIL}</p></div>
  </div><div className="border-t border-gold/20 text-center text-xs py-4">© 2026 Ananya Boutique • Demo website designed by KAINOVEX • No real payments</div></footer>
)

/* ---------- pages ---------- */
function Hero({ banners }) {
  const [i, setI] = useState(0)
  useEffect(() => { const t = setInterval(() => setI(x => (x + 1) % Math.max(banners.length, 1)), 5500); return () => clearInterval(t) }, [banners.length])
  const b = banners[i] || banners[0]
  if (!b) return null
  return (
    <section className="relative h-[78vh] min-h-[460px] overflow-hidden bg-maroon">
      {banners.map((x, k) => <div key={x.id} className={`absolute inset-0 transition-opacity duration-1000 ${k === i ? 'opacity-100' : 'opacity-0'}`}><Img src={x.img} alt={x.title} className="w-full h-full" /></div>)}
      <div className="absolute inset-0 bg-gradient-to-r from-[#3a0710]/90 via-[#3a0710]/55 to-transparent" />
      <div className="relative max-w-7xl mx-auto px-5 h-full flex items-center">
        <div key={i} className="max-w-xl text-cream animate-fade">
          <p className="text-gold tracking-[.35em] text-xs flex items-center gap-2"><Sparkles size={14} />NEW SEASON</p>
          <h1 className="font-serif text-4xl md:text-6xl mt-4 leading-tight">{b.title}</h1>
          <p className="mt-4 text-cream/85 md:text-lg">{b.sub}</p>
          <a href={'#' + b.link} className={btn + ' mt-8 !bg-gold !text-maroon hover:!bg-cream'}>{b.cta}<ArrowRight size={18} /></a>
        </div>
      </div>
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">{banners.map((x, k) => <button key={x.id} onClick={() => setI(k)} className={`h-1.5 rounded-full transition-all ${k === i ? 'w-8 bg-gold' : 'w-3 bg-cream/60'}`} />)}</div>
    </section>
  )
}
function Home({ products, cats, banners, add }) {
  const feat = products.filter(p => p.tag === 'f').slice(0, 4), news = products.slice(-4).reverse(), onam = products.filter(p => p.cat === 'Onam Collection').concat(products.filter(p => p.cat === 'Kasavu Sarees')).slice(0, 4)
  return (<>
    <Hero banners={banners} />
    <div className="bg-white border-b border-gold/20"><div className="max-w-7xl mx-auto px-5 py-5 grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm text-maroon">
      {[[Truck, 'Free delivery across Kerala'], [ShieldCheck, 'Authentic handloom guarantee'], [Heart, 'Made with love since 1998']].map(([I, t]) => <div key={t} className="flex items-center justify-center gap-3"><I className="text-gold" size={20} />{t}</div>)}</div></div>
    <Sec sub="Our Story" t="Welcome to Ananya Boutique">
      <p className="max-w-3xl mx-auto text-center text-neutral-600 leading-relaxed">For over two decades, Ananya Boutique has draped Kerala’s families in handwoven Kasavu, soft cotton and festive silks. Every piece is chosen for its craft, comfort and timeless grace. <a href="#/about" className="text-maroon underline">Read our story</a></p>
    </Sec>
    <Sec sub="Browse" t="Shop by Category" bg="bg-white">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">{cats.map(c => { const p = products.find(x => x.cat === c); return (
        <a key={c} href={'#/shop/' + encodeURIComponent(c)} className="group relative h-56 rounded-2xl overflow-hidden"><Img src={p?.img} alt={c} className="w-full h-full group-hover:scale-110 transition duration-700" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#3a0710]/90 to-transparent" /><p className="absolute bottom-4 left-4 right-4 font-serif text-xl text-cream">{c}</p></a>) })}</div>
    </Sec>
    <Sec sub="Handpicked" t="Featured Products"><Grid list={feat} add={add} /></Sec>
    <section className="bg-maroon text-cream py-16"><div className="max-w-7xl mx-auto px-5">
      <div className="text-center mb-10"><p className="text-gold tracking-[.3em] text-xs">ONAM COLLECTION</p><h2 className="font-serif text-3xl md:text-4xl mt-2">Celebrate Onam in Kasavu Gold</h2></div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 [&_.font-serif]:text-neutral-800">{onam.map(p => <Card key={p.id} p={p} add={add} />)}</div></div></section>
    <Sec sub="Just In" t="New Arrivals"><Grid list={news} add={add} /></Sec>
    <Sec sub="Special Offers" t="Festive Deals" bg="bg-white"><div className="grid md:grid-cols-3 gap-5">
      {[['Flat 15% OFF', 'On all Set Mundu this Onam', '/shop/Set Mundu'], ['Buy 2 Sarees', 'Get free blouse stitching', '/shop/Kerala Sarees'], ['Kids Festive Wear', 'Starting at ₹1,250', '/shop/Kids Traditional']].map(([a, b, l]) => (
        <a key={a} href={'#' + l} className="border-2 border-gold/50 rounded-2xl p-8 text-center hover:bg-cream hover:shadow-lg transition"><h3 className="font-serif text-2xl text-maroon">{a}</h3><p className="text-neutral-600 mt-2">{b}</p><span className="text-gold text-sm mt-4 inline-flex items-center gap-1">Shop now <ArrowRight size={14} /></span></a>))}</div></Sec>
    <Sec sub="Get in touch" t="Visit or Message Us"><div className="grid sm:grid-cols-3 gap-5 text-center">
      {[[Phone, PHONE], [Mail, MAIL], [MapPin, ADDR]].map(([I, t]) => <div key={t} className="bg-white rounded-2xl p-6 shadow-sm"><I className="mx-auto text-gold mb-3" /><p className="text-sm">{t}</p></div>)}</div>
      <div className="text-center mt-8"><a href="#/contact" className={btn}>Contact Us</a></div></Sec>
  </>)
}

function Shop({ products, cats, cat, add }) {
  const [q, setQ] = useState(''), [sort, setSort] = useState('new')
  let list = products.filter(p => (!cat || p.cat === cat) && p.name.toLowerCase().includes(q.toLowerCase()))
  if (sort === 'lo') list = [...list].sort((a, b) => a.price - b.price)
  if (sort === 'hi') list = [...list].sort((a, b) => b.price - a.price)
  if (sort === 'new') list = [...list].reverse()
  return (
    <div className="max-w-7xl mx-auto px-5 py-10">
      <h1 className="font-serif text-4xl text-maroon text-center">{cat || 'Our Collection'}</h1>
      <div className="flex flex-wrap gap-2 justify-center mt-6">{['All', ...cats].map(c => { const on = (c === 'All' && !cat) || c === cat; return <a key={c} href={'#/shop' + (c === 'All' ? '' : '/' + encodeURIComponent(c))} className={`px-4 py-1.5 rounded-full text-sm border transition ${on ? 'bg-maroon text-cream border-maroon' : 'border-gold/50 hover:bg-gold/20'}`}>{c}</a> })}</div>
      <div className="flex flex-col sm:flex-row gap-3 my-8">
        <div className="relative flex-1"><Search size={18} className="absolute left-3 top-3 text-gold" /><input className={inp + ' pl-10'} placeholder="Search sarees, mundu, kurtas…" value={q} onChange={e => setQ(e.target.value)} /></div>
        <select className={inp + ' sm:w-56'} value={sort} onChange={e => setSort(e.target.value)}><option value="new">Newest first</option><option value="lo">Price: Low to High</option><option value="hi">Price: High to Low</option></select></div>
      {list.length ? <Grid list={list} add={add} /> : <p className="text-center py-20 text-neutral-500">No products found.</p>}
    </div>
  )
}

function Product({ id, products, add }) {
  const p = products.find(x => x.id === +id)
  const [size, setSize] = useState(null), [color, setColor] = useState(null), [qty, setQty] = useState(1)
  useEffect(() => { setSize(null); setColor(null); setQty(1) }, [id])
  if (!p) return <p className="text-center py-32">Product not found. <a className="underline" href="#/shop">Back to shop</a></p>
  const s = size || p.sizes[0], c = color || p.colors[0], rel = products.filter(x => x.cat === p.cat && x.id !== p.id).concat(products.filter(x => x.cat !== p.cat)).slice(0, 4)
  return (
    <div className="max-w-7xl mx-auto px-5 py-10">
      <a href="#/shop" className="text-sm text-gold">← Back to shop</a>
      <div className="grid md:grid-cols-2 gap-10 mt-4">
        <div className="rounded-3xl overflow-hidden shadow-xl border-4 border-white"><Img src={p.img} alt={p.name} className="w-full h-[480px] md:h-[620px]" /></div>
        <div className="animate-fade">
          <p className="text-gold uppercase tracking-widest text-xs">{p.cat}</p>
          <h1 className="font-serif text-3xl md:text-4xl text-maroon mt-2">{p.name}</h1>
          <p className="mt-4 text-3xl text-maroon font-semibold">{inr(p.price)}{p.old > 0 && <s className="text-base text-neutral-400 ml-3 font-normal">{inr(p.old)}</s>}</p>
          <p className="mt-4 text-neutral-600 leading-relaxed">{p.desc}</p>
          <p className={`mt-4 text-sm font-medium ${p.stock ? (p.stock < 6 ? 'text-orange-600' : 'text-green-700') : 'text-red-600'}`}>{p.stock ? (p.stock < 6 ? `Only ${p.stock} left in stock` : 'In stock') : 'Out of stock'}</p>
          <h4 className="mt-6 mb-2 text-sm font-medium">Size</h4><div className="flex flex-wrap gap-2">{p.sizes.map(x => <button key={x} onClick={() => setSize(x)} className={`px-4 py-2 rounded-lg border text-sm ${s === x ? 'bg-maroon text-cream border-maroon' : 'border-gold/50'}`}>{x}</button>)}</div>
          <h4 className="mt-5 mb-2 text-sm font-medium">Colour</h4><div className="flex flex-wrap gap-2">{p.colors.map(x => <button key={x} onClick={() => setColor(x)} className={`px-4 py-2 rounded-lg border text-sm ${c === x ? 'bg-maroon text-cream border-maroon' : 'border-gold/50'}`}>{x}</button>)}</div>
          <div className="flex items-center gap-4 mt-8">
            <div className="flex items-center border border-gold/50 rounded-full bg-white"><button className="p-3" onClick={() => setQty(Math.max(1, qty - 1))}><Minus size={16} /></button><span className="w-8 text-center">{qty}</span><button className="p-3" onClick={() => setQty(Math.min(p.stock || 1, qty + 1))}><Plus size={16} /></button></div>
            <button disabled={!p.stock} className={btn + ' flex-1'} onClick={() => add(p, s, c, qty)}><ShoppingBag size={18} />Add to Cart</button></div>
        </div>
      </div>
      <h2 className="font-serif text-3xl text-maroon mt-20 mb-8 text-center">You May Also Love</h2><Grid list={rel} add={add} />
    </div>
  )
}

function Cart({ lines, setCart }) {
  const total = lines.reduce((a, l) => a + l.p.price * l.qty, 0)
  const chg = (l, d) => setCart(c => c.map(x => x === l.raw ? { ...x, qty: Math.max(1, Math.min(l.p.stock || 1, x.qty + d)) } : x))
  if (!lines.length) return <div className="text-center py-32"><ShoppingBag className="mx-auto text-gold" size={48} /><h1 className="font-serif text-3xl text-maroon mt-4">Your cart is empty</h1><a href="#/shop" className={btn + ' mt-6'}>Start Shopping</a></div>
  return (
    <div className="max-w-5xl mx-auto px-5 py-10"><h1 className="font-serif text-4xl text-maroon mb-8">Shopping Cart</h1>
      <div className="grid md:grid-cols-3 gap-8"><div className="md:col-span-2 space-y-4">{lines.map((l, i) => (
        <div key={i} className="bg-white rounded-2xl p-3 flex gap-4 shadow-sm"><Img src={l.p.img} alt={l.p.name} className="w-24 h-28 rounded-xl" />
          <div className="flex-1"><a href={'#/product/' + l.p.id} className="font-serif text-lg">{l.p.name}</a><p className="text-xs text-neutral-500">{l.size} • {l.color}</p><p className="text-maroon font-semibold mt-1">{inr(l.p.price)}</p>
            <div className="flex items-center gap-3 mt-2"><button onClick={() => chg(l, -1)} className="border border-gold/50 rounded-full p-1"><Minus size={14} /></button>{l.qty}<button onClick={() => chg(l, 1)} className="border border-gold/50 rounded-full p-1"><Plus size={14} /></button></div></div>
          <button onClick={() => setCart(c => c.filter(x => x !== l.raw))} className="text-neutral-400 hover:text-red-600 self-start p-1"><Trash2 size={18} /></button></div>))}</div>
        <div className="bg-white rounded-2xl p-6 shadow-sm h-fit"><h3 className="font-serif text-xl text-maroon">Order Total</h3>
          <div className="flex justify-between mt-4 text-sm"><span>Subtotal</span><span>{inr(total)}</span></div><div className="flex justify-between text-sm mt-2"><span>Delivery</span><span className="text-green-700">Free</span></div>
          <div className="flex justify-between font-semibold text-lg mt-4 pt-4 border-t border-gold/30"><span>Total</span><span className="text-maroon">{inr(total)}</span></div>
          <a href="#/checkout" className={btn + ' w-full mt-5'}>Proceed to Checkout</a><a href="#/shop" className="block text-center text-sm text-maroon underline mt-3">Continue Shopping</a></div></div></div>
  )
}

function Checkout({ lines, place }) {
  const [f, setF] = useState({ name: '', phone: '', email: '', addr: '' }), [done, setDone] = useState(null)
  const total = lines.reduce((a, l) => a + l.p.price * l.qty, 0), set = k => e => setF({ ...f, [k]: e.target.value })
  if (done) return <div className="text-center py-28 px-5"><div className="w-16 h-16 mx-auto rounded-full bg-gold/20 flex items-center justify-center"><Check className="text-maroon" size={34} /></div>
    <h1 className="font-serif text-4xl text-maroon mt-5">Thank you, {done.name}!</h1><p className="mt-3 text-neutral-600">Your demo order <b>{done.id}</b> has been placed (Cash on Delivery).</p><p className="text-xs text-neutral-400 mt-1">This is a demonstration — no real order or payment was made.</p>
    <div className="mt-8 flex gap-3 justify-center flex-wrap"><a href="#/shop" className={btn}>Continue Shopping</a><a href="#/admin/orders" className={btn + ' !bg-transparent !text-maroon border border-maroon'}>See it in Admin</a></div></div>
  if (!lines.length) return <div className="text-center py-32"><p>Your cart is empty.</p><a href="#/shop" className={btn + ' mt-5'}>Shop now</a></div>
  return (
    <div className="max-w-5xl mx-auto px-5 py-10"><h1 className="font-serif text-4xl text-maroon mb-8">Checkout</h1>
      <form onSubmit={e => { e.preventDefault(); setDone(place(f, lines, total)) }} className="grid md:grid-cols-5 gap-8">
        <div className="md:col-span-3 space-y-4 bg-white p-6 rounded-2xl shadow-sm">
          <input required className={inp} placeholder="Full name" value={f.name} onChange={set('name')} />
          <input required pattern="[0-9]{10}" title="10-digit mobile number" className={inp} placeholder="Phone number (10 digits)" value={f.phone} onChange={set('phone')} />
          <input required type="email" className={inp} placeholder="Email" value={f.email} onChange={set('email')} />
          <textarea required rows={3} className={inp} placeholder="Delivery address" value={f.addr} onChange={set('addr')} />
          <label className="flex items-center gap-3 border-2 border-gold rounded-xl p-4 bg-cream"><input type="radio" checked readOnly className="accent-[#6B0F1A]" /><span className="font-medium">Cash on Delivery</span></label></div>
        <div className="md:col-span-2 bg-white p-6 rounded-2xl shadow-sm h-fit"><h3 className="font-serif text-xl text-maroon mb-3">Order Summary</h3>
          {lines.map((l, i) => <div key={i} className="flex justify-between text-sm py-1.5"><span className="pr-2">{l.p.name} × {l.qty}</span><span>{inr(l.p.price * l.qty)}</span></div>)}
          <div className="flex justify-between font-semibold text-lg mt-3 pt-3 border-t border-gold/30"><span>Total</span><span className="text-maroon">{inr(total)}</span></div>
          <button className={btn + ' w-full mt-5'}>Place Demo Order</button></div></form></div>
  )
}

function About() {
  return (<div>
    <div className="bg-maroon text-cream text-center py-20 px-5"><p className="text-gold tracking-[.3em] text-xs">OUR STORY</p><h1 className="font-serif text-5xl mt-3">About Ananya Boutique</h1></div>
    <div className="max-w-6xl mx-auto px-5 py-16 grid md:grid-cols-2 gap-10 items-center">
      <Img src={u(1)} alt="Ananya" className="w-full h-96 rounded-3xl shadow-xl" />
      <div className="space-y-4 text-neutral-600 leading-relaxed"><h2 className="font-serif text-3xl text-maroon">Rooted in Kerala’s weaving heritage</h2>
        <p>Founded in 1998 in Kochi, Ananya Boutique began with a simple dream — to bring authentic Kerala handlooms to every home. From gold-bordered Kasavu to festive set mundu, each piece is sourced directly from weaving families.</p>
        <p>Today we dress brides, families and festival-goers across Kerala and beyond, with women’s, men’s and children’s traditional wear.</p></div></div>
    <div className="bg-white py-14"><div className="max-w-5xl mx-auto px-5 grid sm:grid-cols-3 gap-5 text-center">
      {[['Since 1998', 'Years of trust'], ['5,000+', 'Happy customers'], ['100%', 'Authentic handloom']].map(([a, b]) => <div key={a} className="border border-gold/40 rounded-2xl p-6"><p className="font-serif text-3xl text-maroon">{a}</p><p className="text-sm mt-1">{b}</p></div>)}</div>
      <div className="max-w-5xl mx-auto px-5 mt-8 text-sm text-center text-neutral-600"><p>{ADDR} • Open Mon–Sat, 10 AM – 8 PM • {PHONE}</p></div></div></div>)
}

function Contact() {
  const [sent, setSent] = useState(false)
  return (
    <div className="max-w-6xl mx-auto px-5 py-12"><h1 className="font-serif text-4xl text-maroon text-center">Contact Us</h1>
      <div className="grid md:grid-cols-2 gap-8 mt-10">
        <div className="space-y-4">{[[Phone, PHONE], [Mail, MAIL], [MapPin, ADDR]].map(([I, t]) => <div key={t} className="bg-white rounded-2xl p-5 flex gap-4 items-center shadow-sm"><I className="text-gold" /><span>{t}</span></div>)}
          <a href={WA} target="_blank" rel="noreferrer" className={btn + ' !bg-green-600 hover:!bg-green-700 !text-white w-full'}><MessageCircle size={18} />Chat on WhatsApp</a></div>
        <div className="bg-white p-6 rounded-2xl shadow-sm">{sent ? <div className="text-center py-16"><Check className="mx-auto text-gold" size={40} /><p className="font-serif text-2xl text-maroon mt-3">Message sent (demo)</p></div> :
          <form onSubmit={e => { e.preventDefault(); setSent(true) }} className="space-y-4"><input required className={inp} placeholder="Your name" /><input required type="email" className={inp} placeholder="Email" /><textarea required rows={5} className={inp} placeholder="How can we help?" /><button className={btn + ' w-full'}>Send Message</button></form>}</div></div></div>
  )
}

/* ---------- admin ---------- */
function Admin({ tab, products, setProducts, cats, setCats, orders, setOrders, banners, setBanners }) {
  const [edit, setEdit] = useState(null), [nc, setNc] = useState('')
  const T = [['dashboard', 'Dashboard', LayoutDashboard], ['products', 'Products', Package], ['categories', 'Categories', Tags], ['orders', 'Orders', ClipboardList], ['inventory', 'Inventory', Boxes], ['banners', 'Banners', ImIcon]]
  const rev = orders.filter(o => o.status !== 'Cancelled').reduce((a, o) => a + o.total, 0)
  const save = () => { const p = { ...edit, price: +edit.price, old: +edit.old || 0, stock: +edit.stock }
    if (p.id) setProducts(l => l.map(x => x.id === p.id ? p : x)); else setProducts(l => [...l, { ...p, id: Math.max(0, ...l.map(x => x.id)) + 1, ...defs(p.cat), img: p.img || u(0), tag: 'n' }]); setEdit(null) }
  const th = 'text-left p-3 text-xs uppercase tracking-wider text-gold'
  const F = (k, ph, t = 'text') => <input required={k === 'name' || k === 'price'} type={t} className={inp} placeholder={ph} value={edit[k] ?? ''} onChange={e => setEdit({ ...edit, [k]: e.target.value })} />
  return (
    <div className="min-h-screen bg-neutral-100 md:flex">
      <aside className="bg-maroon text-cream md:w-60 md:min-h-screen p-4 md:fixed md:inset-y-0">
        <a href="#/admin" className="font-serif text-2xl text-gold block mb-1">Ananya Admin</a><p className="text-[10px] text-cream/60 mb-4">DEMO • sample data in your browser</p>
        <nav className="flex md:flex-col gap-1 overflow-x-auto">{T.map(([k, n, I]) => <a key={k} href={'#/admin/' + k} className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm whitespace-nowrap ${tab === k ? 'bg-gold text-maroon' : 'hover:bg-white/10'}`}><I size={16} />{n}</a>)}</nav>
        <a href="#/" className="hidden md:block absolute bottom-4 left-4 text-sm text-gold">← Back to store</a></aside>
      <main className="flex-1 md:ml-60 p-5 md:p-8 overflow-x-auto">
        <a href="#/" className="md:hidden text-sm text-maroon">← Back to store</a>
        <h1 className="font-serif text-3xl text-maroon mb-6 capitalize">{tab}</h1>
        {tab === 'dashboard' && <div><div className="grid grid-cols-2 lg:grid-cols-4 gap-4">{[['Products', products.length], ['Orders', orders.length], ['Revenue', inr(rev)], ['Low stock', products.filter(p => p.stock < 6).length]].map(([a, b]) => <div key={a} className="bg-white rounded-2xl p-5 shadow-sm"><p className="text-xs text-neutral-500">{a}</p><p className="font-serif text-3xl text-maroon mt-1">{b}</p></div>)}</div>
          <h3 className="font-serif text-xl mt-8 mb-3">Recent orders</h3><div className="bg-white rounded-2xl divide-y shadow-sm">{orders.slice(0, 5).map(o => <div key={o.id} className="p-4 flex justify-between text-sm"><span>{o.id} • {o.name}</span><span>{inr(o.total)} • <b className="text-maroon">{o.status}</b></span></div>)}</div></div>}
        {tab === 'products' && <div><button className={btn + ' mb-4 !py-2'} onClick={() => setEdit({ name: '', cat: cats[0], price: '', old: '', stock: 10, img: '', desc: '' })}><Plus size={16} />Add Product</button>
          <div className="bg-white rounded-2xl shadow-sm overflow-x-auto"><table className="w-full text-sm min-w-[560px]"><thead className="bg-maroon"><tr><th className={th}>Product</th><th className={th}>Category</th><th className={th}>Price</th><th className={th}>Stock</th><th /></tr></thead><tbody>{products.map(p => <tr key={p.id} className="border-t"><td className="p-3 flex items-center gap-3"><Img src={p.img} alt={p.name} className="w-10 h-12 rounded" />{p.name}</td><td>{p.cat}</td><td>{inr(p.price)}</td><td>{p.stock}</td><td className="text-right pr-3 whitespace-nowrap"><button onClick={() => setEdit(p)} className="p-2 text-maroon"><Pencil size={16} /></button><button onClick={() => setProducts(l => l.filter(x => x.id !== p.id))} className="p-2 text-red-600"><Trash2 size={16} /></button></td></tr>)}</tbody></table></div></div>}
        {tab === 'categories' && <div className="max-w-md"><div className="flex gap-2 mb-4"><input className={inp} placeholder="New category" value={nc} onChange={e => setNc(e.target.value)} /><button className={btn + ' !py-2'} onClick={() => { if (nc.trim() && !cats.includes(nc.trim())) setCats([...cats, nc.trim()]); setNc('') }}>Add</button></div>
          <div className="bg-white rounded-2xl divide-y shadow-sm">{cats.map(c => <div key={c} className="p-3 flex justify-between items-center text-sm"><span>{c} <span className="text-neutral-400">({products.filter(p => p.cat === c).length})</span></span><button onClick={() => setCats(cats.filter(x => x !== c))} className="text-red-600"><Trash2 size={16} /></button></div>)}</div></div>}
        {tab === 'orders' && <div className="space-y-3">{orders.map(o => <div key={o.id} className="bg-white rounded-2xl p-4 shadow-sm flex flex-wrap gap-3 justify-between items-center"><div><p className="font-semibold">{o.id} <span className="text-xs text-neutral-400 font-normal">{o.date}</span></p><p className="text-sm">{o.name} • {o.phone}</p><p className="text-xs text-neutral-500">{o.items.map(i => `${i.name} ×${i.qty}`).join(', ')}</p></div><div className="text-right"><p className="font-semibold text-maroon">{inr(o.total)}</p><select value={o.status} onChange={e => setOrders(l => l.map(x => x.id === o.id ? { ...x, status: e.target.value } : x))} className="border border-gold/50 rounded-lg px-2 py-1 text-sm mt-1">{STATUS.map(s => <option key={s}>{s}</option>)}</select></div></div>)}</div>}
        {tab === 'inventory' && <div className="bg-white rounded-2xl divide-y shadow-sm max-w-2xl">{products.map(p => <div key={p.id} className="p-3 flex items-center justify-between gap-3 text-sm"><span className="flex-1">{p.name}</span>{p.stock < 6 && <span className="text-xs text-orange-600">Low</span>}<input type="number" min="0" className="w-20 border border-gold/50 rounded-lg px-2 py-1" value={p.stock} onChange={e => setProducts(l => l.map(x => x.id === p.id ? { ...x, stock: Math.max(0, +e.target.value) } : x))} /></div>)}</div>}
        {tab === 'banners' && <div className="grid md:grid-cols-2 gap-5">{banners.map(b => <div key={b.id} className="bg-white rounded-2xl overflow-hidden shadow-sm"><Img src={b.img} alt={b.title} className="w-full h-36" /><div className="p-4 space-y-2">
          {['title', 'sub', 'img'].map(k => <input key={k} className={inp} value={b[k]} placeholder={k} onChange={e => setBanners(l => l.map(x => x.id === b.id ? { ...x, [k]: e.target.value } : x))} />)}</div></div>)}</div>}
      </main>
      {edit && <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"><div className="bg-white rounded-2xl p-6 w-full max-w-md space-y-3 max-h-[90vh] overflow-auto">
        <h3 className="font-serif text-2xl text-maroon">{edit.id ? 'Edit' : 'Add'} Product</h3>{F('name', 'Product name')}
        <select className={inp} value={edit.cat} onChange={e => setEdit({ ...edit, cat: e.target.value })}>{cats.map(c => <option key={c}>{c}</option>)}</select>
        <div className="grid grid-cols-3 gap-2">{F('price', 'Price ₹', 'number')}{F('old', 'Old ₹', 'number')}{F('stock', 'Stock', 'number')}</div>{F('img', 'Image URL (optional)')}
        <textarea className={inp} rows={3} placeholder="Description" value={edit.desc} onChange={e => setEdit({ ...edit, desc: e.target.value })} />
        <div className="flex gap-2"><button className={btn + ' flex-1'} onClick={() => edit.name && edit.price && save()}>Save</button><button className={btn + ' !bg-neutral-200 !text-neutral-700'} onClick={() => setEdit(null)}>Cancel</button></div></div></div>}
    </div>
  )
}

/* ---------- app ---------- */
export default function App() {
  const h = useHash()
  const [products, setProducts] = useLS('ab_products', SEED), [cats, setCats] = useLS('ab_cats', CATS), [orders, setOrders] = useLS('ab_orders', ORD), [banners, setBanners] = useLS('ab_banners', BAN), [cart, setCart] = useLS('ab_cart', [])
  const [toast, setToast] = useState('')
  const add = (p, size, color, qty = 1) => {
    setCart(c => c.some(x => x.pid === p.id && x.size === size && x.color === color) ? c.map(x => x.pid === p.id && x.size === size && x.color === color ? { ...x, qty: x.qty + qty } : x) : [...c, { pid: p.id, size, color, qty }])
    setToast(p.name + ' added to cart'); setTimeout(() => setToast(''), 1800)
  }
  const lines = cart.map(x => ({ ...x, raw: x, p: products.find(p => p.id === x.pid) })).filter(l => l.p)
  const place = (f, ls, total) => {
    const o = { id: 'AB' + (1001 + orders.length), ...f, items: ls.map(l => ({ name: l.p.name, qty: l.qty, price: l.p.price })), total, status: 'Pending', date: new Date().toISOString().slice(0, 10) }
    setOrders(l => [o, ...l]); setProducts(l => l.map(p => { const x = ls.find(y => y.pid === p.id); return x ? { ...p, stock: Math.max(0, p.stock - x.qty) } : p })); setCart([]); return o
  }
  const [, a, b] = h.split('/'), dec = b ? decodeURIComponent(b) : ''
  if (a === 'admin') return <Admin tab={b || 'dashboard'} {...{ products, setProducts, cats, setCats, orders, setOrders, banners, setBanners }} />
  return (
    <div className="min-h-screen flex flex-col">
      <Header count={cart.reduce((s, x) => s + x.qty, 0)} />
      <main className="flex-1">
        {!a && <Home {...{ products, cats, banners, add }} />}
        {a === 'shop' && <Shop {...{ products, cats, add }} cat={dec} />}
        {a === 'product' && <Product id={b} {...{ products, add }} />}
        {a === 'cart' && <Cart lines={lines} setCart={setCart} />}
        {a === 'checkout' && <Checkout lines={lines} place={place} />}
        {a === 'about' && <About />}
        {a === 'contact' && <Contact />}
      </main>
      <Footer />
      <div className={`fixed bottom-6 left-1/2 -translate-x-1/2 bg-maroon text-gold px-5 py-3 rounded-full shadow-xl text-sm transition-all duration-300 z-50 ${toast ? 'opacity-100' : 'opacity-0 translate-y-4 pointer-events-none'}`}>{toast}</div>
    </div>
  )
}
