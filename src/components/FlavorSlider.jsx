import { useGSAP } from "@gsap/react"
import { flavorlists } from "../utils"
import gsap from "gsap/all"
import { useRef } from "react"
import {useMediaQuery} from 'react-responsive'

const FlavorSlider = () => {
  const sliderRef = useRef()
  const isTablet = useMediaQuery({
    query: "(max-width: 1024px)",
  });
  useGSAP(()=>{
      const scrollAmount = sliderRef.current.scrollWidth - window.innerWidth
      if(!isTablet){
    const scrollTl = gsap.timeline({
      scrollTrigger:{
        trigger:'#flavor-section',
        start:'2% top',
        end:`+=${scrollAmount + 1500}px`,
        scrub:true,
        pin:true,
        
      }
    })
    scrollTl.to('#flavor-section',{
      x:`-${scrollAmount + 1500}px`,
      ease:'power1.in'
      
    })

    const titleTl = gsap.timeline({
      scrollTrigger:{
        trigger:'#flavor-section',
        start:'top top',
        end:'bottom 80%',
        scrub:'true'
      }
    })

    titleTl.to('#first-text',{
      xPercent:-30,
      ease:'power1.inOut'
    },"<").to('#box',{
      xPercent:-22,
      ease:'power1.inOut'
    },"<").to('#second-text',{
      xPercent:-10,
      ease:'power1.inOut'
    },"<")
    }
    
  
});

  return (

    <section ref={sliderRef} className="slider-wrapper">
      <div className="h-full w-full md:flex-row flex flex-col lg:flex-row lg:flex-nowrap md:mt-8 items-center justify-center 2xl:gap-52 md:gap-24 gap-7 ">
          {
            flavorlists.map((items,key)=>{
              return(
              <div key={key} className={`relative z-30 lg:w-[50vw] w-96 lg:h-[70vh] md:w-[90vw] md:h-[50vh] h-80 flex-none ${items.rotation}`}>
                <img src={`/images/${items.color}-bg.svg`} alt="background" className="absolute bottom-0"/>
                <img src={`/images/${items.color}-drink.webp`} alt="drinks" className="absolute h-80 md:h-120 left-1/2 -translate-x-1/2 bottom-0" />
                <img src={`/images/${items.color}-elements.webp`} alt="cookies" className="absolute md:-top-50 lg:top-0 md:bottom-auto bottom-10 w-full"/>
                <h1 className="absolute md:bottom-0 md:left-10 bottom-5 left-5 text-milk md:text-6xl text-3xl font-semibold uppercase tracking-tighter;">{items.name}</h1>
              </div>
              )
            })
          }
      </div>
      
    </section>
  )
}

export default FlavorSlider