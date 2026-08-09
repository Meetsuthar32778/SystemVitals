import { useReveal } from "../../hooks/useReveal";

function Features() {
    const ref = useReveal();
    const features = [
        { icon: "🔍", title: "Auto Hardware Detection", desc: "Reads CPU, GPU, RAM, storage, motherboard, and PSU directly from your system." },
        { icon: "🔗", title: "Compatibility Engine", desc: "Checks socket, RAM type, PSU headroom, and case clearance before you buy." },
        { icon: "📊", title: "Bottleneck Analysis", desc: "Identifies the weakest link in your build so you upgrade what actually matters." },
        { icon: "🛡️", title: "Future-Proofing Score", desc: "Rates how long your build will stay relevant based on socket runway and expansion room." },
        { icon: "📦", title: "Inventory-Aware Recs", desc: "Shop owners can filter suggestions to only recommend parts they have in stock." },
        { icon: "🏢", title: "Fleet Management", desc: "Enterprise IT teams can scan, track, and plan refresh cycles across all devices." },
    ]

    return (
        <section className="features reveal" id="features" ref={ref}>
            <h2 className="section-title">Features</h2>
            <p className="section-subtitle">Everything you need to upgrade with confidence</p>
            <div className="features-grid">
                {features.map(f => (
                    <div className="feature-card" key={f.title}>
                        <div className="feature-icon">{f.icon}</div>
                        <h3>{f.title}</h3>
                        <p>{f.desc}</p>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default Features
