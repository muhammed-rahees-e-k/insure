import {
  MessageCircle,
  Phone,
  Mic,
  Scale,
  FileCheck2,
  RefreshCw,
  HeartPulse,
  Globe,
  BookOpen,
  ShieldCheck,
  Hospital,
} from 'lucide-react';
import {
  WHATSAPP_URL,
  PHONE_DISPLAY,
  PHONE_TEL,
  SERVICES_LIST,
  SERVICES_STRIP,
} from '../data/siteData';

function ServiceIcon({ name }) {
  switch (name) {
    case 'scale':
      return <Scale size={22} />;
    case 'file':
      return <FileCheck2 size={22} />;
    case 'refresh':
      return <RefreshCw size={22} />;
    case 'heart':
      return <HeartPulse size={22} />;
    case 'globe':
      return <Globe size={22} />;
    default:
      return <BookOpen size={22} />;
  }
}

export default function TalkAndServices() {
  return (
    <>
      <section className="talk-section">
        <div className="container talk-grid">
          <div>
            <h2 className="section-title">Talk to InsurePath</h2>
            <p className="section-subtitle">
              നെറ്റ്വർക്ക് ആശുപത്രികൾ, ക്യാഷ്ലെസ്സ് ക്ലെയിം, കവറേജ്, ഒഴിവാക്കലുകൾ: എന്ത് സംശയവും
              WhatsApp-ൽ ചോദിക്കാം. Ask your advisor anything about network hospitals, cashless
              claims, inclusions and exclusions.
            </p>
            <div className="talk-ctas">
              <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="btn btn-secondary">
                <MessageCircle size={18} />
                WhatsApp
              </a>
              <a href={PHONE_TEL} className="btn btn-outline">
                <Phone size={18} />
                {PHONE_DISPLAY}
              </a>
            </div>
          </div>

          <div className="phone-mockup-wrap">
            <div className="iphone-frame">
              <div className="iphone-screen">
                <div className="iphone-status">
                  <span>9:41</span>
                  <span>5G · 100%</span>
                </div>
                <div className="wa-header">
                  <div className="wa-avatar">IP</div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.86rem' }}>
                      Advisor · InsurePath
                    </div>
                    <div style={{ fontSize: '0.7rem', opacity: 0.85 }}>online</div>
                  </div>
                </div>
                <div className="wa-chat-body">
                  <span className="wa-date-chip">Today</span>
                  <div className="wa-msg user">
                    അമ്മയ്ക്ക് 62 വയസ്സ്, പ്രമേഹം ഉണ്ട്. ഏത് പ്ലാൻ നല്ലത്?
                    <span className="wa-time">10:02 ✓✓</span>
                  </div>
                  <div className="wa-msg agent">
                    2–3 അനുയോജ്യമായ പ്ലാനുകളുടെ പ്രീമിയം അയച്ചുതരാം. വെയിറ്റിംഗ് പീരിയഡും
                    വിശദീകരിക്കാം.
                    <span className="wa-time">10:04</span>
                  </div>
                  <div className="wa-msg user">
                    ക്യാഷ്ലെസ്സ് ക്ലെയിം അടുത്തുള്ള ആശുപത്രിയിൽ കിട്ടുമോ?
                    <span className="wa-time">10:05 ✓✓</span>
                  </div>
                  <div className="wa-msg agent">
                    നെറ്റ്വർക്ക് ആശുപത്രി ലിസ്റ്റ് നോക്കി പറഞ്ഞുതരാം.
                    <span className="wa-time">10:06</span>
                  </div>
                </div>
                <div className="wa-footer-bar">
                  <div className="wa-input-pill">Message</div>
                  <div className="wa-mic-btn">
                    <Mic size={14} />
                  </div>
                </div>
              </div>
            </div>
            <span className="mockup-caption">ഉദാഹരണ ചാറ്റ് · Sample chat</span>
          </div>
        </div>
      </section>

      <section id="services" className="services-section">
        <div className="container">
          <span className="section-eyebrow">സേവനങ്ങൾ · Services</span>
          <h2 className="section-title">ആദ്യ ചോദ്യം മുതൽ ക്ലെയിം വരെ</h2>
          <p className="section-subtitle">One advisor from your first question to your claim.</p>

          <div className="cards-grid-3">
            {SERVICES_LIST.map((srv) => (
              <article key={srv.title} className="service-card">
                <div className="service-icon">
                  <ServiceIcon name={srv.icon} />
                </div>
                <h3>{srv.title}</h3>
                <p>{srv.desc}</p>
              </article>
            ))}
          </div>

          <div className="services-strip">
            {SERVICES_STRIP.map((item, idx) => (
              <div key={item.title} className="strip-item">
                <h4>
                  {idx === 0 && <ShieldCheck size={18} />}
                  {idx === 1 && <MessageCircle size={18} />}
                  {idx === 2 && <Hospital size={18} />}
                  {item.title}
                </h4>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
