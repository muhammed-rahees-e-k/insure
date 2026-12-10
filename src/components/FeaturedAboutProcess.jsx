import { useState } from 'react';
import {
  CheckCircle2,
  Phone,
  MessageCircle,
  BadgeCheck,
  ArrowRight,
  X,
} from 'lucide-react';
import {
  FEATURED_PLANS,
  PROCESS_STEPS,
  PROCESS_HIGHLIGHTS,
  WHATSAPP_URL,
  PHONE_TEL,
  AGENT_NAME,
  AGENCY_CODE,
  APPOINTMENT_DATE,
  OFFICE_CODE,
} from '../data/siteData';

export default function FeaturedAboutProcess() {
  const [selectedPlan, setSelectedPlan] = useState(null);

  return (
    <>
      <section id="featured" className="featured-section">
        <div className="container">
          <span className="section-eyebrow">Featured plans</span>
          <h2 className="section-title">ഉപഭോക്താക്കൾ കൂടുതൽ ചോദിക്കുന്ന പ്ലാനുകൾ</h2>

          <div className="cards-grid-2">
            {FEATURED_PLANS.map((plan) => (
              <article key={plan.id} className="featured-card">
                <div>
                  <span className="plan-tag">{plan.tag}</span>
                  <h3>{plan.title}</h3>
                  <p>{plan.desc}</p>
                </div>
                <div>
                  <button
                    type="button"
                    className="btn btn-outline"
                    onClick={() => setSelectedPlan(plan)}
                  >
                    {plan.cta}
                    <ArrowRight size={16} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="about-section">
        <div className="container about-grid">
          <div>
            <span className="section-eyebrow">ഞങ്ങളെക്കുറിച്ച് · About us</span>
            <h2 className="section-title">ഓരോ കുടുംബത്തിനും വിശ്വസിക്കാവുന്ന ആരോഗ്യ സംരക്ഷണം</h2>
            <p className="section-subtitle">
              InsurePath.in is an authorised Star Health and Allied Insurance Co. Ltd. advisory in
              Kerala (Kottakkal branch), helping individuals, families, senior citizens, and Gulf
              pravasis choose the right health cover and assisting with renewals and hospital
              claims.
            </p>

            <ul className="about-bullets">
              <li>
                <CheckCircle2 size={20} color="#770aaa" style={{ flexShrink: 0, marginTop: 2 }} />
                <span>വെയിറ്റിംഗ് പീരിയഡ്, കോ-പേ, കവറേജ് എല്ലാം മലയാളത്തിൽ വിശദീകരിക്കും</span>
              </li>
              <li>
                <CheckCircle2 size={20} color="#770aaa" style={{ flexShrink: 0, marginTop: 2 }} />
                <span>2–3 അനുയോജ്യമായ പ്ലാനുകളുടെ പ്രീമിയം WhatsApp-ൽ അയച്ചുതരും</span>
              </li>
              <li>
                <CheckCircle2 size={20} color="#770aaa" style={{ flexShrink: 0, marginTop: 2 }} />
                <span>പോളിസി എടുത്ത ശേഷവും പുതുക്കലിനും ക്ലെയിമിനും സഹായം</span>
              </li>
            </ul>

            <div className="agent-id-badge">
              <BadgeCheck size={36} color="#770aaa" style={{ flexShrink: 0 }} />
              <div>
                <div style={{ fontWeight: 800, color: '#1d1351', fontSize: '0.95rem' }}>
                  Star Health Authorised Agent ID Verified
                </div>
                <div style={{ fontSize: '0.82rem', color: '#4b4968' }}>
                  Star Health ഏജന്റ് ഐഡി കാർഡ് · Kottakkal Branch (181323) · Kerala
                </div>
              </div>
            </div>
          </div>

          <aside className="agent-card" aria-label="ഏജന്റ് വിവരങ്ങൾ · Agent details">
            <div className="agent-card-top">InsurePath.in · Health insurance advisory · Kerala</div>
            <h3>{AGENT_NAME}</h3>
            <p className="agent-card-role">
              Authorised Agent, Star Health and Allied Insurance Co. Ltd.
            </p>

            <div className="agent-meta-grid">
              <div className="agent-meta-item">
                <span>ഏജൻസി കോഡ്</span>
                <strong>{AGENCY_CODE}</strong>
              </div>
              <div className="agent-meta-item">
                <span>ബ്രാഞ്ച്</span>
                <strong>കോട്ടക്കൽ ({OFFICE_CODE})</strong>
              </div>
              <div className="agent-meta-item">
                <span>ഏജന്റ് ആയത്</span>
                <strong>{APPOINTMENT_DATE} മുതൽ</strong>
              </div>
              <div className="agent-meta-item">
                <span>സ്ഥലം · ഭാഷ</span>
                <strong>കേരളം · മലയാളം, EN</strong>
              </div>
            </div>

            <div style={{ display: 'flex', gap: 10 }}>
              <a href={PHONE_TEL} className="btn btn-outline-light" style={{ flex: 1 }}>
                <Phone size={16} />
                Call
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary"
                style={{ flex: 1 }}
              >
                <MessageCircle size={16} />
                WhatsApp
              </a>
            </div>
          </aside>
        </div>
      </section>

      <section className="process-section">
        <div className="container">
          <span className="section-eyebrow">എങ്ങനെ · How it works</span>
          <h2 className="section-title">പോളിസി എടുക്കുന്ന വിധം</h2>

          <div className="cards-grid-4" style={{ marginTop: 28 }}>
            {PROCESS_STEPS.map((step) => (
              <div key={step.num} className="step-card">
                <div className="step-num">{step.num}</div>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            ))}
          </div>

          <div className="process-highlights">
            {PROCESS_HIGHLIGHTS.map((item) => (
              <div key={item.value} className="highlight-pill">
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {selectedPlan && (
        <div className="modal-backdrop" onClick={() => setSelectedPlan(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close"
              onClick={() => setSelectedPlan(null)}
              aria-label="Close modal"
            >
              <X size={18} />
            </button>
            <span className="plan-tag">{selectedPlan.tag}</span>
            <h3 style={{ fontSize: '1.45rem', color: '#1d1351', marginBottom: 10 }}>
              {selectedPlan.title}
            </h3>
            <p style={{ color: '#4b4968', marginBottom: 18 }}>{selectedPlan.desc}</p>

            <h4 style={{ color: '#1d1351', marginBottom: 10, fontSize: '0.98rem' }}>
              പ്രധാന സവിശേഷതകൾ (Key Highlights):
            </h4>
            <ul className="about-bullets" style={{ marginBottom: 24 }}>
              {selectedPlan.highlights.map((item) => (
                <li key={item}>
                  <CheckCircle2 size={18} color="#770aaa" style={{ flexShrink: 0, marginTop: 2 }} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <a
                href="#quote"
                className="btn btn-primary"
                onClick={() => setSelectedPlan(null)}
              >
                സൗജന്യ ക്വട്ടേഷൻ നേടൂ
              </a>
              <a
                href={`${WHATSAPP_URL}?text=${encodeURIComponent(
                  `ഹലോ InsurePath, എനിക്ക് ${selectedPlan.title} പ്ലാനിനെക്കുറിച്ച് അറിയണം.`
                )}`}
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline"
              >
                <MessageCircle size={17} />
                WhatsApp-ൽ ചോദിക്കാം
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
