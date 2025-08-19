import React from 'react'
import { Navigate } from 'react-router-dom'

const ProtectedRoute = () => {
    const isAuthenticated = false
    return !isAuthenticated && <Navigate to='/'/>

  return (
    <div>ProtectedRoute</div>
  )
}

export default ProtectedRoute