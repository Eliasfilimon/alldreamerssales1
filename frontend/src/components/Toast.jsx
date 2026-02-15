import React from 'react'

export default function Toast({ text }){
  if(!text) return null
  return (
    <div style={{
      position:'fixed',
      bottom:16,
      right:16,
      background:'var(--card)',
      border:'1px solid var(--border)',
      padding:'10px 14px',
      borderRadius:10,
      boxShadow:'var(--shadow)'
    }}>
      {text}
    </div>
  )
}
