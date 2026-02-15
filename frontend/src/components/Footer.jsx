import React from 'react'

export default function Footer(){
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-brand">
          <div className="brand" style={{color:'#f8fafc', fontSize:'24px', fontWeight:'800', marginBottom:'8px'}}>
            Alldreamers
          </div>
          <p className="description">
            Duka la kidijitali la Tanzania - Tunatoa bidhaa bora kwa bei nafuu
          </p>
        </div>

        <div className="links">
          <a href="#">Kuhusu Sisi</a>
          <a href="#">Wasiliana Nasi</a>
          <a href="#">Sera ya Faragha</a>
          <a href="#">Masharti ya Matumizi</a>
          <a href="#">Msaada</a>
        </div>

        <div style={{
          marginTop:'20px',
          paddingTop:'20px',
          borderTop:'1px solid var(--border)',
          textAlign:'center',
          color:'var(--muted)'
        }}>
          © {new Date().getFullYear()} Alldreamers Sales — Tanzania. Haki zote zimehifadhiwa.
        </div>
      </div>
    </footer>
  )
}
