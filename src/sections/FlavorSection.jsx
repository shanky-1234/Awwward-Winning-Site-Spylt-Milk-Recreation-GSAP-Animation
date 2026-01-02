import React from 'react'
import FlavorTitle from '../components/FlavorTitle'
import FlavorSlider from '../components/FlavorSlider'

function FlavorSection() {
  return (
    <section className='h-dvh bg-milk' id='flavor-section'>
        <div className='h-full flex lg:flex-row flex-col items-center relative'>
            <div className='lg:w-[57%] flex-none lg:mx-20 h-80 lg:h-full md:mt-50 mt-20 xl:mt-100'>
                <FlavorTitle />
            </div>
            <div className='h-full'>
                <FlavorSlider/>
            </div>
        </div>
    </section>
  )
}

export default FlavorSection