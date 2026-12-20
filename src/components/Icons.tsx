import React from 'react';
import { HeroClassId } from '../game/types';

export const AttributeGem: React.FC<{ attribute: string; className?: string }> = ({
  attribute,
  className = 'w-4 h-4',
}) => {
  if (attribute === 'Strength' || attribute === 'Сила') {
    return (
      <svg viewBox="0 0 20 20" className={className} fill="none">
        <polygon points="10,2 18,10 10,18 2,10" fill="#7f1d1d" stroke="#f87171" strokeWidth="1.6" />
        <polygon points="10,5.2 14.8,10 10,14.8 5.2,10" fill="#ef4444" />
      </svg>
    );
  }
  if (attribute === 'Agility' || attribute === 'Ловкость') {
    return (
      <svg viewBox="0 0 20 20" className={className} fill="none">
        <polygon points="10,2 18,10 10,18 2,10" fill="#064e3b" stroke="#34d399" strokeWidth="1.6" />
        <polygon points="10,5.2 14.8,10 10,14.8 5.2,10" fill="#10b981" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 20 20" className={className} fill="none">
      <polygon points="10,2 18,10 10,18 2,10" fill="#1e3a8a" stroke="#60a5fa" strokeWidth="1.6" />
      <polygon points="10,5.2 14.8,10 10,14.8 5.2,10" fill="#3b82f6" />
    </svg>
  );
};

export const HeroEmblem: React.FC<{ classId: HeroClassId; team?: 'radiant' | 'dire'; className?: string }> = ({
  classId,
  team = 'radiant',
  className = 'w-8 h-8',
}) => {
  const radiantAccent: Record<HeroClassId, string> = {
    paladin: '#f5c542',
    mage: '#38bdf8',
    ranger: '#34d399',
    berserker: '#fb7185',
    chaos_knight: '#dc2626',
    tiny: '#94a3b8',
    assassin: '#c084fc',
    naga_siren: '#06b6d4',
    broodmother: '#e11d48',
    engineer: '#fbbf24',
    titan: '#f97316',
    viper: '#84cc16',
    chronomancer: '#e879f9',
    furion: '#22c55e',
    storm_spirit: '#38bdf8',
    ember_spirit: '#f97316',
  };
  const accent = team === 'radiant' ? radiantAccent[classId] : '#f87171';
  if (classId === 'paladin') {
    return (
      <svg viewBox="0 0 36 36" className={className} fill="none">
        <path d="M18 4L29 9V18C29 25 24 29.5 18 32C12 29.5 7 25 7 18V9L18 4Z" fill="#1e293b" stroke={accent} strokeWidth="2.2" />
        <path d="M18 9V25M12.5 15H23.5" stroke={accent} strokeWidth="3" strokeLinecap="round" />
      </svg>
    );
  }
  if (classId === 'mage') {
    return (
      <svg viewBox="0 0 36 36" className={className} fill="none">
        <polygon points="18,4 28,18 18,32 8,18" fill="#172033" stroke={accent} strokeWidth="2.2" />
        <circle cx="18" cy="18" r="5" fill={accent} />
        <path d="M18 8V12M18 24V28" stroke={accent} strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }
  if (classId === 'berserker') {
    return (
      <svg viewBox="0 0 36 36" className={className} fill="none">
        <path d="M18 5V31" stroke="#cbd5e1" strokeWidth="2.8" strokeLinecap="round" />
        <path d="M18 9C12 7 7 10 6 16C7 21 12 22 18 19Z" fill={`${accent}44`} stroke={accent} strokeWidth="2.1" strokeLinejoin="round" />
        <path d="M18 9C24 7 29 10 30 16C29 21 24 22 18 19Z" fill={`${accent}44`} stroke={accent} strokeWidth="2.1" strokeLinejoin="round" />
        <circle cx="18" cy="14" r="2.2" fill={accent} />
      </svg>
    );
  }
  if (classId === 'assassin') {
    return (
      <svg viewBox="0 0 36 36" className={className} fill="none">
        <path d="M8 28L26 10M28 8L22 10L26 14L28 8Z" stroke={accent} strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M28 28L10 10M8 8L14 10L10 14L8 8Z" stroke={accent} strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M11 21L15 25M25 21L21 25" stroke="#e2e8f0" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }
  if (classId === 'engineer') {
    return (
      <svg viewBox="0 0 36 36" className={className} fill="none">
        <circle cx="18" cy="18" r="10.5" fill="#1e2430" stroke={accent} strokeWidth="2.2" strokeDasharray="4 2.6" />
        <rect x="8.5" y="14" width="8.5" height="7" rx="3" fill="#0ea5e9" stroke="#e0f2fe" strokeWidth="1.4" />
        <rect x="19" y="14" width="8.5" height="7" rx="3" fill="#0ea5e9" stroke="#e0f2fe" strokeWidth="1.4" />
        <path d="M17 17.5H19" stroke={accent} strokeWidth="2" />
      </svg>
    );
  }
  if (classId === 'titan') {
    return (
      <svg viewBox="0 0 36 36" className={className} fill="none">
        <polygon points="18,4 30,11 28,25 18,32 8,25 6,11" fill="#1c1412" stroke={accent} strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M18 8L22 16L17 20L21 28" stroke="#fed7aa" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="18" cy="18" r="2.2" fill={accent} />
      </svg>
    );
  }
  if (classId === 'viper') {
    return (
      <svg viewBox="0 0 36 36" className={className} fill="none">
        <path d="M10 26C10 17 14 10 26 7C23 15 21 22 14 27L10 26Z" fill="#132212" stroke={accent} strokeWidth="2.1" strokeLinejoin="round" />
        <path d="M11 27L22 13" stroke="#d9f99d" strokeWidth="1.9" strokeLinecap="round" />
        <circle cx="24" cy="9" r="2" fill={accent} />
      </svg>
    );
  }
  if (classId === 'chronomancer') {
    return (
      <svg viewBox="0 0 36 36" className={className} fill="none">
        <path d="M11 7H25L18 18L25 29H11L18 18L11 7Z" fill="#1d1229" stroke={accent} strokeWidth="2.1" strokeLinejoin="round" />
        <path d="M9 7H27M9 29H27" stroke="#f5d0fe" strokeWidth="2" strokeLinecap="round" />
        <circle cx="18" cy="18" r="2" fill="#f5d0fe" />
      </svg>
    );
  }
  if (classId === 'chaos_knight') {
    return (
      <svg viewBox="0 0 36 36" className={className} fill="none">
        <path d="M9 29C9 21 12 13 18 7C22 10 26 14 27 20L21 20L23 29H9Z" fill="#2b0b0e" stroke={accent} strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M12 11L9 5M21 8L25 4" stroke="#fca5a5" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="19.5" cy="15" r="2" fill="#fef08a" />
        <path d="M11 24H19" stroke="#f97316" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }
  if (classId === 'tiny') {
    return (
      <svg viewBox="0 0 36 36" className={className} fill="none">
        <path d="M8 22L11 10L19 7L27 12L29 24L22 30H12L8 22Z" fill="#334155" stroke={accent} strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M12 11L16 8L21 10L19 13L13 13Z" fill="#4ade80" />
        <circle cx="15" cy="18" r="1.8" fill="#67e8f9" />
        <circle cx="22" cy="18" r="1.8" fill="#67e8f9" />
        <path d="M14 24H22" stroke="#cbd5e1" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }
  if (classId === 'naga_siren') {
    return (
      <svg viewBox="0 0 36 36" className={className} fill="none">
        <path d="M18 5V30M11 12C11 17 14 19 18 19C22 19 25 17 25 12" stroke={accent} strokeWidth="2.5" strokeLinecap="round" />
        <path d="M18 5L14 10H22L18 5Z" fill="#fde047" />
        <path d="M8 26C12 23 15 27 18 27C21 27 24 23 28 26" stroke="#67e8f9" strokeWidth="2.1" strokeLinecap="round" />
      </svg>
    );
  }
  if (classId === 'broodmother') {
    return (
      <svg viewBox="0 0 36 36" className={className} fill="none">
        <ellipse cx="18" cy="21" rx="6.5" ry="7.5" fill="#1f0a12" stroke={accent} strokeWidth="2.2" />
        <circle cx="18" cy="12" r="4" fill="#2e101c" stroke={accent} strokeWidth="2" />
        <circle cx="16.5" cy="11.5" r="1.2" fill="#fda4af" />
        <circle cx="19.5" cy="11.5" r="1.2" fill="#fda4af" />
        <path d="M12 16L6 10M11 20L4 19M12 24L6 29M24 16L30 10M25 20L32 19M24 24L30 29" stroke={accent} strokeWidth="2" strokeLinecap="round" />
        <path d="M18 18L20 22L18 26L16 22Z" fill="#f43f5e" />
      </svg>
    );
  }
  if (classId === 'furion') {
    return (
      <svg viewBox="0 0 36 36" className={className} fill="none">
        <path d="M18 5C11 9 8 16 10 25L18 31L26 25C28 16 25 9 18 5Z" fill="#0d2618" stroke={accent} strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M18 10V27M13 15L18 18L23 15M12 21L18 24L24 21" stroke="#86efac" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (classId === 'storm_spirit') {
    return (
      <svg viewBox="0 0 36 36" className={className} fill="none">
        <circle cx="18" cy="18" r="11" fill="#0c1d30" stroke={accent} strokeWidth="2.2" />
        <path d="M20 7L12 19H18L15 29L24 16H18L20 7Z" fill="#e0f2fe" stroke={accent} strokeWidth="1.4" strokeLinejoin="round" />
      </svg>
    );
  }
  if (classId === 'ember_spirit') {
    return (
      <svg viewBox="0 0 36 36" className={className} fill="none">
        <path d="M18 5C13 11 9 16 10 22C11 27 14.5 30 18 30C21.5 30 25 27 26 22C27 16 23 11 18 5Z" fill="#2c1106" stroke={accent} strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M18 13C15.5 17 14.5 19.5 15 22.5C15.5 25 16.8 26 18 26C19.2 26 20.5 25 21 22.5C21.5 19.5 20.5 17 18 13Z" fill="#fef08a" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 36 36" className={className} fill="none">
      <path d="M11 6C21 10 21 26 11 30" stroke={accent} strokeWidth="2.6" strokeLinecap="round" />
      <path d="M11 7V29" stroke="#cbd5e1" strokeWidth="1.4" />
      <path d="M10 18H28M23 13L29 18L23 23" stroke={accent} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};

export const AbilityIcon: React.FC<{ id: string; color: string; className?: string }> = ({
  id,
  color,
  className = 'w-6 h-6',
}) => {
  switch (id) {
    case 'spawn_spiderlings':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <circle cx="12" cy="13" r="4" fill="#1f0a12" stroke={color} strokeWidth="1.8" />
          <circle cx="12" cy="7.5" r="2.2" fill={color} />
          <path d="M8 11L4 8M8 14L3 14M8 16L5 20M16 11L20 8M16 14L21 14M16 16L19 20" stroke={color} strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case 'spin_web':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M12 2V22M2 12H22M5 5L19 19M19 5L5 19" stroke={color} strokeWidth="1.4" strokeLinecap="round" />
          <polygon points="12,5 17,7 19,12 17,17 12,19 7,17 5,12 7,7" stroke="#f8fafc" strokeWidth="1.3" fill="none" />
          <polygon points="12,8.5 14.5,9.5 15.5,12 14.5,14.5 12,15.5 9.5,14.5 8.5,12 9.5,9.5" stroke="#cbd5e1" strokeWidth="1.1" fill="none" />
        </svg>
      );
    case 'incapacitating_bite':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M5 7C8 7 10 11 9.5 18C7 14 5.5 11 5 7Z" fill={color} />
          <path d="M19 7C16 7 14 11 14.5 18C17 14 18.5 11 19 7Z" fill={color} />
          <circle cx="12" cy="18" r="2" fill="#e9d5ff" />
        </svg>
      );
    case 'insatiable_hunger':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M12 3C7 8 5 12 5 15.5C5 19 8 21 12 21C16 21 19 19 19 15.5C19 12 17 8 12 3Z" fill={`${color}66`} stroke={color} strokeWidth="1.9" />
          <path d="M9 14L12 19L15 14" stroke="#ffe4e6" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'sprout':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <circle cx="12" cy="12" r="8" stroke={color} strokeWidth="1.5" strokeDasharray="3 2" />
          <path d="M12 18V10M12 12C9 12 7 9.5 7 7C9.5 7 12 8.5 12 12ZM12 10C15 10 17 7.5 17 5C14.5 5 12 6.5 12 10Z" stroke="#86efac" strokeWidth="1.8" strokeLinejoin="round" />
        </svg>
      );
    case 'furion_tp':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <ellipse cx="12" cy="18" rx="7" ry="2.8" stroke={color} strokeWidth="1.8" />
          <path d="M12 3V16M8 7L12 3L16 7" stroke="#86efac" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'natures_call':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M12 3L6 13H10L8 20H16L14 13H18L12 3Z" fill={`${color}55`} stroke={color} strokeWidth="1.8" strokeLinejoin="round" />
        </svg>
      );
    case 'wrath_of_nature':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M13 2L5 13H11L9 22L19 10H13L13 2Z" fill={`${color}66`} stroke="#bbf7d0" strokeWidth="1.7" strokeLinejoin="round" />
        </svg>
      );
    case 'static_remnant':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <circle cx="12" cy="7" r="3" stroke="#e0f2fe" strokeWidth="1.8" />
          <path d="M7 20L9 13H15L17 20" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M4 11L7 12M17 12L20 11" stroke="#7dd3fc" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case 'electric_vortex':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M12 4A8 8 0 1 1 5 15" stroke={color} strokeWidth="2" strokeLinecap="round" />
          <path d="M12 8A4 4 0 1 1 8.5 13" stroke="#e0f2fe" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="12" cy="12" r="1.8" fill="#bae6fd" />
        </svg>
      );
    case 'overload':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <circle cx="12" cy="12" r="6" fill={`${color}44`} stroke={color} strokeWidth="1.8" />
          <path d="M12 2V6M12 18V22M2 12H6M18 12H22M5 5L8 8M16 16L19 19" stroke="#e0f2fe" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'ball_lightning':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <circle cx="14" cy="12" r="6" fill={`${color}66`} stroke="#e0f2fe" strokeWidth="1.8" />
          <path d="M2 9H7M3 13H8M2 17H9" stroke={color} strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'searing_chains':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <rect x="4" y="9" width="7" height="6" rx="3" transform="rotate(-35 7.5 12)" stroke={color} strokeWidth="2" />
          <rect x="13" y="9" width="7" height="6" rx="3" transform="rotate(-35 16.5 12)" stroke="#fef08a" strokeWidth="2" />
        </svg>
      );
    case 'sleight_of_fist':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M4 19L19 5M14 4L20 5L19 11" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M6 12C10 10 13 13 15 18" stroke="#fef08a" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'flame_guard':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M12 3L20 7V13C20 17.5 16.5 20.5 12 22C7.5 20.5 4 17.5 4 13V7L12 3Z" fill={`${color}55`} stroke={color} strokeWidth="1.9" />
          <path d="M12 8C10 11 9.5 12.5 10 14.5C10.5 16 11.5 16.5 12 16.5C12.5 16.5 13.5 16 14 14.5C14.5 12.5 14 11 12 8Z" fill="#fef08a" />
        </svg>
      );
    case 'fire_remnant':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M12 3C9 7 7 10 8 14C8.5 17 10 19 12 20C14 19 15.5 17 16 14C17 10 15 7 12 3Z" fill={`${color}77`} stroke="#fef08a" strokeWidth="1.7" />
          <circle cx="12" cy="14" r="2.2" fill="#fff" />
        </svg>
      );
    case 'hammer':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <rect x="6" y="4" width="12" height="7" rx="1.5" fill={color} />
          <path d="M12 11V20" stroke={color} strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'aegis':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M12 3L20 6.5V12.5C20 16.8 16.5 20 12 21.5C7.5 20 4 16.8 4 12.5V6.5L12 3Z" stroke={color} strokeWidth="2.2" fill={`${color}33`} />
          <circle cx="12" cy="12" r="2.5" fill={color} />
        </svg>
      );
    case 'charge':
    case 'cleave_slam':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M4 12H18M13 6L19 12L13 18" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M4 7H9M4 17H9" stroke={color} strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'wrath':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M12 2V17" stroke={color} strokeWidth="3.5" strokeLinecap="round" />
          <ellipse cx="12" cy="19" rx="7" ry="2.5" stroke={color} strokeWidth="2" fill={`${color}44`} />
          <path d="M6 6L9 9M18 6L15 9" stroke={color} strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'frost':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M12 3V21M3 12H21M5.6 5.6L18.4 18.4M18.4 5.6L5.6 18.4" stroke={color} strokeWidth="2" strokeLinecap="round" />
          <circle cx="12" cy="12" r="3" fill={color} />
        </svg>
      );
    case 'chain':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M14 2L6 13H12L10 22L18 11H12L14 2Z" fill={color} />
        </svg>
      );
    case 'arcane_surge':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <circle cx="12" cy="12" r="7.5" stroke={color} strokeWidth="2" strokeDasharray="3 2" />
          <path d="M12 5L14.5 10L19.5 12L14.5 14L12 19L9.5 14L4.5 12L9.5 10L12 5Z" fill={color} />
        </svg>
      );
    case 'blink':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <circle cx="12" cy="12" r="7" stroke={color} strokeWidth="2" strokeDasharray="3 2" />
          <circle cx="12" cy="12" r="3" fill={color} />
        </svg>
      );
    case 'meteor':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <circle cx="9" cy="15" r="5" fill={color} />
          <path d="M12 11L20 3M14 14L21 7M9 10L16 3" stroke={color} strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'volley':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M4 18L19 5M4 12H20M4 6L19 19" stroke={color} strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'snare':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <circle cx="12" cy="12" r="7.5" stroke={color} strokeWidth="2" />
          <path d="M7 12L12 7L17 12L12 17L7 12Z" fill={`${color}55`} stroke={color} strokeWidth="1.5" />
        </svg>
      );
    case 'evade':
    case 'wind_focus':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M4 16C7 9 13 6 20 6" stroke={color} strokeWidth="2.4" strokeLinecap="round" />
          <path d="M15 3L20 6L16 10" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M5 19H16" stroke={color} strokeWidth="1.8" strokeLinecap="round" opacity="0.7" />
        </svg>
      );
    case 'whirlwind':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M12 4A8 8 0 1 1 5.2 16" stroke={color} strokeWidth="2.4" strokeLinecap="round" />
          <path d="M3 12L5.2 16.5L9.5 14.5" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="12" cy="12" r="2.8" fill={color} />
        </svg>
      );
    case 'bloodroar':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M12 3C8 7 6 11 6 14A6 6 0 0 0 18 14C18 11 16 7 12 3Z" fill={`${color}44`} stroke={color} strokeWidth="2" strokeLinejoin="round" />
          <path d="M12 10L13.5 13H10.5L12 17" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'leap':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M4 17C6 8 13 6 19 10" stroke={color} strokeWidth="2.4" strokeLinecap="round" />
          <path d="M15 11L20 11L18 6" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <ellipse cx="18" cy="18" rx="4" ry="1.8" stroke={color} strokeWidth="1.8" fill={`${color}44`} />
        </svg>
      );
    case 'earthquake':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M2 16H7L10 8L13 18L16 11L18 16H22" stroke={color} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M4 20H20" stroke={color} strokeWidth="1.6" strokeLinecap="round" opacity="0.6" />
        </svg>
      );
    case 'shuriken':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" fill={`${color}44`} stroke={color} strokeWidth="2" strokeLinejoin="round" />
          <circle cx="12" cy="12" r="2" fill={color} />
        </svg>
      );
    case 'shadowstep':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M5 17C8 10 14 7 20 7" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeDasharray="3 2.5" />
          <circle cx="6" cy="17" r="2.2" stroke={color} strokeWidth="1.8" />
          <circle cx="18" cy="7" r="3" fill={color} />
        </svg>
      );
    case 'mark':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <circle cx="12" cy="12" r="7" stroke={color} strokeWidth="2" />
          <path d="M12 2V6M12 18V22M2 12H6M18 12H22" stroke={color} strokeWidth="2" strokeLinecap="round" />
          <circle cx="12" cy="12" r="2.5" fill={color} />
        </svg>
      );
    case 'bladestorm':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M4 20L19 5M20 20L5 5" stroke={color} strokeWidth="2.3" strokeLinecap="round" />
          <circle cx="12" cy="12" r="6.5" stroke={color} strokeWidth="1.8" strokeDasharray="3 2" />
        </svg>
      );
    case 'laser':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M3 19L19 5" stroke={color} strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="19" cy="5" r="3" fill="#e0f2fe" stroke={color} strokeWidth="1.5" />
          <path d="M4 13L10 19" stroke={color} strokeWidth="1.6" strokeLinecap="round" opacity="0.6" />
        </svg>
      );
    case 'missile':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M14 4L20 4L20 10L11 19L5 13L14 4Z" fill={`${color}55`} stroke={color} strokeWidth="2" strokeLinejoin="round" />
          <path d="M4 20L7 17" stroke="#fef08a" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'march':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <rect x="4" y="6" width="6" height="6" rx="1.2" fill={color} />
          <rect x="14" y="6" width="6" height="6" rx="1.2" fill={color} />
          <rect x="9" y="13" width="6" height="6" rx="1.2" fill={color} />
          <path d="M7 12V15M17 12V15" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'rearm':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M4 12A8 8 0 0 1 18.6 7.5M20 12A8 8 0 0 1 5.4 16.5" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
          <path d="M18.6 4V8H14.6M5.4 20V16H9.4" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="12" cy="12" r="2.2" fill={color} />
        </svg>
      );
    case 'earth_stomp':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <ellipse cx="12" cy="16.5" rx="8.5" ry="3.5" stroke={color} strokeWidth="2" fill={`${color}33`} />
          <path d="M12 4V15M8 10L12 15L16 10" stroke={color} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'obsidian_shell':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <polygon points="12,3 20,7.5 20,16.5 12,21 4,16.5 4,7.5" fill={`${color}33`} stroke={color} strokeWidth="2" strokeLinejoin="round" />
          <path d="M12 3V12M20 7.5L12 12M4 7.5L12 12" stroke={color} strokeWidth="1.6" />
        </svg>
      );
    case 'rock_fissure':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M3 18L7 12L10 15L14 7L17 13L21 8" stroke={color} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M4 20H20" stroke={color} strokeWidth="1.8" strokeLinecap="round" opacity="0.7" />
        </svg>
      );
    case 'titan_rift':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M12 2L14 9L10 13L13 22" stroke="#fed7aa" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <ellipse cx="12" cy="12" rx="8" ry="4" stroke={color} strokeWidth="1.8" strokeDasharray="3 2" />
        </svg>
      );
    case 'poison_spit':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M12 3C9 8 6 11 6 14.5A6 6 0 0 0 18 14.5C18 11 15 8 12 3Z" fill={`${color}44`} stroke={color} strokeWidth="2" />
          <circle cx="10" cy="14" r="1.4" fill="#ecfccb" />
        </svg>
      );
    case 'corrosive_spray':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <circle cx="7" cy="15" r="2.2" fill={color} />
          <circle cx="13" cy="12" r="2.6" fill={color} />
          <circle cx="17.5" cy="7.5" r="1.9" fill="#d9f99d" />
          <circle cx="17" cy="16.5" r="1.7" fill={color} opacity="0.75" />
        </svg>
      );
    case 'viper_reflex':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M5 17C8 8 14 6 19 8" stroke={color} strokeWidth="2.3" strokeLinecap="round" />
          <path d="M4 13L12 11L20 15" stroke="#d9f99d" strokeWidth="1.9" strokeLinecap="round" />
        </svg>
      );
    case 'toxic_nova':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <circle cx="12" cy="12" r="4" fill={color} />
          <path d="M12 2.5V6M12 18V21.5M2.5 12H6M18 12H21.5M5.2 5.2L7.8 7.8M16.2 16.2L18.8 18.8M18.8 5.2L16.2 7.8M7.8 16.2L5.2 18.8" stroke={color} strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'time_rift':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <circle cx="12" cy="12" r="8" stroke={color} strokeWidth="2" strokeDasharray="4 2" />
          <path d="M12 7V12L15.5 14.5" stroke="#f5d0fe" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'temporal_lock':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M7 4H17L12 12L17 20H7L12 12L7 4Z" fill={`${color}33`} stroke={color} strokeWidth="2" strokeLinejoin="round" />
        </svg>
      );
    case 'chronos_surge':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M4 12H16M11 7L16 12L11 17" stroke={color} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="18.5" cy="12" r="2.2" fill="#f5d0fe" />
        </svg>
      );
    case 'stasis_collapse':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <circle cx="12" cy="12" r="8.5" stroke={color} strokeWidth="2" />
          <circle cx="12" cy="12" r="4" fill={`${color}55`} stroke="#f5d0fe" strokeWidth="1.8" />
          <path d="M12 2V5M12 19V22M2 12H5M19 12H22" stroke="#f5d0fe" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'chaos_bolt':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <circle cx="12" cy="12" r="6" fill={`${color}66`} stroke={color} strokeWidth="2.2" />
          <path d="M12 2L14 7M12 22L10 17M2 12L7 10M22 12L17 14" stroke="#fde047" strokeWidth="2" strokeLinecap="round" />
          <circle cx="12" cy="12" r="2.2" fill="#fef08a" />
        </svg>
      );
    case 'reality_rift':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M12 2L14 9L21 12L14 15L12 22L10 15L3 12L10 9L12 2Z" fill={`${color}55`} stroke={color} strokeWidth="2" strokeLinejoin="round" />
          <path d="M4 4L20 20" stroke="#fef08a" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'chaos_strike':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M5 19L19 5M11 4L20 4L20 13" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M4 11C8 10 11 13 13 20" stroke="#fecaca" strokeWidth="1.9" strokeLinecap="round" />
        </svg>
      );
    case 'phantasm':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <circle cx="7" cy="9" r="2.5" stroke={color} strokeWidth="1.8" />
          <circle cx="17" cy="9" r="2.5" stroke={color} strokeWidth="1.8" />
          <circle cx="12" cy="7" r="3" fill={color} />
          <path d="M4 19C4 15 6 13 7 13M20 19C20 15 18 13 17 13M8 20C8 14 16 14 16 20" stroke={color} strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'avalanche':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <polygon points="5,18 9,10 14,12 13,19" fill={`${color}66`} stroke={color} strokeWidth="1.8" strokeLinejoin="round" />
          <polygon points="12,11 16,4 20,9 18,16 12,14" fill="#cbd5e1" stroke={color} strokeWidth="1.8" strokeLinejoin="round" />
          <circle cx="6" cy="7" r="2" fill="#e2e8f0" />
        </svg>
      );
    case 'toss':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M5 18C6 7 14 4 19 11" stroke={color} strokeWidth="2.4" strokeLinecap="round" />
          <path d="M15 12L19.5 12L19 7.5" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="5.5" cy="18" r="2.5" fill="#cbd5e1" />
        </svg>
      );
    case 'craggy_exterior':
    case 'tree_grab':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M12 3L19 6V12C19 16.5 15.8 19.6 12 21C8.2 19.6 5 16.5 5 12V6L12 3Z" fill={`${color}33`} stroke={color} strokeWidth="2" strokeLinejoin="round" />
          <path d="M9 10L12 7L15 10L12 15L9 10Z" fill={color} stroke="#f1f5f9" strokeWidth="1" strokeLinejoin="round" />
        </svg>
      );
    case 'grow':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M12 20V5M7 10L12 5L17 10" stroke={color} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M5 19H19" stroke="#4ade80" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'mirror_image':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <circle cx="12" cy="8" r="3" fill={color} />
          <circle cx="5.5" cy="10" r="2.2" stroke={color} strokeWidth="1.8" opacity="0.85" />
          <circle cx="18.5" cy="10" r="2.2" stroke={color} strokeWidth="1.8" opacity="0.85" />
          <path d="M8 19C8 14 16 14 16 19M3 19C3 16 6 15 8 15M21 19C21 16 18 15 16 15" stroke={color} strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'ensnare':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <circle cx="12" cy="12" r="8" stroke={color} strokeWidth="2" />
          <path d="M6 9L18 15M6 15L18 9M9 6L15 18M15 6L9 18" stroke="#67e8f9" strokeWidth="1.5" />
        </svg>
      );
    case 'rip_tide':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M3 14C6 8 10 8 12 12C14 16 18 16 21 10" stroke={color} strokeWidth="2.4" strokeLinecap="round" />
          <path d="M3 19C6 15 10 15 12 17C14 19 18 19 21 15" stroke="#a5f3fc" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'song_of_siren':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <circle cx="12" cy="12" r="8" stroke={color} strokeWidth="1.8" strokeDasharray="3 2" />
          <path d="M10 16V8L16 6V14" stroke="#67e8f9" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="8.5" cy="16" r="2" fill={color} />
          <circle cx="14.5" cy="14" r="2" fill={color} />
        </svg>
      );
    case 'activate_remnant':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M5 17C8 10 13 6 20 5" stroke={color} strokeWidth="2.3" strokeLinecap="round" strokeDasharray="3 2" />
          <path d="M15 4L20.5 5L19 10.5" stroke="#fef08a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M6 12C5 14 5 16.5 6.5 18C8 19.5 10.5 19.5 11.5 17.5C12.5 15.5 11 13.5 9.5 12" fill={`${color}66`} stroke="#fde047" strokeWidth="1.4" />
        </svg>
      );
    case 'defense_matrix':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <polygon points="12,3 19.5,7.2 19.5,16.8 12,21 4.5,16.8 4.5,7.2" fill={`${color}33`} stroke={color} strokeWidth="1.9" />
          <circle cx="12" cy="12" r="3.4" stroke="#e0f2fe" strokeWidth="1.7" />
        </svg>
      );
    case 'swarm_order':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <circle cx="12" cy="11" r="3.2" fill={color} />
          <path d="M9 10L4.5 7M9 12L4 13.5M15 10L19.5 7M15 12L20 13.5M12 14.5V20M9 18L12 20.5L15 18" stroke={color} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'treant_order':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M12 3L7 11H10.5L8.5 17H15.5L13.5 11H17L12 3Z" fill={`${color}55`} stroke={color} strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M6 20H18M15 18L18 20L15 22" stroke="#86efac" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'static_discharge':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <circle cx="12" cy="12" r="7.5" stroke={color} strokeWidth="1.7" strokeDasharray="3 2" />
          <path d="M13 4L8 12.5H12.5L10.5 20L16 11H11.5L13 4Z" fill="#e0f2fe" stroke={color} strokeWidth="1.2" strokeLinejoin="round" />
        </svg>
      );
    case 'zhroliks_scepter':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M5 19L15.5 8.5" stroke={color} strokeWidth="2.6" strokeLinecap="round" />
          <polygon points="16.5,2.5 20.5,6.5 16.5,10.5 12.5,6.5" fill={`${color}88`} stroke="#ecfeff" strokeWidth="1.5" />
          <circle cx="16.5" cy="6.5" r="1.6" fill="#fef08a" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <circle cx="12" cy="12" r="8" stroke={color} strokeWidth="2" strokeDasharray="4 2" />
          <path d="M12 4L14 12L12 20L10 12L12 4Z" fill={color} />
        </svg>
      );
  }
};

