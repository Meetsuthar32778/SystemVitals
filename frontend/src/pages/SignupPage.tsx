import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabaseClient'
import AuthShell from '../components/Auth/AuthShell'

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

        const { data, error: signUpError } = await supabase.auth.signUp({ email, password })

        setLoading(false)

        if (signUpError) {
            setError(signUpError.message)
            return
        }

        if (data.user && !data.session) {
            setCheckEmail(true)
            return
        }

        navigate('/account')
    }

    if (checkEmail) {
        return (
            <AuthShell
                title="Check your email"
                subtitle={`We sent a confirmation link to ${email}`}
                footer={<Link to="/login">Go to login</Link>}
            >
                <p className="auth-hint">Click the link to activate your account, then log in.</p>
            </AuthShell>
        )
    }

    return (
        <AuthShell
            title="Create your account"
            subtitle="Start scanning your PC for free"
            footer={<>Already have an account? <Link to="/login">Log in</Link></>}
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
                        minLength={6}
                        autoComplete="new-password"
                    />
                </div>

                <button type="submit" className="auth-submit" disabled={loading}>
                    {loading ? 'Creating account…' : 'Sign up'}
                </button>
            </form>
        </AuthShell>
    )
}

export default SignupPage