// import React from 'react'
import LightRays from '@/../@/components/LightRays.tsx'
import Content from './Content.tsx'
import Work from './Work.tsx'


const HeroSection = () => {
    return (
        <section className="flex flex-col md:flex-row justify-center items-center h-screen w-screen relative z-10 gap-20 md:gap-30">
            <div className='absolute h-screen w-screen '>
                <LightRays
                    raysOrigin="top-center"
                    raysColor="#9B756E"
                    raysSpeed={1.0}
                    lightSpread={0.4}
                    rayLength={0.8}
                    pulsating={false}
                    fadeDistance={0.6}
                    saturation={0.2}
                    followMouse
                    mouseInfluence={0.1}
                    noiseAmount={0}
                    distortion={0}
                />
            </div>
                <Content />
                <Work />
        </section>
    )
}

export default HeroSection