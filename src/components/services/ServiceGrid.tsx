import React from 'react'
import ServiceCard from './ServiceCard.tsx'
import { services } from './serviceData.ts'

const ServiceGrid = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
      {services.map((service, index) => (
        <ServiceCard key={index} title={service.title} />
      ))}
    </div>
  )
}

export default ServiceGrid