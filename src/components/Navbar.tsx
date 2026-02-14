import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { getContent } from '../data/content';
import { getCurrentUser } from '../data/auth';
import { Menu, X } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const content = getContent();
  const names = content.sectionNames;
  const isLoggedIn = getCurrentUser() !== null;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => { setMobileOpen(false); }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const menuItems = [
    { label: names.episodios, href: '/episodios' },
    { label: names.queEsEsto, href: '/que-es-esto' },
    { label: names.equipo, href: '/equipo' },
    { label: names.shop, href: '/shop' },
    { label: names.contacto, href: '/contacto' },
  ];

  const isActive = (href: string) => {
    if (href === '/') return location.pathname === '/';
    return location.pathname.startsWith(href);
  };

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-[9000] transition-all duration-400 ${
        scrolled || mobileOpen
          ? 'bg-soda-night/95 backdrop-blur-sm border-b border-white/[0.04]'
          : 'bg-transparent'
      }`}
        style={{ padding: scrolled || mobileOpen ? '14px 40px' : '22px 40px' }}
      >
        <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>

          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 no-underline group">
            <svg width="34" height="34" viewBox="0 0 36 36" fill="none" className="group-hover:scale-105 transition-transform duration-500">
              <circle cx="18" cy="18" r="16" fill="#b84040"/>
              <circle cx="13" cy="15" r="2" fill="#f0ece4"/>
              <circle cx="23" cy="15" r="2" fill="#f0ece4"/>
              <path d="M12 22 Q18 27 24 22" stroke="#f0ece4" strokeWidth="1.8" fill="none" strokeLinecap="round"/>
              <path d="M4 10 Q1 18 4 26" stroke="#b84040" strokeWidth="3.5" fill="none" opacity="0.5"/>
              <path d="M32 10 Q35 18 32 26" stroke="#b84040" strokeWidth="3.5" fill="none" opacity="0.5"/>
            </svg>
            <span className="font-serif text-soda-glow" style={{ fontSize: '1.2rem', fontStyle: 'italic', letterSpacing: '0.05em' }}>sodaroja</span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-8">
            {menuItems.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className="relative group"
                style={{
                  fontFamily: 'DM Mono, monospace',
                  fontSize: '0.66rem',
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                  color: isActive(item.href) ? '#f0ece4' : '#6b7089',
                  textDecoration: 'none',
                  transition: 'color 0.3s',
                }}
                onMouseEnter={e => { if (!isActive(item.href)) (e.currentTarget as HTMLElement).style.color = '#c8c3b8'; }}
                onMouseLeave={e => { if (!isActive(item.href)) (e.currentTarget as HTMLElement).style.color = '#6b7089'; }}
              >
                {item.label}
                <span style={{
                  position: 'absolute', bottom: '-4px', left: 0,
                  height: '1px', background: '#d45050',
                  width: isActive(item.href) ? '100%' : '0',
                  transition: 'width 0.3s ease',
                }} className="group-hover:w-full" />
              </Link>
            ))}
          </div>

          {/* Right */}
          <div className="flex items-center gap-3">
            <div className="hidden lg:block">
              {isLoggedIn ? (
                <Link to="/mi-cuenta" style={{
                  fontFamily: 'DM Mono, monospace', fontSize: '0.64rem', letterSpacing: '0.18em',
                  textTransform: 'uppercase', color: '#a0a5c0', border: '1px solid rgba(255,255,255,0.1)',
                  padding: '8px 18px', textDecoration: 'none', transition: 'all 0.3s',
                }}>Mi Cuenta</Link>
              ) : (
                <Link to="/frecuencia-interna" style={{
                  fontFamily: 'DM Mono, monospace', fontSize: '0.64rem', letterSpacing: '0.18em',
                  textTransform: 'uppercase', color: '#f0ece4', background: '#b84040',
                  border: '1px solid #b84040', padding: '8px 18px', textDecoration: 'none', transition: 'all 0.3s',
                }}>Unirse</Link>
              )}
            </div>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 text-soda-warm z-[110]"
              aria-label="Menu"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-[8999] lg:hidden"
          style={{ background: 'rgba(7,8,15,0.98)', backdropFilter: 'blur(20px)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '32px' }}
        >
          {menuItems.map((item) => (
            <Link
              key={item.href}
              to={item.href}
              onClick={() => setMobileOpen(false)}
              className="font-serif"
              style={{ fontSize: '2rem', fontStyle: 'italic', color: '#c8c3b8', textDecoration: 'none', transition: 'color 0.3s' }}
            >
              {item.label}
            </Link>
          ))}
          <Link
            to="/frecuencia-interna"
            onClick={() => setMobileOpen(false)}
            style={{
              fontFamily: 'DM Mono, monospace', fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase',
              color: '#f0ece4', background: '#b84040', border: '1px solid #b84040', padding: '12px 32px',
              textDecoration: 'none', marginTop: '16px',
            }}
          >
            Unirse
          </Link>
        </div>
      )}
    </>
  );
};
