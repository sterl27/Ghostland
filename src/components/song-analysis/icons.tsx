import React from 'react';
import svgPaths from '@/imports/svg-kl3by69mm7';

export const Icons = {
  Sparkles: ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 19.98 19.98" fill="none">
      <path d={svgPaths.p14ac9e80} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66" />
      <path d="M16.65 2.5V5.83" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66" />
      <path d="M18.32 4.16H15" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66" />
      <path d="M3.33 14.16V15.82" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66" />
      <path d="M4.16 14.99H2.5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66" />
    </svg>
  ),
  MusicNote: ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 20 20" fill="none">
      <path d={svgPaths.p30183a40} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66" />
      <path d={svgPaths.p1599c680} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66" />
      <path d={svgPaths.p193c0200} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66" />
    </svg>
  ),
  Play: ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 16 16" fill="none">
      <path d={svgPaths.p1417b0f0} fill="currentColor" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33" />
    </svg>
  ),
  Live: ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 16 16" fill="none">
      <path d={svgPaths.p1022af80} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33" />
      <path d={svgPaths.p1c8e3d80} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33" />
      <path d={svgPaths.p3460880} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33" />
    </svg>
  ),
  Magic: ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 15 15" fill="none">
      <path d={svgPaths.p11ab3600} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33" />
    </svg>
  )
};
