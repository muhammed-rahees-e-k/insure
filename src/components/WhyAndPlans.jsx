import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  WHY_STATS,
  HEALTH_PLANS,
  SPECIAL_PLANS,
  EXISTING_CUSTOMER_PLANS,
} from '../data/siteData';

export default function WhyAndPlans() {
  const [customerTab, setCustomerTab] = useState('new');
  const [planSubTab, setPlanSubTab] = useState('health');

  const cards =
    customerTab === 'existing'
      ? EXISTING_CUSTOMER_PLANS
      : planSubTab === 'special'
      ? SPECIAL_PLANS
      : HEALTH_PLANS;

  return (
    <>
      <section className="why-section">
        <div className="container why-grid">
          <div>
            <h2 className="section-title">Why InsurePath?</h2>
            <p className="section-subtitle">
              പ്രായം, കുടുംബം, നിലവിലുള്ള അസുഖങ്ങൾ, ബജറ്റ് എന്നിവ നോക്കി അനുയോജ്യമായ Star Health
              പ്ലാൻ തിരഞ്ഞെടുക്കാൻ സഹായിക്കുന്നു. പോളിസി എടുത്ത ശേഷം പുതുക്കലിനും ക്ലെയിമിനും
              കൂടെയുണ്ട്.
            </p>
          </div>

          <div className="stats-grid">
            {WHY_STATS.map((item) => (
              <div key={item.value} className="stat-card">
                <div className="stat-value">{item.value}</div>
                <div className="stat-label">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="plans" className="plans-section">
        <div className="container">
          <span className="section-eyebrow">Plans · പോളിസികൾ</span>
          <h2 className="section-title">നിങ്ങൾക്ക് അനുയോജ്യമായ പ്ലാൻ തിരഞ്ഞെടുക്കൂ</h2>

          <div className="plans-tabs-bar">
            <div className="tab-group" role="tablist" aria-label="Customer type">
              <button
                type="button"
                className={`tab-btn ${customerTab === 'new' ? 'active' : ''}`}
                onClick={() => setCustomerTab('new')}
              >
                I Am New Here
              </button>
              <button
                type="button"
                className={`tab-btn ${customerTab === 'existing' ? 'active' : ''}`}
                onClick={() => setCustomerTab('existing')}
              >
                Existing Customer
              </button>
            </div>

            {customerTab === 'new' && (
              <div style={{ display: 'flex', gap: 8 }} role="tablist" aria-label="Plan category">
                <button
                  type="button"
                  className={`subtab-btn ${planSubTab === 'health' ? 'active' : ''}`}
                  onClick={() => setPlanSubTab('health')}
                >
                  Health Plans
                </button>
                <button
                  type="button"
                  className={`subtab-btn ${planSubTab === 'special' ? 'active' : ''}`}
                  onClick={() => setPlanSubTab('special')}
                >
                  Special Plans
                </button>
              </div>
            )}
          </div>

          <div className="cards-grid-4">
            {cards.map((card) => (
              <article key={card.title} className="plan-card">
                <div>
                  <span className="plan-tag">{card.tag}</span>
                  <h3>{card.title}</h3>
                  <p>{card.desc}</p>
                </div>
                <a
                  href={card.href === '#assure-detail' ? '#featured' : card.href}
                  className="plan-card-link"
                >
                  {card.cta}
                  <ArrowRight size={15} />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
