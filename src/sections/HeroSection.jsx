import React from 'react'
import {useGSAP} from '@gsap/react'
import { SplitText } from 'gsap/all'
import gsap from 'gsap'
import { useMediaQuery } from 'react-responsive'

function HeroSection() {

  const isMobile= useMediaQuery({
    query:"(max-width:768px)"
  })

  const isTablet = useMediaQuery({
    query:"(max-width:1024px)"
  })
 
  useGSAP(()=>{
    const titleSplit = SplitText.create(".hero-title", {
      type:'chars'
    })

    const timeline = gsap.timeline({
      delay:1
    })
    timeline.to('.hero-content',{
      opacity:1,
      y:0,
      ease:'power1.in'
    }).to("#text-scroll",{
      duration:1,
      clipPath:"polygon(0 0, 100% 0, 100% 100%, 0 100%)",
      ease:"circ.out"
    },"-=0.5").from(titleSplit.chars,{
      yPercent:200,
      stagger:0.02,
      ease:'power2.inOut'
    },"-=0.5" );

    const heroTiltTimeline = gsap.timeline({
      scrollTrigger:{
        trigger:'.hero-container',
        start:"10% 10%",
        end:'+=300',
        scrub:true,
        markers:false
      }
    })
    heroTiltTimeline.to('.hero-container',{
      rotate:7,
      scale:0.9,
      yPercent:30,
      ease:'power1.inOut'
    })
  })
  return (
    <section className='bg-main-bg'>
        <div className='hero-container flex-center'>
          {
            isTablet ? (<>
            {
              isMobile && <img src='/images/hero-bg.png' className='absolute bottom-0 object-contain left-1/2 -translate-x-1/2 -translate-20 scale-60 md:scale-120 min-h-[90%]'/>
            }
            <img src='/images/hero-img.png' className='absolute -bottom-40'/>
                
            </>) : (<video src='/videos/hero-bg.mp4' playsInline autoPlay muted className='absolute z-0 size-full inset-0 object-cover'/>)
          }
          
            <div className='hero-content opacity-0'>
                <div className='overflow-hidden'>
                      <h1 className='hero-title'>FREAKIN DELICIOUS</h1>
                </div>
                <div style={{
                  clipPath: "polygon(0 0, 0 0, 0 0, 0 0)"
                }}
                className='border-milk mb-8 border-[.5vw] -rotate-3  md:-mt-5' id='text-scroll'>
                    <div className='h-full'>
                    <h1 className='uppercase bg-mid-brown 2xl:text-[8.5rem] md:text-[6rem] sm:text-8xl text-5xl'> Protein + Caffeine</h1>
                  </div>
                </div>
                <div className='w-[30vw] text-center'>
                  <h2 className='font-paragraph'>Live life to the fullest with SPYLT: Shatter boredom and embrace your inner kid with every deliciously smooth chug.</h2>
                </div>
                <button className='px-10 py-2 bg-light-brown rounded-2xl w-fit uppercase mt-4 md:mt-8'>Chug a spylt</button>
            </div>
        </div>

    </section>
  )
}

export default HeroSection