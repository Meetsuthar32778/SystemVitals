import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabaseClient'

function SignupPage() {
    const navigate = useNavigate()
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const [checkEmail, setCheckEmail] = useState(false)

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault()
        setError(null)
        setLoading(true)

        const { data, error: signUpError } = await supabase.auth.signUp({
            email,
            password,
        })

        setLoading(false)

        if (signUpError) {
            setError(signUpError.message)
            return
        }

        // Email confirmation is enabled — session will be null until confirmed
        if (data.user && !data.session) {
            setCheckEmail(true)
            return
        }

        // Fallback: if confirmation were ever disabled, session exists immediately
        navigate('/account')
    }

    if (checkEmail) {
        return (
            <section className="auth-page">
                <div className="auth-card">
                    <h2>Check your email</h2>
                    <p>
                        We've sent a confirmation link to <strong>{email}</strong>.
                        Click it to activate your account, then log in.
                    </p>
                    <Link to="/login" className="btn btn-primary">Go to Login</Link>
                </div>
            </section>
        )
    }

    return (
        <section className="auth-page">
            <form className="auth-card" onSubmit={handleSubmit}>
                <h2>Create your account</h2>
                <p className="auth-subtitle">Start scanning your PC for free</p>

                {error && <div className="auth-error">{error}</div>}

                <label htmlFor="email">Email</label>
                <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    autoComplete="email"
                />

                <label htmlFor="password">Password</label>
                <input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    minLength={6}
                    autoComplete="new-password"
                />

                <button type="submit" className="btn btn-primary btn-lg" disabled={loading}>
                    {loading ? 'Creating account...' : 'Sign Up'}
                </button>

                <p className="auth-footer">
                    Already have an account? <Link to="/login">Log in</Link>
                </p>
            </form>
        </section>
    )
}

export default SignupPage