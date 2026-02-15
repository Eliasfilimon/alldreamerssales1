import React, { useMemo } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../state/auth'
import { useTheme } from '../state/theme'
import { useI18n } from '../state/i18n'

export default function Header(){
  const { user, loginAs, logout } = useAuth()
  const { theme, toggle } = useTheme()
  const { lang, setLang, t } = useI18n()
  const navigate = useNavigate()
  const location = useLocation()

  const categories = useMemo(() => [
    { key: 'all', label: t('header.categories.all') },
    { key: 'smartphones', label: t('header.categories.smartphones') },
    { key: 'computers', label: t('header.categories.computers') },
    { key: 'electronics', label: t('header.categories.electronics') },
    { key: 'power-tools', label: t('header.categories.power-tools') },
  ], [t, lang])

  const currentParams = new URLSearchParams(location.search)
  const currentCat = currentParams.get('cat') || 'all'

  function setCategory(cat){
    const params = new URLSearchParams(location.search)
    if(cat === 'all') params.delete('cat')
    else params.set('cat', cat)
    navigate({ pathname: '/', search: params.toString() })
  }
  
  const getDashboardLink = () => {
    switch(user.role){
      case 'customer': return '/customer'
      case 'seller': return '/seller'
      case 'admin': return '/admin'
      default: return '/login'
    }
  }
  
  return (
    <header>
      <div className="container header-row">
        <div className="brand">
          <Link to="/" style={{color:'white',textDecoration:'none'}}>
            ⚡ Alldreamers Sales
          </Link>
        </div>
        <nav className="nav">
          <Link to="/" style={{color:'white',textDecoration:'none'}}>{t('nav.home')}</Link>
          <Link to="/cart" style={{color:'white',textDecoration:'none'}}>{t('nav.cart')}</Link>
          <button className="button ghost" onClick={toggle} aria-label="Toggle theme" title="Badili Mandhari">
            {theme === 'dark' ? '🌙' : '☀️'}
          </button>
          
          {user.role !== 'guest' && (
            <Link to={getDashboardLink()} style={{color:'white',textDecoration:'none'}}>
              {user.role === 'customer' ? 'Dashboard' : 
               user.role === 'seller' ? 'Muuzaji' : 'Msimamizi'}
            </Link>
          )}
          
          <div style={{display:'flex',alignItems:'center',gap:8}}>
            {/* Language selector */}
            <select value={lang} onChange={e => setLang(e.target.value)} style={{padding:6,borderRadius:6, fontSize: 12}} aria-label="Language">
              <option value="sw">Swahili</option>
              <option value="en">English</option>
            </select>
            
            <div style={{fontSize:12, color: '#ddd'}}>
              {user.name}
              {user.status === 'pending_seller' && ' (⏳ Subiri)'}
            </div>
            
            {user.role !== 'guest' ? (
              <button className="button" onClick={logout} style={{fontSize: 12}}>
                {t('header.logout')}
              </button>
            ) : (
              <div style={{display: 'flex', gap: 4}}>
                <Link to="/login">
                  <button className="button" style={{fontSize: 12}}>{t('header.login')}</button>
                </Link>
                <Link to="/register">
                  <button className="button" style={{fontSize: 12, background: 'transparent', border: '1px solid white'}}>
                    {t('header.register')}
                  </button>
                </Link>
              </div>
            )}
          </div>
        </nav>
      </div>
      {/* Category chips bar for quick browsing */}
      <div style={{marginTop:8}}>
        <div className="container" style={{display:'flex',gap:8,flexWrap:'wrap'}}>
          {categories.map(c => (
            <button
              key={c.key}
              onClick={() => setCategory(c.key)}
              className={`button ${currentCat === c.key ? '' : 'outline'}`}
              style={{fontSize:12,padding:'6px 10px'}}
            >{c.label}</button>
          ))}
        </div>
      </div>
    </header>
  )
}
