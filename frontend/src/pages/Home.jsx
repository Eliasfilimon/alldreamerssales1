import React, { useEffect, useMemo, useState } from 'react'
import { useAuth } from '../state/auth'
import { Link } from 'react-router-dom'

import { useLocation, useNavigate } from 'react-router-dom'
import { fetchProducts } from '../services/api'
import { useCart } from '../state/cart'
import { formatTZS } from '../utils/format'
import { useI18n } from '../state/i18n'
import ProductCard from '../components/ProductCard'
import Toast from '../components/Toast'

export default function Home(){
  const { user } = useAuth()
  const [products, setProducts] = useState([])
  const [q, setQ] = useState('')
  const location = useLocation()
  const navigate = useNavigate()
  const urlParams = new URLSearchParams(location.search)
  const initialCat = urlParams.get('cat') || 'all'
  const [category, setCategory] = useState(initialCat)
  const [brand, setBrand] = useState('all')
  const [sort, setSort] = useState('relevance')
  const { dispatch } = useCart()
  const { t } = useI18n()
  const [toast, setToast] = useState('')

  useEffect(() => { fetchProducts().then(setProducts) }, [])

  useEffect(() => {
    const params = new URLSearchParams(location.search)
    if(category === 'all') params.delete('cat')
    else params.set('cat', category)
    if(params.toString() !== urlParams.toString()){
      navigate({ pathname: '/', search: params.toString() }, { replace: true })
    }
  }, [category])

  const categories = useMemo(() => {
    const set = new Set(['all'])
    products.forEach(p => p.category && set.add(p.category))
    return Array.from(set)
  }, [products])

  const brands = useMemo(() => {
    const set = new Set(['all'])
    products.forEach(p => p.brand && set.add(p.brand))
    return Array.from(set)
  }, [products])

  const filtered = useMemo(() => {
    const list = products.filter(p => {
      const matchesQ = q.trim().length === 0 ||
        p.title.toLowerCase().includes(q.toLowerCase()) ||
        p.description.toLowerCase().includes(q.toLowerCase())
      const matchesCat = category === 'all' || p.category === category
      const matchesBrand = brand === 'all' || p.brand === brand
      return matchesQ && matchesCat && matchesBrand
    })
    if(sort === 'price_asc') return [...list].sort((a,b) => a.price - b.price)
    if(sort === 'price_desc') return [...list].sort((a,b) => b.price - a.price)
    if(sort === 'in_stock') return [...list].sort((a,b) => Number(b.stock > 0) - Number(a.stock > 0))
    return list
  }, [products, q, category, brand])

  return (
    <div>
      <section style={{
        background: 'linear-gradient(135deg, var(--accent) 0%, var(--accent-2) 100%)',
        color: 'white',
        borderRadius: 'var(--radius)',
        padding: '2.5rem 2rem 2rem 2rem',
        marginBottom: 32,
        boxShadow: 'var(--shadow-lg)',
        textAlign: 'left',
        position: 'relative',
        overflow: 'hidden',
        minHeight: 180,
        display: 'flex',
        alignItems: 'center',
        gap: 32
      }}>
        <div style={{flex: 2}}>
          <h1 style={{fontSize: '2.5rem', fontWeight: 800, margin: 0, letterSpacing: '-1px'}}>Pata Bidhaa Bora kwa Bei Nafuu</h1>
          <p style={{fontSize: '1.2rem', opacity: 0.95, margin: '16px 0 24px 0', fontWeight: 500}}>
            Soko la mtandaoni linaloaminika Tanzania. Nunua na uza bidhaa mbalimbali kwa urahisi na usalama. 
            {user.role === 'customer' && ' Karibu tena, Mteja!'}
            {user.role === 'seller' && ' Karibu Muuzaji!'}
            {user.role === 'admin' && ' Karibu Msimamizi!'}
          </p>
          {user.role !== 'guest' && (
            <Link to={user.role==='customer'?'/customer':user.role==='seller'?'/seller':'/admin'}>
              <button className="button" style={{fontSize:16}}>Nenda kwenye Dashboard</button>
            </Link>
          )}
        </div>
        <div style={{flex: 1, minWidth: 180, display: 'flex', justifyContent: 'center'}}>
          <img src="/assets/market-hero.png" alt="Soko la mtandaoni" style={{maxWidth: 200, borderRadius: 16, boxShadow: 'var(--shadow)'}} />
        </div>
      </section>

      <div style={{display:'flex',justifyContent:'space-between',gap:16,marginBottom:24}}>
        <div style={{background:'#f3f4f6',padding:'1rem 1.5rem',borderRadius:12,flex:1,textAlign:'center',fontWeight:600}}>
          <span role="img" aria-label="shipping">🚚</span> Usafirishaji nchi nzima
        </div>
        <div style={{background:'#f3f4f6',padding:'1rem 1.5rem',borderRadius:12,flex:1,textAlign:'center',fontWeight:600}}>
          <span role="img" aria-label="secure">🔒</span> Malipo salama
        </div>
        <div style={{background:'#f3f4f6',padding:'1rem 1.5rem',borderRadius:12,flex:1,textAlign:'center',fontWeight:600}}>
          <span role="img" aria-label="support">📞</span> Huduma kwa wateja 24/7
        </div>
      </div>

      <section style={{marginBottom:32}}>
        <h2 style={{fontWeight:700,marginBottom:12}}>Chagua Kategoria</h2>
        <div style={{display:'flex',gap:16,flexWrap:'wrap'}}>
          <div style={{background:'#fff',border:'1px solid #e5e7eb',borderRadius:10,padding:'1rem 2rem',minWidth:120,textAlign:'center',fontWeight:500}}>Vifaa vya Elektroniki</div>
          <div style={{background:'#fff',border:'1px solid #e5e7eb',borderRadius:10,padding:'1rem 2rem',minWidth:120,textAlign:'center',fontWeight:500}}>Nguo & Mitindo</div>
          <div style={{background:'#fff',border:'1px solid #e5e7eb',borderRadius:10,padding:'1rem 2rem',minWidth:120,textAlign:'center',fontWeight:500}}>Vyakula & Vinywaji</div>
          <div style={{background:'#fff',border:'1px solid #e5e7eb',borderRadius:10,padding:'1rem 2rem',minWidth:120,textAlign:'center',fontWeight:500}}>Nyumbani & Bustani</div>
          <div style={{background:'#fff',border:'1px solid #e5e7eb',borderRadius:10,padding:'1rem 2rem',minWidth:120,textAlign:'center',fontWeight:500}}>Afya & Urembo</div>
        </div>
      </section>

      <section style={{marginBottom:32}}>
        <h2 style={{fontWeight:700,marginBottom:12}}>Bidhaa Maarufu</h2>
        <div className="grid">
          {filtered.slice(0,8).map(p => (
            <ProductCard 
              key={p.id} 
              product={p} 
              onAdd={(product) => {
                dispatch({ type:'add', item: product })
                setToast('Imeongezwa kwenye kapu!')
                setTimeout(() => setToast(''), 1200)
              }} 
            />
          ))}
          <Toast text={toast} />
        </div>
      </section>

      <section style={{marginBottom:32}}>
        <h2 style={{fontWeight:700,marginBottom:12}}>Tafuta Bidhaa</h2>
        <div className="card" style={{marginBottom: 16}}>
          <div style={{display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: 8}}>
            <input 
              value={q}
              onChange={e => setQ(e.target.value)}
              placeholder="Tafuta jina la bidhaa..."
              style={{padding: 8, borderRadius: 6, border: '1px solid #ddd'}}
            />
            <select value={category} onChange={e => setCategory(e.target.value)} style={{padding: 8, borderRadius: 6}}>
              {categories.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
            <select value={brand} onChange={e => setBrand(e.target.value)} style={{padding: 8, borderRadius: 6}}>
              {brands.map(b => <option key={b} value={b}>{b}</option>)}
            </select>
            <select value={sort} onChange={e => setSort(e.target.value)} style={{padding: 8, borderRadius: 6}}>
              <option value="relevance">Umuhimu</option>
              <option value="price_asc">Bei: Chini Juu</option>
              <option value="price_desc">Bei: Juu Chini</option>
              <option value="in_stock">Zilizo Stoo</option>
            </select>
          </div>
        </div>
      </section>
    </div>
  )
}
