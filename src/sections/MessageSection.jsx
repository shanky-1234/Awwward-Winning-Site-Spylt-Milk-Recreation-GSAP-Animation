import { useGSAP } from '@gsap/react'
import gsap, { SplitText } from 'gsap/all'
import React from 'react'

function MessageSection() {
    useGSAP(()=>{
        const reavealTl = gsap.timeline({
            scrollTrigger:{
                trigger:'#msg-box',
                start:'top center',
                end:'70% center',
                
            }
        })
        const paragraphTl = gsap.timeline({
            scrollTrigger:{
                trigger:'#paragraph',
                start:'top center',
            }
        })
        reavealTl.to('#msg-box',{
            direction:1,
            clipPath:"polygon(0 0, 99% 0, 100% 100%, 0% 100%)",
            ease:'circ.inOut',

        })

        const firstMsgSplit = SplitText.create("#first-message",{
            type:'words'
        })
        const secondMsgSplit = SplitText.create("#second-message",{
            type:'words'
        })
        const paragraphSplit = SplitText.create('#paragraph',{
            type:'words'
        })
         gsap.to(firstMsgSplit.words,{
            color:'#faeade',
            ease:'power1.in',
            stagger:1,
            scrollTrigger:{
                trigger:'#message-content',
                start:'top center',
                end:'30% center',
                scrub:true
            }
         })
            gsap.to(secondMsgSplit.words,{
            color:'#faeade',
            ease:'power1.in',
            stagger:1,
            scrollTrigger:{
                trigger:'#message-content',
                start:'50% center',
                end:'bottom center ',
                scrub:true
            }
         })
         paragraphTl.from(paragraphSplit.words,{
            yPercent:300,
            rotate:3,
            ease:"power1.inOut",
            stagger:0.01,
            duration:1
         })
    })

   
  return (
    <section className='bg-red-brown h-fit z-20 relative overflow-hidden text-milk'>
        <div className='container flex flex-col relative mx-auto py-28 flex-center'>
            <div className='w-full h-full flex-col flex flex-center md:px-20 lg:px-20 xl:px-80 px-5 ' id='message-content'>
            <h1 className='text-center md:text-[6rem] md:leading-32 leading-15 tracking-[-.35vw] text-[#faeade10]' id='first-message'>Stir up your fearless past and</h1>
                <div className='border-red-brown mb-8 border-[.8vw] bg-light-brown md:-mt-5 -mt-10 - rotate-3' style={{clipPath:'polygon(0 0, 0 0, 0 0, 0 0)'}} id='msg-box'>
                    <div className=' md:p-3 md:px-5 md:pb-5 '>
                    <h1 className='text-red-brown '> FUEL UP</h1>
                    </div>
                </div>
                <h1 className='w-full -mt-10 text-center text-5xl md:text-8xl md:leading-32 leading-15 tracking-[-.35vw] text-[#faeade10]' id='second-message'>your future with every
gulp of Perfect Protein</h1>
                 
            </div>
            <div className='md:w-[30vw] w-[50vw] flex-center overflow-hidden mt-10 '  id='paragraph'>
                  <h2 className='font-paragraph text-center'>Live life to the fullest with SPYLT: Shatter boredom and embrace your inner kid with every deliciously smooth chug.</h2>
                </div>
            
        </div>
       
    </section>
  )
}

export default MessageSection