import { useInView } from '../../hooks/useInView'
import PhoneMockup from '../ui/PhoneMockup'
import { Heart, MessageCircle, Send, Bookmark, Search, Bell, ChevronLeft, MapPin, Sparkles } from 'lucide-react'
import './ProductShowcase.css'

function SocialFeedScreen() {
  return (
    <div className="screen-feed">
      <div className="screen-feed__header">
        <span className="screen-feed__logo">TRAILORY</span>
        <div className="screen-feed__icons">
          <Search size={14} />
          <Bell size={14} />
        </div>
      </div>

      {/* Post 1 */}
      <div className="screen-feed__post">
        <div className="screen-feed__post-header">
          <div className="screen-feed__avatar screen-feed__avatar--blue" />
          <div>
            <div className="screen-feed__username">sarah.trails</div>
            <div className="screen-feed__location">Annapurna Base Camp</div>
          </div>
        </div>
        <div className="screen-feed__image-placeholder screen-feed__image-placeholder--mountain" />
        <div className="screen-feed__actions">
          <Heart size={14} />
          <MessageCircle size={14} />
          <Send size={14} />
          <div style={{ flex: 1 }} />
          <Bookmark size={14} />
        </div>
        <div className="screen-feed__likes">247 likes</div>
        <div className="screen-feed__caption">
          <strong>sarah.trails</strong> Finally made it to ABC! The sunrise over Machapuchare was unreal ✨🏔️
        </div>
      </div>

      {/* Post 2 */}
      <div className="screen-feed__post">
        <div className="screen-feed__post-header">
          <div className="screen-feed__avatar screen-feed__avatar--green" />
          <div>
            <div className="screen-feed__username">nepal.guide.ram</div>
            <div className="screen-feed__location">Poon Hill, Ghorepani</div>
          </div>
        </div>
        <div className="screen-feed__image-placeholder screen-feed__image-placeholder--sunset" />
        <div className="screen-feed__actions">
          <Heart size={14} />
          <MessageCircle size={14} />
          <Send size={14} />
          <div style={{ flex: 1 }} />
          <Bookmark size={14} />
        </div>
        <div className="screen-feed__likes">183 likes</div>
        <div className="screen-feed__caption">
          <strong>nepal.guide.ram</strong> Golden hour at Poon Hill. Best sunrise trek in Nepal 🌄
        </div>
      </div>
    </div>
  )
}

function DestinationScreen() {
  return (
    <div className="screen-dest">
      <div className="screen-dest__hero">
        <div className="screen-dest__hero-placeholder" />
        <div className="screen-dest__back">
          <ChevronLeft size={16} />
        </div>
      </div>
      <div className="screen-dest__body">
        <h4 className="screen-dest__title">Annapurna Base Camp</h4>
        <div className="screen-dest__subtitle">
          <MapPin size={10} />
          Annapurna Conservation Area, Nepal
        </div>

        <div className="screen-dest__stats">
          <div className="screen-dest__stat">
            <div className="screen-dest__stat-label">Duration</div>
            <div className="screen-dest__stat-value">7–10 days</div>
          </div>
          <div className="screen-dest__stat">
            <div className="screen-dest__stat-label">Difficulty</div>
            <div className="screen-dest__stat-value">Moderate</div>
          </div>
          <div className="screen-dest__stat">
            <div className="screen-dest__stat-label">Max Altitude</div>
            <div className="screen-dest__stat-value">4,130m</div>
          </div>
          <div className="screen-dest__stat">
            <div className="screen-dest__stat-label">Best Season</div>
            <div className="screen-dest__stat-value">Oct–Nov</div>
          </div>
        </div>

        <div className="screen-dest__highlights-title">Highlights</div>
        <div className="screen-dest__highlight">Machapuchare viewpoint</div>
        <div className="screen-dest__highlight">Hot springs at Jhinu</div>
        <div className="screen-dest__highlight">Gurung village culture</div>
        <div className="screen-dest__highlight">Himalayan panorama</div>

        <div className="screen-dest__price">
          <span className="screen-dest__price-label">From</span>
          <span className="screen-dest__price-value">$450</span>
          <span className="screen-dest__price-unit">/person</span>
        </div>
      </div>

      <div className="screen-dest__buttons">
        <div className="screen-dest__btn screen-dest__btn--ai">
          <Sparkles size={10} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 4 }} />
          Customize with AI
        </div>
        <div className="screen-dest__btn screen-dest__btn--book">Book Now</div>
      </div>
    </div>
  )
}

