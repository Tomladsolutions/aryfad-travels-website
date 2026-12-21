import { useEffect, useState } from 'react'
import './App.css'

const journeys = [
  {
    location: 'Makkah',
    title: 'Hajj & Umrah',
    text: 'Prepare for a meaningful pilgrimage with personal guidance on registration, travel and accommodation.',
    days: 'Bespoke',
    group: 'Individual or group',
    image: 'https://images.unsplash.com/photo-1564769625905-50e93615e769?auto=format&fit=crop&w=1200&q=88',
  },
  {
    location: 'Worldwide',
    title: 'International Travel',
    text: 'Thoughtfully planned travel assistance for business trips, family holidays and special journeys.',
    days: 'Flexible',
    group: 'Your preferred dates',
    image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1200&q=88',
  },
  {
    location: 'Destination-led',
    title: 'Visa Assistance',
    text: 'Clear support to understand application steps, documentation and destination requirements.',
    days: 'By enquiry',
    group: 'Personal guidance',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1200&q=88',
  },
]

const destinations = [
  ['Makkah', 'A journey of faith', 'https://images.unsplash.com/photo-1580418827493-f2b22c0a76cb?auto=format&fit=crop&w=900&q=85'],
  ['Dubai', 'Modern discovery', 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=900&q=85'],
  ['London', 'History and culture', 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=900&q=85'],
]

function Arrow({ diagonal = false }) {
  return <span aria-hidden="true">{diagonal ? '↗' : '→'}</span>
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [formSent, setFormSent] = useState(false)
  const [legalModal, setLegalModal] = useState(null)

  useEffect(() => {
    if (!legalModal) return

    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setLegalModal(null)
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', closeOnEscape)

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', closeOnEscape)
    }
  }, [legalModal])

  const submitEnquiry = (event) => {
    event.preventDefault()
    setFormSent(true)
  }

  return (
    <div className="site-shell">
      <header className="header">
        <a className="brand" href="#home" aria-label="Aryfad Travels home">
          <span className="brand-mark">A</span>
          <span className="brand-name"><strong>ARYFAD</strong><small>TRAVELS</small></span>
        </a>

        <button className="menu-button" type="button" aria-expanded={menuOpen} aria-label="Toggle navigation" onClick={() => setMenuOpen((open) => !open)}>
          <span /><span />
        </button>

        <nav className={menuOpen ? 'nav open' : 'nav'} aria-label="Main navigation">
          <a href="#journeys" onClick={() => setMenuOpen(false)}>Journeys</a>
          <a href="#destinations" onClick={() => setMenuOpen(false)}>Destinations</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
          <a className="nav-enquire" href="#enquiry" onClick={() => setMenuOpen(false)}>Plan a trip <Arrow diagonal /></a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-shade" />
          <div className="hero-content">
            <p className="hero-kicker">Explore Beyond the Ordinary</p>
            <h1>Find your next<br /><em>great journey.</em></h1>
            <p className="hero-lead">Thoughtful travel arrangements, personal guidance and meaningful journeys for every kind of traveller.</p>
            <div className="hero-actions">
              <a className="button cream" href="#journeys">Explore our journeys <Arrow /></a>
              <a className="button ghost" href="#about">Discover our story <Arrow /></a>
            </div>
          </div>
          <div className="hero-departure">
            <div>
              <span>Next enquiry</span>
              <strong>Hajj & Umrah</strong>
            </div>
            <p>Personal preparation<br />Registration guidance</p>
            <a href="#enquiry" aria-label="Enquire about Hajj and Umrah"><Arrow /></a>
          </div>
        </section>

        <section className="world-together" id="about">
          <p className="section-index">(01) About Aryfad</p>
          <div className="world-copy">
            <h2>The world is better when explored together.</h2>
            <p>From spiritual journeys to international holidays, we help travellers understand their options, prepare with confidence and begin the next chapter of their plans.</p>
            <a className="text-link" href="#enquiry">Discover Aryfad <Arrow /></a>
          </div>
          <div className="world-stats">
            <div><strong>Personal</strong><span>Travel guidance</span></div>
            <div><strong>Honest</strong><span>Clear communication</span></div>
            <div><strong>Local</strong><span>Ibadan expertise</span></div>
          </div>
        </section>

        <section className="journeys" id="journeys">
          <div className="section-heading">
            <div>
              <p className="section-index">(02) Featured journeys</p>
              <h2>Travel arrangements<br />designed around you.</h2>
            </div>
            <a className="text-link" href="#enquiry">View all enquiries <Arrow /></a>
          </div>
          <div className="journey-grid">
            {journeys.map((journey) => (
              <article className="journey-card" key={journey.title}>
                <div className="journey-photo">
                  <img src={journey.image} alt="" />
                  <span>{journey.location}</span>
                </div>
                <div className="journey-body">
                  <h3>{journey.title}</h3>
                  <p>{journey.text}</p>
                  <div className="journey-meta">
                    <span><small>Timing</small>{journey.days}</span>
                    <span><small>Format</small>{journey.group}</span>
                  </div>
                  <a href="#enquiry">Explore journey <Arrow /></a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="promises">
          <div className="section-heading">
            <div>
              <p className="section-index">(03) Why Aryfad</p>
              <h2>Travel made personal,<br />thoughtful and real.</h2>
            </div>
          </div>
          <div className="promise-grid">
            <article><span>01</span><h3>Thoughtfully guided</h3><p>Every enquiry begins with your needs, plans and preferred pace.</p></article>
            <article><span>02</span><h3>Clear communication</h3><p>Understand your options, documentation and next steps without guesswork.</p></article>
            <article><span>03</span><h3>Personal attention</h3><p>Receive responsive support from an accessible, customer-focused team.</p></article>
            <article><span>04</span><h3>Respectful service</h3><p>We approach every journey with honesty, care and professional attention.</p></article>
          </div>
        </section>

        <section className="process">
          <div className="process-image">
            <div className="process-caption"><span>01</span><p>The journey<br />begins here</p></div>
          </div>
          <div className="process-copy">
            <p className="section-index">(04) How it works</p>
            <h2>Every day brings<br />something new.</h2>
            <ol>
              <li><span>01</span><div><h3>Share your plans</h3><p>Tell us your destination, timing and type of journey.</p></div></li>
              <li><span>02</span><div><h3>Understand your options</h3><p>Discuss available arrangements and required documents.</p></div></li>
              <li><span>03</span><div><h3>Prepare with confidence</h3><p>Get the information you need for a clearer next step.</p></div></li>
            </ol>
          </div>
        </section>

        <section className="destinations" id="destinations">
          <div className="section-heading">
            <div>
              <p className="section-index">(05) Destinations</p>
              <h2>Extraordinary places<br />waiting for you.</h2>
            </div>
            <a className="text-link" href="#enquiry">Plan a destination <Arrow /></a>
          </div>
          <div className="destination-grid">
            {destinations.map(([title, text, image]) => (
              <article key={title}>
                <img src={image} alt="" />
                <div><h3>{title}</h3><p>{text}</p><a href="#enquiry" aria-label={`Enquire about ${title}`}><Arrow /></a></div>
              </article>
            ))}
          </div>
        </section>

        <section className="slow-travel">
          <div className="slow-content">
            <p className="section-index">(06) Your travel experience</p>
            <h2>Travel thoughtfully.<br />Discover deeply.</h2>
            <p>The best journeys are not measured by how many places you visit, but by how well you prepare for and experience them.</p>
            <a className="button cream" href="#enquiry">Discover our approach <Arrow /></a>
          </div>
        </section>

        <section className="faq">
          <div className="faq-heading">
            <p className="section-index">(07) Frequently asked</p>
            <h2>Before you travel.</h2>
          </div>
          <div className="faq-list">
            <details open><summary>How do I begin a Hajj or Umrah enquiry?<span>+</span></summary><p>Contact our team through the enquiry form or WhatsApp and tell us which pilgrimage you are considering.</p></details>
            <details><summary>Can you help with visa documentation?<span>+</span></summary><p>We can provide guidance on available visa assistance and general documentation requirements for your destination.</p></details>
            <details><summary>Do you arrange family or group travel?<span>+</span></summary><p>Yes. Include the number of travellers and your preferred arrangements in the enquiry form.</p></details>
            <details><summary>How much does a package cost?<span>+</span></summary><p>Pricing depends on the destination, travel period and services included. We provide current information on request.</p></details>
          </div>
        </section>

        <section className="enquiry" id="enquiry">
          <div className="enquiry-heading">
            <p className="section-index">(08) Travel enquiries</p>
            <h2>Where would you<br />like to go?</h2>
          </div>
          {formSent ? (
            <div className="form-success" role="status">
              <span>✓</span><h3>Thank you for your enquiry.</h3><p>Our team will get in touch with you as soon as possible.</p>
            </div>
          ) : (
            <form onSubmit={submitEnquiry}>
              <label>Full name<input name="name" required placeholder="Your name" /></label>
              <label>Phone number<input name="phone" required type="tel" placeholder="+234" /></label>
              <label>Email address<input name="email" required type="email" placeholder="you@email.com" /></label>
              <label>Service required<select name="service" defaultValue=""><option value="" disabled>Select a service</option><option>Hajj</option><option>Umrah</option><option>International travel</option><option>Visa assistance</option><option>Holiday and tourism</option></select></label>
              <label>Destination<input name="destination" placeholder="Where would you like to go?" /></label>
              <label>Number of travellers<input name="travellers" type="number" min="1" placeholder="1" /></label>
              <label className="full">Message<textarea name="message" rows="4" placeholder="Tell us about your plans" /></label>
              <button className="button dark" type="submit">Send travel enquiry <Arrow /></button>
            </form>
          )}
        </section>

        <section className="contact" id="contact">
          <div><p className="section-index">Contact Aryfad</p><h2>We would love<br />to hear from you.</h2></div>
          <div className="contact-details">
            <div><span>Call</span><a href="tel:+2348038262191">+234 803 826 2191</a></div>
            <div><span>Visit</span><p>Oyerogun Shopping Complex,<br />Adekunle Fajuyi Road, Ibadan</p></div>
            <div><span>Hours</span><p>Monday–Saturday<br />Please enquire for times</p></div>
          </div>
        </section>

      </main>

      <footer>
        <div className="footer-main">
          <div className="footer-brand"><span className="brand-mark">A</span><strong>ARYFAD TRAVELS</strong><p>Your journey. Our commitment.</p></div>
          <div className="footer-links"><div><span>Explore</span><a href="#about">About</a><a href="#journeys">Journeys</a><a href="#destinations">Destinations</a></div><div><span>Enquire</span><a href="#enquiry">Plan a trip</a><a href="#pilgrimage">Hajj & Umrah</a><a href="#contact">Contact</a></div></div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Aryfad Travels Limited</span>
          <span className="footer-legal">
            <button type="button" onClick={() => setLegalModal('privacy')}>Privacy Policy</button>
            <button type="button" onClick={() => setLegalModal('terms')}>Terms &amp; Conditions</button>
          </span>
          <a className="built-by" href="https://tomladsolutions.com" target="_blank" rel="noreferrer">Built by Tomlad Solutions</a>
        </div>
      </footer>

      {legalModal && (
        <div className="legal-modal-backdrop" role="presentation" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setLegalModal(null)
        }}>
          <section className="legal-modal" role="dialog" aria-modal="true" aria-labelledby="legal-modal-title">
            <button className="legal-modal-close" type="button" aria-label="Close" onClick={() => setLegalModal(null)}>×</button>
            {legalModal === 'privacy' ? (
              <>
                <p className="section-index">Legal</p>
                <h2 id="legal-modal-title">Privacy Policy</h2>
                <p>At Aryfad Travels Limited, we collect only the information you choose to provide through our enquiry and contact forms, such as your name, telephone number, email address and travel requirements.</p>
                <p>We use this information to respond to enquiries, provide travel information and communicate about the services you request. We do not sell personal information. Reasonable steps are taken to protect information shared with us, and details are retained only for as long as needed to manage customer enquiries or meet applicable legal requirements.</p>
                <p>For privacy questions or requests relating to your information, contact Aryfad Travels through <a href="tel:+2348038262191">+234 803 826 2191</a>.</p>
              </>
            ) : (
              <>
                <p className="section-index">Legal</p>
                <h2 id="legal-modal-title">Terms &amp; Conditions</h2>
                <p>Information displayed on this website is for general travel-enquiry purposes. Availability, pricing, itineraries, travel requirements and service inclusions may change and should be confirmed directly with Aryfad Travels before making a booking or payment.</p>
                <p>Submitting an enquiry does not create a confirmed reservation or guarantee availability. Visa decisions, airline schedules, border rules and pilgrimage arrangements remain subject to the relevant authorities and third-party providers.</p>
                <p>Customers should review final booking terms, payment instructions, cancellation terms and refund conditions supplied for a confirmed travel arrangement before payment is made.</p>
              </>
            )}
          </section>
        </div>
      )}

      <a className="whatsapp" href="https://wa.me/2348038262191?text=Hello%20Aryfad%20Travels%2C%20I%20visited%20your%20website%20and%20would%20like%20to%20make%20an%20enquiry." target="_blank" rel="noreferrer" aria-label="Contact Aryfad Travels on WhatsApp">
        <svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3C8.8 3 3 8.7 3 15.8c0 2.5.7 4.9 2.1 7L3 29l6.4-2c1.9 1 4 1.6 6.3 1.6 7.2 0 13-5.7 13-12.8S23.2 3 16 3Zm7.6 18.2c-.3.8-1.7 1.5-2.4 1.6-.7.1-1.5.2-2.5-.2-.6-.2-1.4-.4-2.4-.9-4.2-1.8-6.9-6.1-7.1-6.4-.2-.3-1.7-2.2-1.7-4.2 0-2 1.1-3 1.5-3.4.4-.4.8-.5 1.1-.5h.8c.3 0 .6 0 .8.7.3.8 1 2.5 1.1 2.7.1.2.1.5 0 .7-.1.3-.2.5-.4.7-.2.2-.4.5-.6.7-.2.2-.4.4-.2.8.2.4 1 1.6 2.1 2.6 1.5 1.3 2.7 1.7 3.1 1.9.4.2.6.2.8-.1.3-.3 1-1.1 1.2-1.5.3-.4.5-.3.9-.2.3.1 2.1 1 2.5 1.2.3.2.6.3.7.5.1.1.1.8-.2 1.6Z"/></svg>
      </a>
    </div>
  )
}

export default App
