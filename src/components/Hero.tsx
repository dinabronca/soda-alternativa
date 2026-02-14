import React from 'react';
import { motion } from 'framer-motion';
import { getContent } from '../data/content';

export const Hero: React.FC = () => {
  const content = getContent();
  const { hero } = content;

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-6 py-24">

      {/* BG radial glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0" style={{
          background: 'radial-gradient(ellipse 80% 60% at 50% 40%, rgba(90,106,152,0.06) 0%, transparent 60%), radial-gradient(ellipse 60% 40% at 30% 70%, rgba(184,64,64,0.05) 0%, transparent 50%)',
        }} />
      </div>

      {/* Grid texture */}
      <div className="absolute inset-0 grid-texture opacity-60 pointer-events-none" style={{
        maskImage: 'radial-gradient(ellipse 70% 80% at 50% 50%, black 30%, transparent 80%)',
        WebkitMaskImage: 'radial-gradient(ellipse 70% 80% at 50% 50%, black 30%, transparent 80%)',
      }} />

      {/* Floating glow */}
      <motion.div
        className="absolute pointer-events-none"
        style={{ width: '50%', height: '50%', left: '25%', top: '25%',
          background: 'radial-gradient(ellipse, rgba(184,64,64,0.04) 0%, transparent 70%)',
          filter: 'blur(60px)' }}
        animate={{ opacity: [0.4, 0.7, 0.4], scale: [0.96, 1.04, 0.96] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Content */}
      <div className="relative z-10 text-center flex flex-col items-center">

        {/* Eyebrow */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="section-eyebrow mb-6 justify-center"
          style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.62rem', letterSpacing: '0.28em', color: '#d45050', display: 'flex', alignItems: 'center', gap: '10px' }}
        >
          <span style={{ display: 'block', width: '24px', height: '1px', background: '#d45050' }} />
          Un podcast narrativo
          <span style={{ display: 'block', width: '24px', height: '1px', background: '#d45050' }} />
        </motion.p>

        {/* Main brand */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="relative"
        >
          <h1
            className="font-serif font-black gradient-text"
            style={{ fontSize: 'clamp(5rem, 16vw, 13rem)', lineHeight: 0.85, letterSpacing: '-0.02em' }}
          >
            {hero.title || 'sodaroja'}
          </h1>
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="font-serif mt-5"
          style={{ fontStyle: 'italic', fontSize: 'clamp(1rem, 2.5vw, 1.6rem)', color: '#a0a5c0', letterSpacing: '0.02em' }}
        >
          {hero.subtitle || 'ciudades contadas de noche'}
        </motion.p>

        {/* Divider */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.9 }}
          style={{ width: '60px', height: '1px', background: 'linear-gradient(90deg, transparent, #b84040, transparent)', margin: '28px auto' }}
        />

        {/* Description */}
        {hero.description && (
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.1 }}
            className="font-sans font-light text-soda-fog max-w-lg mx-auto leading-relaxed text-center whitespace-pre-line"
            style={{ fontSize: '0.98rem', lineHeight: 1.8 }}
          >
            {hero.description}
          </motion.p>
        )}

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.3 }}
          className="flex gap-4 mt-10 flex-wrap justify-center"
        >
          <a
            href="#episodios"
            className="font-mono text-soda-cream transition-all duration-300"
            style={{
              fontFamily: 'DM Mono, monospace', fontSize: '0.68rem', letterSpacing: '0.2em',
              textTransform: 'uppercase', background: '#b84040', border: '1px solid #b84040',
              padding: '14px 32px', textDecoration: 'none', display: 'inline-block',
            }}
            onMouseEnter={e => { (e.target as HTMLElement).style.background='#d45050'; (e.target as HTMLElement).style.borderColor='#d45050'; }}
            onMouseLeave={e => { (e.target as HTMLElement).style.background='#b84040'; (e.target as HTMLElement).style.borderColor='#b84040'; }}
          >
            Escuchar Ahora
          </a>
          <a
            href="#que-es-esto"
            className="font-mono text-soda-mute transition-all duration-300"
            style={{
              fontFamily: 'DM Mono, monospace', fontSize: '0.68rem', letterSpacing: '0.2em',
              textTransform: 'uppercase', background: 'transparent', border: '1px solid rgba(255,255,255,0.1)',
              padding: '14px 32px', textDecoration: 'none', display: 'inline-block',
            }}
            onMouseEnter={e => { (e.target as HTMLElement).style.borderColor='rgba(255,255,255,0.25)'; (e.target as HTMLElement).style.color='#f0ece4'; }}
            onMouseLeave={e => { (e.target as HTMLElement).style.borderColor='rgba(255,255,255,0.1)'; (e.target as HTMLElement).style.color='#a0a5c0'; }}
          >
            El Proyecto
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.8 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="font-mono text-soda-ink" style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.55rem', letterSpacing: '0.25em', textTransform: 'uppercase' }}>Scroll</span>
        <div style={{
          width: '1px', height: '40px',
          background: 'linear-gradient(to bottom, rgba(184,64,64,0.5), transparent)',
          animation: 'scrollPulse 2s ease-in-out infinite',
        }} />
      </motion.div>

      <style>{`
        @keyframes scrollPulse {
          0% { transform: scaleY(0); transform-origin: top; opacity: 1; }
          50% { transform: scaleY(1); transform-origin: top; opacity: 1; }
          51% { transform: scaleY(1); transform-origin: bottom; }
          100% { transform: scaleY(0); transform-origin: bottom; opacity: 0; }
        }
      `}</style>
    </section>
  );
};
