import { createFileRoute } from '@tanstack/react-router'
import {
  ArrowDownRight,
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Flower2,
  Menu,
  Quote,
  Sparkles,
  Users,
  UtensilsCrossed,
  X,
} from 'lucide-react'
import { useState, type FormEvent } from 'react'

export const Route = createFileRoute('/')({
  component: HomePage,
})

const gallery = [
  {
    src: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1400&q=85',
    alt: 'Elegant banquet hall prepared for a celebration',
    className: 'gallery-card gallery-card-wide',
  },
  {
    src: 'https://images.unsplash.com/photo-1507504031003-b417219a0fde?auto=format&fit=crop&w=900&q=85',
    alt: 'Warm floral wedding decor',
    className: 'gallery-card gallery-card-tall',
  },
  {
    src: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=900&q=85',
    alt: 'Celebration table details',
    className: 'gallery-card',
  },
  {
    src: 'https://images.unsplash.com/photo-1507501336603-6e31db2be093?auto=format&fit=crop&w=900&q=85',
    alt: 'Festive lights at an evening event',
    className: 'gallery-card',
  },
]

function encodeFormData(formData: FormData) {
  const params = new URLSearchParams()
  formData.forEach((value, key) => params.append(key, String(value)))
  return params.toString()
}

function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [galleryIndex, setGalleryIndex] = useState(0)
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setFormStatus('sending')
    const form = event.currentTarget

    try {
      const formData = new FormData(form)
      const response = await fetch('/__forms.html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encodeFormData(formData),
      })

      if (!response.ok) throw new Error('Submission failed')
      form.reset()
      setFormStatus('success')
    } catch {
      setFormStatus('error')
    }
  }

  const navigateGallery = (direction: number) => {
    setGalleryIndex((current) => (current + direction + gallery.length) % gallery.length)
  }

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Udayalaxmi home">
          <span className="brand-mark">UL</span>
          <span className="brand-name">Udayalaxmi <small>AC Convention Hall</small></span>
        </a>

        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="#about">Our Story</a>
          <a href="#spaces">Spaces</a>
          <a href="#gallery">Gallery</a>
          <a href="#contact" className="nav-cta">Plan Your Event <ArrowDownRight size={16} /></a>
        </nav>

        <button className="menu-button" onClick={() => setMenuOpen(true)} aria-label="Open menu">
          <Menu />
        </button>
      </header>

      <div className={`mobile-menu ${menuOpen ? 'is-open' : ''}`} aria-hidden={!menuOpen}>
        <button onClick={() => setMenuOpen(false)} aria-label="Close menu"><X /></button>
        {['about', 'spaces', 'gallery', 'contact'].map((section) => (
          <a key={section} href={`#${section}`} onClick={() => setMenuOpen(false)}>
            {section === 'about' ? 'Our Story' : section === 'contact' ? 'Plan Your Event' : section}
          </a>
        ))}
      </div>

      <section className="hero" id="home">
        <div className="hero-glow" />
        <div className="hero-copy">
          <p className="eyebrow reveal reveal-1"><Sparkles size={14} /> Celebrate in timeless style</p>
          <h1 className="reveal reveal-2">Where every<br /><em>occasion</em> becomes<br />a beautiful memory.</h1>
          <p className="hero-description reveal reveal-3">
            A gracious, air-conditioned celebration space thoughtfully designed for weddings,
            family milestones, and gatherings that deserve to be remembered.
          </p>
          <div className="hero-actions reveal reveal-4">
            <a href="#contact" className="button button-gold">Enquire for your date <ArrowRight size={18} /></a>
            <a href="#spaces" className="text-link">Explore the venue <ArrowDownRight size={17} /></a>
          </div>
        </div>

        <div className="hero-visual reveal reveal-2">
          <div className="hero-frame">
            <img
              src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1800&q=90"
              alt="Grand celebration hall decorated for an elegant event"
            />
          </div>
          <div className="hero-seal" aria-hidden="true">
            <span>Celebrate</span><Flower2 /><span>Beautifully</span>
          </div>
          <div className="hero-note">
            <span>01</span>
            <p>Beautifully arranged.<br />Warmly remembered.</p>
          </div>
        </div>
        <a className="scroll-cue" href="#about"><span /> Discover our hall</a>
      </section>

      <section className="intro section" id="about">
        <div className="section-label"><span>01</span> The Udayalaxmi Experience</div>
        <div className="intro-grid">
          <h2>A setting as special<br />as the <em>people</em> you celebrate.</h2>
          <div className="intro-copy">
            <p>
              Udayalaxmi AC Convention Hall brings together elegant surroundings, thoughtful
              hospitality, and flexible event spaces—creating a welcoming canvas for every tradition.
            </p>
            <p>
              From intimate ceremonies to lively receptions, our team helps each occasion unfold
              smoothly, so you can stay present for every joyful moment.
            </p>
            <a href="#contact" className="text-link dark">Start planning with us <ArrowRight size={17} /></a>
          </div>
        </div>

        <div className="feature-strip">
          <div><span>Fully</span><strong>Air-conditioned</strong><p>Comfort in every season</p></div>
          <div><span>Flexible</span><strong>Event layouts</strong><p>Designed around your occasion</p></div>
          <div><span>Warm</span><strong>Guest experience</strong><p>Hospitality from arrival to farewell</p></div>
        </div>
      </section>

      <section className="spaces section" id="spaces">
        <div className="section-heading light">
          <div className="section-label"><span>02</span> Spaces & Celebrations</div>
          <h2>One beautiful venue.<br /><em>Many</em> ways to celebrate.</h2>
        </div>

        <div className="space-cards">
          <article className="space-card primary-card">
            <img src="https://images.unsplash.com/photo-1507504031003-b417219a0fde?auto=format&fit=crop&w=1300&q=85" alt="Elegant wedding ceremony decor" />
            <div className="space-overlay">
              <span>Weddings & Receptions</span>
              <h3>Grand moments,<br />gracefully hosted.</h3>
              <a href="#contact" aria-label="Plan a wedding"><ArrowRight /></a>
            </div>
          </article>
          <article className="space-card">
            <img src="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1000&q=85" alt="Guests enjoying a festive gathering" />
            <div className="space-overlay">
              <span>Family Celebrations</span>
              <h3>Milestones made memorable.</h3>
              <a href="#contact" aria-label="Plan a family celebration"><ArrowRight /></a>
            </div>
          </article>
          <article className="space-card accent-card">
            <div className="space-overlay static">
              <span>Corporate & Community</span>
              <h3>A polished setting for purposeful gatherings.</h3>
              <p>Conferences, cultural programs, meetings, and special occasions arranged with care.</p>
              <a href="#contact" className="text-link">Discuss your event <ArrowRight size={17} /></a>
            </div>
          </article>
        </div>
      </section>

      <section className="details section">
        <div className="details-image">
          <img src="https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=85" alt="Bride and groom celebrating together" />
          <div className="image-caption">Tradition, joy & togetherness</div>
        </div>
        <div className="details-copy">
          <div className="section-label"><span>03</span> Thoughtful Details</div>
          <h2>Everything your event needs,<br />all in <em>one place.</em></h2>
          <p>Practical comfort meets refined presentation, with essentials that support a smooth celebration from setup to send-off.</p>
          <div className="amenities">
            <div><Users /><span>Flexible guest seating</span></div>
            <div><Flower2 /><span>Decor-ready stage</span></div>
            <div><UtensilsCrossed /><span>Dining arrangements</span></div>
            <div><Sparkles /><span>Celebration ambience</span></div>
          </div>
          <a href="#contact" className="button button-maroon">Ask about your event <ArrowRight size={18} /></a>
        </div>
      </section>

      <section className="gallery section" id="gallery">
        <div className="gallery-heading">
          <div>
            <div className="section-label"><span>04</span> A Glimpse Inside</div>
            <h2>Picture your day<br /><em>at Udayalaxmi.</em></h2>
          </div>
          <div className="gallery-controls">
            <button onClick={() => navigateGallery(-1)} aria-label="Previous gallery image"><ChevronLeft /></button>
            <span>{String(galleryIndex + 1).padStart(2, '0')} / {String(gallery.length).padStart(2, '0')}</span>
            <button onClick={() => navigateGallery(1)} aria-label="Next gallery image"><ChevronRight /></button>
          </div>
        </div>

        <div className="gallery-mobile">
          <img src={gallery[galleryIndex].src} alt={gallery[galleryIndex].alt} />
        </div>
        <div className="gallery-grid">
          {gallery.map((image) => <div className={image.className} key={image.src}><img src={image.src} alt={image.alt} /></div>)}
        </div>
      </section>

      <section className="testimonial">
        <Quote aria-hidden="true" />
        <blockquote>“The best celebrations are not simply hosted.<br />They are felt, shared, and remembered.”</blockquote>
        <Flower2 />
      </section>

      <section className="contact section" id="contact">
        <div className="contact-intro">
          <div className="section-label"><span>05</span> Plan Your Celebration</div>
          <h2>Your special day<br />starts with a <em>conversation.</em></h2>
          <p>Share a few details about your occasion. Our team can connect with you to discuss availability and the right arrangement for your celebration.</p>
          <div className="contact-promise">
            <Check />
            <span>Personalized event guidance</span>
          </div>
          <div className="contact-promise">
            <Check />
            <span>Clear availability discussion</span>
          </div>
        </div>

        <form className="inquiry-form" name="event-inquiry" method="POST" data-netlify="true" netlify-honeypot="bot-field" onSubmit={handleSubmit}>
          <input type="hidden" name="form-name" value="event-inquiry" />
          <input type="hidden" name="subject" value="New event inquiry from Udayalaxmi website" />
          <p className="hidden-field"><label>Do not fill this out: <input name="bot-field" /></label></p>

          <div className="field-row">
            <label>Full name<input name="name" type="text" placeholder="Your name" required /></label>
            <label>Phone number<input name="phone" type="tel" placeholder="Your phone number" required /></label>
          </div>
          <div className="field-row">
            <label>Email address<input name="email" type="email" placeholder="you@example.com" required /></label>
            <label>Event type<select name="eventType" defaultValue="" required><option value="" disabled>Select an occasion</option><option>Wedding</option><option>Reception</option><option>Engagement</option><option>Family celebration</option><option>Corporate event</option><option>Other</option></select></label>
          </div>
          <div className="field-row">
            <label>Preferred date<input name="eventDate" type="date" /></label>
            <label>Estimated guests<input name="guests" type="number" min="1" placeholder="Approximate count" /></label>
          </div>
          <label>Tell us about your event<textarea name="message" rows={4} placeholder="Share any details, questions, or special requirements…" /></label>
          <button className="button button-gold submit-button" type="submit" disabled={formStatus === 'sending'}>
            {formStatus === 'sending' ? 'Sending your inquiry…' : 'Send your inquiry'} <ArrowRight size={18} />
          </button>
          <div className="form-status" role="status" aria-live="polite">
            {formStatus === 'success' && <span className="success-message">Thank you. Your celebration details are on their way to us.</span>}
            {formStatus === 'error' && <span className="error-message">We couldn’t send your inquiry. Please check your connection and try again.</span>}
          </div>
        </form>
      </section>

      <footer>
        <a className="brand footer-brand" href="#home">
          <span className="brand-mark">UL</span>
          <span className="brand-name">Udayalaxmi <small>AC Convention Hall</small></span>
        </a>
        <p>Where celebrations become cherished memories.</p>
        <div className="footer-links"><a href="#about">Our Story</a><a href="#spaces">Spaces</a><a href="#gallery">Gallery</a><a href="#contact">Enquire</a></div>
        <small>© {new Date().getFullYear()} Udayalaxmi AC Convention Hall. All rights reserved.</small>
      </footer>
    </main>
  )
}