export const ItemIcon: React.FC<{ id: string; color: string; className?: string }> = ({
  id,
  color,
  className = 'w-5 h-5',
}) => {
  switch (id) {
    case 'tango':
    case 'tango_wisp':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M12 3C7 5 5 11 7 17C9 20 15 20 17 17C19 11 17 5 12 3Z" fill={`${color}55`} stroke={color} strokeWidth="2" />
          <circle cx="10" cy="11" r="1.8" fill="#bbf7d0" />
          <circle cx="14.2" cy="13.5" r="1.4" fill="#bbf7d0" />
        </svg>
      );
    case 'salve':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M9 4H15V7L18 11V19H6V11L9 7V4Z" fill={`${color}55`} stroke={color} strokeWidth="2" strokeLinejoin="round" />
          <path d="M12 11V17M9 14H15" stroke="#dcfce7" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'klyarik':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M10 3H14V8L17.5 14V20H6.5V14L10 8V3Z" fill={`${color}55`} stroke={color} strokeWidth="2" strokeLinejoin="round" />
          <circle cx="12" cy="15" r="2.2" fill="#e0e7ff" />
        </svg>
      );
    case 'tp_scroll':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <rect x="6" y="4" width="12" height="16" rx="2" fill={`${color}44`} stroke={color} strokeWidth="2" />
          <path d="M9 9H15M9 13H15M9 16H13" stroke="#e0f2fe" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'observer_ward':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M12 13V21M9 21H15" stroke="#a16207" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M3 9.5C5.5 5.2 8.7 3.5 12 3.5C15.3 3.5 18.5 5.2 21 9.5C18.5 13.8 15.3 15.5 12 15.5C8.7 15.5 5.5 13.8 3 9.5Z" fill={`${color}44`} stroke={color} strokeWidth="2" strokeLinejoin="round" />
          <circle cx="12" cy="9.5" r="2.7" fill={color} />
          <circle cx="12" cy="9.5" r="1.2" fill="#1c1917" />
        </svg>
      );
    case 'sentry_ward':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M12 13V21M9 21H15" stroke="#1e3a8a" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M3 9.5C5.5 5.2 8.7 3.5 12 3.5C15.3 3.5 18.5 5.2 21 9.5C18.5 13.8 15.3 15.5 12 15.5C8.7 15.5 5.5 13.8 3 9.5Z" fill={`${color}44`} stroke={color} strokeWidth="2" strokeLinejoin="round" />
          <circle cx="12" cy="9.5" r="2.7" fill="#0ea5e9" />
          <circle cx="12" cy="9.5" r="1.2" fill="#f0f9ff" />
        </svg>
      );
    case 'smoke_of_deceit':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M7 15C4.8 15 3.5 13.4 3.5 11.5C3.5 9.6 5 8 7 8C7.6 5.6 9.6 4 12 4C14.7 4 16.9 6 17.2 8.6C19.1 8.8 20.5 10.3 20.5 12.2C20.5 14.2 18.9 15.8 16.8 15.8H7Z" fill={`${color}38`} stroke={color} strokeWidth="1.9" strokeLinejoin="round" />
          <path d="M7 19C9 17.6 15 17.6 17 19" stroke="#94a3b8" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="10.5" cy="11" r="1.4" fill="#e2e8f0" opacity="0.8" />
        </svg>
      );
    case 'stick':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M5 19L16 8" stroke={color} strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="17.5" cy="6.5" r="3" fill="#fef08a" stroke={color} strokeWidth="1.6" />
        </svg>
      );
    case 'bottle':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M9 3H15V6.5L17.5 10V19.5C17.5 20.3 16.8 21 16 21H8C7.2 21 6.5 20.3 6.5 19.5V10L9 6.5V3Z" fill={`${color}44`} stroke={color} strokeWidth="2" strokeLinejoin="round" />
          <path d="M7.5 13H16.5V19H7.5V13Z" fill={color} opacity="0.65" />
        </svg>
      );
    case 'boots':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M8 5H13V13L19 16V19H6V14L8 12V5Z" fill={color} />
        </svg>
      );
    case 'traveler_boots':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M7 4H12V12L19 15.5V19H5V13.5L7 11.5V4Z" fill={color} stroke="#fef08a" strokeWidth="1.4" />
          <path d="M14 5L19 7L15 9" stroke="#fef08a" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'tranquil_boots':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M7 5H12V12.5L19 15.5V19H5V13.5L7 11.5V5Z" fill={color} stroke="#bbf7d0" strokeWidth="1.3" />
          <path d="M14 4C17.5 4 19.5 6 19.5 9C16.5 9 14 7.5 14 4Z" fill="#4ade80" stroke="#dcfce7" strokeWidth="1" />
        </svg>
      );
    case 'arcane_boots':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M7 5H12V12.5L19 15.5V19H5V13.5L7 11.5V5Z" fill={color} stroke="#bae6fd" strokeWidth="1.3" />
          <circle cx="16.5" cy="7.5" r="3" fill="#38bdf8" stroke="#e0f2fe" strokeWidth="1.1" />
          <path d="M16.5 5.8V9.2M14.8 7.5H18.2" stroke="#e0f2fe" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      );
    case 'power_treads':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M6.5 5H12V12.5L19 15.5V19H5V13.5L6.5 11.5V5Z" fill={color} stroke="#fde68a" strokeWidth="1.3" />
          <rect x="6" y="13.5" width="12.5" height="2.2" fill="#fde047" opacity="0.9" />
          <circle cx="16.5" cy="7.5" r="2.6" fill="#f97316" stroke="#fef3c7" strokeWidth="1" />
        </svg>
      );
    case 'phase_boots':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M7 5H12V12.5L19 15.5V19H5V13.5L7 11.5V5Z" fill={color} stroke="#e9d5ff" strokeWidth="1.3" />
          <path d="M13.5 6.5H19.5M14.5 9.5H20" stroke="#e9d5ff" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M4 9H6" stroke="#c084fc" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'solik_dagger':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M19 4L9 14M6 17L4 19M8 12L12 16" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="17" cy="7" r="2.2" fill="#e0f2fe" />
        </svg>
      );
    case 'force_stick':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M5 19L19 5M14 5H19V10" stroke={color} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M6 11L13 18" stroke="#bae6fd" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'magic_breaker':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M12 2.5L20 6V12C20 16.5 16.5 20 12 21.5C7.5 20 4 16.5 4 12V6L12 2.5Z" fill={`${color}55`} stroke={color} strokeWidth="2.2" />
          <path d="M8 12H16M12 8V16" stroke="#fef08a" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'aether_scythe':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M7 20L15 5" stroke={color} strokeWidth="2.4" strokeLinecap="round" />
          <path d="M15 5C19 5 20 8.5 18 11.5C15.5 9.5 13.5 8 11 8" stroke={color} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="15" cy="5.5" r="2" fill="#f5d0fe" />
        </svg>
      );
    case 'orchid_malevolence':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M5 19L15.5 8.5" stroke={color} strokeWidth="2.4" strokeLinecap="round" />
          <path d="M15.5 8.5C13 5.5 14 3 17 3.5C17.5 6.5 20.5 7 20.5 10C18 11.5 16.5 10 15.5 8.5Z" fill="#e879f9" stroke="#f5d0fe" strokeWidth="1.2" />
          <circle cx="15.5" cy="8.5" r="1.8" fill="#fdf4ff" />
        </svg>
      );
    case 'necronomicon_1':
    case 'necronomicon_2':
    case 'necronomicon_3': {
      const lvl = id === 'necronomicon_3' ? 3 : id === 'necronomicon_2' ? 2 : 1;
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <rect x="5" y="3.5" width="14" height="17" rx="2" fill={`${color}55`} stroke={color} strokeWidth="2" />
          <path d="M8.5 3.5V20.5" stroke="#fef3c7" strokeWidth="1.3" opacity="0.65" />
          <path d="M13 8.5L15.5 12L13 15.5L10.5 12Z" fill={lvl === 3 ? '#fef08a' : lvl === 2 ? '#fdba74' : '#fbbf24'} />
          <text x="16.5" y="19" textAnchor="middle" fill="#fff" fontSize="6.5" fontWeight="800">
            {lvl}
          </text>
        </svg>
      );
    }
    case 'magic_armor':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M6 6L12 3L18 6V14L12 20L6 14V6Z" fill={`${color}44`} stroke={color} strokeWidth="2" />
          <circle cx="12" cy="11.5" r="3.2" stroke="#bae6fd" strokeWidth="1.8" />
        </svg>
      );
    case 'phantom_wand':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M6 19L16 9" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeDasharray="2 2" />
          <circle cx="16.5" cy="7.5" r="3.5" fill={`${color}55`} stroke={color} strokeWidth="1.8" />
        </svg>
      );
    case 'ethereal_scepter':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M5 20L16 9" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
          <polygon points="17,3 21,7 17,11 13,7" fill={`${color}66`} stroke="#d1fae5" strokeWidth="1.6" />
        </svg>
      );
    case 'ring_of_regrowth':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <circle cx="12" cy="12" r="6.5" stroke={color} strokeWidth="3" />
          <circle cx="12" cy="6" r="2" fill="#bbf7d0" />
        </svg>
      );
    case 'staff_of_wit':
    case 'mystic_staff':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M6 20L16 6" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="17" cy="5.5" r="2.8" fill={color} />
        </svg>
      );
    case 'ogre_axe':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M6 20L18 8" stroke="#cbd5e1" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M12 4C16 4 19 6 20 10L14 11L12 4Z" fill={color} />
        </svg>
      );
    case 'mithril_blade':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M5 19L19 5M14 5H19V10" stroke={color} strokeWidth="2.6" strokeLinecap="round" />
        </svg>
      );
    case 'platemail':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M6 6L9 4H15L18 6V17L12 20L6 17V6Z" fill={`${color}55`} stroke={color} strokeWidth="2" />
        </svg>
      );
    case 'void_stone':
    case 'ultimate_orb':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <circle cx="12" cy="12" r="7" fill={`${color}44`} stroke={color} strokeWidth="2" />
          <circle cx="10" cy="10" r="2" fill="#e0e7ff" />
        </svg>
      );
    case 'eagle_horn':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M5 17C8 8 14 5 20 7C17 12 13 15 9 18L5 17Z" fill={`${color}55`} stroke={color} strokeWidth="2" strokeLinejoin="round" />
        </svg>
      );
    case 'mana_mask':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M5 8C5 5.5 8 4 12 4C16 4 19 5.5 19 8V13C19 17 15.5 20 12 21C8.5 20 5 17 5 13V8Z" fill={`${color}44`} stroke={color} strokeWidth="2" />
          <circle cx="9.2" cy="11.2" r="1.4" fill="#bae6fd" />
          <circle cx="14.8" cy="11.2" r="1.4" fill="#bae6fd" />
        </svg>
      );
    case 'soul_eater':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <circle cx="12" cy="12" r="7" stroke={color} strokeWidth="2.4" fill={`${color}22`} />
          <path d="M12 6C10 9 8.5 11 8.5 13.5A3.5 3.5 0 0 0 15.5 13.5C15.5 11 14 9 12 6Z" fill="#7dd3fc" stroke="#f0f9ff" strokeWidth="1.2" />
        </svg>
      );
    case 'bracer':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <rect x="6" y="7" width="12" height="10" rx="2.5" fill={`${color}44`} stroke={color} strokeWidth="2.2" />
          <path d="M6 12H18" stroke="#fecaca" strokeWidth="1.8" />
        </svg>
      );
    case 'wraith_band':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <circle cx="12" cy="12" r="6.8" stroke={color} strokeWidth="2.4" fill={`${color}22`} />
          <path d="M9 12L12 8.5L15 12L12 15.5L9 12Z" fill="#a7f3d0" />
        </svg>
      );
    case 'null_talisman':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <polygon points="12,3 20,12 12,21 4,12" fill={`${color}33`} stroke={color} strokeWidth="2" />
          <circle cx="12" cy="12" r="2.8" fill="#bae6fd" />
        </svg>
      );
    case 'magic_wand':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M5 19L15 9" stroke={color} strokeWidth="2.8" strokeLinecap="round" />
          <path d="M17 3L18.2 6.2L21.5 7.5L18.2 8.8L17 12L15.8 8.8L12.5 7.5L15.8 6.2L17 3Z" fill="#fef08a" stroke={color} strokeWidth="1.2" />
        </svg>
      );
    case 'iron_branch':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M6 19L15 9M11 13L18 11M9 15L8 8" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'circlet':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <ellipse cx="12" cy="13" rx="7.5" ry="4.5" stroke={color} strokeWidth="2.2" />
          <path d="M9 9.5L12 5.5L15 9.5" stroke="#fef08a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'gauntlets':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <rect x="6" y="7" width="12" height="11" rx="2" fill={`${color}55`} stroke={color} strokeWidth="2" />
          <path d="M9 7V5M12 7V4.5M15 7V5" stroke={color} strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'slippers':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M5 16C5 13 8 11 12 11L19 14V18H5V16Z" fill={`${color}55`} stroke={color} strokeWidth="2" strokeLinejoin="round" />
        </svg>
      );
    case 'mantle':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M6 6L12 4L18 6L20 19H4L6 6Z" fill={`${color}44`} stroke={color} strokeWidth="2" strokeLinejoin="round" />
        </svg>
      );
    case 'quelling_blade':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M6 20L15 9" stroke="#d6d3d1" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M11 6C15 5 19 7 19 12L13 13L11 6Z" fill={color} stroke="#fef08a" strokeWidth="1.2" />
        </svg>
      );
    case 'ring_of_protection':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <circle cx="12" cy="12" r="6.5" stroke={color} strokeWidth="3" />
          <path d="M12 6V12" stroke="#e2e8f0" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'blades_of_attack':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M5 19L15 5L19 9L8 19H5Z" fill={`${color}55`} stroke={color} strokeWidth="2" strokeLinejoin="round" />
        </svg>
      );
    case 'gloves_of_haste':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M7 18V11C7 9.5 8.2 8.5 9.5 8.5V6M12 8.5V5M14.5 9V6.5M17 11V18H7" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill={`${color}33`} />
        </svg>
      );
    case 'chainmail':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M6 5H18V14L12 20L6 14V5Z" fill={`${color}33`} stroke={color} strokeWidth="2" />
          <path d="M6 10H18M6 14H18M10 5V18M14 5V18" stroke={color} strokeWidth="1.2" opacity="0.7" />
        </svg>
      );
    case 'dagon_1':
    case 'dagon_2':
    case 'dagon_3':
    case 'dagon_4':
    case 'dagon_5':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M5 19L14 10" stroke={color} strokeWidth="2.4" strokeLinecap="round" />
          <path d="M16 3L12 9H16L14 15L21 7H17L19 3H16Z" fill="#fef08a" stroke={color} strokeWidth="1.2" strokeLinejoin="round" />
        </svg>
      );
    case 'quarterstaff':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M5 19L19 5" stroke={color} strokeWidth="2.6" strokeLinecap="round" />
          <path d="M7 13L11 17M13 7L17 11" stroke="#fde68a" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'morbid_mask':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M5 9C5 5.5 8 4 12 4C16 4 19 5.5 19 9V14C19 17.5 15.5 20 12 20C8.5 20 5 17.5 5 14V9Z" fill={`${color}35`} stroke={color} strokeWidth="1.9" />
          <path d="M8.5 10.5L10.5 12M15.5 10.5L13.5 12M9 15.5H15" stroke="#fecaca" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'blade_of_alacrity':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M18 4L8 14L10 16L20 6L18 4Z" fill={`${color}44`} stroke={color} strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M6 12L12 18M4 20L8 16" stroke={color} strokeWidth="2.1" strokeLinecap="round" />
        </svg>
      );
    case 'robe_of_the_magi':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M8 4L12 7L16 4L20 9L17 11V20H7V11L4 9L8 4Z" fill={`${color}33`} stroke={color} strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M12 7V20" stroke="#bae6fd" strokeWidth="1.3" opacity="0.7" />
        </svg>
      );
    case 'broadsword':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M17 3L19 5L10 14L8 12L17 3Z" fill={`${color}44`} stroke={color} strokeWidth="1.8" />
          <path d="M6 11L13 18M5 19L8.5 15.5" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'claymore':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M19 3L9 13L11 15L21 5L19 3Z" fill={`${color}55`} stroke={color} strokeWidth="1.7" />
          <path d="M6 10L14 18M4 20L9 15" stroke="#e2e8f0" strokeWidth="2.3" strokeLinecap="round" />
          <circle cx="4.5" cy="19.5" r="1.2" fill={color} />
        </svg>
      );
    case 'javelin':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M4 20L17 7" stroke={color} strokeWidth="2.1" strokeLinecap="round" />
          <path d="M20 4L13 6L18 11L20 4Z" fill={color} />
        </svg>
      );
    case 'perseverance':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <circle cx="12" cy="13" r="6.5" stroke={color} strokeWidth="2.2" fill={`${color}22`} />
          <path d="M12 3.5L14.5 7H9.5L12 3.5Z" fill="#fde047" />
        </svg>
      );
    case 'talisman_of_evasion':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M12 3L19 12L12 21L5 12L12 3Z" fill={`${color}35`} stroke={color} strokeWidth="1.9" strokeLinejoin="round" />
          <path d="M8.5 12C10 9.5 14 9.5 15.5 12C14 14.5 10 14.5 8.5 12Z" stroke="#a7f3d0" strokeWidth="1.5" />
        </svg>
      );
    case 'hyperstone':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <polygon points="12,3 20,9 17,20 7,20 4,9" fill={`${color}35`} stroke={color} strokeWidth="1.9" />
          <path d="M12 3V20M4 9H20" stroke="#cffafe" strokeWidth="1.3" opacity="0.7" />
        </svg>
      );
    case 'demon_edge':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M19 3C16 4 12 7 9 12L12 15C17 12 20 8 21 5L19 3Z" fill={`${color}66`} stroke={color} strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M7 11L13 17M4 20L9 15" stroke="#bbf7d0" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'mask_of_madness':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M5 9C5 5 8 3.5 12 3.5C16 3.5 19 5 19 9V14C19 18 15.5 20.5 12 20.5C8.5 20.5 5 18 5 14V9Z" fill="#7f1d1d" stroke={color} strokeWidth="2" />
          <circle cx="9.5" cy="11" r="1.4" fill="#fde047" />
          <circle cx="14.5" cy="11" r="1.4" fill="#fde047" />
          <path d="M8.5 16C10 14.5 14 14.5 15.5 16" stroke="#fca5a5" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'crystalys':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M18 3L21 6L11 16L8 13L18 3Z" fill={`${color}55`} stroke={color} strokeWidth="1.9" />
          <path d="M6 12L12 18M4 20L8 16" stroke="#fecdd3" strokeWidth="2.1" strokeLinecap="round" />
          <path d="M14 5L19 10" stroke="#fef2f2" strokeWidth="1.4" />
        </svg>
      );
    case 'maelstrom':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <rect x="6" y="4" width="12" height="7" rx="1.5" fill={`${color}44`} stroke={color} strokeWidth="1.9" />
          <path d="M12 11V20" stroke="#cbd5e1" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M16 11L13.5 15H16.5L14 19" stroke="#fef08a" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'mjollnir':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <rect x="4" y="3.5" width="16" height="8" rx="2" fill={`${color}55`} stroke={color} strokeWidth="2" />
          <path d="M12 11.5V20.5" stroke="#e2e8f0" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M8 5L6 8H9L7 11M17 5L15 8H18L16 11" stroke="#fef08a" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'skull_basher':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <circle cx="15" cy="9" r="5" fill={`${color}44`} stroke={color} strokeWidth="2" />
          <path d="M4 20L11 13" stroke="#e2e8f0" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M15 3V5M21 9H19M19.2 4.8L17.8 6.2" stroke="#fca5a5" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'diffusal_blade':
    case 'diffusal_blade_2':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M19 4C14 5 9 9 7 15L9 17C15 15 19 10 20 5L19 4Z" fill={`${color}55`} stroke={color} strokeWidth="1.9" />
          <path d="M4 20L8 16" stroke="#c7d2fe" strokeWidth="2.4" strokeLinecap="round" />
          {id === 'diffusal_blade_2' && <circle cx="15" cy="9" r="2" fill="#e0e7ff" />}
        </svg>
      );
    case 'desolator':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M6 20L17 5" stroke="#450a0a" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M17 5C12 4 7 6 5 11C9 9 13 9 16 12L17 5Z" fill={color} stroke="#fecaca" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      );
    case 'battle_fury':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M5 19L16 8" stroke="#fef3c7" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M13 4C18 4 21 8 19 13C17 11 14 10 11 10L13 4Z" fill={`${color}77`} stroke={color} strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M11 10C9 8 8 6 9 4" stroke="#fde047" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'monkey_king_bar':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M4 20L20 4" stroke={color} strokeWidth="3.2" strokeLinecap="round" />
          <path d="M6 15L9 18M15 6L18 9" stroke="#fef08a" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'daedalus':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M5 15C5 8 11 4 19 4C19 12 15 18 8 19" stroke={color} strokeWidth="2.1" strokeLinecap="round" />
          <path d="M6 18L19 5" stroke="#fef08a" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M12 12L15 15M9 9L12 12" stroke="#fca5a5" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'butterfly':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M12 12C9 6 3 5 4 11C4.5 14 8 15 12 12Z" fill={`${color}55`} stroke={color} strokeWidth="1.7" />
          <path d="M12 12C15 6 21 5 20 11C19.5 14 16 15 12 12Z" fill={`${color}55`} stroke={color} strokeWidth="1.7" />
          <path d="M12 12C9.5 14 6 16 7.5 19.5C9.5 20.5 11.5 17 12 12Z" fill={`${color}44`} stroke={color} strokeWidth="1.5" />
          <path d="M12 12C14.5 14 18 16 16.5 19.5C14.5 20.5 12.5 17 12 12Z" fill={`${color}44`} stroke={color} strokeWidth="1.5" />
          <path d="M12 5V18" stroke="#ecfdf5" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'satanic':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M5 10C4 6 6 3 9 5L12 8L15 5C18 3 20 6 19 10L16 18L12 21L8 18L5 10Z" fill="#7f1d1d" stroke={color} strokeWidth="1.9" strokeLinejoin="round" />
          <path d="M9 12L11 13.5M15 12L13 13.5" stroke="#fef08a" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'point_booster':
    case 'vitality_booster':
    case 'energy_booster':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <circle cx="12" cy="12" r="7.5" fill={`${color}44`} stroke={color} strokeWidth="2.1" />
          <circle cx="12" cy="12" r="3.4" fill={color} />
          <circle cx="10" cy="9.8" r="1.2" fill="#f8fafc" />
        </svg>
      );
    case 'soul_booster':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <circle cx="12" cy="12" r="8" fill="#3b0764" stroke={color} strokeWidth="2" />
          <circle cx="12" cy="8.5" r="2.2" fill="#38bdf8" />
          <circle cx="9" cy="14" r="2.2" fill="#ef4444" />
          <circle cx="15" cy="14" r="2.2" fill="#c084fc" />
        </svg>
      );
    case 'bloodstone':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <polygon points="12,2.5 19,8.5 16.5,20 7.5,20 5,8.5" fill="#7f1d1d" stroke="#f87171" strokeWidth="1.9" strokeLinejoin="round" />
          <polygon points="12,5.5 15.5,10 12,17.5 8.5,10" fill="#ef4444" />
          <path d="M12 7L13.5 10L12 13L10.5 10Z" fill="#fecaca" />
        </svg>
      );
    case 'octarine_core':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <polygon points="12,2.5 19,6.5 21,12 19,17.5 12,21.5 5,17.5 3,12 5,6.5" fill="#2e1065" stroke="#c084fc" strokeWidth="1.9" />
          <polygon points="12,6 16.5,12 12,18 7.5,12" fill="#a855f7" stroke="#f5d0fe" strokeWidth="1.2" />
          <circle cx="12" cy="12" r="2" fill="#ffffff" />
        </svg>
      );
    case 'faerie_fire':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M12 3C9.5 7 6.5 9.5 6.5 14C6.5 17.5 9 20.5 12 20.5C15 20.5 17.5 17.5 17.5 14C17.5 10 14.5 7.5 12 3Z" fill={`${color}55`} stroke={color} strokeWidth="1.9" strokeLinejoin="round" />
          <path d="M12 9.5C10.8 11.5 9.6 12.8 9.6 14.7C9.6 16.3 10.7 17.5 12 17.5C13.3 17.5 14.4 16.3 14.4 14.7C14.4 12.8 13.2 11.5 12 9.5Z" fill="#fbcfe8" />
        </svg>
      );
    case 'mango':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M14 4C16.5 4.5 18 6 18 7.5C15.8 7.8 14.5 7.2 13.5 6" stroke="#4ade80" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M13 6.5C8.5 6.5 5 10 5.5 14.5C6 18.5 9 20.5 12.5 19.8C16.5 19 19 15 18.5 11C18.2 8.3 16 6.5 13 6.5Z" fill="#ea580c" stroke={color} strokeWidth="1.8" />
          <circle cx="10.5" cy="11.5" r="2" fill="#fde047" fillOpacity="0.65" />
        </svg>
      );
    case 'stout_shield':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M12 3L19 6V12C19 16.4 16 19.8 12 21.5C8 19.8 5 16.4 5 12V6L12 3Z" fill="#57534e" stroke={color} strokeWidth="2" strokeLinejoin="round" />
          <circle cx="12" cy="12" r="3" fill="#d6d3d1" stroke="#44403c" strokeWidth="1.2" />
          <path d="M12 5V9M12 15V19M7.5 12H9M15 12H16.5" stroke="#a8a29e" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case 'blight_stone':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <polygon points="12,3 18.5,8 17,17 12,21 7,17 5.5,8" fill="#4c0519" stroke={color} strokeWidth="1.9" strokeLinejoin="round" />
          <path d="M12 6.5L15 11L12 17L9 11L12 6.5Z" fill="#fb7185" fillOpacity="0.85" />
        </svg>
      );
    case 'cloak':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M8 5C8 3.8 10 3 12 3C14 3 16 3.8 16 5L20 19L12 17.5L4 19L8 5Z" fill="#312e81" stroke={color} strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M12 3V17.5" stroke="#a5b4fc" strokeWidth="1.3" strokeOpacity="0.7" />
        </svg>
      );
    case 'tome_of_knowledge':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M5.5 4.5H16.5C17.6 4.5 18.5 5.4 18.5 6.5V19.5H7.5C6.4 19.5 5.5 18.6 5.5 17.5V4.5Z" fill="#581c87" stroke={color} strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M5.5 16.5C5.5 15.6 6.2 15 7.2 15H18.5" stroke="#f5d0fe" strokeWidth="1.5" />
          <circle cx="12.5" cy="9.8" r="2.3" fill="#fde047" />
        </svg>
      );
    case 'ring_of_basilius':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <circle cx="12" cy="13" r="6.2" stroke={color} strokeWidth="2.4" fill="none" />
          <polygon points="12,3.5 15,7.2 12,9.8 9,7.2" fill="#7dd3fc" stroke="#e0f2fe" strokeWidth="1.2" />
        </svg>
      );
    case 'ring_of_aquila':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <circle cx="12" cy="13.5" r="6" stroke={color} strokeWidth="2.4" fill="#0f766e33" />
          <path d="M6.5 9L12 3.5L17.5 9L12 10.5L6.5 9Z" fill="#5eead4" stroke="#f0fdfa" strokeWidth="1.2" strokeLinejoin="round" />
        </svg>
      );
    case 'iron_talon':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M6 19L12.5 11.5" stroke="#d97706" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M9.5 6.5C13 4.5 18 5.5 19.5 10C17.5 11.5 14.5 12 12.5 11.5L9.5 6.5Z" fill="#3f6212" stroke={color} strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M16.5 7.5L18.8 11.5" stroke="#bef264" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'medallion_of_courage':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M9 3.5L12 8.5L15 3.5" stroke="#cbd5e1" strokeWidth="1.7" strokeLinecap="round" />
          <circle cx="12" cy="14" r="6.2" fill="#78350f" stroke={color} strokeWidth="2.1" />
          <polygon points="12,9.8 13.6,12.8 16.8,14 13.6,15.2 12,18.2 10.4,15.2 7.2,14 10.4,12.8" fill="#fef08a" />
        </svg>
      );
    case 'hood_of_defiance':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M12 3C7.2 3 4.5 7.2 4.5 13V19L12 21L19.5 19V13C19.5 7.2 16.8 3 12 3Z" fill="#14532d" stroke={color} strokeWidth="1.9" strokeLinejoin="round" />
          <path d="M12 6.5C9.2 6.5 7.8 9.2 7.8 12.5C7.8 15 9.6 16.8 12 16.8C14.4 16.8 16.2 15 16.2 12.5C16.2 9.2 14.8 6.5 12 6.5Z" fill="#052e16" stroke="#86efac" strokeWidth="1.3" />
        </svg>
      );
    case 'yasha':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M5 19C8 11 12 7 19.5 4.5C17 11.5 13 15.5 7 19.5L5 19Z" fill={`${color}66`} stroke={color} strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M6.5 17.5L16.5 7.5" stroke="#d1fae5" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case 'kaya':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M5 19C8 11 12 7 19.5 4.5C17 11.5 13 15.5 7 19.5L5 19Z" fill={`${color}66`} stroke={color} strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M6.5 17.5L16.5 7.5" stroke="#e0f2fe" strokeWidth="1.4" strokeLinecap="round" />
          <circle cx="16.5" cy="7.5" r="1.8" fill="#bae6fd" />
        </svg>
      );
    case 'zhroliks_scepter':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M4.5 19.5L14.5 9.5" stroke="#0891b2" strokeWidth="2.8" strokeLinecap="round" />
          <polygon points="16,2.5 21,7.5 16,12.5 11,7.5" fill={`${color}77`} stroke="#ecfeff" strokeWidth="1.6" />
          <circle cx="16" cy="7.5" r="2.2" fill="#fde047" />
        </svg>
      );
    case 'eye_of_skadi':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <circle cx="12" cy="12" r="8" fill="#082f49" stroke={color} strokeWidth="2" />
          <path d="M5.5 12C7.5 8.5 10 7.2 12 7.2C14 7.2 16.5 8.5 18.5 12C16.5 15.5 14 16.8 12 16.8C10 16.8 7.5 15.5 5.5 12Z" fill="#0ea5e9" stroke="#e0f2fe" strokeWidth="1.3" />
          <circle cx="12" cy="12" r="2.5" fill="#020617" stroke="#bae6fd" strokeWidth="1.1" />
        </svg>
      );
    case 'manta_style':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M12 4L20 12L12 16L4 12L12 4Z" fill={`${color}44`} stroke={color} strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M6 16L12 19L18 16M12 4V21" stroke="#cffafe" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'heart_of_tarrasque':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M12 20.5C6.5 16.5 3.5 13 3.5 9C3.5 6.2 5.7 4 8.4 4C10 4 11.4 4.8 12 6C12.6 4.8 14 4 15.6 4C18.3 4 20.5 6.2 20.5 9C20.5 13 17.5 16.5 12 20.5Z" fill="#7f1d1d" stroke={color} strokeWidth="1.9" strokeLinejoin="round" />
          <path d="M8.5 9.5L10.5 13L13 8L15 11" stroke="#fecaca" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'shivas_guard':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M12 3L19.5 6.5V12.5C19.5 16.8 16.2 19.8 12 21.5C7.8 19.8 4.5 16.8 4.5 12.5V6.5L12 3Z" fill="#0c4a6e" stroke={color} strokeWidth="1.9" strokeLinejoin="round" />
          <path d="M12 6.5V17.5M7.5 12H16.5M9 9L15 15M15 9L9 15" stroke="#e0f2fe" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case 'abyssal_blade':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M5 19L19 5M13.5 4.5L19.5 4.5L19.5 10.5" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M6 12L12 18" stroke="#fda4af" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="8" cy="16" r="2" fill="#e11d48" />
        </svg>
      );
    case 'savins_offering':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <circle cx="12" cy="12" r="8" fill="#1e293b" stroke={color} strokeWidth="1.9" />
          <path d="M12 6.5L14.8 11.2L19 12L14.8 12.8L12 17.5L9.2 12.8L5 12L9.2 11.2L12 6.5Z" fill="#fde047" opacity="0.9" />
          <circle cx="12" cy="12" r="2.2" fill="#b45309" />
        </svg>
      );
    case 'urn_of_shadows':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M8.5 5H15.5L14 8C16.5 9.2 17.5 12 17 15C16.6 17.5 14.8 19.5 12 19.5C9.2 19.5 7.4 17.5 7 15C6.5 12 7.5 9.2 10 8L8.5 5Z" fill="#14532d" stroke={color} strokeWidth="1.8" strokeLinejoin="round" />
          <circle cx="12" cy="13.5" r="2.4" fill="#86efac" />
          <path d="M9 4.5H15" stroke="#bbf7d0" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'blade_mail':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M6.5 6L12 4L17.5 6L19 13L12 20L5 13L6.5 6Z" fill="#3f3f46" stroke={color} strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M5 10L2.5 8M19 10L21.5 8M6.5 14L4 15.5M17.5 14L20 15.5M12 4V1.8" stroke="#fca5a5" strokeWidth="1.7" strokeLinecap="round" />
          <path d="M12 8V15M9 11.5H15" stroke="#f87171" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'desolyasha':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M4.5 19.5L18.5 5.5" stroke="#f43f5e" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M11 4.5L19.5 4.5L19.5 13" stroke="#10b981" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M7 13L11 17" stroke="#fb7185" strokeWidth="2.1" strokeLinecap="round" />
          <circle cx="15" cy="9" r="2.1" fill="#34d399" />
        </svg>
      );
    case 'refresher_orb':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <circle cx="12" cy="12" r="7.8" fill="#064e3b" stroke={color} strokeWidth="1.9" />
          <path d="M15.8 9.2A4.8 4.8 0 1 0 16.5 13.5" stroke="#bbf7d0" strokeWidth="2" strokeLinecap="round" />
          <path d="M16.2 6.8V9.6H13.4" stroke="#bbf7d0" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'aether_lens':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <circle cx="12" cy="12" r="7.5" fill="#1e1b4b" stroke={color} strokeWidth="1.9" />
          <circle cx="12" cy="12" r="3.8" fill="#38bdf8" opacity="0.85" />
          <circle cx="10.6" cy="10.4" r="1.2" fill="#e0f2fe" />
        </svg>
      );
    case 'aether_kaya':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M12 3L19.5 12L12 21L4.5 12L12 3Z" fill="#312e81" stroke={color} strokeWidth="1.9" strokeLinejoin="round" />
          <circle cx="12" cy="12" r="3.4" fill="#38bdf8" stroke="#c7d2fe" strokeWidth="1.2" />
          <path d="M12 5.5V7.5M12 16.5V18.5M6.5 12H8M16 12H17.5" stroke="#e0e7ff" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M7 5L12 19L17 5C14 8 10 8 7 5Z" fill={color} />
        </svg>
      );
  }
};
