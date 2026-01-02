import { useGSAP } from '@gsap/react'
import gsap, { SplitText } from 'gsap/all'
import React from 'react'

function NutritionSection() {
  useGSAP(()=>{
    const tl = gsap.timeline({
        scrollTrigger:{
                trigger:'#nutrition-section',
                start:'30% center', 
            }
      
    })
    const titleSplit = SplitText.create('#title',{
      type:'chars'
    })
    gsap.from(titleSplit.chars,{
            yPercent:200,
            stagger:0.02,
            ease:'power1.inOut',
            scrollTrigger:{
                trigger:'#nutrition-section',
                start:'20% center',
            }
        })
    tl.to('#msg-boxs',{
      direction:1,
      clipPath:'polygon(0 0, 100% 0, 100% 100%, 0% 100%)',
      ease:'circ.inOut',
      stagger:0.02
    })
  })
  return (
    <section className='min-h-dvh 2xl:h-[120dvh] relative nutrition-section md:mt-120 lg:mt-0 mt-450' id='nutrition-section'>
            <img src='/images/slider-dip.png' alt='slider-dip' className='w-full object-cover'/>
            <img src='/images/big-img.png' alt="big-img" className='w-full absolute 2xl:h-full md:h-2/3 h-1/2 left-0 bottom-0 object-bottom 2xl:object-contain object-fill;'/>
            <div className='flex md:flex-row flex-col  justify-between md:px-10 sm:px-50 px-5 mt-14 md:mt-0'>
              <div className='relative inline-block md:translate-y-20'>
                <div className='general-title relative flex-col justify-center items-center'>
                  <h1 className='overflow-hidden place-self-start text-dark-brown' id='title'>It Still Does</h1>
                </div> 
                <div className='border-milk w-auto mb-8 border-[.8vw] bg-light-brown md:-mt-5 -mt-10 -rotate-3' style={{clipPath: 'polygon(0 0, 0 0, 0 100%, 0 100%)'}} id='msg-boxs'>
                    <div className=' md:p-3 md:px-5 md:pb-5 '>
                    <h1 className='text-milk '>Baby good</h1>
                    </div>
                </div>
              </div>
            </div>
    </section>
  )
}

export default NutritionSection