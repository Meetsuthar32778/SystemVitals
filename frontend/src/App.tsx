import Navbar from "./components/landing/Navbar"
import Hero from "./components/landing/Hero"
import HowItWorks from "./components/landing/HowItWorks"
import Features from "./components/landing/Features"
import Pricing from "./components/landing/Pricing"
import FAQ from "./components/landing/FAQ"
import Footer from "./components/landing/Footer"

import './styles/Landing.css'
import { StrictMode } from "react"

export default function App(){
    return(
       <StrictMode>
        <Navbar></Navbar>
        <Hero></Hero>
        <HowItWorks></HowItWorks>
        <Features></Features>
        <Pricing></Pricing>
        <FAQ></FAQ>
        <Footer></Footer>
       </StrictMode>
    )
}