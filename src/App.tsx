import { useEffect, useState } from 'react'
import {
  ArrowRight, BarChart3, Bot, CalendarCheck, Check, ChevronDown,
  HardHat, Menu, MonitorSmartphone, Search, ShieldCheck,
  Wrench, X,
} from 'lucide-react'
import './App.css'

const serviceCards = [
  { icon: MonitorSmartphone, title: 'Website Design & Development', text: 'Professional, mobile-friendly websites designed to build credibility and generate inquiries.' },
  { icon: Search, title: 'Search Engine Optimization', text: 'Stronger search foundations that make it easier for customers to discover your business.' },
  { icon: Bot, title: 'AI Chatbots', text: 'Additional help for visitors who want answers, business details, or a simple way to inquire.' },
  { icon: Wrench, title: 'Website Maintenance', text: 'Ongoing technical checks, fixes, and small content updates through flexible plans.' },
  { icon: BarChart3, title: 'Analytics', text: 'Understand website traffic and customer interactions to make informed decisions.' },
  { icon: CalendarCheck, title: 'Booking & Request Integrations', text: 'Make estimates, appointments, and service requests easier for customers.' },
]

const industries = [
  ['Plumbing', 'Clear service pages, strong calls-to-action, and easy ways to request help.'],
  ['Landscaping', 'Present seasonal services, project work, and estimates in a polished format.'],
  ['Lawn Care', 'Turn recurring service offerings into simple, convincing customer inquiries.'],
  ['Construction', 'Showcase capabilities, projects, and trust-building business information.'],
  ['Tree Services', 'Make emergency and scheduled service options easy to find and contact.'],
  ['Roofing', 'Build confidence with organized services, locations, and quote requests.'],
  ['General Contractors', 'Present a complete service profile and a professional project inquiry experience.'],
  ['Home Improvement', 'Create a focused online presence that highlights expertise and finished work.'],
]

const faqs = [
  ['How much does a website cost?', 'Standard websites start at $199 one-time. Additional pages, custom design, SEO, integrations, and subscriptions are optional and clearly itemized.'],
  ['What is included in the $199 package?', 'Up to five pages, template customization, mobile-friendly design, a standard contact form, click-to-call, basic SEO, Google Maps integration, and deployment through Cloudflare Pages.'],
  ['How long does website development take?', 'Standard websites target delivery within 5–10 business days after all required materials are received. Custom projects may require additional time.'],
  ['Is hosting included?', 'Standard static hosting through Cloudflare Pages is included. You receive a business.pages.dev domain; a custom domain is registered and renewed separately by the customer.'],
  ['Do I need a custom domain?', 'No. A free Cloudflare Pages domain can be used initially. A custom domain is recommended for many businesses but is optional.'],
  ['Can I add additional pages?', 'Yes. Additional pages are $25 each and can be added beyond the five pages in the base package.'],
  ['Can I request custom design?', 'Yes. The $150 custom design upgrade provides additional design work beyond template customization. Exact scope is agreed upon before development.'],
  ['Do you offer SEO?', 'Yes. Basic SEO is included. Intermediate SEO is $75 and Advanced SEO is $150, with broader research and technical checks.'],
  ['How do AI chatbots work?', 'Chatbots answer common questions, share business information, and collect basic leads within a defined usage allowance. Third-party platform and usage costs may apply.'],
  ['Are chatbot subscriptions unlimited?', 'No. Limited and Extended plans have defined usage allowances and fair-use policies. Allowances and additional charges are disclosed before subscription.'],
  ['Do I need monthly maintenance?', 'No. Maintenance is optional. The No Maintenance plan is $0/month, while Basic and Full plans provide ongoing technical support and updates.'],
  ['Can I cancel recurring subscriptions?', 'Recurring chatbot and maintenance plans can be canceled according to the terms agreed before activation.'],
  ['Who owns my website?', 'Ownership of the project files and domain is addressed clearly in the agreement. Customers retain ownership of domain registrar accounts and may control their own credentials.'],
  ['What happens after I request a quote?', 'We review your requirements, confirm scope and third-party costs, agree on the final estimate, and establish the next steps before work begins.'],
]

