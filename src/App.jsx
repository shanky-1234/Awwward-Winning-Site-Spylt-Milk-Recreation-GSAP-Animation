import React, { useEffect } from 'react'
import {gsap} from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ScrollSmoother } from 'gsap/ScrollSmoother'
import { SplitText } from 'gsap/SplitText'
import NavBar from './components/NavBar'
import HeroSection from './sections/HeroSection'
import MessageSection from './sections/MessageSection'
import FlavorSection from './sections/FlavorSection'
import { useGSAP } from '@gsap/react'
import NutritionSection from './sections/NutritionSection'
import BenefitsSection from './sections/BenefitsSection'
import TestimoialSection from './sections/TestimoialSection'
import FooterSection from './sections/FooterSection'
gsap.registerPlugin(ScrollTrigger,ScrollSmoother)

function App() {
  useGSAP(()=>{
    ScrollSmoother.create({
      smooth:3,
      effects:true
    })
  })
  return (
    <>
    <NavBar/>
    <div id="smooth-wrapper">
		<div id="smooth-content">
    <HeroSection/>
    <MessageSection />
    <FlavorSection />
    <NutritionSection />
    <div>
    <BenefitsSection/>
    <TestimoialSection/>
    </div>
    <FooterSection/>
    </div>
    </div>
    </>
  )
}

export default App