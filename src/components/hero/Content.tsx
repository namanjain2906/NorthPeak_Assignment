import BlurText from "@/../@/components/BlurText.tsx";
import SpecularButton from '@/../@/components/SpecularButton.tsx';

const Content = () => {
    return (
        <div className="flex flex-col justify-center max-w-2xl gap-10">
            <BlurText
                text="Design. Develop. Deliver."
                delay={500}
                animateBy="words"
                direction="top"
                className="text-2xl md:text-5xl font-semibold mb-8 text-(--text-muted) font-display"
            />
            <p className="text-lg md:text-xl font-semibold text-(--text-muted) max-w-2xl">
                We craft modern websites and digital products that combine exceptional design with high-performance development.
            </p>

            <SpecularButton
                aria-label="Book a call"
                className="bg-(--dark-secondary-color) w-fit"
                size="md"
                radius={18}
                tint="var(--light-secondary-color)"
                tintOpacity={0}
                blur={0}
                textColor="var(--text-muted)"
                lineColor="#9B756E"
                baseColor="#754F4D"
                intensity={1}
                shineSize={10}
                shineFade={40}
                thickness={1}
                speed={0.5}
                followMouse={false}
                autoAnimate
                proximity={250}
            >
                Book a call
            </SpecularButton>
        </div>

    )
}

export default Content