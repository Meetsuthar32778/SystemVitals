import { type ReactNode, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import '../../styles/Auth.css'

function AuthShell({ title, subtitle, children, footer }: {
    title: string
    subtitle: string
    children: ReactNode
    footer: ReactNode
}) {
    const navigate = useNavigate()

    useEffect(() => {
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') navigate('/')
        }
        document.addEventListener('keydown', onKeyDown)
        document.body.style.overflow = 'hidden'
        return () => {
            document.removeEventListener('keydown', onKeyDown)
            document.body.style.overflow = ''
        }
    }, [navigate])

    return (
        <div
            className="auth-scrim"
            onClick={(e) => {
                if (e.target === e.currentTarget) navigate('/')
            }}
        >
            <div className="auth-card">
                <button className="auth-close" onClick={() => navigate('/')} aria-label="Close">×</button>
                <div className="auth-badge">
                    <img src="../logo.svg" alt="" />
                </div>
                <h1 className="auth-title">{title}</h1>
                <p className="auth-subtitle">{subtitle}</p>
                {children}
                <div className="auth-footer">{footer}</div>
            </div>
        </div>
    )
}

export default AuthShell