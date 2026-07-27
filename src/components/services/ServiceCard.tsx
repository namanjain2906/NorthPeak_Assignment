import React from 'react'
import SpotlightCard from '@/../@/components/SpotlightCard.tsx';

const ServiceCard = ({ title }: { title: string }) => {
    return (

        <SpotlightCard className="custom-spotlight-card bg-none font-bold text-2xl font-card flex justify-center items-center h-50" spotlightColor="rgba(155, 117, 110, 0.5)">
            {title}
        </SpotlightCard>
    )
}

export default ServiceCard