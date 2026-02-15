import React from 'react'

export default function RatingStars({ value = 0, count = 0 }){
  const full = Math.floor(value)
  const half = value - full >= 0.5
  const stars = Array.from({ length: 5 }, (_, i) => {
    if(i < full) return '★'
    if(i === full && half) return '☆'
    return '☆'
  })
  return (
    <div style={{display:'flex',alignItems:'center',gap:8}}>
      <div style={{color:'#f5a623',letterSpacing:2}} aria-label={`Rating ${value} out of 5`}>
        {stars.join(' ')}
      </div>
      <div className="small-muted">({count})</div>
    </div>
  )
}
