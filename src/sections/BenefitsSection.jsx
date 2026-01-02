import { useGSAP } from '@gsap/react'
import gsap from 'gsap/all'
import React from 'react'
import VideoPinSection from './VideoPinSection'

function BenefitsSection() {
    useGSAP(()=>{
        const tl = gsap.timeline({
            scrollTrigger:{
                trigger:'.benefits-section',  
                start:'top 60%',
                end:'top top',  
                scrub:0.5,
               
            }
        })
        tl.to('#msg-box1',{
             direction:1,
            opacity:100,
            clipPath:'polygon(0 0, 100% 0, 99% 100%, 0 100%)',
            ease:'power1.inOut'
        })
        .to('#msg-box2',{
             direction:1,
            opacity:100,
            clipPath:'polygon(0 0, 100% 0, 99% 100%, 0 100%)',
            ease:'power1.inOut'
        })
         .to('#msg-box3',{
             direction:1,
            opacity:100,
            clipPath:'polygon(0 0, 100% 0, 99% 100%, 0 100%)',
            ease:'power1.inOut'
        })
         .to('#msg-box4',{
             direction:1,
            opacity:100,
            clipPath:'polygon(0 0, 100% 0, 99% 100%, 0 100%)',
            ease:'power1.inOut'
        })
    })
  return (
    <section className='benefits-section'>
        <div className='container mx-auto pt-20'>
        <div className='flex-col flex justify-center items-center'>
            <p className='text-white font-paragraph text-center'>
                Unlock the Advantages:<br/> Explore the Key Benefits of Choosing SPYLT
            </p>
                <div className='mt-20 flex flex-col justify-center items-center'>
                 <div className='border-main-bg mb-8 border-[.8vw] bg-light-brown md:-mt-5 -mt-10 rotate-3 relative w-fit opacity-0' style={{clipPath: 'polygon(0 0, 0 0, 0 100%, 0 100%)'}} id='msg-box1' >
                    <div className=' md:p-3 md:px-5 md:pb-5 '>
                    <h1 className='text-milk '>Shelf stable</h1>
                    </div>
                </div>
                    <div className='border-main-bg mb-8 border-[.8vw] bg-[#FAEADE] md:-mt-5 -mt-10 -rotate-3 w-fit md:-translate-y-5 opacity-100' style={{clipPath: 'polygon(0 0, 0 0, 0 100%, 0 100%)'}} id='msg-box2'>
                    <div className=' md:p-3 md:px-5 md:pb-5 '>
                    <h1 className='text-[#2E2D2F] '>Protein + Caffeine</h1>
                    </div>
                </div>
                    <div className='border-main-bg mb-8 border-[.8vw] bg-[#7F3B2D] md:-mt-5 -mt-10 rotate-1 w-fit relative md:-translate-y-12 opacity-100' style={{clipPath: 'polygon(0 0, 0 0, 0 100%, 0 100%)'}} id='msg-box3' >
                    <div className=' md:p-3 md:px-5 md:pb-5 '>
                    <h1 className='text-milk '>Infinitely recyclable</h1>
                    </div>
                </div>
                    <div className='border-main-bg mb-8 border-[.8vw] bg-[#B29859] md:-mt-5 -mt-10 -rotate-3 w-fit md:-translate-y-20 opacity-100' style={{clipPath: 'polygon(0 0, 0 0, 0 100%, 0 100%)'}} id='msg-box4' >
                    <div className=' md:p-3 md:px-5 md:pb-5 '>
                    <h1 className='text-milk '>Lactose free</h1>
                    </div>
                </div>
            </div>
            <div className='pb-20'>
                <p className='font-paragraph text-white'>And Much More</p>
            </div>
            </div>
        </div>
        <div className='relative overlay-box'>
            <VideoPinSection />
        </div>
    </section>
  )
}

export default BenefitsSection