function Logo({ inverse = false }: { inverse?: boolean }) {
  return <img className={`logo ${inverse ? 'logo-inverse' : ''}`} src={`${import.meta.env.BASE_URL}logo.png`} alt="Webcraft" />
}

function Header({ navigate }: { navigate: (path: string) => void }) {
  const [open, setOpen] = useState(false)
  const links = [
    ['Home', '/'], ['Services', '/#services'], ['Portfolio', '/#portfolio'],
    ['Industries', '/#industries'], ['Pricing', '/#pricing'], ['About', '/about'],
  ]
  return (
    <header className="header">
      <button className="brand" aria-label="Webcraft home" onClick={() => navigate('/')}>
        <Logo />
      </button>
      <nav className={open ? 'nav open' : 'nav'} aria-label="Main navigation">
        {links.map(([label, path]) => (
          <button key={label} onClick={() => { navigate(path); setOpen(false) }}>{label}</button>
        ))}
      </nav>
      <button className="header-cta" onClick={() => navigate('/contact')}>Get a Free Quote <ArrowRight size={16} /></button>
      <button className="menu" aria-label="Toggle menu" onClick={() => setOpen(!open)}>
        {open ? <X /> : <Menu />}
      </button>
    </header>
  )
}

function Footer({ navigate }: { navigate: (path: string) => void }) {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div>
          <Logo inverse />
          <p>Affordable professional websites and digital services for small and local businesses.</p>
        </div>
        <div><h3>Explore</h3><button onClick={() => navigate('/')}>Home</button><button onClick={() => navigate('/#services')}>Services</button><button onClick={() => navigate('/#portfolio')}>Portfolio</button><button onClick={() => navigate('/#pricing')}>Pricing</button><button onClick={() => navigate('/about')}>About</button></div>
        <div><h3>Services</h3><button onClick={() => navigate('/#services')}>Websites</button><button onClick={() => navigate('/#services')}>SEO</button><button onClick={() => navigate('/#services')}>AI Chatbots</button><button onClick={() => navigate('/#services')}>Maintenance</button></div>
        <div><h3>Service Area</h3><p>Contra Costa County<br />Antioch · Brentwood · Pittsburg · Oakley · Concord · Walnut Creek · Martinez · Pleasant Hill</p></div>
      </div>
      <div className="footer-bottom"><span>© 2026 Webcraft. All rights reserved.</span><div><button onClick={() => navigate('/privacy')}>Privacy Policy</button><button onClick={() => navigate('/terms')}>Terms & Conditions</button></div></div>
    </footer>
  )
}

function Hero({ navigate }: { navigate: (path: string) => void }) {
  return (
    <section className="hero">
      <div className="hero-copy">
        <div className="eyebrow">WEBSITE DESIGN · DIGITAL SERVICES</div>
        <h1>Your Business Deserves a <em>Better Website.</em></h1>
        <p>Professional websites and digital services for local businesses. Build your online presence without the expensive agency price tag.</p>
        <div className="hero-actions">
          <button className="button primary" onClick={() => navigate('/#pricing')}>Get Your Website — From $199 <ArrowRight size={17} /></button>
          <button className="button secondary" onClick={() => navigate('/#portfolio')}>Explore Our Work</button>
        </div>
        <div className="hero-note"><Check size={15} /> Professional design. Straightforward pricing. Built for local businesses.</div>
      </div>
      <div className="hero-visual" aria-label="Website design previews">
        <div className="browser desktop">
          <div className="browser-bar"><span /><span /><span /><b>webcraft.design</b></div>
          <div className="mock-content"><div className="mock-label">LOCAL BUSINESS</div><h3>Built to bring<br />customers in.</h3><div className="mock-button">View Services</div></div>
        </div>
        <div className="browser phone"><div className="phone-notch" /><div className="phone-content"><b>Professional.<br />Local. Ready.</b><span>Get a quote</span></div></div>
        <div className="visual-caption"><span>01</span><b>DESIGNED FOR CONVERSION</b></div>
      </div>
    </section>
  )
}

