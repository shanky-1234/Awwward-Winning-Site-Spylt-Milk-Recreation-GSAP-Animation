import React, { useRef } from 'react'
import { cards } from '../utils'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap/all'

function TestimoialSection() {

const vidRef = useRef([])

const handlePlay = (index) =>{
    const video= vidRef.current[index]
    video.play()
}
const handleClose = (index)=>{
    const video = vidRef.current[index]
    video.pause()
}

useGSAP(()=>{
    gsap.set('.testimonial-section',{
        marginTop:"-140vh"
    })

    const tl = gsap.timeline({
        scrollTrigger:{
            trigger:'.testimonial-section',
            start:'top bottom',
            end:'250% top',
            scrub:true
        }
    })
    tl.to("#first",{
        xPercent:70,

    },"<")
    .to("#second",{
        xPercent:25,

    },"<")
    .to("#third",{
        xPercent:-50,

    },"<")

    const pinTl = gsap.timeline({
        scrollTrigger:{
            trigger:'.testimonial-section',
            start:"10% top",
            end:"200% top",
            scrub:1.5,
            pin:true,
          
        }
    }) 
    pinTl.from('#video-card',{
        yPercent:200,
        stagger:1.5 ,
        ease:'power1.inOut'
    })
})
  return (
    <section className='testimonial-section'>
        <div className='absolute size-full flex flex-col items-center space-y-30 pt-[5vw]'>
            <h1 className='text-black text-[20vw]' id='first'>
                What's
            </h1>
            <h1 className='text-light-brown text-[20vw]' id='second'>
                Everyone
            </h1>
            <h1 className='text-black text-[20vw]' id='third'>
                Talking
            </h1>
        </div>
        <div className='absolute flex items-center translate-y-40 justify-center w-full 2xl:bottom-60 ps-30 bottom-[80vh] '>
            {
                cards.map((cards,index)=>{
                    return(
                        <div 
                        onMouseEnter={()=>handlePlay(index)}
                        onMouseLeave={()=>handleClose(index)}                       
                         key={index} id='video-card' className={`border-milk border-2 ${cards.rotation} md:w-85 w-80 flex-none overflow-hidden absolute 2xl:relative rounded-4xl -ms-44 ${cards.translation}`}>
                            <video ref={(e)=>{vidRef.current[index] = e}} src={cards.src} className='size-full object-cover' playsInline muted loop></video>
                            </div>
                    )
                })
            }
        </div>
    </section>
  )
}

export default TestimoialSection