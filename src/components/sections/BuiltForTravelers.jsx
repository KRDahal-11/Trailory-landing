import { useInView } from '../../hooks/useInView'
import {
  MapPin, Compass, Sparkles, Users, Scale, CalendarCheck, Share2, Award,
} from 'lucide-react'
import './BuiltForTravelers.css'

const benefits = [
  { icon: <MapPin size={20} />, title: 'Discover hidden destinations', text: 'Explore places beyond the usual tourist trails.' },
  { icon: <Compass size={20} />, title: 'Find authentic experiences', text: 'Connect with real stories from real travelers.' },
  { icon: <Sparkles size={20} />, title: 'Personalize your itinerary', text: 'Let AI help you build the perfect trip.' },
  { icon: <Users size={20} />, title: 'Connect with locals', text: 'Find guides who know the trails and the culture.' },
  { icon: <Scale size={20} />, title: 'Compare options', text: 'See clear pricing and choose what fits you.' },
  { icon: <CalendarCheck size={20} />, title: 'Book with confidence', text: 'Simple, transparent booking in one place.' },
  { icon: <Share2 size={20} />, title: 'Share your experiences', text: 'Inspire other travelers with your journey.' },
  { icon: <Award size={20} />, title: 'Earn rewards', text: 'Get recognized for exploring and sharing.' },
]

export default function BuiltForTravelers() {
  const { ref, isInView } = useInView()

  return (
    <section id="travelers" className="section section--large travelers">
      <div className="container" ref={ref}>
        <div className="text-center">
          <p className={`section-label animate-on-scroll ${isInView ? 'is-visible' : ''}`}>
            Built for Travelers
          </p>
          <h2 className={`section-title animate-on-scroll delay-1 ${isInView ? 'is-visible' : ''}`}>
            Your adventure. Your way.
          </h2>
        </div>

        <div className="travelers__grid">
          {benefits.map((b, i) => (
            <div
              key={b.title}
              className={`travelers__card animate-on-scroll delay-${Math.min(i + 2, 7)} ${isInView ? 'is-visible' : ''}`}
            >
              <div className="travelers__card-icon">{b.icon}</div>
              <div className="travelers__card-content">
                <h3 className="travelers__card-title">{b.title}</h3>
                <p className="travelers__card-text">{b.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
