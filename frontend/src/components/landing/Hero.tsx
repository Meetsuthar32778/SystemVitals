import { useReveal } from '../../hooks/useReveal'

function Hero() {
    const ref = useReveal();
    return (
        <section className="hero reveal" ref={ref}>


            {/* Text Content */}
            <div className="hero-content">
                <h1>Know Your PC.<br />Upgrade Smarter.</h1>
                <p>
                    Auto-detect your hardware, check compatibility, and get
                    personalized upgrade recommendations — in seconds.
                </p>
                <div className="hero-actions">
                    <a href="/register" className="btn btn-primary btn-lg">
                        Scan Your PC Free
                    </a>
                    <a href="#how-it-works" className="btn btn-secondary btn-lg">
                        See How It Works ↓
                    </a>
                </div>
            </div>
        </section>
    )
}

export default Hero
