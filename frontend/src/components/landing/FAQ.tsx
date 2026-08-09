import { useState } from 'react'
import { useReveal } from "../../hooks/useReveal";

function FAQ() {
    const ref = useReveal();
    const [openIndex, setOpenIndex] = useState<number | null>(null)

    const toggle = (index: number) => {
        setOpenIndex(prev => prev === index ? null : index)
    }

    const faqs = [
        { q: "What does the scanning agent detect?", a: "It reads your CPU, GPU, RAM (capacity, speed, slots), motherboard chipset/socket, storage type, and attempts PSU wattage detection with manual fallback." },
        { q: "Is my data safe?", a: "Your hardware data is processed securely. We only read hardware identifiers — no personal files, browsing history, or sensitive data is ever accessed." },
        { q: "Can I use it without installing anything?", a: "The Build Wizard (Track 2) works entirely in the browser. For existing PC scanning (Track 1), a lightweight local agent is needed to read your hardware." },
        { q: "What's the difference between free and paid?", a: "Free users get 3 scans/month and the build wizard. Shop Pro adds unlimited scans, inventory management, and quoting. Enterprise adds fleet management, reports, and SSO." },
        { q: "Do you support Mac or Linux?", a: "Currently Windows-only for the scanning agent. Mac and Linux support is on the roadmap based on demand." },
    ]

    return (
        <section className="faq reveal" id="faq" ref={ref}>
            <h2 className="section-title">Frequently Asked Questions</h2>
            <p className="section-subtitle">Got questions? We've got answers</p>
            <div className="faq-list">
                {faqs.map((f, i) => (
                    <div className={`faq-item ${openIndex === i ? 'open' : ''}`} key={f.q}>
                        <button className="faq-question" onClick={() => toggle(i)}>
                            <span>{f.q}</span>
                            <span className="faq-icon">{openIndex === i ? '−' : '+'}</span>
                        </button>
                        <div className="faq-answer">
                            <p>{f.a}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default FAQ
