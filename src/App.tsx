import React, { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { ScrollToTop } from './components/ScrollToTop';
import { HomePage } from './pages/HomePage';
import { getContent } from './data/content';
import { initDemoUsers } from './data/auth';
import './styles/globals.css';

initDemoUsers();

const QueEsEstoPage = lazy(() => import('./pages/QueEsEstoPage').then(m => ({ default: m.QueEsEstoPage })));
const EquipoPage = lazy(() => import('./pages/EquipoPage').then(m => ({ default: m.EquipoPage })));
const EpisodiosPage = lazy(() => import('./pages/EpisodiosPage').then(m => ({ default: m.EpisodiosPage })));
const FrecuenciaInternaPage = lazy(() => import('./pages/FrecuenciaInternaPage').then(m => ({ default: m.FrecuenciaInternaPage })));
const ShopPage = lazy(() => import('./pages/ShopPage').then(m => ({ default: m.ShopPage })));
const ContactoPage = lazy(() => import('./pages/ContactoPage').then(m => ({ default: m.ContactoPage })));
const MiCuentaPage = lazy(() => import('./pages/MiCuentaPage').then(m => ({ default: m.MiCuentaPage })));
const AdminPage = lazy(() => import('./pages/AdminPage').then(m => ({ default: m.AdminPage })));
const UnirsePage = lazy(() => import('./pages/UnirsePage').then(m => ({ default: m.UnirsePage })));

const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center">
    <div className="loader" />
  </div>
);

const Footer: React.FC = () => {
  const content = getContent();
  const visibleLinks = content.socialLinks.filter((l: any) => l.visible);
  const navLinks = [
    { label: 'Episodios', href: '/episodios' },
    { label: 'El Proyecto', href: '/que-es-esto' },
    { label: 'Equipo', href: '/equipo' },
    { label: 'Frecuencia Interna', href: '/frecuencia-interna' },
    { label: 'Shop', href: '/shop' },
    { label: 'Contacto', href: '/contacto' },
  ];

  return (
    <footer style={{ background: '#07080f', borderTop: '1px solid rgba(255,255,255,0.04)', padding: '48px 40px' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '24px' }}>

        {/* Brand */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '12px', textDecoration: 'none' }}>
          <svg width="28" height="28" viewBox="0 0 36 36" fill="none">
            <circle cx="18" cy="18" r="16" fill="#b84040" opacity="0.8"/>
            <circle cx="13" cy="15" r="1.8" fill="#f0ece4"/>
            <circle cx="23" cy="15" r="1.8" fill="#f0ece4"/>
            <path d="M12 22 Q18 27 24 22" stroke="#f0ece4" strokeWidth="1.6" fill="none" strokeLinecap="round"/>
            <path d="M4 10 Q1 18 4 26" stroke="#b84040" strokeWidth="3" fill="none" opacity="0.7"/>
            <path d="M32 10 Q35 18 32 26" stroke="#b84040" strokeWidth="3" fill="none" opacity="0.7"/>
          </svg>
          <div>
            <div className="font-serif" style={{ fontSize: '1.1rem', fontStyle: 'italic', color: '#c8c3b8', letterSpacing: '0.04em' }}>sodaroja</div>
            <div className="font-mono" style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.58rem', letterSpacing: '0.12em', color: '#252944', marginTop: '2px' }}>© 2026</div>
          </div>
        </Link>

        {/* Nav links */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px', flexWrap: 'wrap' }}>
          {navLinks.map(l => (
            <Link key={l.href} to={l.href} style={{
              fontFamily: 'DM Mono, monospace', fontSize: '0.6rem', letterSpacing: '0.15em',
              textTransform: 'uppercase', color: '#6b7089', textDecoration: 'none', transition: 'color 0.3s',
            }}
              onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = '#a0a5c0'}
              onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = '#6b7089'}
            >{l.label}</Link>
          ))}
        </div>

        {/* Social icons */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
          {visibleLinks.map((link: any) => (
            <a
              key={link.id}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              title={link.platform}
              style={{
                fontFamily: 'DM Mono, monospace', fontSize: '0.58rem', letterSpacing: '0.15em',
                color: '#6b7089', border: '1px solid rgba(255,255,255,0.07)',
                padding: '6px 12px', textDecoration: 'none', transition: 'all 0.3s',
              }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor='rgba(184,64,64,0.35)'; (e.currentTarget as HTMLElement).style.color='#a0a5c0'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor='rgba(255,255,255,0.07)'; (e.currentTarget as HTMLElement).style.color='#6b7089'; }}
            >
              {link.abbr}
            </a>
          ))}
        </div>

      </div>
    </footer>
  );
};

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="relative min-h-screen bg-soda-night overflow-x-hidden">
        <Navbar />
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/que-es-esto" element={<QueEsEstoPage />} />
            <Route path="/equipo" element={<EquipoPage />} />
            <Route path="/episodios" element={<EpisodiosPage />} />
            <Route path="/frecuencia-interna" element={<FrecuenciaInternaPage />} />
            <Route path="/shop" element={<ShopPage />} />
            <Route path="/contacto" element={<ContactoPage />} />
            <Route path="/mi-cuenta" element={<MiCuentaPage />} />
            <Route path="/admin" element={<AdminPage />} />
            <Route path="/unirse" element={<UnirsePage />} />
          </Routes>
        </Suspense>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
