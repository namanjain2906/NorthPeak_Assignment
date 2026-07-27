import React from 'react'
import ServiceGrid from './ServiceGrid'

const Services = () => {
    return (
        <section className="flex flex-col justify-center items-center h-screen w-screen relative z-10 gap-20 md:gap-30">
            <p className="text-2xl md:text-9xl text-(--light-primary-color) font-bold text-center">SERVICES</p>
            <ServiceGrid />

        </section>
    )
}

export default Services