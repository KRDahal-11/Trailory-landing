import { useInView } from '../../hooks/useInView'
import { Instagram, Search, MessageCircle, Scale, FileText, CreditCard, ArrowDown, Sparkles } from 'lucide-react'
import './Problem.css'

const steps = [
  { icon: <Instagram size={20} />, text: 'See a trek on Instagram.', iconClass: 'instagram' },
  { icon: <Search size={20} />, text: 'Search Google for details.', iconClass: 'google' },
  { icon: <MessageCircle size={20} />, text: 'Message agencies on WhatsApp.', iconClass: 'whatsapp' },
  { icon: <Scale size={20} />, text: 'Compare prices manually.', iconClass: 'compare' },
  { icon: <FileText size={20} />, text: 'Build your itinerary yourself.', iconClass: 'build' },
  { icon: <CreditCard size={20} />, text: 'Finally try to book.', iconClass: 'book' },
]

export default function Problem() {
  const { ref, isInView } = useInView()

  return (
    <section id="problem" className="section section--large problem">
      <div className="container text-center" ref={ref}>
        <p className={`section-label animate-on-scroll ${isInView ? 'is-visible' : ''}`}>
          The problem
        </p>
        <h2 className={`section-title animate-on-scroll delay-1 ${isInView ? 'is-visible' : ''}`}>
          Your next adventure shouldn&apos;t require<br />five different apps.
        </h2>

        <div className="problem__steps">
          {steps.map((step, i) => (
            <div key={i}>
              <div className={`problem__step animate-on-scroll delay-${i + 1} ${isInView ? 'is-visible' : ''}`}>
                <div className={`problem__step-icon problem__step-icon--${step.iconClass}`}>
                  {step.icon}
                </div>
                <span className="problem__step-text">{step.text}</span>
              </div>
              {i < steps.length - 1 && (
                <div className={`problem__arrow animate-on-scroll delay-${i + 1} ${isInView ? 'is-visible' : ''}`}>
                  <ArrowDown size={18} />
                </div>
              )}
            </div>
          ))}
        </div>

        <div className={`problem__solution animate-on-scroll delay-7 ${isInView ? 'is-visible' : ''}`}>
          <h3 className="problem__solution-title">Trailory brings it all together.</h3>
          <div className="problem__solution-card">
            <Sparkles size={20} />
            <span>One platform. One journey.</span>
          </div>
        </div>
      </div>
    </section>
  )
}
