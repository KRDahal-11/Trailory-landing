import { useInView } from '../../hooks/useInView'
import { Compass, Sparkles, Users, CreditCard, Mountain } from 'lucide-react'
import './TrailoryFlow.css'

const steps = [
  {
    number: '01',
    title: 'Discover',
    text: 'Find your next adventure through real stories, photos and experiences shared by travelers and local communities.',
    icon: <Compass size={28} />,
  },
  {
    number: '02',
    title: 'Personalize',
    text: 'Tell Trailory what you want and let AI help create your itinerary — tailored to your pace, budget and interests.',
    icon: <Sparkles size={28} />,
  },
  {
    number: '03',
    title: 'Connect',
    text: 'Discover local guides and agencies who can make the journey happen. Real people, real expertise.',
    icon: <Users size={28} />,
  },
  {
    number: '04',
    title: 'Book',
    text: 'See clear information and book your experience with confidence. No hidden fees, no guesswork.',
    icon: <CreditCard size={28} />,
  },
  {
    number: '05',
    title: 'Travel',
    text: 'Stop planning. Start experiencing. Your adventure begins.',
    icon: <Mountain size={28} />,
  },
]

export default function TrailoryFlow() {
  const { ref, isInView } = useInView()

  return (
    <section id="flow" className="section section--large flow">
      <div className="container" ref={ref}>
        <div className="text-center">
          <p className={`section-label animate-on-scroll ${isInView ? 'is-visible' : ''}`} style={{ color: 'var(--color-primary-light)' }}>
            The Trailory Flow
          </p>
          <h2 className={`section-title animate-on-scroll delay-1 ${isInView ? 'is-visible' : ''}`} style={{ color: 'var(--color-white)' }}>
            Your journey, step by step.
          </h2>
        </div>

        <div className="flow__timeline">
          {steps.map((step, i) => (
            <div
              key={step.number}
              className={`flow__step animate-on-scroll delay-${i + 2} ${isInView ? 'is-visible' : ''}`}
            >
              <div className="flow__step-number">{step.number}</div>
              <div className="flow__step-content">
                <h3 className="flow__step-title">{step.title}</h3>
                <p className="flow__step-text">{step.text}</p>
                <div className="flow__step-icon">{step.icon}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
