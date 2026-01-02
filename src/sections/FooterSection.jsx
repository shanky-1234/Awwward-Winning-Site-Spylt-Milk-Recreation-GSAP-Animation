import React from 'react'
import { useMediaQuery } from 'react-responsive'

function FooterSection() {
    const isMobile = useMediaQuery({
        query:"(min-width:768px)"
    })
  return (
    <footer className='footer-section'>
        <img src='/images/footer-dip.png'
        className='w-full object-cover -translate-y-1 '/>

        <div className='min-h-[60vh] relative md:pt-[20vh] pt-[10vh]'>
            <div className='overflow-clip z-10'>
                <h1 className='text-milk text-center'>#CHUGRESPONSIBILITY</h1>
            </div>
            {
               isMobile ? ( 
                    <video src='/videos/splash.mp4' playsInline muted autoPlay 
                className='absolute top-0 object-contain mix-blend-lighten'/>
                ) : (<img src='/images/footer-drink.png' className='absolute top-0 object-contain mix-blend-lighten'/>)
                
            }
        </div>
        <div className='flex-center gap-5 relative z-10 md:mt-10 mt-5'>
                <img src='/images/insta.svg' alt='insta'/>
                <img src='/images/tiktok.svg' alt='play'/>
                <img src='/images/yt.svg' alt='yt'/>
        </div>
        <div className='w-full md:px-10 px-5 h-fit flex md:flex-row mt-10 md:mt-0 flex-col items-center  justify-between gap-12 '>
            <div className='flex flex-row gap-12 font-paragraph text-white'>
            <div>
                <p>Spylt Flavors</p>
            </div>
            <div>
                <p>Chug Club</p>
                <p>Chug Club</p>
                <p>Chug Club</p>
            </div>
            <div>
                <p>Chug Club</p>
                <p>Chug Club</p>
                <p>Chug Club</p>
            </div>
        </div>
        <div className='md:max-w-lg'>
            <p className='text-white font-paragraph'>Get Exclusive Early Access and Stay Informed About Product<br/>
Updates, Events, and More!</p>
 <div className="flex justify-between items-center border-b border-[#D9D9D9] py-5">
              {/* The input field and arrow icon for newsletter signup. */}{" "}
              {/* A
          border at the bottom for a clean, modern look. */}
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full placeholder:font-sans placeholder:text-[#999999]"
              />
              <img src="/images/arrow.svg" alt="arrow" />
            </div>
       
        </div>
       
        </div>
         <div className='px-10 pb-8 mt-8 text-white font-paragraph opacity-50 flex md:flex-row flex-col items-center md:items-start md:gap-0 gap-4 justify-between'>
            <p>Copyright © 2025 Spylt - All Rights Reserved</p>
            <div className='flex flex-row gap-4'>
                <p>Privacy-Policy</p>
                <p>Terms and Condition</p>
            </div>
        </div>
    </footer>
  )
}

export default FooterSection