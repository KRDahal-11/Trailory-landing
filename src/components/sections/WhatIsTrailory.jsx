import { useInView } from '../../hooks/useInView'
import { Compass, Sparkles, Users, CalendarCheck } from 'lucide-react'
import './WhatIsTrailory.css'

const features = [
  {
    icon: <Compass size={24} />,
    title: 'Discover',
    text: 'Explore destinations, treks and real experiences shared by travelers and local communities.',
  },
  {
    icon: <Sparkles size={24} />,
    title: 'Personalize',
    text: 'Use AI to shape a trip around your preferences, pace, budget and travel style.',
  },
  {
    icon: <Users size={24} />,
    title: 'Connect',
    text: 'Find trusted local guides and agencies who know the trails and the culture.',
  },
  {
    icon: <CalendarCheck size={24} />,
    title: 'Book',
    text: 'Turn your plan into a real trip with clear pricing and simple booking.',
  },
]

export default function WhatIsTrailory() {
  const { ref, isInView } = useInView()

  return (
    <section id="what-is" className="section section--large what-is">
      <div className="container" ref={ref}>
        <div className="text-center">
          <p className={`section-label animate-on-scroll ${isInView ? 'is-visible' : ''}`}>
            What is Trailory
          </p>
          <h2 className={`section-title animate-on-scroll delay-1 ${isInView ? 'is-visible' : ''}`}>
            From inspiration to adventure.
          </h2>
        </div>

        <p className={`what-is__description animate-on-scroll delay-2 ${isInView ? 'is-visible' : ''}`}>
          Trailory is a social travel and booking platform that connects inspiration, 
          trip planning and local travel providers in one seamless experience.
        </p>

        <div className="what-is__grid">
          {features.map((feature, i) => (
            <div
              key={feature.title}
              className={`what-is__card animate-on-scroll delay-${i + 3} ${isInView ? 'is-visible' : ''}`}
            >
              <div className="what-is__card-icon">{feature.icon}</div>
              <h3 className="what-is__card-title">{feature.title}</h3>
              <p className="what-is__card-text">{feature.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
