import {createRoot} from 'react-dom/client';
import {StrictMode} from 'react';

import './index.css'
import './styles/Landing.css'

import Navbar from './components/landing/Navbar';
import Footer from './components/landing/Footer';
import Hero from './components/landing/Hero';
import HowItWorks from './components/landing/HowItWorks';
import Features from './components/landing/Features';
import Pricing from './components/landing/Pricing';
import FAQ from './components/landing/FAQ';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Navbar/>
    <Hero/>
    <HowItWorks/>
    <Features/>
    <Pricing/>
    <FAQ/>
    <Footer/>
  </StrictMode>
);