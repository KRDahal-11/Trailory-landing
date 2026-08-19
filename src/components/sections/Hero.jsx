import { ChevronDown, MapPin } from 'lucide-react'
import Button from '../ui/Button'
import './Hero.css'

export default function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="hero__bg">
        <img
          src="/images/hero.jpg"
          alt="Himalayan mountain panorama with prayer flags and trekking trail in Nepal"
          loading="eager"
          fetchPriority="high"
        />
      </div>
      <div className="hero__overlay" />

      <div className="hero__content">
        <div className="hero__brand">TRAILORY</div>
        <h1 className="hero__title">Travel, not tour.</h1>
        <p className="hero__tagline">Your journey. <em>Your story.</em></p>
        <p className="hero__description">
          Discover real experiences. Personalize your journey. Connect with local experts. 
          Book your adventure — all in one flow.
        </p>

        <div className="hero__ctas">
          <Button variant="primary" size="large" href="#product-showcase">
            Explore Trailory
          </Button>
          <Button variant="secondary-light" size="large" href="#final-cta">
            Join the Waitlist
          </Button>
        </div>

        <div className="hero__made-in">
          <MapPin size={16} />
          <span>Made in Nepal. Built for explorers.</span>
        </div>
      </div>

      <div className="hero__scroll-hint" aria-hidden="true">
        <span>Scroll</span>
        <ChevronDown size={20} />
      </div>
    </section>
  )
}
