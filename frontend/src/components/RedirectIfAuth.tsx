import { type ReactNode } from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

function RedirectIfAuth({ children }: { children: ReactNode }) {
    const { session, loading } = useAuth()

    if (loading) {
        return <div className="auth-loading">Loading...</div>
    }

    if (session) {
        return <Navigate to="/account" replace />
    }

    return <>{children}</>
}

export default RedirectIfAuth