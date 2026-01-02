import { useGSAP } from "@gsap/react";
import gsap, { SplitText } from "gsap/all";
import React from "react";

function FlavorTitle() {
    useGSAP(()=>{
        const firstTextSplit = SplitText.create('#first-text h1',{
            type:"chars"
        })
        const secondTextSplit = SplitText.create('#second-text h1',{
            type:'chars'
        })
        const boxTl = gsap.timeline({
            scrollTrigger:{
                trigger:'#flavor-section',
                start:'40% center',
            }
        })
        gsap.from(firstTextSplit.chars,{
            yPercent:200,
            stagger:0.02,
            ease:'power1.inOut',
            scrollTrigger:{
                trigger:'#flavor-section',
                start:'top center',
            }
        })

        gsap.from(secondTextSplit.chars,{
            yPercent:200,
            stagger:0.02,
            ease:'power1.inOut',
            scrollTrigger:{
                trigger:'#flavor-section',
                start:'center center',
                
            }
        })

        boxTl.to('#box',{
            direction:1,
            clipPath:'polygon(0 0, 100% 0, 100% 100%, 0 100%)',
            ease:'power1.inOut'
        })
        
    })
  return (
    <div className="flex flex-col items-center text-center h-full 2xl:gap-32 xl:gap-24 gap-16 ">
      <div className="overflow-hidden 2xl:py-0 py-3" id="first-text">
        <h1 className="text-dark-brown general-title"> We have 6</h1>
      </div>
      <div
        className="border-milk mb-8 border-[.8vw] bg-mid-brown -rotate-3 z-10 absolute translate-y-20 md:translate-y-30"
      id="box" style={{clipPath:'polygon(0 0, 0 0, 0 0, 0 0)'}}>
        <div className=" md:p-3 md:px-5 md:pb-5 ">
          <h1 className="text-milk general-title ">FREAKING</h1>
        </div>
      </div>
      <div className="overflow-hidden w-full 2xl:py-2 px-2 py-2" id="second-text">
        <h1 className="text-dark-brown "> Delicious Flavors</h1>
      </div>
    </div>
  );
}

export default FlavorTitle;