function ItineraryScreen() {
  return (
    <div className="screen-itin">
      <div className="screen-itin__header">
        <div className="screen-itin__title">Your Annapurna Trek</div>
        <div className="screen-itin__subtitle">Personalized • 8 Days • 2 travelers</div>
        <div className="screen-itin__badge">
          <Sparkles size={8} />
          AI-generated itinerary
        </div>
      </div>

      <div className="screen-itin__days">
        <div className="screen-itin__day">
          <div className="screen-itin__day-dot" />
          <div className="screen-itin__day-label">Day 1</div>
          <div className="screen-itin__day-title">Pokhara → Nayapul → Tikhedhunga</div>
          <div className="screen-itin__day-desc">Drive to Nayapul, begin trek through rice paddies and villages</div>
          <div className="screen-itin__day-tag">🥾 5-6 hrs • Moderate</div>
        </div>

        <div className="screen-itin__day">
          <div className="screen-itin__day-dot" />
          <div className="screen-itin__day-label">Day 2</div>
          <div className="screen-itin__day-title">Tikhedhunga → Ghorepani</div>
          <div className="screen-itin__day-desc">Climb stone steps through rhododendron forests to Ghorepani</div>
          <div className="screen-itin__day-tag">🥾 6-7 hrs • Challenging</div>
        </div>

        <div className="screen-itin__day">
          <div className="screen-itin__day-dot" />
          <div className="screen-itin__day-label">Day 3</div>
          <div className="screen-itin__day-title">Poon Hill Sunrise → Tadapani</div>
          <div className="screen-itin__day-desc">Early morning Poon Hill hike for panoramic views, then trek to Tadapani</div>
          <div className="screen-itin__day-tag">🌄 Sunrise • 5-6 hrs</div>
        </div>

        <div className="screen-itin__day">
          <div className="screen-itin__day-dot" />
          <div className="screen-itin__day-label">Day 4–5</div>
          <div className="screen-itin__day-title">Tadapani → Bamboo → Deurali</div>
          <div className="screen-itin__day-desc">Trek through bamboo forests along the Modi Khola river valley</div>
          <div className="screen-itin__day-tag">🥾 6-7 hrs/day</div>
        </div>

        <div className="screen-itin__day">
          <div className="screen-itin__day-dot" />
          <div className="screen-itin__day-label">Day 6</div>
          <div className="screen-itin__day-title">ABC (4,130m) 🏔️</div>
          <div className="screen-itin__day-desc">Reach Annapurna Base Camp — panoramic Himalayan views</div>
          <div className="screen-itin__day-tag">⛰️ Summit day</div>
        </div>
      </div>

      <div className="screen-itin__footer">
        <div className="screen-itin__cost">
          <span className="screen-itin__cost-label">Estimated cost (2 pax)</span>
          <span className="screen-itin__cost-value">$920</span>
        </div>
      </div>
    </div>
  )
}

export default function ProductShowcase() {
  const { ref, isInView } = useInView()

  return (
    <section id="product-showcase" className="section section--large showcase">
      <div className="container" ref={ref}>
        <div className="text-center">
          <p className={`section-label animate-on-scroll ${isInView ? 'is-visible' : ''}`}>
            Product Preview
          </p>
          <h2 className={`section-title animate-on-scroll delay-1 ${isInView ? 'is-visible' : ''}`}>
            See it. Shape it. Book it.
          </h2>
          <p className={`section-subtitle centered animate-on-scroll delay-2 ${isInView ? 'is-visible' : ''}`}>
            Trailory brings the entire travel experience into one beautiful, connected platform.
          </p>
        </div>

        <div className="showcase__phones" style={{ marginTop: 'var(--space-12)' }}>
          <div className={`animate-on-scroll delay-3 ${isInView ? 'is-visible' : ''}`}>
            <PhoneMockup label="See it" sublabel="Social Discovery">
              <SocialFeedScreen />
            </PhoneMockup>
          </div>

          <div className={`animate-on-scroll delay-4 ${isInView ? 'is-visible' : ''}`}>
            <PhoneMockup label="Shape it" sublabel="Destination & Trek">
              <DestinationScreen />
            </PhoneMockup>
          </div>

          <div className={`animate-on-scroll delay-5 ${isInView ? 'is-visible' : ''}`}>
            <PhoneMockup label="Book it" sublabel="Personalized Itinerary">
              <ItineraryScreen />
            </PhoneMockup>
          </div>
        </div>
      </div>
    </section>
  )
}
