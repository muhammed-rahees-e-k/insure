import { useState } from 'react';
import { MessageCircle, CheckCircle2 } from 'lucide-react';
import { KERALA_DISTRICTS, WHATSAPP_URL } from '../data/siteData';

const MEMBER_OPTIONS = ['ഞാൻ', 'ഭാര്യ/ഭർത്താവ്', 'കുട്ടികൾ', 'അച്ഛൻ', 'അമ്മ'];

export default function QuoteForm() {
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [district, setDistrict] = useState('');
  const [planType, setPlanType] = useState('ഉറപ്പില്ല – നിർദ്ദേശിക്കൂ');
  const [members, setMembers] = useState(['ഞാൻ']);
  const [eldestAge, setEldestAge] = useState('');
  const [childrenCount, setChildrenCount] = useState('0');
  const [sumInsured, setSumInsured] = useState('₹10 ലക്ഷം');
  const [hasIllness, setHasIllness] = useState('ഇല്ല');
  const [callTime, setCallTime] = useState('എപ്പോഴും');
  const [existingPolicy, setExistingPolicy] = useState('ഇല്ല');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const toggleMember = (member) => {
    setMembers((prev) =>
      prev.includes(member) ? prev.filter((m) => m !== member) : [...prev, member]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const text = [
      '*InsurePath.in – സൗജന്യ ക്വട്ടേഷൻ അഭ്യർത്ഥന*',
      `പേര്: ${name}`,
      `മൊബൈൽ: ${mobile}`,
      district ? `ജില്ല: ${district}` : null,
      `പ്ലാൻ തരം: ${planType}`,
      `അംഗങ്ങൾ: ${members.join(', ') || 'ഞാൻ'}`,
      `ഏറ്റവും മുതിർന്ന അംഗത്തിന്റെ പ്രായം: ${eldestAge}`,
      `കുട്ടികളുടെ എണ്ണം: ${childrenCount}`,
      `സം ഇൻഷ്വേർഡ്: ${sumInsured}`,
      `നിലവിലുള്ള അസുഖങ്ങൾ: ${hasIllness}`,
      `വിളിക്കാൻ സൗകര്യമുള്ള സമയം: ${callTime}`,
      `ഇപ്പോൾ ഹെൽത്ത് പോളിസി ഉണ്ടോ?: ${existingPolicy}`,
      notes ? `കൂടുതൽ വിവരങ്ങൾ: ${notes}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    setSubmitted(true);
    window.open(`${WHATSAPP_URL}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="quote" className="quote-section">
      <div className="container">
        <div className="quote-box">
          <span className="section-eyebrow">സൗജന്യ ക്വട്ടേഷൻ · Free quote</span>
          <h2 className="section-title">ക്വട്ടേഷൻ ഫോം</h2>
          <p className="section-subtitle">
            വിവരങ്ങൾ നൽകി “ക്വട്ടേഷൻ ചോദിക്കുക” അമർത്തുക. തുടർന്ന് WhatsApp വഴി നേരിട്ട്
            അയക്കാം.
          </p>

          <form onSubmit={handleSubmit} className="quote-form-grid">
            <div className="form-group">
              <label className="form-label" htmlFor="q-name">
                പേര് *
              </label>
              <input
                id="q-name"
                type="text"
                className="form-input"
                placeholder="ഉദാ: രാജേഷ് കുമാർ"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="q-mobile">
                മൊബൈൽ നമ്പർ *
              </label>
              <input
                id="q-mobile"
                type="tel"
                className="form-input"
                placeholder="10 അക്ക നമ്പർ"
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="q-district">
                ജില്ല
              </label>
              <select
                id="q-district"
                className="form-input"
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
              >
                <option value="">തിരഞ്ഞെടുക്കുക</option>
                {KERALA_DISTRICTS.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="q-plan">
                ഏത് തരം പ്ലാൻ?
              </label>
              <select
                id="q-plan"
                className="form-input"
                value={planType}
                onChange={(e) => setPlanType(e.target.value)}
              >
                <option value="ഉറപ്പില്ല – നിർദ്ദേശിക്കൂ">ഉറപ്പില്ല – നിർദ്ദേശിക്കൂ</option>
                <option value="വ്യക്തിഗത പ്ലാൻ">വ്യക്തിഗത പ്ലാൻ</option>
                <option value="ഫാമിലി ഫ്ലോട്ടർ">ഫാമിലി ഫ്ലോട്ടർ</option>
                <option value="സീനിയർ സിറ്റിസൺ പ്ലാൻ">സീനിയർ സിറ്റിസൺ പ്ലാൻ</option>
                <option value="രോഗമുള്ളവർക്കുള്ള പ്ലാൻ">രോഗമുള്ളവർക്കുള്ള പ്ലാൻ</option>
                <option value="വനിതാ / മെറ്റേണിറ്റി">വനിതാ / മെറ്റേണിറ്റി</option>
                <option value="ടോപ്-അപ്പ്">ടോപ്-അപ്പ്</option>
              </select>
            </div>

            <div className="form-group full-width">
              <span className="form-label">ആർക്കൊക്കെ കവറേജ് വേണം? *</span>
              <div className="checkbox-row">
                {MEMBER_OPTIONS.map((member) => (
                  <label key={member} className="check-chip">
                    <input
                      type="checkbox"
                      checked={members.includes(member)}
                      onChange={() => toggleMember(member)}
                    />
                    {member}
                  </label>
                ))}
              </div>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="q-age">
                ഏറ്റവും മുതിർന്ന അംഗത്തിന്റെ പ്രായം *
              </label>
              <input
                id="q-age"
                type="number"
                min="1"
                max="100"
                className="form-input"
                placeholder="ഉദാ: 42"
                value={eldestAge}
                onChange={(e) => setEldestAge(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="q-children">
                കുട്ടികളുടെ എണ്ണം
              </label>
              <input
                id="q-children"
                type="number"
                min="0"
                max="10"
                className="form-input"
                placeholder="0"
                value={childrenCount}
                onChange={(e) => setChildrenCount(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="q-sum">
                എത്ര രൂപയുടെ കവറേജ് (സം ഇൻഷ്വേർഡ്)?
              </label>
              <select
                id="q-sum"
                className="form-input"
                value={sumInsured}
                onChange={(e) => setSumInsured(e.target.value)}
              >
                <option value="ഉറപ്പില്ല">ഉറപ്പില്ല</option>
                <option value="₹3 ലക്ഷം">₹3 ലക്ഷം</option>
                <option value="₹5 ലക്ഷം">₹5 ലക്ഷം</option>
                <option value="₹10 ലക്ഷം">₹10 ലക്ഷം</option>
                <option value="₹15 ലക്ഷം">₹15 ലക്ഷം</option>
                <option value="₹25 ലക്ഷം">₹25 ലക്ഷം</option>
                <option value="₹50 ലക്ഷം+">₹50 ലക്ഷം+</option>
              </select>
            </div>

            <div className="form-group">
              <span className="form-label">ആർക്കെങ്കിലും നിലവിൽ അസുഖങ്ങൾ ഉണ്ടോ?</span>
              <div className="radio-row">
                {['ഇല്ല', 'ഉണ്ട്'].map((opt) => (
                  <label key={opt} className="check-chip">
                    <input
                      type="radio"
                      name="illness"
                      value={opt}
                      checked={hasIllness === opt}
                      onChange={() => setHasIllness(opt)}
                    />
                    {opt}
                  </label>
                ))}
              </div>
              <small style={{ color: '#4b4968', fontSize: '0.78rem' }}>
                ഉദാ: പ്രമേഹം, ബിപി, തൈറോയ്ഡ്, ഹൃദ്രോഗം
              </small>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="q-time">
                വിളിക്കാൻ സൗകര്യമുള്ള സമയം
              </label>
              <select
                id="q-time"
                className="form-input"
                value={callTime}
                onChange={(e) => setCallTime(e.target.value)}
              >
                <option value="എപ്പോഴും">എപ്പോഴും</option>
                <option value="രാവിലെ (9–12)">രാവിലെ (9–12)</option>
                <option value="ഉച്ചയ്ക്ക് ശേഷം (12–4)">ഉച്ചയ്ക്ക് ശേഷം (12–4)</option>
                <option value="വൈകുന്നേരം (4–8)">വൈകുന്നേരം (4–8)</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="q-existing">
                ഇപ്പോൾ ഹെൽത്ത് പോളിസി ഉണ്ടോ?
              </label>
              <select
                id="q-existing"
                className="form-input"
                value={existingPolicy}
                onChange={(e) => setExistingPolicy(e.target.value)}
              >
                <option value="ഇല്ല">ഇല്ല</option>
                <option value="ഉണ്ട് – പുതുക്കാൻ / പോർട്ട് ചെയ്യാൻ">
                  ഉണ്ട് – പുതുക്കാൻ / പോർട്ട് ചെയ്യാൻ
                </option>
                <option value="ഉണ്ട് – ഓഫീസ് പോളിസി മാത്രം">ഉണ്ട് – ഓഫീസ് പോളിസി മാത്രം</option>
              </select>
            </div>

            <div className="form-group full-width">
              <label className="form-label" htmlFor="q-notes">
                കൂടുതൽ വിവരങ്ങൾ / ചോദ്യങ്ങൾ
              </label>
              <textarea
                id="q-notes"
                rows="3"
                className="form-input"
                placeholder="ഉദാ: അമ്മയ്ക്ക് പ്രമേഹം ഉണ്ട്, വാർഷിക ബജറ്റ് ₹20,000"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>

            <div className="form-group full-width" style={{ marginTop: 6 }}>
              <button
                type="submit"
                className="btn btn-primary"
                style={{ width: 'fit-content', padding: '13px 28px', fontSize: '1rem' }}
              >
                <MessageCircle size={18} />
                ക്വട്ടേഷൻ ചോദിക്കുക
              </button>
              <small style={{ color: '#4b4968', marginTop: 6 }}>
                നിങ്ങളുടെ വിവരങ്ങൾ ക്വട്ടേഷനു വേണ്ടി മാത്രം ഉപയോഗിക്കും.
              </small>
              {submitted && (
                <div
                  style={{
                    marginTop: 10,
                    padding: '10px 14px',
                    background: '#ffffff',
                    border: '1.5px solid #770aaa',
                    borderRadius: 8,
                    color: '#1d1351',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    fontSize: '0.9rem',
                    fontWeight: 600,
                  }}
                >
                  <CheckCircle2 size={18} color="#770aaa" />
                  വിവരങ്ങൾ WhatsApp-ലേക്ക് അയക്കാൻ തയ്യാറായി! 24 മണിക്കൂറിനുള്ളിൽ മറുപടി ലഭിക്കും.
                </div>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
