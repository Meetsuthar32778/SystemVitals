import { useReveal } from "../../hooks/useReveal";
function HowItWorks() {
    const ref = useReveal();
    const steps = [
        { num: 1, title: "Install Agent", desc: "A lightweight scanner reads your actual hardware — CPU, GPU, RAM, motherboard, and more." },
        { num: 2, title: "Auto-Detect", desc: "Your system specs are identified automatically. No manual dropdowns, no guessing part names." },
        { num: 3, title: "Get Recommendations", desc: "Smart upgrade suggestions ranked by real impact for your use case — gaming, dev, or general." },
    ]

    return (
        <section className="how-it-works reveal" id="how-it-works" ref={ref}>
            <h2 className="section-title">How It Works...</h2>
            <p className="section-subtitle">Three steps to a smarter upgrade</p>
            <div className="steps-grid">
                {steps.map(s => (
                    <div className="step" key={s.num}>
                        <div className="step-number">{s.num}</div>
                        <h3>{s.title}</h3>
                        <p>{s.desc}</p>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default HowItWorks