function Portfolio() {
  const demos = [
    ['Plumbing Website Concept 01', 'plumbing-1.png', 'https://plumbingtemplate1.pages.dev'],
    ['Plumbing Website Concept 02', 'plumbing-2.png', 'https://plumbingtemplate2.pages.dev'],
    ['Plumbing Website Concept 03', 'plumbing-3.png', 'https://plumbingtemplate3.pages.dev'],
  ]
  return (
    <section className="section portfolio" id="portfolio">
      <div className="section-heading"><div><div className="eyebrow">SELECTED DEMONSTRATIONS</div><h2>See What We Can Build for Your Business.</h2></div><p>Explore some of our website designs and discover what your business could look like online. These are demonstrations, not client projects.</p></div>
      <div className="portfolio-grid">
        {demos.map(([title, image, url], i) => (
          <article className="portfolio-card" key={title}>
            <a className="preview" href={url} target="_blank" rel="noreferrer"><img src={`${import.meta.env.BASE_URL}previews/${image}`} alt={`${title} preview`} /><span>0{i + 1}</span></a>
            <div className="portfolio-meta"><div><h3>{title}</h3><p>Website demonstration</p></div><a className="text-link" href={url} target="_blank" rel="noreferrer">View Live Website <ArrowRight size={16} /></a></div>
          </article>
        ))}
      </div>
    </section>
  )
}

function Calculator({ navigate }: { navigate: (path: string) => void }) {
  const [pages, setPages] = useState(0)
  const [custom, setCustom] = useState(false)
  const [seo, setSeo] = useState(0)
  const [chatInstall, setChatInstall] = useState(false)
  const [chat, setChat] = useState(0)
  const [maintenance, setMaintenance] = useState(0)
  const [extras, setExtras] = useState<string[]>([])
  const extraPrices: Record<string, number> = { Analytics: 25, 'Booking Integration': 49, 'Advanced Contact Form': 39, 'Gallery / Portfolio': 29, 'Revision Package': 39 }
  const extraCost = extras.reduce((sum, name) => sum + extraPrices[name], 0)
  const initial = 199 + pages * 25 + (custom ? 150 : 0) + seo + (chatInstall ? 99 : 0) + extraCost
  const monthly = chat + maintenance
  const reset = () => { setPages(0); setCustom(false); setSeo(0); setChatInstall(false); setChat(0); setMaintenance(0); setExtras([]) }
  const toggleExtra = (name: string) => setExtras(v => v.includes(name) ? v.filter(x => x !== name) : [...v, name])
  return (
    <section className="section calculator-section" id="calculator">
      <div className="section-heading compact"><div><div className="eyebrow">PROJECT ESTIMATE</div><h2>Build a clear website estimate.</h2></div><p>Adjust the options below to see an immediate estimate.</p></div>
      <div className="calculator">
        <div className="calc-controls">
          <div className="control-row"><label>Base website</label><strong>$199</strong></div>
          <div className="control-row"><label htmlFor="pages">Additional pages <small>$25 each</small></label><input id="pages" type="number" min="0" max="20" value={pages} onChange={e => setPages(Math.max(0, Number(e.target.value) || 0))} /></div>
          <label className="check-row"><input type="checkbox" checked={custom} onChange={e => setCustom(e.target.checked)} /><span>Custom design upgrade</span><strong>$150</strong></label>
          <fieldset><legend>SEO</legend>{[['Basic', 0], ['Intermediate', 75], ['Advanced', 150]].map(([name, cost]) => <label className="radio-row" key={name as string}><input type="radio" name="seo" checked={seo === cost} onChange={() => setSeo(cost as number)} /><span>{name as string}</span><strong>{cost === 0 ? 'Included' : `$${cost}`}</strong></label>)}</fieldset>
          <label className="check-row"><input type="checkbox" checked={chatInstall} onChange={e => setChatInstall(e.target.checked)} /><span>Chatbot installation</span><strong>$99</strong></label>
          <fieldset><legend>Chatbot subscription</legend>{[['None', 0], ['Limited', 19], ['Extended', 49]].map(([name, cost]) => <label className="radio-row" key={name as string}><input type="radio" name="chat" checked={chat === cost} onChange={() => setChat(cost as number)} /><span>{name as string}</span><strong>${cost}/mo</strong></label>)}</fieldset>
          <fieldset><legend>Maintenance</legend>{[['None', 0], ['Basic', 19], ['Full', 59]].map(([name, cost]) => <label className="radio-row" key={name as string}><input type="radio" name="maintenance" checked={maintenance === cost} onChange={() => setMaintenance(cost as number)} /><span>{name as string}</span><strong>${cost}/mo</strong></label>)}</fieldset>
          <fieldset><legend>Additional services</legend>{Object.entries(extraPrices).map(([name, cost]) => <label className="check-row" key={name}><input type="checkbox" checked={extras.includes(name)} onChange={() => toggleExtra(name)} /><span>{name}</span><strong>${cost}</strong></label>)}</fieldset>
        </div>
        <aside className="calc-summary">
          <div className="summary-label">ESTIMATE SUMMARY</div>
          <div className="summary-line"><span>Base website</span><strong>$199</strong></div>
          {pages > 0 && <div className="summary-line"><span>Additional pages ({pages})</span><strong>${pages * 25}</strong></div>}
          {custom && <div className="summary-line"><span>Custom design</span><strong>$150</strong></div>}
          {seo > 0 && <div className="summary-line"><span>SEO upgrade</span><strong>${seo}</strong></div>}
          {chatInstall && <div className="summary-line"><span>Chatbot installation</span><strong>$99</strong></div>}
          {extras.map(name => <div className="summary-line" key={name}><span>{name}</span><strong>${extraPrices[name]}</strong></div>)}
          <div className="summary-total"><span>One-time total</span><strong>${initial}</strong></div>
          <div className="summary-monthly"><span>Monthly subscriptions</span><strong>${monthly}/mo</strong></div>
          <button className="button light" onClick={() => navigate('/contact')}>Request a Quote <ArrowRight size={17} /></button>
          <button className="reset" onClick={reset}>Reset calculator</button>
          <p>Estimate only. Final cost is subject to project requirements and written agreement.</p>
        </aside>
      </div>
    </section>
  )
}

