import Navbar from "./components/landing/Navbar"
import Hero from "./components/landing/Hero"
import HeroScene from "./components/landing/HeroScene"

import './styles/Landing.css'
import { StrictMode } from "react"
import Footer from "./components/landing/Footer"
import HowItWorks from "./components/landing/HowItWorks"
import Features from "./components/landing/Features"
import Pricing from "./components/landing/Pricing"
import FAQ from "./components/landing/FAQ"

export default function App(){
    return(
       <StrictMode>
        <Navbar></Navbar>
        <HeroScene></HeroScene>
        <Hero></Hero>
        <HowItWorks></HowItWorks>
        <Features></Features>
        <Pricing></Pricing>
        <FAQ></FAQ>
        <Footer></Footer>
       </StrictMode>
    )
}