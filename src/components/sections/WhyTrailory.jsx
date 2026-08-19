import { useInView } from '../../hooks/useInView'
import './WhyTrailory.css'

const oldWay = [
  'Inspiration on Instagram',
  'Planning on Google',
  'Questions on WhatsApp',
  'Itinerary in spreadsheets',
  'Pricing across different providers',
  'Back-and-forth booking',
]

const newWay = [
  'Discover in one place',
  'AI-assisted personalization',
  'Local guides & agencies',
  'Transparent information',
  'Simple booking',
  'One connected travel experience',
]

export default function WhyTrailory() {
  const { ref, isInView } = useInView()

  return (
    <section id="why" className="section section--large why">
      <div className="container" ref={ref}>
        <div className="text-center">
          <p className={`section-label animate-on-scroll ${isInView ? 'is-visible' : ''}`}>
            Why Trailory
          </p>
          <h2 className={`section-title animate-on-scroll delay-1 ${isInView ? 'is-visible' : ''}`}>
            A better way to travel.
          </h2>
        </div>

        <div className="why__comparison">
          <div className={`why__column why__column--old animate-on-scroll delay-2 ${isInView ? 'is-visible' : ''}`}>
            <h3 className="why__column-title">The old way</h3>
            {oldWay.map((item) => (
              <div key={item} className="why__item why__item--old">
                <span className="why__item-icon">✕</span>
                <span className="why__item-text">{item}</span>
              </div>
            ))}
          </div>

          <div className={`why__column why__column--new animate-on-scroll delay-3 ${isInView ? 'is-visible' : ''}`}>
            <h3 className="why__column-title">The Trailory way</h3>
            {newWay.map((item) => (
              <div key={item} className="why__item why__item--new">
                <span className="why__item-icon">✓</span>
                <span className="why__item-text">{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div className={`why__bottom-line animate-on-scroll delay-4 ${isInView ? 'is-visible' : ''}`}>
          <h3 className="why__bottom-title">
            Travel planning shouldn&apos;t feel like<br />project management.
          </h3>
        </div>
      </div>
    </section>
  )
}
