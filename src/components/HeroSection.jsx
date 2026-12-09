import { useEffect, useState } from 'react';
import {
  Users,
  HeartHandshake,
  Globe,
  ShieldCheck,
  Pause,
  Play,
  ArrowRight,
  MessageCircle,
} from 'lucide-react';
import { HERO_SLIDES, WHATSAPP_URL } from '../data/siteData';

const COVER_OPTIONS = ['Family', 'Self', 'Parents', 'Port'];

function SlideIcon({ iconKey }) {
  if (iconKey === 'senior') return <HeartHandshake size={26} />;
  if (iconKey === 'pravasi') return <Globe size={26} />;
  if (iconKey === 'claim') return <ShieldCheck size={26} />;
  return <Users size={26} />;
}

export default function HeroSection() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const [coverFor, setCoverFor] = useState('Family');
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [age, setAge] = useState('');

  useEffect(() => {
    if (isPaused) return undefined;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [isPaused]);

  const slide = HERO_SLIDES[activeSlide];

  const handleQuickQuoteSubmit = (e) => {
    e.preventDefault();
    const message = [
      `ഹലോ InsurePath, എനിക്ക് Star Health ക്വട്ടേഷൻ വേണം.`,
      `Cover For: ${coverFor}`,
      name ? `പേര്: ${name}` : null,
      mobile ? `മൊബൈൽ: +91 ${mobile}` : null,
      age ? `മുതിർന്ന അംഗത്തിന്റെ പ്രായം: ${age}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    window.open(`${WHATSAPP_URL}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="top" className="hero-section" aria-label="InsurePath highlights">
      <div className="container">
        <div className="hero-trust-bar">
          <span className="hero-trust-badge">Star Health Insurance</span>
          <span>Authorised Agent · അംഗീകൃത ഏജന്റ് · InsurePath.in</span>
        </div>

        <div className="hero-grid">
          <div className="hero-carousel">
            <div className="hero-slide-content">
              <span className="slide-pill">{slide.pill}</span>
              {activeSlide === 0 ? (
                <h1>{slide.heading}</h1>
              ) : (
                <h2 className="slide-heading">{slide.heading}</h2>
              )}
              <p>{slide.subheading}</p>

              <a
                href={slide.ctaHref}
                target={slide.ctaHref.startsWith('http') ? '_blank' : undefined}
                rel={slide.ctaHref.startsWith('http') ? 'noreferrer' : undefined}
                className="btn btn-primary"
              >
                {slide.ctaLabel}
                <ArrowRight size={17} />
              </a>
            </div>

            <div>
              <div className="hero-slide-visual">
                <div className="hero-slide-visual-icon">
                  <SlideIcon iconKey={slide.iconKey} />
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.96rem', marginBottom: 2 }}>
                    {slide.visualTitle}
                  </div>
                  <div style={{ fontSize: '0.84rem', color: 'rgba(255,255,255,0.78)' }}>
                    {slide.visualDesc}
                  </div>
                </div>
              </div>

              <div className="hero-controls">
                <div className="slide-dots" role="tablist" aria-label="Hero slides">
                  {HERO_SLIDES.map((s, idx) => (
                    <button
                      key={s.id}
                      type="button"
                      className={`slide-dot ${idx === activeSlide ? 'active' : ''}`}
                      onClick={() => setActiveSlide(idx)}
                      aria-label={`Slide ${idx + 1}`}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  className="pause-btn"
                  onClick={() => setIsPaused((prev) => !prev)}
                >
                  {isPaused ? <Play size={13} /> : <Pause size={13} />}
                  {isPaused ? 'Play slides' : 'Pause slides'}
                </button>
              </div>
            </div>
          </div>

          <form className="quick-quote-card" onSubmit={handleQuickQuoteSubmit}>
            <h2>ആരോഗ്യ സുരക്ഷയിലേക്ക് ആദ്യ ചുവട്</h2>

            <div className="cover-pills" role="radiogroup" aria-label="Cover for">
              {COVER_OPTIONS.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  className={`cover-pill ${coverFor === opt ? 'active' : ''}`}
                  onClick={() => setCoverFor(opt)}
                >
                  {opt}
                </button>
              ))}
            </div>

            <div className="form-field">
              <input
                type="text"
                className="form-input"
                placeholder="പേര് · Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="form-field">
              <div className="phone-input-group">
                <span className="phone-prefix">+91</span>
                <input
                  type="tel"
                  placeholder="മൊബൈൽ നമ്പർ · Mobile number"
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="form-field">
              <input
                type="number"
                min="1"
                max="100"
                className="form-input"
                placeholder="മുതിർന്ന അംഗത്തിന്റെ പ്രായം · Eldest member's age"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '13px' }}>
              <MessageCircle size={18} />
              View Plans on WhatsApp
            </button>

            <div className="quick-quote-helper">
              <span>WhatsApp തുറക്കും; വിവരങ്ങൾ InsurePath-ന് അയച്ചാൽ മതി.</span>
              <a href="#quote">വിശദമായ ഫോം</a>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
