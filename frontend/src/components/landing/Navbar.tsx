import { useTheme } from "../../hooks/useTheme";

function Navbar() {
    const { theme, toggleTheme } = useTheme();

    return (
        <nav className="navbar">
            <div className="navbar-container">
                <a href="/" className="navbar-logo">SystemVitals</a>
                <div className="navbar-links">
                    <a href="#how-it-works">How it works</a>
                    <a href="#features">Features</a>
                    <a href="#pricing">Pricing</a>
                    <a href="#faqs">FAQs</a>
                </div>
                <div className="navbar-actions">
                    <button className="theme-toggle" onClick={toggleTheme}>{theme === 'dark' ? '☀️' : '🌙'}</button>
                    <a href="/login" className="btn btn-secondary">Log In</a>
                    <a href="/signup" className="btn btn-primary">Get Started</a>

                </div>

            </div>
        </nav>
    )
}

export default Navbar;