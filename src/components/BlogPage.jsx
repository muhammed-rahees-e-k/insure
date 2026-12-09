import { useState } from 'react';
import {
  ArrowRight,
  ArrowUp,
  MessageCircle,
  ShieldCheck,
  X,
  Menu,
} from 'lucide-react';
import {
  BLOG_INDEX_CARDS,
  STANDALONE_POSTS,
  GUIDE_BENEFITS,
  GUIDE_YOUNG,
  GUIDE_TERMS,
  GUIDE_CLAIM_CASHLESS,
  GUIDE_CLAIM_REIMBURSEMENT,
  GUIDE_CLAIM_DOCS,
  GUIDE_OFFICE_POINTS,
} from '../data/blogData';
import { WHATSAPP_URL } from '../data/siteData';

export default function BlogPage() {
  const [selectedPost, setSelectedPost] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const waWithTopic = (topic) =>
    `${WHATSAPP_URL}?text=${encodeURIComponent(`ഹലോ InsurePath, എനിക്ക് "${topic}" കുറിച്ച് അറിയണം.`)}`;

  return (
    <>
      <div className="utility-bar">
        <div className="container utility-inner">
          <span>Star Health Insurance · Authorised Agent · അംഗീകൃത ഏജന്റ്</span>
          <div className="utility-links">
            <a href="/">Home</a>
            <a href="/#contact">Contact</a>
          </div>
        </div>
      </div>

      <header className="site-header">
        <div className="container navbar-inner">
          <a href="/" className="brand-logo" aria-label="InsurePath.in – ഹോം">
            <span
              style={{
                width: 36,
                height: 36,
                borderRadius: 10,
                background: 'linear-gradient(135deg, #770aaa 0%, #1d1351 100%)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#ffffff',
              }}
            >
              <ShieldCheck size={20} />
            </span>
            <span>
              Insure<span className="accent">Path</span>
              <span className="dot">.in</span>
            </span>
          </a>

          <nav aria-label="പ്രധാന മെനു">
            <ul className="nav-links">
              <li>
                <a href="/">ഹോം</a>
              </li>
              <li>
                <a href="/blog/" aria-current="page" className="nav-active-pill">
                  ബ്ലോഗ്
                </a>
              </li>
              <li>
                <a href="/#contact">ബന്ധപ്പെടുക</a>
              </li>
            </ul>
          </nav>

          <div className="nav-ctas">
            <a href="/#quote" className="btn btn-primary">
              ക്വട്ടേഷൻ
            </a>
            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        <div className={`mobile-drawer ${menuOpen ? 'open' : ''}`}>
          <ul>
            <li>
              <a href="/" onClick={() => setMenuOpen(false)}>
                ഹോം
              </a>
            </li>
            <li>
              <a href="/blog/" onClick={() => setMenuOpen(false)}>
                ബ്ലോഗ്
              </a>
            </li>
            <li>
              <a href="/#contact" onClick={() => setMenuOpen(false)}>
                ബന്ധപ്പെടുക
              </a>
            </li>
          </ul>
        </div>
      </header>

      <main id="blog-top">
        <section className="blog-hero">
          <div className="container">
            <span className="blog-hero-badge">ബ്ലോഗ്</span>
            <h1>ഹെൽത്ത് ഇൻഷുറൻസ് – അറിയേണ്ടതെല്ലാം മലയാളത്തിൽ</h1>
            <p>
              പോളിസി എടുക്കുന്നതിന് മുൻപ് ഓരോരുത്തരും അറിഞ്ഞിരിക്കേണ്ട കാര്യങ്ങൾ, ലളിതമായ
              ഭാഷയിൽ. സംശയങ്ങൾ ഉണ്ടെങ്കിൽ WhatsApp-ൽ ചോദിക്കാം.
            </p>
          </div>
        </section>

        <section className="blog-index-section">
          <div className="container">
            <span className="section-eyebrow">ഉള്ളടക്കം · Index</span>
            <h2 className="section-title">ലേഖനങ്ങളും ഗൈഡുകളും</h2>
            <nav aria-label="ലേഖനങ്ങൾ" className="blog-index-grid">
              {BLOG_INDEX_CARDS.map((card) => (
                <a key={card.href} href={card.href} className="blog-index-card">
                  <h3>{card.title}</h3>
                  <p>{card.desc}</p>
                </a>
              ))}
            </nav>
          </div>
        </section>

        <section className="blog-content-wrap">
          <div className="container">
            <div className="blog-article-stack">
              {STANDALONE_POSTS.map((post) => (
                <article key={post.id} id={post.id} className="blog-article-card">
                  <span className="plan-tag">{post.tag}</span>
                  <h2>{post.title}</h2>
                  <p className="lead">{post.desc}</p>

                  {post.bullets && (
                    <ul className="blog-list">
                      {post.bullets.map((b) => (
                        <li key={b.label}>
                          <strong>{b.label}:</strong> {b.detail}
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="blog-ctas">
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => setSelectedPost(post)}
                    >
                      മുഴുവൻ വായിക്കാം
                      <ArrowRight size={16} />
                    </button>
                    <a
                      href={waWithTopic(post.title)}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-outline"
                    >
                      <MessageCircle size={16} />
                      WhatsApp-ൽ ചോദിക്കാം
                    </a>
                  </div>
                </article>
              ))}

              {/* Guide 1: #benefits */}
              <article id="benefits" className="blog-article-card tinted">
                <span className="plan-tag">അടിസ്ഥാനം</span>
                <h2>ഹെൽത്ത് ഇൻഷുറൻസ് എടുക്കുന്നതിന്റെ 10 പ്രധാന ഗുണങ്ങൾ</h2>
                <p className="lead">
                  ഒരു സാധാരണ ശസ്ത്രക്രിയയ്ക്ക് പോലും ഇന്ന് സ്വകാര്യ ആശുപത്രികളിൽ ലക്ഷങ്ങൾ
                  ചെലവാകും. വർഷങ്ങൾ കൊണ്ട് ഉണ്ടാക്കിയ സമ്പാദ്യം ഒരൊറ്റ ആശുപത്രി വാസം കൊണ്ട്
                  തീർന്നു പോകാതിരിക്കാനാണ് ഹെൽത്ത് ഇൻഷുറൻസ്. പ്രധാന ഗുണങ്ങൾ ഇവയാണ്:
                </p>
                <ul className="blog-list">
                  {GUIDE_BENEFITS.map((item) => (
                    <li key={item.title}>
                      <strong>{item.title}</strong> — {item.desc}
                    </li>
                  ))}
                </ul>
                <div className="blog-note-box">
                  ഓരോ പ്ലാനിലും കവറേജും പരിധികളും വ്യത്യസ്തമാണ്. നിങ്ങളുടെ പ്ലാനിൽ എന്തൊക്കെ
                  ഉണ്ടെന്ന് ഞാൻ പോളിസി വേഡിംഗ് നോക്കി വിശദീകരിച്ചു തരാം.
                </div>
                <div className="blog-ctas">
                  <a href="/#quote" className="btn btn-primary">
                    സൗജന്യ ക്വട്ടേഷൻ ചോദിക്കാം
                  </a>
                  <a
                    href={waWithTopic('ഹെൽത്ത് ഇൻഷുറൻസിന്റെ 10 ഗുണങ്ങൾ')}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-outline"
                  >
                    <MessageCircle size={16} />
                    WhatsApp-ൽ ചോദിക്കാം
                  </a>
                </div>
              </article>

              {/* Guide 2: #young */}
              <article id="young" className="blog-article-card">
                <span className="plan-tag">പ്ലാനിംഗ്</span>
                <h2>ഹെൽത്ത് ഇൻഷുറൻസ് ചെറുപ്പത്തിലേ എടുക്കണം – എന്തുകൊണ്ട്?</h2>
                <p className="lead">
                  “ഇപ്പോൾ എനിക്ക് ഒരു അസുഖവുമില്ലല്ലോ” എന്നതാണ് പലരും പോളിസി മാറ്റി വെക്കാൻ പറയുന്ന
                  കാരണം. പക്ഷേ അസുഖമില്ലാത്തപ്പോഴാണ് പോളിസി എടുക്കാൻ ഏറ്റവും നല്ല സമയം.
                </p>
                {GUIDE_YOUNG.map((item) => (
                  <div key={item.title}>
                    <h3>{item.title}</h3>
                    <p style={{ color: '#4b4968', fontSize: '0.95rem', lineHeight: 1.7 }}>
                      {item.desc}
                    </p>
                  </div>
                ))}
                <div className="blog-ctas">
                  <a href="/#quote" className="btn btn-primary">
                    എന്റെ പ്രായത്തിന് പ്രീമിയം എത്ര?
                  </a>
                </div>
              </article>

              {/* Guide 3: #terms */}
              <article id="terms" className="blog-article-card tinted">
                <span className="plan-tag">അറിവ്</span>
                <h2>പോളിസിയിലെ പ്രധാന വാക്കുകൾ – ലളിതമായി</h2>
                <p className="lead">
                  പോളിസി ഡോക്യുമെന്റിലെ ഇംഗ്ലീഷ് വാക്കുകൾ മനസ്സിലാകാതെ പോകരുത്. ഇവയാണ് ഏറ്റവും
                  പ്രധാനപ്പെട്ടവ:
                </p>
                <ul className="blog-list">
                  {GUIDE_TERMS.map((item) => (
                    <li key={item.term}>
                      <strong>{item.term}:</strong> {item.desc}
                    </li>
                  ))}
                </ul>
                <div className="blog-ctas">
                  <a
                    href={waWithTopic('പോളിസിയിലെ പ്രധാന വാക്കുകൾ')}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-primary"
                  >
                    <MessageCircle size={16} />
                    സംശയം WhatsApp-ൽ ചോദിക്കാം
                  </a>
                </div>
              </article>

              {/* Guide 4: #claim */}
              <article id="claim" className="blog-article-card">
                <span className="plan-tag">ക്ലെയിം</span>
                <h2>ക്ലെയിം ചെയ്യുന്ന വിധം – ഘട്ടം ഘട്ടമായി</h2>

                <h3>ക്യാഷ്ലെസ്സ് ക്ലെയിം (നെറ്റ്വർക്ക് ആശുപത്രിയിൽ)</h3>
                <ul className="blog-list">
                  {GUIDE_CLAIM_CASHLESS.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ul>

                <h3>റീഇംബേഴ്സ്മെന്റ് ക്ലെയിം (നെറ്റ്വർക്കിൽ ഇല്ലാത്ത ആശുപത്രി)</h3>
                <ul className="blog-list">
                  {GUIDE_CLAIM_REIMBURSEMENT.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ul>

                <h3>സൂക്ഷിക്കേണ്ട രേഖകൾ</h3>
                <ul className="blog-list">
                  {GUIDE_CLAIM_DOCS.map((doc) => (
                    <li key={doc}>{doc}</li>
                  ))}
                </ul>

                <div className="blog-note-box">
                  InsurePath വഴി പോളിസി എടുത്തവർക്ക് ക്ലെയിം സമയത്ത് രേഖകൾ തയ്യാറാക്കാനും
                  കമ്പനിയുമായി ബന്ധപ്പെടാനും പൂർണ്ണ സഹായം നൽകും.
                </div>
                <div className="blog-ctas">
                  <a
                    href={waWithTopic('ക്ലെയിം സഹായം')}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-primary"
                  >
                    <MessageCircle size={16} />
                    ക്ലെയിം സഹായം വേണോ?
                  </a>
                </div>
              </article>

              {/* Guide 5: #office */}
              <article id="office" className="blog-article-card tinted">
                <span className="plan-tag">പ്ലാനിംഗ്</span>
                <h2>ഓഫീസിൽ നിന്നുള്ള ഇൻഷുറൻസ് മാത്രം മതിയോ?</h2>
                <p className="lead">
                  കമ്പനി തരുന്ന ഗ്രൂപ്പ് ഹെൽത്ത് ഇൻഷുറൻസ് നല്ലതാണ്, പക്ഷേ അത് മാത്രം ആശ്രയിക്കുന്നത്
                  അപകടമാണ്:
                </p>
                <ul className="blog-list">
                  {GUIDE_OFFICE_POINTS.map((pt) => (
                    <li key={pt.title}>
                      <strong>{pt.title}:</strong> {pt.desc}
                    </li>
                  ))}
                </ul>
                <div className="blog-note-box">
                  <strong>നല്ല വഴി:</strong> ഓഫീസ് ഇൻഷുറൻസിനൊപ്പം സ്വന്തമായി ഒരു ഫാമിലി ഫ്ലോട്ടർ
                  പോളിസി കൂടി എടുക്കുക. ബജറ്റ് കുറവാണെങ്കിൽ കുറഞ്ഞ പ്രീമിയത്തിൽ ഒരു സൂപ്പർ
                  ടോപ്-അപ്പ് പ്ലാനും പരിഗണിക്കാം.
                </div>
                <div className="blog-ctas">
                  <a href="/#quote" className="btn btn-primary">
                    എനിക്ക് ഏത് പ്ലാൻ?
                  </a>
                </div>
              </article>
            </div>

            <div style={{ marginTop: 32 }}>
              <a href="#blog-top" className="btn btn-outline">
                <ArrowUp size={16} />
                മുകളിലേക്ക്
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
            <a href="/" style={{ fontWeight: 800, fontSize: '1.2rem', color: '#ffffff' }}>
              InsurePath.in
            </a>
          </div>
          <div className="footer-disclaimer" style={{ marginTop: 0 }}>
            InsurePath.in · Star Health and Allied Insurance Co. Ltd. (IRDAI Reg. No. 129)
            അംഗീകൃത ഏജന്റ്, ഏജൻസി കോഡ് SHABA0000854617. ഈ ലേഖനങ്ങൾ പൊതുവായ അറിവിന് വേണ്ടി
            മാത്രമാണ്. കവറേജ്, നിബന്ധനകൾ, ഒഴിവാക്കലുകൾ എന്നിവയ്ക്ക് പോളിസി വേഡിംഗ് / സെയിൽസ്
            ബ്രോഷർ ശ്രദ്ധാപൂർവ്വം വായിക്കുക. ഇൻഷുറൻസ് അഭ്യർത്ഥനയുടെ വിഷയമാണ്.
          </div>
        </div>
      </footer>

      <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="floating-wa">
        <MessageCircle size={18} />
        WhatsApp
      </a>

      {selectedPost && (
        <div className="modal-backdrop" onClick={() => setSelectedPost(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close"
              onClick={() => setSelectedPost(null)}
              aria-label="Close article"
            >
              <X size={18} />
            </button>
            <span className="plan-tag">{selectedPost.tag}</span>
            <h3 style={{ fontSize: '1.35rem', color: '#1d1351', marginBottom: 12 }}>
              {selectedPost.title}
            </h3>
            <p style={{ color: '#4b4968', lineHeight: 1.75, marginBottom: 16 }}>
              {selectedPost.desc}
            </p>
            {selectedPost.fullContent?.map((para) => (
              <p key={para} style={{ color: '#031c52', lineHeight: 1.75, marginBottom: 12 }}>
                {para}
              </p>
            ))}
            <div className="blog-ctas" style={{ marginTop: 22 }}>
              <a href="/#quote" className="btn btn-primary">
                സൗജന്യ ക്വട്ടേഷൻ ചോദിക്കുക
              </a>
              <a
                href={waWithTopic(selectedPost.title)}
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
