import BuiltForTravelers from './components/sections/BuiltForTravelers'
import Hero from './components/sections/Hero'
import Problem from './components/sections/Problem'
import ProductShowcase from './components/sections/ProductShowcase'
import TrailoryFlow from './components/sections/TrailoryFlow'
import WhatIsTrailory from './components/sections/WhatIsTrailory'
import WhyTrailory from './components/sections/WhyTrailory'

export default function App() {
    return (
        <main>
            <Hero />
            <Problem />
            <WhatIsTrailory />
            <TrailoryFlow />
            <ProductShowcase />
            <WhyTrailory />
            <BuiltForTravelers />
        </main>
    )
}