function Home({ navigate }: { navigate: (path: string) => void }) {
  const [openFaq, setOpenFaq] = useState<number | null>(0)
  return (
    <>
      <Hero navigate={navigate} />
      <section className="value-strip"><div><b>01</b><span>Professional templates</span></div><div><b>02</b><span>Mobile-first design</span></div><div><b>03</b><span>Transparent pricing</span></div><div><b>04</b><span>Clear project process</span></div></section>
      <Portfolio />
      <section className="section dark" id="services">
        <div className="section-heading"><div><div className="eyebrow">DIGITAL SERVICES</div><h2>Everything You Need to Build Your Online Presence.</h2></div><p>Core website development and practical optional services in one straightforward partnership.</p></div>
        <div className="services-grid">{serviceCards.map(({ icon: Icon, title, text }) => <article className="service-card" key={title}><Icon /><h3>{title}</h3><p>{text}</p></article>)}</div>
      </section>
      <section className="section" id="industries"><div className="section-heading"><div><div className="eyebrow">INDUSTRIES</div><h2>Websites Built for the Businesses That Keep Our Communities Running.</h2></div></div><div className="industry-grid">{industries.map(([title, text]) => <article key={title}><HardHat /><h3>{title}</h3><p>{text}</p></article>)}</div></section>
      <section className="section pricing" id="pricing">
        <div className="section-heading"><div><div className="eyebrow">PRICING</div><h2>Professional Websites Without the Expensive Price Tag.</h2></div></div>
        <div className="pricing-grid">
          <article className="price-featured"><div className="price-tag">MOST POPULAR</div><h3>Base Website</h3><div className="price"><strong>$199</strong><span>one-time</span></div><ul>{['Up to 5 pages','Customized professional template','Mobile-friendly design','Standard contact form','Click-to-call functionality','Basic SEO setup','Google Maps integration','Cloudflare Pages deployment'].map(x => <li key={x}><Check size={15} />{x}</li>)}</ul><button className="button light" onClick={() => navigate('/contact')}>Get Started <ArrowRight size={16} /></button></article>
          <div className="price-options">
            <article><h3>Additional Pages</h3><div className="price-small">$25 <span>per page</span></div><p>Expand your website beyond the included five pages.</p></article>
            <article><h3>Custom Design Upgrade</h3><div className="price-small">$150 <span>one-time</span></div><p>Additional design work beyond standard template customization. Scope is agreed before development.</p></article>
            <article><h3>Revisions</h3><p>Two revision rounds are included with standard projects. Additional revision packages are available for $39.</p></article>
          </div>
        </div>
        <div className="service-pricing">
          <article><h3>SEO</h3><p><b>Basic — Included.</b> Titles, descriptions, headings, and basic on-page setup.</p><p><b>Intermediate — $75.</b> Keyword research and detailed service-page optimization.</p><p><b>Advanced — $150.</b> Broader targeting, technical checks, and structured data where appropriate.</p><small>SEO does not guarantee specific rankings or traffic.</small></article>
          <article><h3>AI Chatbot</h3><p><b>Installation — $99.</b></p><p><b>Limited — $19/month.</b> Defined allowance for common questions and lead collection.</p><p><b>Extended — $49/month.</b> Higher allowance and additional capabilities under a fair-use policy.</p><small>Usage allowances and extra charges are disclosed before subscribing.</small></article>
          <article><h3>Maintenance</h3><p><b>None — $0/month.</b></p><p><b>Basic — $19/month.</b> Technical checks, minor fixes, and one small update monthly.</p><p><b>Full — $59/month.</b> Priority support, up to three small updates, and regular checks.</p><small>Major redesigns and substantial changes are quoted separately.</small></article>
        </div>
      </section>
      <Calculator navigate={navigate} />
      <section className="section process"><div className="section-heading"><div><div className="eyebrow">HOW IT WORKS</div><h2>Three steps to a better website.</h2></div></div><div className="steps"><article><span>01</span><h3>Choose Your Website</h3><p>Select the base package and any optional services.</p></article><article><span>02</span><h3>Provide Your Information</h3><p>Send your logo, business details, services, photos, and required materials.</p></article><article><span>03</span><h3>We Build and Launch</h3><p>We develop, test, and deploy the finished website.</p></article></div></section>
      <section className="section dark why"><div><div className="eyebrow">WHY WEBCRAFT</div><h2>Professional Digital Services. Straightforward Pricing.</h2></div><div className="why-grid">{['Affordable development','Transparent pricing','Professional templates','Mobile-friendly websites','Optional digital services','Flexible packages','Clear expectations','Support through maintenance'].map(x => <div key={x}><ShieldCheck size={20} /><span>{x}</span></div>)}</div></section>
      <section className="section service-area"><div><div className="eyebrow">SERVICE AREA</div><h2>Supporting Local Businesses Across Contra Costa County.</h2></div><div className="city-grid">{['Antioch','Brentwood','Pittsburg','Oakley','Concord','Walnut Creek','Martinez','Pleasant Hill'].map(city => <span key={city}>{city}</span>)}</div></section>
      <section className="section faq"><div className="section-heading"><div><div className="eyebrow">FAQ</div><h2>Answers before you get started.</h2></div></div><div className="faq-list">{faqs.map(([q,a], i) => <article key={q} className={openFaq === i ? 'open' : ''}><button onClick={() => setOpenFaq(openFaq === i ? null : i)}><span>{q}</span><ChevronDown /></button>{openFaq === i && <p>{a}</p>}</article>)}</div></section>
      <section className="final-cta"><div><div className="eyebrow">START YOUR PROJECT</div><h2>Ready for a website that works harder?</h2></div><button className="button light" onClick={() => navigate('/contact')}>Get a Free Quote <ArrowRight size={17} /></button></section>
    </>
  )
}

