import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './styles/Landing.css'
import Navbar from "./components/landing/Navbar";
import Hero from "./components/landing/Hero";
import HowItWorks from "./components/landing/HowItWorks";
import Features from "./components/landing/Features";
import Pricing from "./components/landing/Pricing";
import FAQ from "./components/landing/FAQ";
import Footer from "./components/landing/Footer";

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Navbar />
    <main>
      <Hero />
      <HowItWorks />
      <Features />
      <Pricing />
      <FAQ />
    </main>
    <Footer />
  </StrictMode>,
)
