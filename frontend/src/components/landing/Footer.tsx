import { useReveal } from "../../hooks/useReveal"
function Footer() {
    const ref = useReveal();
    return (
        <footer className="footer reveal" ref={ref}>
            <div className="footer-grid">
                <div className="footer-brand">
                    <h3>SystemVitals</h3>
                    <p>Auto-detect your PC hardware and get smart, compatible upgrade recommendations.</p>
                </div>
                <div className="footer-col">
                    <h4>Product</h4>
                    <ul>
                        <li><a href="#features">Features</a></li>
                        <li><a href="#pricing">Pricing</a></li>
                        <li><a href="#faq">FAQ</a></li>
                    </ul>
                </div>
                <div className="footer-col">
                    <h4>Company</h4>
                    <ul>
                        <li><a href="/about">About</a></li>
                        <li><a href="/contact">Contact</a></li>
                        <li><a href="/blog">Blog</a></li>
                    </ul>
                </div>
                <div className="footer-col">
                    <h4>Legal</h4>
                    <ul>
                        <li><a href="/privacy">Privacy Policy</a></li>
                        <li><a href="/terms">Terms of Service</a></li>
                    </ul>
                </div>
            </div>
            <div className="footer-bottom">
                © {new Date().getFullYear()} SystemVitals. All rights reserved.
            </div>
        </footer>
    )
}

export default Footer
