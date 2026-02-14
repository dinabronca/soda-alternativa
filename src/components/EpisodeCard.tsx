import React from 'react';
import { motion } from 'framer-motion';

interface EpisodeCardProps {
  episode: any;
  isNewest?: boolean;
  episodeNumber?: number;
  isFirst?: boolean;
}

export const EpisodeCard: React.FC<EpisodeCardProps> = ({ episode, isNewest, episodeNumber, isFirst }) => {
  const platforms = Object.entries(episode.links || {}).filter(([, v]) => v && v !== '#');
  const hasPlatforms = platforms.length > 0;
  const platformNames: Record<string, string> = {
    spotify: 'SP', youtube: 'YT', soundcloud: 'SC', ivoox: 'IV', applePodcasts: 'AP',
  };

  return (
    <motion.a
      href={episode.links?.spotify || episode.links?.youtube || '#'}
      target="_blank"
      rel="noopener noreferrer"
      className="group block relative overflow-hidden"
      style={{ background: 'var(--deep, #0d0f1a)', textDecoration: 'none', position: 'relative' }}
      whileHover={{ y: -2 }}
      transition={{ duration: 0.3 }}
    >
      {/* Newest badge */}
      {isNewest && (
        <div style={{
          position: 'absolute', top: '16px', left: '16px', zIndex: 10,
          fontFamily: 'DM Mono, monospace', fontSize: '0.55rem', letterSpacing: '0.2em',
          textTransform: 'uppercase', color: '#f0ece4', background: '#b84040',
          padding: '4px 10px',
        }}>Nuevo</div>
      )}

      {/* Image */}
      <div className="relative overflow-hidden" style={{ aspectRatio: isFirst ? '16/9' : '4/5' }}>
        {episode.imageUrl ? (
          <img
            src={episode.imageUrl}
            alt={episode.city}
            className="w-full h-full object-cover transition-all duration-700"
            style={{ filter: 'saturate(0.2) brightness(0.45)' }}
            loading="lazy"
            onMouseEnter={e => {
              (e.target as HTMLElement).style.filter = 'saturate(0.35) brightness(0.55)';
              (e.target as HTMLElement).style.transform = 'scale(1.04)';
            }}
            onMouseLeave={e => {
              (e.target as HTMLElement).style.filter = 'saturate(0.2) brightness(0.45)';
              (e.target as HTMLElement).style.transform = 'scale(1)';
            }}
          />
        ) : (
          <div className="w-full h-full bg-soda-slate flex items-center justify-center">
            <span className="font-serif text-soda-ink text-4xl font-bold">{episode.city?.[0]}</span>
          </div>
        )}
        {/* Gradient overlay */}
        <div className="absolute inset-0" style={{
          background: 'linear-gradient(to top, rgba(7,8,15,0.95) 0%, rgba(7,8,15,0.4) 40%, transparent 80%)',
        }} />
        {/* Red tint on hover */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{
          background: 'linear-gradient(to top, rgba(7,8,15,0.98) 0%, rgba(184,64,64,0.06) 100%)',
        }} />

        {/* Episode info overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-5">
          <div style={{
            fontFamily: 'DM Mono, monospace', fontSize: '0.58rem',
            letterSpacing: '0.2em', color: '#d45050', marginBottom: '6px', opacity: 0.9,
          }}>
            {episodeNumber ? `EP. ${String(episodeNumber).padStart(3, '0')}` : ''}
          </div>
          <div className="font-serif text-soda-cream" style={{
            fontSize: isFirst ? 'clamp(2rem, 4vw, 3rem)' : 'clamp(1.4rem, 2.5vw, 2rem)',
            fontWeight: 700, lineHeight: 1, letterSpacing: '-0.01em',
          }}>
            {episode.city}
          </div>
          {episode.title && (
            <div className="font-serif text-soda-mute mt-1" style={{
              fontStyle: 'italic', fontSize: '0.85rem', lineHeight: 1.3,
            }}>
              {episode.title}
            </div>
          )}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="flex items-center justify-between px-5 py-3 border-t"
        style={{ borderColor: 'rgba(255,255,255,0.05)' }}>
        <div className="flex items-center gap-2">
          {episode.publishDate && (
            <span style={{
              fontFamily: 'DM Mono, monospace', fontSize: '0.58rem',
              letterSpacing: '0.15em', color: '#6b7089',
            }}>
              {new Date(episode.publishDate).toLocaleDateString('es-AR', { month: 'short', year: 'numeric' }).toUpperCase()}
            </span>
          )}
          {episode.isPremium && (
            <span style={{
              fontFamily: 'DM Mono, monospace', fontSize: '0.55rem', letterSpacing: '0.15em',
              textTransform: 'uppercase', color: '#d45050', border: '1px solid rgba(212,80,80,0.3)',
              padding: '2px 8px',
            }}>Premium</span>
          )}
        </div>
        {hasPlatforms && (
          <div className="flex gap-1.5">
            {platforms.slice(0, 3).map(([key]) => (
              <span key={key} style={{
                fontFamily: 'DM Mono, monospace', fontSize: '0.55rem', letterSpacing: '0.1em',
                color: '#6b7089', border: '1px solid rgba(255,255,255,0.07)',
                padding: '3px 7px',
              }}>
                {platformNames[key] || key.slice(0, 2).toUpperCase()}
              </span>
            ))}
          </div>
        )}
      </div>
    </motion.a>
  );
};
