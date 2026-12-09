import { useState } from 'react';
import { Menu, X, ShieldCheck } from 'lucide-react';
import { WHATSAPP_URL } from '../data/siteData';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const renewUrl = `${WHATSAPP_URL}?text=${encodeURIComponent('പോളിസി പുതുക്കാൻ (Renew)')}`;

  return (
    <>
      <div className="utility-bar">
        <div className="container utility-inner">
          <span>
            Authorised Agent of Star Health and Allied Insurance Co. Ltd. · അംഗീകൃത ഏജന്റ് · Not
            the insurer&apos;s official website
          </span>
          <div className="utility-links">
            <a href="/blog/">Blog</a>
            <a href="#faq">FAQ</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
      </div>

      <header className="site-header">
        <div className="container navbar-inner">
          <a href="#top" className="brand-logo" aria-label="InsurePath.in Home">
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
                <a href="#plans">Health Insurance</a>
              </li>
              <li>
                <a href="#featured">Star Assure</a>
              </li>
              <li>
                <a href="#services">Services</a>
              </li>
              <li>
                <a href="#about">About</a>
              </li>
              <li>
                <a href="/blog/">ബ്ലോഗ്</a>
              </li>
              <li>
                <a href="#contact">Contact</a>
              </li>
            </ul>
          </nav>

          <div className="nav-ctas">
            <a href="#quote" className="btn btn-primary">
              Get Quote
            </a>
            <a href={renewUrl} target="_blank" rel="noreferrer" className="btn btn-outline">
              Renew
            </a>
            <a href="#services" className="btn btn-outline">
              Claim Help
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
              <a href="#plans" onClick={() => setMenuOpen(false)}>
                Health Insurance
              </a>
            </li>
            <li>
              <a href="#featured" onClick={() => setMenuOpen(false)}>
                Star Assure
              </a>
            </li>
            <li>
              <a href="#services" onClick={() => setMenuOpen(false)}>
                Services
              </a>
            </li>
            <li>
              <a href="#about" onClick={() => setMenuOpen(false)}>
                About
              </a>
            </li>
            <li>
              <a href="/blog/" onClick={() => setMenuOpen(false)}>
                ബ്ലോഗ്
              </a>
            </li>
            <li>
              <a href="#contact" onClick={() => setMenuOpen(false)}>
                Contact
              </a>
            </li>
          </ul>
          <div style={{ display: 'flex', gap: 10 }}>
            <a
              href={renewUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline"
              style={{ flex: 1 }}
            >
              Renew
            </a>
            <a
              href="#services"
              className="btn btn-outline"
              style={{ flex: 1 }}
              onClick={() => setMenuOpen(false)}
            >
              Claim Help
            </a>
          </div>
        </div>
      </header>
    </>
  );
}
