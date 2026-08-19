import { useTheme } from "../../hooks/useTheme";
import { useActiveSection } from "../../hooks/useActiveSection";

function Navbar() {
    const { theme, toggleTheme } = useTheme();
    const activeSection = useActiveSection();

    return (
        <nav className="navbar">
            <div className="navbar-container">
                <div className="navbar-container-child">
                    <a href="/" className="navbar-logo">SystemVitals</a>
                </div>
                <div className="navbar-links navbar-container-child">
                    <a href="#how-it-works" className={activeSection === 'how-it-works' ? 'active' : ''}>How it works</a>
                    <a href="#features" className={activeSection === 'features' ? 'active' : ''}>Features</a>
                    <a href="#pricing" className={activeSection === 'pricing' ? 'active' : ''}>Pricing</a>
                    <a href="#faq" className={activeSection === 'faq' ? 'active' : ''}>FAQs</a>
                </div>
                <div className="navbar-actions navbar-container-child">
                    <button className="theme-toggle" onClick={toggleTheme}>{theme === 'dark' ? '☀️' : '🌙'}</button>
                    <a href="/login" className="btn btn-secondary">Log In</a>
                    <a href="/signup" className="btn btn-primary">Get Started</a>

                </div>

            </div>
        </nav>
    )
}

export default Navbar;