function About({ navigate }: { navigate: (path: string) => void }) {
  return (
    <main className="inner-page">
      <section className="inner-hero"><div className="eyebrow">ABOUT WEBCRAFT</div><h1>Making Professional Websites Accessible to Local Businesses.</h1><p>We help small businesses compete online through affordable websites and practical digital services.</p></section>
      <section className="about-grid"><article><h2>Our mission</h2><p>Webcraft exists to give local businesses a clear, credible, modern digital presence without unnecessary expense or complexity.</p></article><article><h2>What we value</h2><div className="value-list">{['Quality','Affordability','Transparency','Efficiency','Customer relationships','Long-term growth'].map(v => <span key={v}><Check size={16} />{v}</span>)}</div></article></section>
      <section className="inner-cta"><h2>Have a business that deserves a better website?</h2><button className="button primary" onClick={() => navigate('/contact')}>Get a Free Quote <ArrowRight size={16} /></button></section>
    </main>
  )
}

function Contact() {
  const [status, setStatus] = useState<'idle'|'success'|'error'>('idle')
  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    if (!form.checkValidity()) { setStatus('error'); form.reportValidity(); return }
    setStatus('success')
    form.reset()
  }
  return (
    <main className="inner-page contact-page">
      <section className="contact-grid"><div><div className="eyebrow">REQUEST A QUOTE</div><h1>Tell us about your business.</h1><p>Share a few details and we will prepare a clear project estimate. This form is ready for a future email or CRM integration.</p><div className="contact-meta"><span><b>Email</b> hello@webcraft.example</span><span><b>Phone</b> (000) 000-0000</span></div></div>
      <form className="contact-form" onSubmit={submit}>
        <div className="form-row"><label>Full name<input required name="name" placeholder="Your name" /></label><label>Business name<input required name="business" placeholder="Business name" /></label></div>
        <div className="form-row"><label>Email<input required type="email" name="email" placeholder="you@business.com" /></label><label>Phone<input required type="tel" name="phone" placeholder="(000) 000-0000" /></label></div>
        <div className="form-row"><label>Industry<select required name="industry" defaultValue=""><option value="" disabled>Select industry</option>{industries.map(x => <option key={x[0]}>{x[0]}</option>)}</select></label><label>Current website<input name="website" placeholder="https://" /></label></div>
        <label>Services requested<select name="services" defaultValue=""><option value="" disabled>Select services</option><option>Base website</option><option>SEO</option><option>AI chatbot</option><option>Maintenance</option><option>Multiple services</option></select></label>
        <label>Budget<select name="budget" defaultValue=""><option value="" disabled>Select budget</option><option>$199–$300</option><option>$301–$500</option><option>$501–$1,000</option><option>$1,000+</option></select></label>
        <label>Message<textarea required name="message" rows={5} placeholder="Tell us what you need..." /></label>
        {status === 'success' && <div className="form-message success">Thank you. Your request is ready to send once the form is connected to an email or CRM service.</div>}
        {status === 'error' && <div className="form-message error">Please complete the required fields before submitting.</div>}
        <button className="button primary" type="submit">Request a Quote <ArrowRight size={16} /></button>
      </form></section>
    </main>
  )
}

