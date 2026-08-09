import { useReveal } from "../../hooks/useReveal"
function Pricing() {
    const ref = useReveal();
    const tiers = [
        {
            name: "Free", subtitle: "For individuals",
            price: "₹0", period: "/mo",
            features: ["3 scans per month", "Build wizard", "Basic recommendations", "Upgrade suggestions"],
            cta: "Get Started", ctaClass: "btn btn-secondary", featured: false,
        },
        {
            name: "Shop Pro", subtitle: "For PC shops",
            price: "₹999", period: "/mo",
            features: ["Unlimited scans", "Inventory management", "Quick quoting tool", "Customer profiles", "Priority support"],
            cta: "Start Free Trial", ctaClass: "btn btn-primary", featured: true,
        },
        {
            name: "Enterprise", subtitle: "For IT teams",
            price: "Custom", period: "",
            features: ["Fleet management", "Batch scanning", "Exportable reports", "SSO & team roles", "API access"],
            cta: "Contact Sales", ctaClass: "btn btn-secondary", featured: false,
        },
    ]

    return (
        <section className="pricing reveal" id="pricing" ref={ref}>
            <h2 className="section-title">Choose Your Plan</h2>
            <p className="section-subtitle">Start free, upgrade when your needs grow</p>
            <div className="pricing-grid">
                {tiers.map(t => (
                    <div className={`pricing-card ${t.featured ? 'featured' : ''}`} key={t.name}>
                        {t.featured && <div className="pricing-badge">Popular</div>}
                        <h3>{t.name}</h3>
                        <p style={{ color: 'var(--text-secondary)' }}>{t.subtitle}</p>
                        <div className="pricing-price">{t.price}<span>{t.period}</span></div>
                        <ul className="pricing-features">
                            {t.features.map(f => <li key={f}>{f}</li>)}
                        </ul>
                        <a href="/register" className={t.ctaClass}>{t.cta}</a>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default Pricing
