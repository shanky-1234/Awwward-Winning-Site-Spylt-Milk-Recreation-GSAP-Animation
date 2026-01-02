import { useGSAP } from '@gsap/react'
import gsap from 'gsap/all'
import {useMediaQuery} from 'react-responsive'

function VideoPinSection() {
    const isMobile = useMediaQuery({
        query:"(max-width: 768px)",
    })

    useGSAP(()=>{
        if (!isMobile){
            const videoTl = gsap.timeline({
            scrollTrigger:{
                trigger:'#pin',
                start:'-15% top',
                end:'500% top',
                scrub:1,
                pin:true

            }
        })

        videoTl.to('#video-section',{
            duration:0.5,
            clipPath:'circle(100% at 50% 50%)'
        })
        }
        

        const tl = gsap.timeline({
            repeat:-1,
        })

        tl.fromTo(".spin-circle",{
            rotate:0},
            {
                rotate:360,
                duration:20,
                ease:'none'
            }
        )
    })
  return (
    <section className='md:h-[110vh] h-dvh overflow-hidden md:-translate-y-[15%]! md:mt-0 mt-10' id='pin'>
        <div style={!isMobile ? {clipPath:'circle(10% at 50% 50%)'} : {clipPath:'circle(100% at 50% 50%)'}} id='video-section' className='size-full'>
            <video src='videos/pin-video.mp4' autoPlay muted loop playsInline className='size-full absolute inset-0 object-cover'/>
            <div className='absolute top-80 left-1/2 -translate-x-1/2 -translate-y-1/2;
  } md:scale-100 scale-200'>
                    <img src="/images/circle-text.svg" alt="circle-text" className='spin-circle w-[15vw]' />
                    <div className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-[9vw] flex justify-center items-center bg-[#ffffff1a] backdrop-blur-xl rounded-full'>
                            <img src="/images/play.svg" alt="play" className='w-[3vw]'  />
                    </div>
            </div>
        </div>
    </section>
  )
}

export default VideoPinSection