function Legal({ kind }: { kind: 'privacy'|'terms' }) {
  const privacy = kind === 'privacy'
  return <main className="inner-page legal"><section className="inner-hero"><div className="eyebrow">{privacy ? 'LEGAL' : 'LEGAL'}</div><h1>{privacy ? 'Privacy Policy' : 'Terms and Conditions'}</h1></section><article><p>{privacy ? 'This placeholder policy should be updated to describe actual collection, storage, cookies, analytics, and third-party services before launch.' : 'These placeholder terms should be replaced with finalized project terms covering scope, payments, subscriptions, ownership, cancellations, and limitations.'}</p><h2>Contact</h2><p>Questions about this policy or these terms can be directed to your published Webcraft contact details.</p></article></main>
}

export default function App() {
  const basePath = import.meta.env.BASE_URL.replace(/\/$/, '')
  const getPath = () => {
    const pathname = window.location.pathname
    return basePath && pathname.startsWith(basePath) ? pathname.slice(basePath.length) || '/' : pathname
  }
  const [path, setPath] = useState(getPath)
  const navigate = (target: string) => {
    const [pathname, hash] = target.split('#')
    const route = pathname === '/' ? `${basePath}/` : `${basePath}${pathname}`
    window.history.pushState({}, '', `${route}${hash ? `#${hash}` : ''}`)
    setPath(pathname || '/')
    if (hash) setTimeout(() => document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' }), 30)
    else window.scrollTo({ top: 0, behavior: 'smooth' })
  }
  useEffect(() => {
    const handler = () => setPath(getPath())
    window.addEventListener('popstate', handler)
    return () => window.removeEventListener('popstate', handler)
  }, [])
  return (
    <>
      <Header navigate={navigate} />
      {path === '/about' ? <About navigate={navigate} /> : path === '/contact' ? <Contact /> : path === '/privacy' ? <Legal kind="privacy" /> : path === '/terms' ? <Legal kind="terms" /> : <Home navigate={navigate} />}
      <Footer navigate={navigate} />
    </>
  )
}
