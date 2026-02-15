import React from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../state/auth'

export default function ProtectedRoute({ children, allowedRoles }){
  const { user } = useAuth()
  
  if(user.role === 'guest'){
    return <Navigate to="/login" replace />
  }
  
  if(allowedRoles && !allowedRoles.includes(user.role)){
    return (
      <div className="card">
        <h2>Hauruhusiwi</h2>
        <p>Huna ruhusa ya kuona ukurasa huu.</p>
      </div>
    )
  }
  
  return children
}