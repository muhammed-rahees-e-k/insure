import { useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  MessageCircle,
  Phone,
  Mail,
  MapPin,
  Instagram,
  ArrowRight,
  X,
} from 'lucide-react';
import {
  GUIDES_LIST,
  FAQ_LIST,
  WHATSAPP_URL,
  PHONE_DISPLAY,
  PHONE_TEL,
  SECONDARY_PHONE_DISPLAY,
  SECONDARY_PHONE_TEL,
  CONTACT_EMAIL,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  AGENCY_CODE,
} from '../data/siteData';

export default function GuidesFaqContactFooter() {
  const [openFaq, setOpenFaq] = useState(0);
  const [activeGuide, setActiveGuide] = useState(null);

  return (
    <>
      <section id="guides" className="guides-section">
        <div className="container">
          <span className="section-eyebrow">അറിവുകൾ · Guides</span>
          <h2 className="section-title">ഹെൽത്ത് ഇൻഷുറൻസ് ഗൈഡുകൾ മലയാളത്തിൽ</h2>
          <p className="section-subtitle">
            ഓരോരുത്തരുടെയും ആവശ്യങ്ങൾ വ്യത്യസ്തമാണ്. പോളിസി എടുക്കും മുൻപ് വായിക്കാം.
          </p>

          <div className="cards-grid-3">
            {GUIDES_LIST.map((guide) => (
              <article
                key={guide.title}
                className="guide-card"
                onClick={() => setActiveGuide(guide)}
              >
                <div>
                  <span className="plan-tag">{guide.tag}</span>
                  <h3>{guide.title}</h3>
                </div>
                <span className="plan-card-link">
                  വായിക്കാം <ArrowRight size={15} />
                </span>
              </article>
            ))}
          </div>

          <div style={{ marginTop: 28 }}>
            <a href="/blog/" className="btn btn-primary">
              എല്ലാ ലേഖനങ്ങളും · All articles
              <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </section>

      <section id="faq" className="faq-section">
        <div className="container">
          <span className="section-eyebrow">FAQ · സാധാരണ ചോദ്യങ്ങൾ</span>
          <h2 className="section-title">Star Health insurance – common questions</h2>

          <div className="faq-list">
            {FAQ_LIST.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="faq-item">
                  <button
                    type="button"
                    className="faq-question"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  >
                    <span>{item.q}</span>
                    {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                  </button>
                  {isOpen && <div className="faq-answer">{item.a}</div>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="cta-band" aria-label="Contact your advisor">
        <div className="container cta-band-inner">
          <div>
            <h2>ഇന്ന് തന്നെ സൗജന്യ ക്വട്ടേഷൻ നേടൂ</h2>
            <p>Authorised Star Health agent · InsurePath · Kerala · മലയാളം, English</p>
          </div>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <a href="#quote" className="btn btn-primary" style={{ background: '#ffffff', color: '#1d1351', borderColor: '#ffffff' }}>
              Get Free Quote
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline-light"
            >
              <MessageCircle size={17} />
              WhatsApp
            </a>
          </div>
        </div>
      </section>

      <section id="contact" className="contact-section">
        <div className="container">
          <span className="section-eyebrow">ബന്ധപ്പെടുക · Contact</span>
          <h2 className="section-title">നേരിട്ട് സംസാരിക്കാം</h2>

          <div className="cards-grid-4" style={{ marginTop: 28 }}>
            <div className="contact-card">
              <h3>
                <Phone size={15} style={{ verticalAlign: 'middle', marginRight: 6 }} />
                ഫോൺ / WhatsApp
              </h3>
              <div className="contact-val">
                <a href={PHONE_TEL} style={{ color: 'inherit', textDecoration: 'none' }}>
                  {PHONE_DISPLAY}
                </a>
                <br />
                <a href={SECONDARY_PHONE_TEL} style={{ color: 'inherit', textDecoration: 'none' }}>
                  {SECONDARY_PHONE_DISPLAY}
                </a>
              </div>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                className="plan-card-link"
              >
                WhatsApp-ൽ ചാറ്റ് ചെയ്യാം <ArrowRight size={14} />
              </a>
            </div>

            <div className="contact-card">
              <h3>
                <Mail size={15} style={{ verticalAlign: 'middle', marginRight: 6 }} />
                ഇമെയിൽ
              </h3>
              <div className="contact-val">{CONTACT_EMAIL}</div>
              <a href={`mailto:${CONTACT_EMAIL}`} className="plan-card-link">
                ഇമെയിൽ അയക്കാം <ArrowRight size={14} />
              </a>
            </div>

            <div className="contact-card">
              <h3>
                <MapPin size={15} style={{ verticalAlign: 'middle', marginRight: 6 }} />
                സ്ഥലം
              </h3>
              <div className="contact-val">കേരളം</div>
              <p style={{ fontSize: '0.86rem', color: '#4b4968' }}>
                Serving all of Kerala and pravasis abroad
              </p>
            </div>

            <div className="contact-card">
              <h3>
                <Instagram size={15} style={{ verticalAlign: 'middle', marginRight: 6 }} />
                Instagram
              </h3>
              <div className="contact-val">{INSTAGRAM_HANDLE}</div>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noreferrer"
                className="plan-card-link"
              >
                പേജ് കാണാം <ArrowRight size={14} />
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-col">
              <div
                style={{
                  display: 'inline-flex',
                  background: '#ffffff',
                  padding: '6px 14px',
                  borderRadius: 10,
                  marginBottom: 14,
                }}
              >
                <img src="/images/logo.png" alt="InsurePath" style={{ height: 34, width: 'auto' }} />
              </div>
              <p style={{ fontSize: '0.88rem', color: 'rgba(255,255,255,0.78)', marginBottom: 12 }}>
                Health insurance advisory, Kerala. Authorised agent of Star Health and Allied
                Insurance Co. Ltd.
              </p>
              <span
                style={{
                  display: 'inline-block',
                  background: 'rgba(119, 10, 170, 0.35)',
                  border: '1px solid rgba(255,255,255,0.2)',
                  padding: '5px 10px',
                  borderRadius: 6,
                  fontSize: '0.78rem',
                  fontWeight: 600,
                }}
              >
                Star Health Authorised Agent · {AGENCY_CODE}
              </span>
            </div>

            <div className="footer-col">
              <h4>Insurance</h4>
              <ul>
                <li>
                  <a href="#plans">Individual plans</a>
                </li>
                <li>
                  <a href="#plans">Family floater</a>
                </li>
                <li>
                  <a href="#plans">Senior citizen plans</a>
                </li>
                <li>
                  <a href="#featured">Star Health Assure</a>
                </li>
                <li>
                  <a href="#featured">Super Star</a>
                </li>
              </ul>
            </div>

            <div className="footer-col">
              <h4>Resources</h4>
              <ul>
                <li>
                  <a href="/blog/">Blog</a>
                </li>
                <li>
                  <a href="/blog/">Kerala guide</a>
                </li>
                <li>
                  <a href="/blog/">Pravasi guide</a>
                </li>
                <li>
                  <a href="#faq">FAQ</a>
                </li>
              </ul>
            </div>

            <div className="footer-col">
              <h4>Contact</h4>
              <ul>
                <li>
                  <a href={PHONE_TEL}>{PHONE_DISPLAY}</a>
                </li>
                <li>
                  <a href={SECONDARY_PHONE_TEL}>{SECONDARY_PHONE_DISPLAY}</a>
                </li>
                <li>
                  <a href={WHATSAPP_URL} target="_blank" rel="noreferrer">
                    WhatsApp
                  </a>
                </li>
                <li>
                  <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
                </li>
                <li>
                  <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer">
                    Instagram
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="footer-disclaimer">
            InsurePath.in · Star Health and Allied Insurance Co. Ltd. (IRDAI Reg. No. 129)
            അംഗീകൃത ഏജന്റ്, ഏജൻസി കോഡ് {AGENCY_CODE}. ഇത് ഏജന്റിന്റെ വെബ്സൈറ്റാണ്, ഇൻഷുറൻസ്
            കമ്പനിയുടെ ഔദ്യോഗിക വെബ്സൈറ്റ് അല്ല. ഇൻഷുറൻസ് എന്നത് അഭ്യർത്ഥനയുടെ വിഷയമാണ് (Insurance
            is the subject matter of solicitation). പോളിസി വാങ്ങുന്നതിന് മുമ്പ് പോളിസി രേഖകൾ
            ശ്രദ്ധാപൂർവ്വം വായിക്കുക. പ്രീമിയം പ്രായം, ആരോഗ്യസ്ഥിതി, കവറേജ് എന്നിവ അനുസരിച്ച്
            മാറും. This is the website of an individual agent, not the official website of the
            insurer.
          </div>
        </div>
      </footer>

      <a href="#quote" className="floating-quote">
        സൗജന്യ ക്വട്ടേഷൻ
      </a>

      <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="floating-wa">
        <MessageCircle size={18} />
        WhatsApp
      </a>

      {activeGuide && (
        <div className="modal-backdrop" onClick={() => setActiveGuide(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close"
              onClick={() => setActiveGuide(null)}
              aria-label="Close guide"
            >
              <X size={18} />
            </button>
            <span className="plan-tag">{activeGuide.tag}</span>
            <h3 style={{ fontSize: '1.3rem', color: '#1d1351', marginBottom: 14 }}>
              {activeGuide.title}
            </h3>
            <p style={{ color: '#4b4968', lineHeight: 1.75, marginBottom: 24 }}>
              {activeGuide.summary}
            </p>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <a
                href="#quote"
                className="btn btn-primary"
                onClick={() => setActiveGuide(null)}
              >
                സൗജന്യ ക്വട്ടേഷൻ ചോദിക്കുക
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline"
              >
                <MessageCircle size={17} />
                WhatsApp-ൽ സംശയം ചോദിക്കാം
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
