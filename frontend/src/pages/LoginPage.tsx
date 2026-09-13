import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabaseClient'
import AuthShell from '../components/Auth/AuthShell'

function LoginPage() {
    const navigate = useNavigate()
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault()
        setError(null)
        setLoading(true)

        const { error: signInError } = await supabase.auth.signInWithPassword({ email, password })

        setLoading(false)

        if (signInError) {
            setError(signInError.message)
            return
        }

        navigate('/account')
    }

    return (
        <AuthShell
            title="Welcome back"
            subtitle="Log in to check on your PC"
            footer={<>Don't have an account? <Link to="/signup">Sign up</Link></>}
        >
            <form className="auth-form" onSubmit={handleSubmit}>
                {error && <div className="auth-error">{error}</div>}

                <div className="auth-field">
                    <label htmlFor="email">Email</label>
                    <input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        autoComplete="email"
                        autoFocus
                    />
                </div>

                <div className="auth-field">
                    <label htmlFor="password">Password</label>
                    <input 
                        id="password"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        autoComplete="current-password"
                        
                    />
                </div>

                <button type="submit" className="auth-submit" disabled={loading}>
                    {loading ? 'Logging in…' : 'Log in'}
                </button>
            </form>
        </AuthShell>
    )
}

export default LoginPage