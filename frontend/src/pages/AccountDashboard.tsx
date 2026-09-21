import { useEffect, useState } from 'react'
import { useAuth } from '../hooks/useAuth'
import DashNavbar from '../components/Dashbord/Dash_navbar'
import "../styles/Dashbord.css"
const API_BASE = import.meta.env.VITE_API_BASE_URL

interface AccountInfo {
    id: string
    email: string
    displayName: string | null
    plan: string
}

interface Scan {
    id: string
    status: string
    jobId: string
    createdAt: string
    completedAt: string | null
}

function AccountDashboard() {
    const { session, signOut } = useAuth()
    const [account, setAccount] = useState<AccountInfo | null>(null)
    const [scans, setScans] = useState<Scan[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        if (!session) return

        const token = session.access_token
        const headers = { Authorization: `Bearer ${token}` }

        async function loadAccountData() {
            try {
                const [meRes, scansRes] = await Promise.all([
                    fetch(`${API_BASE}/account/me`, { headers }),
                    fetch(`${API_BASE}/account/scans`, { headers }),
                ])

                if (!meRes.ok || !scansRes.ok) {
                    throw new Error('Failed to load account data')
                }

                setAccount(await meRes.json())
                setScans(await scansRes.json())
            } catch {
                setError('Could not load your account. Please try refreshing.')
            } finally {
                setLoading(false)
            }
        }

        loadAccountData()
    }, [session])

    if (loading) return <div className="dashboard-loading">Loading your dashboard...</div>
    if (error) return <div className="dashboard-error">{error}</div>
    if (!account) return null

    return (
        <section className="account-dashboard">
            <DashNavbar />
            <div className="dashboard-content">
                <div className="dashboard-header">
                    <h1>Welcome{account.displayName ? `, ${account.displayName}` : ''}</h1>
                    <button className="btn btn-secondary" onClick={signOut}>Log out</button>
                </div>

                <div className="dashboard-card">
                    <h3>Account</h3>
                    <p><strong>Email:</strong> {account.email}</p>
                    <p><strong>Plan:</strong> {account.plan}</p>
                </div>

                <div className="dashboard-card">
                    <h3>Scan History</h3>
                    {scans.length === 0 ? (
                        <p>No scans yet. Run your first scan to see results here.</p>
                    ) : (
                        <ul className="scan-list">
                            {scans.map((scan) => (
                                <li key={scan.id}>
                                    <span>{new Date(scan.createdAt).toLocaleDateString()}</span>
                                    <span className={`scan-status scan-status--${scan.status}`}>{scan.status}</span>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            </div>
        </section>
    )
}

export default AccountDashboard