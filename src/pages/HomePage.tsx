import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Hero } from '../components/Hero';
import { EpisodeCard } from '../components/EpisodeCard';
import { getContent } from '../data/content';
import { demoEpisodes } from '../data/episodes';

export const HomePage: React.FC = () => {
  const content = getContent();
  const storeEps = content.episodios?.items || [];
  const allRaw = storeEps.length > 0 ? storeEps : demoEpisodes;

  const sorted = useMemo(() =>
    [...allRaw].sort((a, b) => (b.publishDate || '').localeCompare(a.publishDate || '')),
    [allRaw]
  );
  const featured = sorted.slice(0, 6);

  const episodeNumberMap = useMemo(() => {
    const byDate = [...allRaw].sort((a, b) => (a.publishDate || '').localeCompare(b.publishDate || ''));
    const map: Record<string, number> = {};
    byDate.forEach((ep: any, i) => { map[ep.id] = i + 1; });
    return map;
  }, [allRaw]);

  return (
    <>
      <Hero />

      {/* Episodes section */}
      <section
        id="episodios"
        className="relative"
        style={{ padding: '80px 40px 100px', borderTop: '1px solid rgba(184,64,64,0.2)' }}
      >
        {/* Subtle top glow */}
        <div className="absolute top-0 left-0 right-0 h-px" style={{
          background: 'linear-gradient(90deg, transparent, rgba(184,64,64,0.25), transparent)',
        }} />

        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex items-end justify-between mb-14 flex-wrap gap-5"
          >
            <div>
              <p className="section-eyebrow" style={{
                fontFamily: 'DM Mono, monospace', fontSize: '0.62rem', letterSpacing: '0.28em',
                textTransform: 'uppercase', color: '#d45050', display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px',
              }}>
                <span style={{ display: 'block', width: '24px', height: '1px', background: '#d45050' }} />
                Viajes recientes
              </p>
              <h2 className="font-serif text-soda-cream" style={{
                fontSize: 'clamp(2.2rem, 4.5vw, 3.6rem)', fontWeight: 700,
                letterSpacing: '-0.02em', lineHeight: 1.05,
              }}>
                Los últimos <em style={{ color: '#d45050', fontStyle: 'italic' }}>destinos</em>
              </h2>
            </div>
            <Link
              to="/episodios"
              style={{
                fontFamily: 'DM Mono, monospace', fontSize: '0.65rem', letterSpacing: '0.18em',
                textTransform: 'uppercase', color: '#a0a5c0', border: '1px solid rgba(255,255,255,0.1)',
                padding: '10px 22px', textDecoration: 'none', transition: 'all 0.3s', marginBottom: '8px',
              }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor='rgba(255,255,255,0.25)'; (e.currentTarget as HTMLElement).style.color='#f0ece4'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor='rgba(255,255,255,0.1)'; (e.currentTarget as HTMLElement).style.color='#a0a5c0'; }}
            >
              Ver todos →
            </Link>
          </motion.div>

          {/* Grid — editorial layout */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '2px',
          }}>
            {featured.map((episode: any, index: number) => (
              <motion.div
                key={episode.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.08 }}
                style={index === 0 ? { gridRow: 'span 2' } : {}}
              >
                <EpisodeCard
                  episode={episode}
                  isNewest={index === 0}
                  episodeNumber={episodeNumberMap[episode.id]}
                  isFirst={index === 0}
                />
              </motion.div>
            ))}
          </div>

          {/* Mobile grid — stack */}
          <style>{`
            @media (max-width: 768px) {
              .ep-main-grid { grid-template-columns: 1fr !important; }
              .ep-main-grid > div:first-child { grid-row: auto !important; }
            }
            @media (max-width: 1024px) and (min-width: 769px) {
              .ep-main-grid { grid-template-columns: repeat(2, 1fr) !important; }
              .ep-main-grid > div:first-child { grid-row: auto !important; }
            }
          `}</style>

        </div>
      </section>
    </>
  );
};
