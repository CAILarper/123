import { HeroClassConfig, HeroClassId, ItemDef, LaneId, PrimaryAttribute, Team, Vec2 } from './types';

export const MAP_HALF = 156;
export const ARENA_GROUND_SIZE = 520;

export const RADIANT_FOUNTAIN: Vec2 = { x: -129, z: 129 };
export const DIRE_FOUNTAIN: Vec2 = { x: 129, z: -129 };

export const RADIANT_ANCIENT_POS: Vec2 = { x: -102, z: 102 };
export const DIRE_ANCIENT_POS: Vec2 = { x: 102, z: -102 };

export const FOUNTAIN_HEAL_RADIUS = 12.5;
export const ANCIENT_RADIUS = 4.6;
export const ANCIENT_MAX_HP = 6800;
export const TOWER_RADIUS = 2.1;
export const TOWER_ATTACK_RANGE = 16.5;
export const TOWER_DAMAGE_T1 = 158;
export const TOWER_DAMAGE_T2 = 205;
export const TOWER_DAMAGE_T3 = 235;
export const TOWER_DAMAGE_T4 = 255;
export const TOWER_MAX_HP_T1 = 5200;
export const TOWER_MAX_HP_T2 = 6600;
export const TOWER_MAX_HP_T3 = 7500;
export const TOWER_MAX_HP_T4 = 6800;

export const HERO_RADIUS = 1.05;
export const CREEP_RADIUS = 0.65;
export const CREEP_WAVE_INTERVAL = 30;
export const PREGAME_DURATION = 30;
export const RUNE_SPAWN_INTERVAL = 120;
export const TOME_RESTOCK_INTERVAL = 300;
export const DAY_NIGHT_DURATION = 240;
export const DEFAULT_DAY_VISION = 18;
export const DEFAULT_NIGHT_VISION = 8.5;
export const OBSERVER_WARD_VISION = 36.0;
export const SENTRY_WARD_VISION = 7.5;
export const SENTRY_TRUE_SIGHT = 22.0;
export const PASSIVE_GOLD_PER_SEC = 2.4;

export const GLYPH_COOLDOWN = 300;
export const GLYPH_BUILDING_DURATION = 8;
export const GLYPH_CREEP_DURATION = 4;

export const BACKDOOR_RADIUS = 19;
export const BACKDOOR_GRACE_SEC = 12;
export const BACKDOOR_DAMAGE_MULT = 0.25;
export const BACKDOOR_REGEN_PER_SEC = 45;

export const SMOKE_DURATION = 35;
export const SMOKE_RADIUS = 14;
export const SMOKE_BREAK_DIST = 11.5;
export const SMOKE_MS_BONUS = 0.15;

export const BUYBACK_COOLDOWN = 360;
export function calcBuybackCost(level: number, matchTimeSec: number, netWorth: number): number {
  const mins = Math.floor(Math.max(0, matchTimeSec) / 60);
  return Math.round(100 + level * level * 1.5 + mins * 18 + Math.max(0, netWorth) * 0.04);
}

export interface TowerBlueprint {
  id: string;
  team: Team;
  lane: LaneId;
  tier: 1 | 2 | 3 | 4;
  pos: Vec2;
}

// Layout follows the classic Dota minimap: 3 towers per lane (T1/T2/T3) + 2 "T4" towers guarding the
// Ancient. Radiant owns the bottom-left corner, Dire the top-right (mirror-symmetric through the origin).
const mirrorTower = (t: TowerBlueprint): TowerBlueprint => ({
  ...t,
  id: t.id.replace('rad-', 'dir-'),
  team: 'dire',
  lane: t.lane === 'top' ? 'bot' : t.lane === 'bot' ? 'top' : 'mid',
  pos: { x: -t.pos.x, z: -t.pos.z },
});

const RADIANT_TOWERS: TowerBlueprint[] = [
  // Mid (diagonal)
  { id: 'rad-mid-t1', team: 'radiant', lane: 'mid', tier: 1, pos: { x: -28, z: 28 } },
  { id: 'rad-mid-t2', team: 'radiant', lane: 'mid', tier: 2, pos: { x: -52, z: 52 } },
  { id: 'rad-mid-t3', team: 'radiant', lane: 'mid', tier: 3, pos: { x: -79, z: 79 } },
  // Top lane (west edge, runs north)
  { id: 'rad-top-t1', team: 'radiant', lane: 'top', tier: 1, pos: { x: -108, z: -30 } },
  { id: 'rad-top-t2', team: 'radiant', lane: 'top', tier: 2, pos: { x: -108, z: 14 } },
  { id: 'rad-top-t3', team: 'radiant', lane: 'top', tier: 3, pos: { x: -108, z: 67 } },
  // Bot lane (south edge, runs east)
  { id: 'rad-bot-t1', team: 'radiant', lane: 'bot', tier: 1, pos: { x: 94, z: 108 } },
  { id: 'rad-bot-t2', team: 'radiant', lane: 'bot', tier: 2, pos: { x: 0, z: 108 } },
  { id: 'rad-bot-t3', team: 'radiant', lane: 'bot', tier: 3, pos: { x: -67, z: 108 } },
  // Twin towers beside the Ancient
  { id: 'rad-t4-1', team: 'radiant', lane: 'mid', tier: 4, pos: { x: -97, z: 90 } },
  { id: 'rad-t4-2', team: 'radiant', lane: 'mid', tier: 4, pos: { x: -90, z: 97 } },
];

export const TOWER_BLUEPRINTS: TowerBlueprint[] = [
  ...RADIANT_TOWERS,
  ...RADIANT_TOWERS.map(mirrorTower),
];

export const BARRACKS_RADIUS = 3.1;
export const BARRACKS_MAX_HP_MELEE = 4000;
export const BARRACKS_MAX_HP_RANGED = 3000;

export interface BarracksBlueprint {
  id: string;
  team: Team;
  lane: LaneId;
  kind: 'melee' | 'ranged';
  pos: Vec2;
  rotation: number;
}

function makeLaneBarracks(
  team: Team,
  lane: LaneId,
  gateX: number,
  gateZ: number,
  dirX: number,
  dirZ: number,
): BarracksBlueprint[] {
  const perpX = -dirZ;
  const perpZ = dirX;
  const rot = Math.atan2(-dirX, -dirZ);
  const pfx = team === 'radiant' ? 'rad' : 'dir';
  return [
    {
      id: `${pfx}-${lane}-rax-melee`,
      team,
      lane,
      kind: 'melee',
      pos: { x: gateX - dirX * 6.8 - perpX * 9.6, z: gateZ - dirZ * 6.8 - perpZ * 9.6 },
      rotation: rot,
    },
    {
      id: `${pfx}-${lane}-rax-ranged`,
      team,
      lane,
      kind: 'ranged',
      pos: { x: gateX - dirX * 6.8 + perpX * 9.6, z: gateZ - dirZ * 6.8 + perpZ * 9.6 },
      rotation: rot,
    },
  ];
}

// Each lane's barracks pair sits right behind that lane's T3 tower, like on the Dota minimap.
export const BARRACKS_BLUEPRINTS: BarracksBlueprint[] = [
  ...makeLaneBarracks('radiant', 'top', -108, 67, 0, -1),
  ...makeLaneBarracks('radiant', 'mid', -79, 79, 0.7071, -0.7071),
  ...makeLaneBarracks('radiant', 'bot', -67, 108, 1, 0),
  ...makeLaneBarracks('dire', 'top', 67, -108, -1, 0),
  ...makeLaneBarracks('dire', 'mid', 79, -79, -0.7071, 0.7071),
  ...makeLaneBarracks('dire', 'bot', 108, -67, 0, 1),
];

// The two power-rune spawns sit on the river centerline, well clear of both Roshan pits and mid bridge.
export const RUNE_SPOTS: Vec2[] = [
  { x: -26, z: -28 },
  { x: 26, z: 28 },
];

export interface RoshanPitBlueprint {
  id: string;
  label: 'NW' | 'SE';
  side: Team;
  pos: Vec2;
  /** Yaw rotation so the horseshoe pit opening faces the river */
  rotation: number;
  glowHex: number;
}

// Both Dota 7.38+ river Roshan pits matching the blue markers on the attached map:
// - NW pit on the upper-left river bend (Night pit)
// - SE pit on the lower-right river bend (Day / starting pit)
export const ROSHAN_PITS: RoshanPitBlueprint[] = [
  { id: 'roshan-nw', label: 'NW', side: 'radiant', pos: { x: -51, z: -39 }, rotation: 1.370, glowHex: 0xf97316 },
  { id: 'roshan-se', label: 'SE', side: 'dire', pos: { x: 52, z: 39 }, rotation: -1.852, glowHex: 0xe11d48 },
];

export const ROSHAN_PIT: Vec2 = { x: ROSHAN_PITS[1].pos.x, z: ROSHAN_PITS[1].pos.z };
export const ROSHAN_PIT_RADIUS = 8.4;

export interface LotusPoolBlueprint {
  id: string;
  side: Team;
  pos: Vec2;
  name: string;
}

// Two Lotus Pools matching the orange markers on the user's map
export const LOTUS_POOLS: LotusPoolBlueprint[] = [
  { id: 'lotus-nw', side: 'dire', pos: { x: -134, z: -84 }, name: 'Пруд лотосов' },
  { id: 'lotus-se', side: 'radiant', pos: { x: 134, z: 84 }, name: 'Пруд лотосов' },
];

export const LOTUS_SPAWN_INTERVAL = 60;
export const LOTUS_MAX_STACK = 3;
export const LOTUS_HEAL_HP = 140;
export const LOTUS_HEAL_MP = 125;
export const LOTUS_PICKUP_RADIUS = 4.4;

export interface PortalGateBlueprint {
  id: string;
  targetId: string;
  side: Team;
  pos: Vec2;
  rotation: number;
  name: string;
}

// Two Twin Gate Portals matching the red markers in opposite corners of the user's map
export const PORTAL_GATES: PortalGateBlueprint[] = [
  { id: 'portal-nw', targetId: 'portal-se', side: 'dire', pos: { x: -126, z: -128 }, rotation: Math.PI * 0.25, name: 'Портал (СЗ)' },
  { id: 'portal-se', targetId: 'portal-nw', side: 'radiant', pos: { x: 126, z: 124 }, rotation: -Math.PI * 0.75, name: 'Портал (ЮВ)' },
];

export const PORTAL_TRIGGER_RADIUS = 3.8;
export const PORTAL_COOLDOWN = 12;

export type ShopKind = 'side' | 'secret';
export interface ShopBlueprint {
  id: string;
  kind: ShopKind;
  /** Which half of the map the shop belongs to (decides its colour theme) */
  side: Team;
  pos: Vec2;
  rotation: number;
  name: string;
}

export const SHOP_BLUEPRINTS: ShopBlueprint[] = [
  // Side shops flank the two river crossings of the outer lanes (clear of the Lotus Pools)
  { id: 'side-shop-nw', kind: 'side', side: 'dire', pos: { x: -130, z: -64 }, rotation: Math.PI / 2, name: 'Боковая лавка' },
  { id: 'side-shop-se', kind: 'side', side: 'radiant', pos: { x: 130, z: 64 }, rotation: -Math.PI / 2, name: 'Боковая лавка' },
  // Secret (potion) shops
  { id: 'secret-shop-rad', kind: 'secret', side: 'radiant', pos: { x: -82, z: -27 }, rotation: Math.PI / 4, name: 'Потайная лавка' },
  { id: 'secret-shop-dir', kind: 'secret', side: 'dire', pos: { x: 138, z: -106 }, rotation: -Math.PI / 4, name: 'Потайная лавка' },
];

export type NeutralCampTier = 'small' | 'medium' | 'large' | 'ancient' | 'roshan';

export interface NeutralCampBlueprint {
  id: string;
  side: Team;
  tier: NeutralCampTier;
  name: string;
  pos: Vec2;
  count: number;
  clearingRadius: number;
  aggroRadius: number;
  leashRadius: number;
  color: string;
  hex: number;
  /** Seconds until the camp respawns (defaults to CAMP_RESPAWN_INTERVAL) */
  respawn?: number;
}

export const CAMP_RESPAWN_INTERVAL = 60;
export const CAMP_BLOCK_RADIUS = 7.2;

// All 16 neutral jungle camps matching every magenta marker on the user's annotated map
// (9 on Radiant side + 7 on Dire side) plus Roshan.
export const NEUTRAL_CAMPS: NeutralCampBlueprint[] = [
  // --- Radiant Side (9 camps) ---
  {
    id: 'rad-rim-top-1',
    side: 'radiant',
    tier: 'small',
    name: 'Kobold Camp',
    pos: { x: -135, z: -1 },
    count: 3,
    clearingRadius: 9.2,
    aggroRadius: 5.8,
    leashRadius: 16,
    color: '#d946ef',
    hex: 0xd946ef,
  },
  {
    id: 'rad-rim-top-2',
    side: 'radiant',
    tier: 'medium',
    name: 'Alpha Wolves',
    pos: { x: -134, z: 22 },
    count: 3,
    clearingRadius: 9.6,
    aggroRadius: 6.2,
    leashRadius: 17,
    color: '#ec4899',
    hex: 0xec4899,
  },
  {
    id: 'rad-tri-ancient',
    side: 'radiant',
    tier: 'ancient',
    name: 'Ancient Golems',
    pos: { x: -60, z: -13 },
    count: 2,
    clearingRadius: 11.4,
    aggroRadius: 7.0,
    leashRadius: 19,
    color: '#f97316',
    hex: 0xf97316,
  },
  {
    id: 'rad-tri-large',
    side: 'radiant',
    tier: 'large',
    name: 'Centaur Outpost',
    pos: { x: -81, z: 3 },
    count: 2,
    clearingRadius: 10.2,
    aggroRadius: 6.6,
    leashRadius: 18,
    color: '#db2777',
    hex: 0xdb2777,
  },
  {
    id: 'rad-jng-large',
    side: 'radiant',
    tier: 'large',
    name: 'Centaur Outpost',
    pos: { x: -28, z: 52 },
    count: 2,
    clearingRadius: 10.0,
    aggroRadius: 6.6,
    leashRadius: 18,
    color: '#db2777',
    hex: 0xdb2777,
  },
  {
    id: 'rad-jng-med',
    side: 'radiant',
    tier: 'medium',
    name: 'Alpha Wolves',
    pos: { x: -31, z: 72 },
    count: 3,
    clearingRadius: 9.6,
    aggroRadius: 6.2,
    leashRadius: 17,
    color: '#ec4899',
    hex: 0xec4899,
  },
  {
    id: 'rad-jng-east',
    side: 'radiant',
    tier: 'large',
    name: 'Centaur Outpost',
    pos: { x: 45, z: 71 },
    count: 2,
    clearingRadius: 10.4,
    aggroRadius: 6.6,
    leashRadius: 18,
    color: '#db2777',
    hex: 0xdb2777,
  },
  {
    id: 'rad-bot-rim-1',
    side: 'radiant',
    tier: 'small',
    name: 'Kobold Camp',
    pos: { x: -36, z: 136 },
    count: 3,
    clearingRadius: 9.4,
    aggroRadius: 5.8,
    leashRadius: 16,
    color: '#d946ef',
    hex: 0xd946ef,
  },
  {
    id: 'rad-bot-rim-2',
    side: 'radiant',
    tier: 'medium',
    name: 'Alpha Wolves',
    pos: { x: 10, z: 138 },
    count: 3,
    clearingRadius: 9.8,
    aggroRadius: 6.2,
    leashRadius: 17,
    color: '#ec4899',
    hex: 0xec4899,
  },

  // --- Dire Side (7 camps) ---
  {
    id: 'dir-top-rim-1',
    side: 'dire',
    tier: 'medium',
    name: 'Alpha Wolves',
    pos: { x: 32, z: -136 },
    count: 3,
    clearingRadius: 9.8,
    aggroRadius: 6.2,
    leashRadius: 17,
    color: '#ec4899',
    hex: 0xec4899,
  },
  {
    id: 'dir-jng-large',
    side: 'dire',
    tier: 'large',
    name: 'Centaur Outpost',
    pos: { x: -13, z: -85 },
    count: 2,
    clearingRadius: 10.2,
    aggroRadius: 6.6,
    leashRadius: 18,
    color: '#db2777',
    hex: 0xdb2777,
  },
  {
    id: 'dir-jng-med',
    side: 'dire',
    tier: 'medium',
    name: 'Alpha Wolves',
    pos: { x: 21, z: -78 },
    count: 3,
    clearingRadius: 9.8,
    aggroRadius: 6.2,
    leashRadius: 17,
    color: '#ec4899',
    hex: 0xec4899,
  },
  {
    id: 'dir-tri-ancient',
    side: 'dire',
    tier: 'ancient',
    name: 'Ancient Golems',
    pos: { x: 57, z: -3 },
    count: 2,
    clearingRadius: 11.4,
    aggroRadius: 7.0,
    leashRadius: 19,
    color: '#f97316',
    hex: 0xf97316,
  },
  {
    id: 'dir-tri-large',
    side: 'dire',
    tier: 'large',
    name: 'Centaur Outpost',
    pos: { x: 57, z: 17 },
    count: 2,
    clearingRadius: 10.0,
    aggroRadius: 6.6,
    leashRadius: 18,
    color: '#db2777',
    hex: 0xdb2777,
  },
  {
    id: 'dir-rim-bot-1',
    side: 'dire',
    tier: 'small',
    name: 'Kobold Camp',
    pos: { x: 138, z: -30 },
    count: 3,
    clearingRadius: 9.2,
    aggroRadius: 5.8,
    leashRadius: 16,
    color: '#d946ef',
    hex: 0xd946ef,
  },
  {
    id: 'dir-rim-bot-2',
    side: 'dire',
    tier: 'medium',
    name: 'Alpha Wolves',
    pos: { x: 137, z: -6 },
    count: 3,
    clearingRadius: 9.6,
    aggroRadius: 6.2,
    leashRadius: 17,
    color: '#ec4899',
    hex: 0xec4899,
  },

  // --- Roshan Boss (starts in SE pit, relocates between NW and SE river pits) ---
  {
    id: 'roshan',
    side: 'dire',
    tier: 'roshan',
    name: 'Рошан',
    pos: { x: ROSHAN_PITS[1].pos.x, z: ROSHAN_PITS[1].pos.z },
    count: 1,
    clearingRadius: 9.2,
    aggroRadius: 0,
    leashRadius: 13.5,
    color: '#e11d48',
    hex: 0xe11d48,
    respawn: 240,
  },
];

export const LANE_WAYPOINTS: Record<LaneId, Vec2[]> = {
  mid: [
    { x: -90, z: 90 },
    { x: -64, z: 64 },
    { x: -34, z: 34 },
    { x: 0, z: 0 },
    { x: 34, z: -34 },
    { x: 64, z: -64 },
    { x: 90, z: -90 },
  ],
  top: [
    { x: -108, z: 76 },
    { x: -108, z: 36 },
    { x: -108, z: -12 },
    { x: -108, z: -62 },
    { x: -104, z: -104 },
    { x: -62, z: -108 },
    { x: -12, z: -108 },
    { x: 36, z: -108 },
    { x: 76, z: -108 },
  ],
  bot: [
    { x: -76, z: 108 },
    { x: -36, z: 108 },
    { x: 12, z: 108 },
    { x: 62, z: 108 },
    { x: 104, z: 104 },
    { x: 108, z: 62 },
    { x: 108, z: 12 },
    { x: 108, z: -36 },
    { x: 108, z: -76 },
  ],
};

// Classic Dota 1 / WC3 25-level progression
export const MAX_HERO_LEVEL = 25;
export const MAX_LEVEL = MAX_HERO_LEVEL;
export const MAX_ATTRIBUTE_BONUS_LEVEL = 10;

export const XP_TABLE = [
  0,     // 0
  180,   // 1 -> 2
  260,   // 2 -> 3
  350,   // 3 -> 4
  440,   // 4 -> 5
  540,   // 5 -> 6
  620,   // 6 -> 7
  700,   // 7 -> 8
  800,   // 8 -> 9
  920,   // 9 -> 10
  1040,  // 10 -> 11
  1160,  // 11 -> 12
  1280,  // 12 -> 13
  1390,  // 13 -> 14
  1500,  // 14 -> 15
  1600,  // 15 -> 16
  1700,  // 16 -> 17
  1800,  // 17 -> 18
  1920,  // 18 -> 19
  2040,  // 19 -> 20
  2160,  // 20 -> 21
  2280,  // 21 -> 22
  2400,  // 22 -> 23
  2520,  // 23 -> 24
  2680,  // 24 -> 25
  99999,
];

export function requiredHeroLevelForSkill(skillIdx: number, currentSkillLevel: number): number {
  const nextLvl = currentSkillLevel + 1;
  if (skillIdx === 3) {
    // Ultimate R: levels 6 / 11 / 16
    if (nextLvl === 1) return 6;
    if (nextLvl === 2) return 11;
    return 16;
  }
  // Regular skills Q/W/E: 1 / 3 / 5 / 7 (Dota 1 gating: 2*L - 1)
  return 2 * nextLvl - 1;
}

export function canLevelUpHeroSkill(
  heroLevel: number,
  skillIdx: number,
  currentSkillLevel: number,
  maxSkillLevel: number,
  skillPoints: number,
): boolean {
  if (skillPoints <= 0 || currentSkillLevel >= maxSkillLevel) return false;
  return heroLevel >= requiredHeroLevelForSkill(skillIdx, currentSkillLevel);
}

export function computePrimaryStatValue(attr: PrimaryAttribute, str: number, agi: number, int: number): number {
  if (attr === 'Strength') return str;
  if (attr === 'Agility') return agi;
  return int;
}

function buildHeroDerived(
  base: Omit<HeroClassConfig, 'maxHp' | 'maxMana' | 'damage' | 'armor'>,
): HeroClassConfig {
  const prim = computePrimaryStatValue(base.attribute, base.baseStr, base.baseAgi, base.baseInt);
  return {
    ...base,
    maxHp: Math.round(110 + base.baseStr * 14),
    maxMana: Math.round(35 + base.baseInt * 9),
    damage: Math.round(base.baseDamage + prim),
    armor: Number((base.baseArmor + base.baseAgi * 0.14).toFixed(1)),
  };
}

export const HERO_CLASSES: Record<HeroClassId, HeroClassConfig> = {
  paladin: buildHeroDerived({
    id: 'paladin',
    name: 'Dawnbreaker Knight',
    role: 'Tank · Initiator',
    attribute: 'Strength',
    attackRange: 3.1,
    isRanged: false,
    projectileSpeed: 0,
    moveSpeed: 4.5,
    baseStr: 23,
    strPerLevel: 2.7,
    baseAgi: 14,
    agiPerLevel: 1.4,
    baseInt: 16,
    intPerLevel: 1.8,
    baseDamage: 29,
    baseArmor: 2.4,
    dayVision: DEFAULT_DAY_VISION,
    nightVision: DEFAULT_NIGHT_VISION,
    attackCooldown: 1.42,
    hpRegen: 2.3,
    manaRegen: 1.4,
    accentColor: '#f5b942',
    abilities: [
      {
        id: 'hammer',
        key: 'Q',
        name: 'Копьё Зари',
        description: 'Луч света: лечит союзников и замедляет врагов; 3 столба огня вдоль линии (чистый урон).',
        cooldown: 8.8,
        manaCost: 85,
        range: 17.5,
        radius: 3.0,
        baseDamage: 96,
        damagePerLevel: 58,
        targetType: 'cone',
        damageType: 'pure',
        maxLevel: 4,
        color: '#f5c542',
      },
      {
        id: 'aegis',
        key: 'W',
        name: 'Священный Эгида',
        description: 'Световой купол-щит, ускорение и двойная ударная волна по врагам вокруг.',
        cooldown: 14.5,
        manaCost: 70,
        range: 0,
        radius: 6.4,
        baseDamage: 64,
        damagePerLevel: 30,
        targetType: 'self',
        damageType: 'magical',
        maxLevel: 4,
        color: '#60efff',
      },
      {
        id: 'charge',
        key: 'E',
        name: 'Освящение',
        description: 'Карает землю (5с): мини-стан при касте, −4 брони, урон врагам и лечение союзникам.',
        cooldown: 13.0,
        manaCost: 75,
        range: 14.5,
        radius: 6.0,
        baseDamage: 32,
        damagePerLevel: 18,
        targetType: 'point',
        damageType: 'magical',
        maxLevel: 4,
        color: '#fbbf24',
      },
      {
        id: 'wrath',
        key: 'R',
        name: 'Ангел-Хранитель',
        description: 'Небесные столбы на союзниках: +35 брони, щит и вспышка урона вокруг.',
        cooldown: 58,
        manaCost: 160,
        range: 0,
        radius: 15,
        baseDamage: 95,
        damagePerLevel: 48,
        targetType: 'self',
        damageType: 'pure',
        maxLevel: 3,
        color: '#fef08a',
      },
    ],
  }),
  berserker: buildHeroDerived({
    id: 'berserker',
    name: 'Iron Berserker',
    role: 'Brawler · Melee',
    attribute: 'Strength',
    attackRange: 3.2,
    isRanged: false,
    projectileSpeed: 0,
    moveSpeed: 4.6,
    baseStr: 25,
    strPerLevel: 3.1,
    baseAgi: 16,
    agiPerLevel: 1.8,
    baseInt: 14,
    intPerLevel: 1.4,
    baseDamage: 34,
    baseArmor: 2.2,
    dayVision: DEFAULT_DAY_VISION,
    nightVision: DEFAULT_NIGHT_VISION,
    attackCooldown: 1.28,
    hpRegen: 3.0,
    manaRegen: 1.2,
    accentColor: '#f87171',
    abilities: [
      {
        id: 'whirlwind',
        key: 'Q',
        name: 'Спираль Топора',
        description: 'Двойной вихрь: чистый урон, +12 брони, стягивает врагов и вешает кровотечение (3с).',
        cooldown: 7.2,
        manaCost: 55,
        range: 0,
        radius: 6.5,
        baseDamage: 100,
        damagePerLevel: 48,
        targetType: 'self',
        damageType: 'pure',
        maxLevel: 4,
        color: '#ef4444',
      },
      {
        id: 'bloodroar',
        key: 'W',
        name: 'Жажда Битвы',
        description: 'Проклинает врагов (5с DoT, 35% замедл.) и даёт себе +25% скорости бега и атаки.',
        cooldown: 10.5,
        manaCost: 65,
        range: 16,
        radius: 4.8,
        baseDamage: 36,
        damagePerLevel: 20,
        targetType: 'point',
        damageType: 'magical',
        maxLevel: 4,
        color: '#fb7185',
      },
      {
        id: 'cleave_slam',
        key: 'E',
        name: 'Прыжок Палача',
        description: 'Рывок-прыжок в точку с сокрушающим ударом: физ. урон, −6 брони и 1.6с стан.',
        cooldown: 10.0,
        manaCost: 65,
        range: 12.0,
        radius: 4.2,
        baseDamage: 112,
        damagePerLevel: 48,
        targetType: 'point',
        damageType: 'physical',
        maxLevel: 4,
        color: '#f97316',
      },
      {
        id: 'earthquake',
        key: 'R',
        name: 'Карающий Клинок',
        description: 'Казнь ниже 250/375/500 HP: сброс КД, ускорение и багровый столб с отбросом вокруг.',
        cooldown: 40,
        manaCost: 120,
        range: 11.0,
        radius: 3.6,
        baseDamage: 260,
        damagePerLevel: 130,
        targetType: 'point',
        damageType: 'pure',
        piercesSpellImmunity: true,
        maxLevel: 3,
        color: '#fca5a5',
      },
    ],
  }),
  titan: buildHeroDerived({
    id: 'titan',
    name: 'Obsidian Titan',
    role: 'Juggernaut · Stun',
    attribute: 'Strength',
    attackRange: 3.2,
    isRanged: false,
    projectileSpeed: 0,
    moveSpeed: 4.45,
    baseStr: 27,
    strPerLevel: 3.4,
    baseAgi: 13,
    agiPerLevel: 1.5,
    baseInt: 15,
    intPerLevel: 1.6,
    baseDamage: 35,
    baseArmor: 3.0,
    dayVision: DEFAULT_DAY_VISION,
    nightVision: DEFAULT_NIGHT_VISION,
    attackCooldown: 1.42,
    hpRegen: 3.2,
    manaRegen: 1.2,
    accentColor: '#f97316',
    abilities: [
      {
        id: 'earth_stomp',
        key: 'Q',
        name: 'Сейсмический Топот',
        description: 'Двойная волна удара, 1.5с стан и 4 разлетающихся осколка камня.',
        cooldown: 8.8,
        manaCost: 70,
        range: 0,
        radius: 6.5,
        baseDamage: 105,
        damagePerLevel: 46,
        targetType: 'self',
        damageType: 'physical',
        maxLevel: 4,
        color: '#f97316',
      },
      {
        id: 'obsidian_shell',
        key: 'W',
        name: 'Панцирь Магмы',
        description: 'Прочный щит, ускорение, огненный купол и отбрасывание ближайших врагов.',
        cooldown: 13.5,
        manaCost: 60,
        range: 0,
        radius: 6.2,
        baseDamage: 68,
        damagePerLevel: 30,
        targetType: 'self',
        damageType: 'physical',
        maxLevel: 4,
        color: '#fb923c',
      },
      {
        id: 'rock_fissure',
        key: 'E',
        name: 'Вулканический Разлом',
        description: 'Веер из 3 волн обсидиана: физ. урон и сильное замедление.',
        cooldown: 10.0,
        manaCost: 65,
        range: 17,
        radius: 2.9,
        baseDamage: 88,
        damagePerLevel: 36,
        targetType: 'cone',
        damageType: 'physical',
        maxLevel: 4,
        color: '#ea580c',
      },
      {
        id: 'titan_rift',
        key: 'R',
        name: 'Катаклизм Магмы',
        description: 'Столб лавы и 4 разлома по кругу: огромный урон (по зданиям тоже) и 2.1с стан.',
        cooldown: 44,
        manaCost: 140,
        range: 18.5,
        radius: 8.2,
        baseDamage: 280,
        damagePerLevel: 125,
        targetType: 'point',
        damageType: 'magical',
        targetBuildings: true,
        maxLevel: 3,
        color: '#fdba74',
      },
    ],
  }),
  assassin: buildHeroDerived({
    id: 'assassin',
    name: 'Nightblade',
    role: 'Assassin · Blink',
    attribute: 'Agility',
    attackRange: 3.1,
    isRanged: false,
    projectileSpeed: 0,
    moveSpeed: 5.0,
    baseStr: 19,
    strPerLevel: 2.0,
    baseAgi: 24,
    agiPerLevel: 3.2,
    baseInt: 15,
    intPerLevel: 1.5,
    baseDamage: 30,
    baseArmor: 1.8,
    dayVision: 18,
    nightVision: 22, // Stalks the night with superior night vision!
    attackCooldown: 1.1,
    hpRegen: 2.0,
    manaRegen: 1.4,
    accentColor: '#c084fc',
    abilities: [
      {
        id: 'shuriken',
        key: 'Q',
        name: 'Веер Тьмы',
        description: 'Бросает 5 пробивающих клинков заката с замедлением (1.5с).',
        cooldown: 7.6,
        manaCost: 58,
        range: 17,
        radius: 2.3,
        baseDamage: 96,
        damagePerLevel: 38,
        targetType: 'cone',
        damageType: 'physical',
        maxLevel: 4,
        color: '#c084fc',
      },
      {
        id: 'shadowstep',
        key: 'W',
        name: 'Мерцающий Скачок',
        description: 'Мгновенный блинк со взрывом тени в точке старта И приземления + молния.',
        cooldown: 10.2,
        manaCost: 55,
        range: 16,
        radius: 4.2,
        baseDamage: 96,
        damagePerLevel: 34,
        targetType: 'point',
        damageType: 'magical',
        maxLevel: 4,
        color: '#a855f7',
      },
      {
        id: 'mark',
        key: 'E',
        name: 'Танец Теней',
        description: 'Пасс.: 15% крит. Акт.: Размытие (+55% крит, +50% уклон.) и 4 клинка вокруг.',
        cooldown: 13.0,
        manaCost: 55,
        range: 0,
        radius: 3.5,
        baseDamage: 75,
        damagePerLevel: 28,
        targetType: 'self',
        damageType: 'physical',
        maxLevel: 4,
        color: '#e879f9',
      },
      {
        id: 'bladestorm',
        key: 'R',
        name: 'Омнислеш',
        description: 'Серия неуязвимых рывков (4/6/8 ударов) с неоновыми дугами разрезов.',
        cooldown: 44,
        manaCost: 135,
        range: 15,
        radius: 8.0,
        baseDamage: 128,
        damagePerLevel: 54,
        targetType: 'point',
        damageType: 'physical',
        maxLevel: 3,
        color: '#f0abfc',
      },
    ],
  }),
  ranger: buildHeroDerived({
    id: 'ranger',
    name: 'Gale Ranger',
    role: 'Carry · Ranged',
    attribute: 'Agility',
    attackRange: 14.5,
    isRanged: true,
    projectileSpeed: 36,
    moveSpeed: 4.8,
    baseStr: 20,
    strPerLevel: 1.9,
    baseAgi: 25,
    agiPerLevel: 3.0,
    baseInt: 16,
    intPerLevel: 1.7,
    baseDamage: 28,
    baseArmor: 1.4,
    dayVision: DEFAULT_DAY_VISION,
    nightVision: DEFAULT_NIGHT_VISION,
    attackCooldown: 1.16,
    hpRegen: 1.9,
    manaRegen: 1.5,
    accentColor: '#34d399',
    abilities: [
      {
        id: 'volley',
        key: 'Q',
        name: 'Град Мороза',
        description: '7 ледяных стрел веером (урон от атаки), замедление 40% (3с).',
        cooldown: 7.2,
        manaCost: 60,
        range: 18,
        radius: 2.3,
        baseDamage: 56,
        damagePerLevel: 30,
        targetType: 'cone',
        damageType: 'physical',
        maxLevel: 4,
        color: '#34d399',
      },
      {
        id: 'snare',
        key: 'W',
        name: 'Штормовой Шквал',
        description: 'Отбрасывает и накладывает безмолвие (2.5–4с) + оставляет вихрь на 2с.',
        cooldown: 11.5,
        manaCost: 75,
        range: 17,
        radius: 4.1,
        baseDamage: 78,
        damagePerLevel: 32,
        targetType: 'cone',
        damageType: 'physical',
        maxLevel: 4,
        color: '#2dd4bf',
      },
      {
        id: 'wind_focus',
        key: 'E',
        name: 'Зов Ветра',
        description: 'Бонус урона от ловкости, +50–110 AS и ускорение (5с) со всплеском ветра.',
        cooldown: 14.0,
        manaCost: 55,
        range: 0,
        radius: 8.0,
        baseDamage: 0,
        damagePerLevel: 0,
        targetType: 'self',
        damageType: 'physical',
        maxLevel: 4,
        color: '#6ee7b7',
      },
      {
        id: 'storm',
        key: 'R',
        name: 'Шквальный Огонь',
        description: '+250% скорости атаки и тройные стрелы (5/6/7с) в сияющем вихре.',
        cooldown: 38,
        manaCost: 110,
        range: 0,
        radius: 0,
        baseDamage: 0,
        damagePerLevel: 0,
        targetType: 'self',
        damageType: 'physical',
        maxLevel: 3,
        color: '#a7f3d0',
      },
    ],
  }),
  viper: buildHeroDerived({
    id: 'viper',
    name: 'Venom Lancer',
    role: 'Marksman · Acid',
    attribute: 'Agility',
    attackRange: 13.0,
    isRanged: true,
    projectileSpeed: 32,
    moveSpeed: 4.9,
    baseStr: 19,
    strPerLevel: 2.0,
    baseAgi: 22,
    agiPerLevel: 2.6,
    baseInt: 15,
    intPerLevel: 1.6,
    baseDamage: 27,
    baseArmor: 1.4,
    dayVision: DEFAULT_DAY_VISION,
    nightVision: DEFAULT_NIGHT_VISION,
    attackCooldown: 1.24,
    hpRegen: 1.8,
    manaRegen: 1.3,
    accentColor: '#84cc16',
    abilities: [
      {
        id: 'poison_spit',
        key: 'Q',
        name: 'Ядовитый Залп',
        description: '2 сгустка кислоты веером: AoE урон и замедление 38%.',
        cooldown: 8.0,
        manaCost: 65,
        range: 17.5,
        radius: 3.6,
        baseDamage: 62,
        damagePerLevel: 28,
        targetType: 'point',
        damageType: 'magical',
        maxLevel: 4,
        color: '#84cc16',
      },
      {
        id: 'corrosive_spray',
        key: 'W',
        name: 'Кислотное Болото',
        description: 'Ядовитая лужа (3.2с): ослабленный урон (50% по крипам), замедление и −2 брони.',
        cooldown: 16.0,
        manaCost: 95,
        range: 16.0,
        radius: 4.8,
        baseDamage: 24,
        damagePerLevel: 12,
        targetType: 'point',
        damageType: 'magical',
        maxLevel: 4,
        color: '#a3e635',
      },
      {
        id: 'viper_reflex',
        key: 'E',
        name: 'Токсичный Панцирь',
        description: 'Небольшой щит, +45% скорости атаки и ядовитая вспышка вокруг героя.',
        cooldown: 13.5,
        manaCost: 55,
        range: 0,
        radius: 4.8,
        baseDamage: 48,
        damagePerLevel: 20,
        targetType: 'self',
        damageType: 'magical',
        maxLevel: 4,
        color: '#bef264',
      },
      {
        id: 'toxic_nova',
        key: 'R',
        name: 'Токсичная Сверхновая',
        description: 'Облако яда, 0.9с стан и 6 ядовитых игл во все стороны.',
        cooldown: 55,
        manaCost: 150,
        range: 17.0,
        radius: 5.6,
        baseDamage: 145,
        damagePerLevel: 65,
        targetType: 'point',
        damageType: 'magical',
        maxLevel: 3,
        color: '#4ade80',
      },
    ],
  }),
  mage: buildHeroDerived({
    id: 'mage',
    name: 'Tempest Archmage',
    role: 'Nuker · Control',
    attribute: 'Intelligence',
    attackRange: 13.5,
    isRanged: true,
    projectileSpeed: 28,
    moveSpeed: 4.3,
    baseStr: 17,
    strPerLevel: 1.8,
    baseAgi: 15,
    agiPerLevel: 1.5,
    baseInt: 26,
    intPerLevel: 3.4,
    baseDamage: 24,
    baseArmor: 1.2,
    dayVision: DEFAULT_DAY_VISION,
    nightVision: DEFAULT_NIGHT_VISION,
    attackCooldown: 1.42,
    hpRegen: 1.7,
    manaRegen: 2.2,
    accentColor: '#38bdf8',
    abilities: [
      {
        id: 'frost',
        key: 'Q',
        name: 'Ледяная Нова',
        description: 'Кристальный взрыв холода с куполом и 55% замедлением (3.5с).',
        cooldown: 8.2,
        manaCost: 85,
        range: 18.5,
        radius: 5.8,
        baseDamage: 108,
        damagePerLevel: 52,
        targetType: 'point',
        damageType: 'magical',
        maxLevel: 4,
        color: '#38bdf8',
      },
      {
        id: 'chain',
        key: 'W',
        name: 'Цепь Мороза',
        description: 'Оковы льда (рут, разоружение, DoT) + ледяная молния по 2 ближайшим врагам.',
        cooldown: 9.2,
        manaCost: 95,
        range: 16,
        radius: 3.9,
        baseDamage: 52,
        damagePerLevel: 22,
        targetType: 'point',
        damageType: 'magical',
        maxLevel: 4,
        color: '#818cf8',
      },
      {
        id: 'arcane_surge',
        key: 'E',
        name: 'Сияние Тайны',
        description: 'Восстанавливает 110–230 маны союзникам и накладывает безмолвие на врагов (2.5с).',
        cooldown: 13.5,
        manaCost: 45,
        range: 0,
        radius: 8.8,
        baseDamage: 72,
        damagePerLevel: 32,
        targetType: 'self',
        damageType: 'magical',
        maxLevel: 4,
        color: '#a78bfa',
      },
      {
        id: 'meteor',
        key: 'R',
        name: 'Ледяной Буран',
        description: 'Шквал падающих ледяных глыб с неба, ударных куполов и замедления (4.5с).',
        cooldown: 48,
        manaCost: 175,
        range: 16.5,
        radius: 9.6,
        baseDamage: 112,
        damagePerLevel: 54,
        targetType: 'point',
        damageType: 'magical',
        maxLevel: 3,
        color: '#7dd3fc',
      },
    ],
  }),
  engineer: buildHeroDerived({
    id: 'engineer',
    name: 'Clockwork Engineer',
    role: 'Nuker · Rearm',
    attribute: 'Intelligence',
    attackRange: 13.0,
    isRanged: true,
    projectileSpeed: 30,
    moveSpeed: 4.3,
    baseStr: 18,
    strPerLevel: 2.1,
    baseAgi: 13,
    agiPerLevel: 1.2,
    baseInt: 28,
    intPerLevel: 3.3,
    baseDamage: 24,
    baseArmor: 1.6,
    dayVision: DEFAULT_DAY_VISION,
    nightVision: DEFAULT_NIGHT_VISION,
    attackCooldown: 1.4,
    hpRegen: 1.8,
    manaRegen: 2.4,
    accentColor: '#38d9a9',
    abilities: [
      {
        id: 'laser',
        key: 'Q',
        name: 'Ионный Луч',
        description: 'Чистый луч (85–325) строго по одной цели и ослепление на 3с. Со скипетром бесконечно отскакивает.',
        cooldown: 10.5,
        manaCost: 110,
        range: 16,
        radius: 0,
        baseDamage: 85,
        damagePerLevel: 80,
        targetType: 'unit',
        damageType: 'pure',
        maxLevel: 4,
        color: '#38bdf8',
        castPoint: 0.5,
      },
      {
        id: 'missile',
        key: 'W',
        name: 'Ракетный Залп',
        description: 'Запускает 2 самонаводящиеся ракеты по героям (без стана). Со скипетром: 4 ракеты + микростан 0.25с.',
        cooldown: 15.0,
        manaCost: 120,
        range: 48,
        radius: 1.6,
        baseDamage: 120,
        damagePerLevel: 70,
        targetType: 'self',
        damageType: 'magical',
        maxLevel: 4,
        color: '#fb923c',
      },
      {
        id: 'march',
        key: 'E',
        name: 'Марш Механизмов',
        description: 'Плотная волна заводных ботов (6с): взрываются по площади при столкновении.',
        cooldown: 16.0,
        manaCost: 125,
        range: 16.5,
        radius: 10.2,
        baseDamage: 32,
        damagePerLevel: 14,
        targetType: 'point',
        damageType: 'magical',
        maxLevel: 4,
        color: '#fbbf24',
        castPoint: 0.63,
      },
      {
        id: 'rearm',
        key: 'R',
        name: 'Перезарядка',
        description: 'Энергостолб (3/2/1с, без КД): полностью сбрасывает перезарядку скиллов и предметов.',
        cooldown: 0,
        manaCost: 120,
        range: 0,
        radius: 0,
        baseDamage: 0,
        damagePerLevel: 0,
        targetType: 'self',
        damageType: 'pure',
        maxLevel: 3,
        color: '#2dd4bf',
      },
    ],
  }),
  chronomancer: buildHeroDerived({
    id: 'chronomancer',
    name: 'Rift Oracle',
    role: 'Burst · Disable',
    attribute: 'Intelligence',
    attackRange: 13.8,
    isRanged: true,
    projectileSpeed: 32,
    moveSpeed: 4.4,
    baseStr: 16,
    strPerLevel: 1.7,
    baseAgi: 14,
    agiPerLevel: 1.4,
    baseInt: 29,
    intPerLevel: 3.6,
    baseDamage: 25,
    baseArmor: 1.3,
    dayVision: DEFAULT_DAY_VISION,
    nightVision: DEFAULT_NIGHT_VISION,
    attackCooldown: 1.38,
    hpRegen: 1.8,
    manaRegen: 2.5,
    accentColor: '#e879f9',
    abilities: [
      {
        id: 'time_rift',
        key: 'Q',
        name: 'Разлом Времени',
        description: 'Чистый урон в точке, вертикальный луч и стягивание врагов к центру.',
        cooldown: 8.0,
        manaCost: 85,
        range: 19.5,
        radius: 4.8,
        baseDamage: 100,
        damagePerLevel: 50,
        targetType: 'point',
        damageType: 'pure',
        maxLevel: 4,
        color: '#e879f9',
      },
      {
        id: 'temporal_lock',
        key: 'W',
        name: 'Временная Петля',
        description: 'Рут + безмолвие, двойное кольцо и повторный взрыв через 0.9с.',
        cooldown: 12.5,
        manaCost: 95,
        range: 18.5,
        radius: 5.5,
        baseDamage: 92,
        damagePerLevel: 38,
        targetType: 'point',
        damageType: 'magical',
        maxLevel: 4,
        color: '#a855f7',
      },
      {
        id: 'chronos_surge',
        key: 'E',
        name: 'Импульс Вечности',
        description: 'Восстанавливает ману, даёт щит, ускорение и снимает 1.5с КД остальных скиллов.',
        cooldown: 14.0,
        manaCost: 35,
        range: 0,
        radius: 4.8,
        baseDamage: 0,
        damagePerLevel: 0,
        targetType: 'self',
        damageType: 'magical',
        maxLevel: 4,
        color: '#f5d0fe',
      },
      {
        id: 'stasis_collapse',
        key: 'R',
        name: 'Коллапс Времени',
        description: 'Огромный купол стазиса, столб света, 2.3с стан и тройная ударная волна.',
        cooldown: 46,
        manaCost: 165,
        range: 20,
        radius: 7.8,
        baseDamage: 290,
        damagePerLevel: 130,
        targetType: 'point',
        damageType: 'magical',
        maxLevel: 3,
        color: '#facc15',
      },
    ],
  }),
  chaos_knight: buildHeroDerived({
    id: 'chaos_knight',
    name: 'Chaos Knight',
    role: 'Carry · Illusions',
    attribute: 'Strength',
    attackRange: 3.3,
    isRanged: false,
    projectileSpeed: 0,
    moveSpeed: 4.95,
    baseStr: 23,
    strPerLevel: 3.0,
    baseAgi: 18,
    agiPerLevel: 1.9,
    baseInt: 16,
    intPerLevel: 1.4,
    baseDamage: 32,
    baseArmor: 2.6,
    dayVision: DEFAULT_DAY_VISION,
    nightVision: DEFAULT_NIGHT_VISION,
    attackCooldown: 1.32,
    hpRegen: 2.8,
    manaRegen: 1.4,
    accentColor: '#dc2626',
    abilities: [
      {
        id: 'chaos_bolt',
        key: 'Q',
        name: 'Снаряд Хаоса',
        description: 'Сгусток хаоса: случайный стан (1.4–3.2с) и случайный маг. урон (110–290+).',
        cooldown: 9.5,
        manaCost: 110,
        range: 16.5,
        radius: 2.8,
        baseDamage: 120,
        damagePerLevel: 55,
        targetType: 'unit',
        damageType: 'magical',
        maxLevel: 4,
        color: '#ef4444',
      },
      {
        id: 'reality_rift',
        key: 'W',
        name: 'Разлом Реальности',
        description: 'Переносит Всадника, всех его клонов и цель в одну точку: −5 брони и фокус атаки.',
        cooldown: 11.0,
        manaCost: 60,
        range: 16.0,
        radius: 5.5,
        baseDamage: 75,
        damagePerLevel: 30,
        targetType: 'unit',
        damageType: 'physical',
        maxLevel: 4,
        color: '#f97316',
      },
      {
        id: 'chaos_strike',
        key: 'E',
        name: 'Удар Хаоса',
        description: 'Пасс.: 22–34% крит (1.8–2.7×) с вампиризмом 40–70%. Акт.: +35% скорости атаки и ударная волна.',
        cooldown: 13.0,
        manaCost: 50,
        range: 0,
        radius: 5.2,
        baseDamage: 90,
        damagePerLevel: 35,
        targetType: 'self',
        damageType: 'physical',
        maxLevel: 4,
        color: '#fb7185',
      },
      {
        id: 'phantasm',
        key: 'R',
        name: 'Фантазм',
        description: 'Призывает 2/3/4 всадника-иллюзии (24с): бьют 65/80/95% урона и повторяют Разлом Реальности!',
        cooldown: 48,
        manaCost: 140,
        range: 0,
        radius: 4.5,
        baseDamage: 0,
        damagePerLevel: 0,
        targetType: 'self',
        damageType: 'physical',
        maxLevel: 3,
        color: '#b91c1c',
      },
    ],
  }),
  tiny: buildHeroDerived({
    id: 'tiny',
    name: 'Tiny',
    role: 'Nuker · Giant',
    attribute: 'Strength',
    attackRange: 3.3,
    isRanged: false,
    projectileSpeed: 0,
    moveSpeed: 4.55,
    baseStr: 28,
    strPerLevel: 3.8,
    baseAgi: 12,
    agiPerLevel: 1.1,
    baseInt: 17,
    intPerLevel: 1.9,
    baseDamage: 38,
    baseArmor: 2.0,
    dayVision: DEFAULT_DAY_VISION,
    nightVision: DEFAULT_NIGHT_VISION,
    attackCooldown: 1.48,
    hpRegen: 3.0,
    manaRegen: 1.5,
    accentColor: '#94a3b8',
    abilities: [
      {
        id: 'avalanche',
        key: 'Q',
        name: 'Камнепад (Avalanche)',
        description: 'Мощный обвал валунов: высокий маг. урон, 1.5с стан и ×2 урон по врагам под Броском (Toss)!',
        cooldown: 10.5,
        manaCost: 100,
        range: 16.0,
        radius: 5.8,
        baseDamage: 135,
        damagePerLevel: 85,
        targetType: 'point',
        damageType: 'magical',
        maxLevel: 4,
        color: '#94a3b8',
      },
      {
        id: 'toss',
        key: 'W',
        name: 'Бросок (Toss)',
        description: 'Хватает ближайшего врага и швыряет по высокой дуге в точку: сильный удар (+50% по зданиям) и мини-стан.',
        cooldown: 9.0,
        manaCost: 90,
        range: 17.5,
        radius: 5.4,
        baseDamage: 140,
        damagePerLevel: 80,
        targetType: 'point',
        damageType: 'magical',
        targetBuildings: true,
        maxLevel: 4,
        color: '#38bdf8',
        castPoint: 0.22,
      },
      {
        id: 'craggy_exterior',
        key: 'E',
        name: 'Каменная Кожа (Craggy Exterior)',
        description: 'Пасс.: +2/3/4/5 брони и 10/15/20/25% шанс оглушить (1.0–1.6с) и нанести 25/35/45/55 маг. урона атакующему в ближнем бою.',
        cooldown: 0,
        manaCost: 0,
        range: 0,
        radius: 0,
        baseDamage: 25,
        damagePerLevel: 10,
        targetType: 'self',
        damageType: 'magical',
        maxLevel: 4,
        color: '#cbd5e1',
      },
      {
        id: 'grow',
        key: 'R',
        name: 'Рост (Grow!)',
        description: 'Пасс.: Tiny растёт в 3D (+22% размер/ур.), +45/90/135 урона, +8/16/24 брони. Акт.: сокрушительный топот!',
        cooldown: 24,
        manaCost: 95,
        range: 0,
        radius: 6.8,
        baseDamage: 180,
        damagePerLevel: 95,
        targetType: 'self',
        damageType: 'physical',
        targetBuildings: true,
        maxLevel: 3,
        color: '#e2e8f0',
      },
    ],
  }),
  naga_siren: buildHeroDerived({
    id: 'naga_siren',
    name: 'Naga Siren',
    role: 'Carry · Clones',
    attribute: 'Agility',
    attackRange: 3.1,
    isRanged: false,
    projectileSpeed: 0,
    moveSpeed: 4.8,
    baseStr: 18,
    strPerLevel: 2.0,
    baseAgi: 21,
    agiPerLevel: 2.8,
    baseInt: 18,
    intPerLevel: 1.8,
    baseDamage: 28,
    baseArmor: 2.4,
    dayVision: DEFAULT_DAY_VISION,
    nightVision: DEFAULT_NIGHT_VISION,
    attackCooldown: 1.18,
    hpRegen: 2.0,
    manaRegen: 1.6,
    accentColor: '#06b6d4',
    abilities: [
      {
        id: 'mirror_image',
        key: 'Q',
        name: 'Зеркальные Образы',
        description: 'Призывает 2/2/3/3 клона Наги (20с): бьют 22–40% урона и пускают ослабленную Обратную Волну.',
        cooldown: 28.0,
        manaCost: 95,
        range: 0,
        radius: 4.0,
        baseDamage: 0,
        damagePerLevel: 0,
        targetType: 'self',
        damageType: 'physical',
        maxLevel: 4,
        color: '#22d3ee',
      },
      {
        id: 'ensnare',
        key: 'W',
        name: 'Морская Сеть',
        description: 'Бросает сеть: обездвиживает (рут) врагов на 1.8–3.0с и наносит небольшой маг. урон.',
        cooldown: 14.5,
        manaCost: 100,
        range: 14.5,
        radius: 3.4,
        baseDamage: 45,
        damagePerLevel: 20,
        targetType: 'unit',
        damageType: 'magical',
        piercesSpellImmunity: true,
        maxLevel: 4,
        color: '#06b6d4',
      },
      {
        id: 'rip_tide',
        key: 'E',
        name: 'Обратная Волна',
        description: 'Нага и её клоны бьют волной вокруг: маг. урон и −2..4 брони (4с).',
        cooldown: 11.5,
        manaCost: 85,
        range: 0,
        radius: 4.8,
        baseDamage: 60,
        damagePerLevel: 25,
        targetType: 'self',
        damageType: 'magical',
        maxLevel: 4,
        color: '#67e8f9',
      },
      {
        id: 'song_of_siren',
        key: 'R',
        name: 'Песнь Сирены',
        description: 'Усыпляет врагов вокруг на 3.5/4.5/5.5с, союзникам даёт 3/4.5/6% HP/с.',
        cooldown: 68,
        manaCost: 165,
        range: 0,
        radius: 11.0,
        baseDamage: 35,
        damagePerLevel: 20,
        targetType: 'self',
        damageType: 'magical',
        maxLevel: 3,
        color: '#fde047',
      },
    ],
  }),
  broodmother: buildHeroDerived({
    id: 'broodmother',
    name: 'Broodmother',
    role: 'Pusher · Summons',
    attribute: 'Agility',
    attackRange: 3.1,
    isRanged: false,
    projectileSpeed: 0,
    moveSpeed: 4.85,
    baseStr: 19,
    strPerLevel: 2.5,
    baseAgi: 21,
    agiPerLevel: 2.6,
    baseInt: 18,
    intPerLevel: 2.0,
    baseDamage: 27,
    baseArmor: 2.2,
    dayVision: DEFAULT_DAY_VISION,
    nightVision: DEFAULT_NIGHT_VISION,
    attackCooldown: 1.18,
    hpRegen: 2.2,
    manaRegen: 1.6,
    accentColor: '#e11d48',
    abilities: [
      {
        id: 'spawn_spiderlings',
        key: 'Q',
        name: 'Выводок Паучков',
        description: 'Ядовитый бросок (90–300): сразу призывает 2–4 подконтрольных паучка (+1 при добивании цели).',
        cooldown: 9.5,
        manaCost: 110,
        range: 14.5,
        radius: 2.8,
        baseDamage: 90,
        damagePerLevel: 70,
        targetType: 'unit',
        damageType: 'magical',
        maxLevel: 4,
        color: '#e11d48',
        castPoint: 0.2,
      },
      {
        id: 'spin_web',
        key: 'W',
        name: 'Паутина',
        description: 'Заряды: 3 / 5 / 7 / 9 (+2 за уровень, восстановление 20с). Плетёт паутину: +30–50% скорости, +6–14 HP/с и свободное передвижение сквозь препятствия для паучихи и паучков!',
        cooldown: 0.5,
        manaCost: 50,
        range: 16.5,
        radius: 16.0,
        baseDamage: 0,
        damagePerLevel: 0,
        targetType: 'point',
        damageType: 'magical',
        maxLevel: 4,
        color: '#cbd5e1',
        castPoint: 0.4,
      },
      {
        id: 'incapacitating_bite',
        key: 'E',
        name: 'Парализующий Укус',
        description: 'Пасс.: атаки замедляют врага на 20–40% и дают 30–60% промахов на 2.5с.',
        cooldown: 0,
        manaCost: 0,
        range: 0,
        radius: 0,
        baseDamage: 0,
        damagePerLevel: 0,
        targetType: 'self',
        damageType: 'physical',
        maxLevel: 4,
        color: '#a855f7',
      },
      {
        id: 'insatiable_hunger',
        key: 'R',
        name: 'Ненасытный Голод',
        description: 'На 14с: +60/90/120 к урону и вампиризм 60/80/100%. Со скипетром: +160 урона, 125% вампиризм, +100% урона заклинаний (КД 40с).',
        cooldown: 30,
        manaCost: 100,
        range: 0,
        radius: 0,
        baseDamage: 0,
        damagePerLevel: 0,
        targetType: 'self',
        damageType: 'physical',
        maxLevel: 3,
        color: '#f43f5e',
      },
    ],
  }),
  furion: buildHeroDerived({
    id: 'furion',
    name: 'Forest Prophet',
    role: 'Pusher · Global',
    attribute: 'Intelligence',
    attackRange: 11.5,
    isRanged: true,
    projectileSpeed: 24,
    moveSpeed: 4.95,
    baseStr: 19,
    strPerLevel: 1.9,
    baseAgi: 18,
    agiPerLevel: 1.9,
    baseInt: 23,
    intPerLevel: 2.9,
    baseDamage: 28,
    baseArmor: 2.2,
    dayVision: DEFAULT_DAY_VISION,
    nightVision: DEFAULT_NIGHT_VISION,
    attackCooldown: 1.28,
    hpRegen: 2.4,
    manaRegen: 1.8,
    accentColor: '#22c55e',
    abilities: [
      {
        id: 'sprout',
        key: 'Q',
        name: 'Спраут (Sprout)',
        description: 'Окружает указанную точку кольцом живых деревьев на 3–5.25с, блокируя врагов и открывая обзор.',
        cooldown: 11,
        manaCost: 90,
        range: 15.0,
        radius: 3.6,
        baseDamage: 0,
        damagePerLevel: 0,
        targetType: 'point',
        damageType: 'magical',
        maxLevel: 4,
        color: '#22c55e',
        castPoint: 0.25,
      },
      {
        id: 'furion_tp',
        key: 'W',
        name: 'Телепортация',
        description: 'После 1.5с концентрации переносит Фуриона в любую точку карты.',
        cooldown: 32,
        manaCost: 50,
        range: 360,
        radius: 2.6,
        baseDamage: 0,
        damagePerLevel: 0,
        targetType: 'point',
        damageType: 'pure',
        maxLevel: 4,
        color: '#4ade80',
        castPoint: 1.5,
      },
      {
        id: 'natures_call',
        key: 'E',
        name: 'Зов Природы',
        description: 'Призывает 2 / 3 / 4 / 5 подконтрольных треантов (живут 60с). Атакуют врагов и башни!',
        cooldown: 24,
        manaCost: 130,
        range: 14.0,
        radius: 4.0,
        baseDamage: 24,
        damagePerLevel: 5,
        targetType: 'point',
        damageType: 'physical',
        maxLevel: 4,
        color: '#16a34a',
        castPoint: 0.3,
      },
      {
        id: 'wrath_of_nature',
        key: 'R',
        name: 'Гнев Природы',
        description: 'Глобальная молния природы: прыгает по видимым врагам (до 12–16 целей), усиливая урон с каждым отскоком!',
        cooldown: 55,
        manaCost: 175,
        range: 360,
        radius: 10,
        baseDamage: 120,
        damagePerLevel: 50,
        targetType: 'point',
        damageType: 'magical',
        maxLevel: 3,
        color: '#86efac',
        castPoint: 0.35,
      },
    ],
  }),
  storm_spirit: buildHeroDerived({
    id: 'storm_spirit',
    name: 'Storm Spirit',
    role: 'Mid · Mobile Nuker',
    attribute: 'Intelligence',
    attackRange: 10.6,
    isRanged: true,
    projectileSpeed: 26,
    moveSpeed: 4.85,
    baseStr: 19,
    strPerLevel: 1.8,
    baseAgi: 22,
    agiPerLevel: 1.8,
    baseInt: 27,
    intPerLevel: 2.9,
    baseDamage: 25,
    baseArmor: 3.0,
    dayVision: DEFAULT_DAY_VISION,
    nightVision: DEFAULT_NIGHT_VISION,
    attackCooldown: 1.24,
    hpRegen: 2.4,
    manaRegen: 2.1,
    accentColor: '#38bdf8',
    abilities: [
      {
        id: 'static_remnant',
        key: 'Q',
        name: 'Статический Остаток',
        description: 'Создаёт электрическую копию (12с), взрывающуюся при приближении врагов. Заряжает Перегрузку.',
        cooldown: 3.5,
        manaCost: 85,
        range: 4.5,
        radius: 5.0,
        baseDamage: 110,
        damagePerLevel: 50,
        targetType: 'self',
        damageType: 'magical',
        maxLevel: 4,
        color: '#38bdf8',
      },
      {
        id: 'electric_vortex',
        key: 'W',
        name: 'Электрическая Воронка',
        description: 'Притягивает и оглушает врага на 1.4–2.6с. Заряжает Перегрузку.',
        cooldown: 16,
        manaCost: 100,
        range: 10.5,
        radius: 3.8,
        baseDamage: 40,
        damagePerLevel: 20,
        targetType: 'unit',
        damageType: 'magical',
        maxLevel: 4,
        color: '#60a5fa',
        castPoint: 0.2,
      },
      {
        id: 'overload',
        key: 'E',
        name: 'Перегрузка (Пасс.)',
        description: 'После любого заклинания следующая атака наносит бонусный AoE маг. урон (40–100) и замедляет на 50%.',
        cooldown: 0,
        manaCost: 0,
        range: 0,
        radius: 4.8,
        baseDamage: 40,
        damagePerLevel: 20,
        targetType: 'self',
        damageType: 'magical',
        maxLevel: 4,
        color: '#7dd3fc',
      },
      {
        id: 'ball_lightning',
        key: 'R',
        name: 'Шаровая Молния',
        description: 'Неуязвимый полёт в любую точку карты: тратит 8% макс. маны + 0.85%/ед. пути. Со скипетром оставляет копии по пути.',
        cooldown: 0.8,
        manaCost: 30,
        range: 360,
        radius: 4.2,
        baseDamage: 75,
        damagePerLevel: 40,
        targetType: 'point',
        damageType: 'magical',
        maxLevel: 3,
        color: '#0ea5e9',
      },
    ],
  }),
  ember_spirit: buildHeroDerived({
    id: 'ember_spirit',
    name: 'Ember Spirit',
    role: 'Carry · Elusive',
    attribute: 'Agility',
    attackRange: 3.1,
    isRanged: false,
    projectileSpeed: 0,
    moveSpeed: 5.05,
    baseStr: 19,
    strPerLevel: 2.0,
    baseAgi: 22,
    agiPerLevel: 2.1,
    baseInt: 20,
    intPerLevel: 1.8,
    baseDamage: 30,
    baseArmor: 2.8,
    dayVision: DEFAULT_DAY_VISION,
    nightVision: DEFAULT_NIGHT_VISION,
    attackCooldown: 1.18,
    hpRegen: 2.6,
    manaRegen: 1.6,
    accentColor: '#f97316',
    abilities: [
      {
        id: 'searing_chains',
        key: 'Q',
        name: 'Пылающие Цепи',
        description: 'Мгновенно сковывает и поджигает 2–3 ближайших врагов на 1.5–3.0с.',
        cooldown: 11,
        manaCost: 110,
        range: 7.2,
        radius: 7.2,
        baseDamage: 60,
        damagePerLevel: 25,
        targetType: 'self',
        damageType: 'magical',
        maxLevel: 4,
        color: '#fb923c',
      },
      {
        id: 'sleight_of_fist',
        key: 'W',
        name: 'Ловкость Рук',
        description: 'Неуязвимо поражает каждого врага в выбранной области атакой героя + бонусный урон (30–120).',
        cooldown: 8.5,
        manaCost: 50,
        range: 14.5,
        radius: 6.8,
        baseDamage: 30,
        damagePerLevel: 30,
        targetType: 'point',
        damageType: 'physical',
        maxLevel: 4,
        color: '#f97316',
      },
      {
        id: 'flame_guard',
        key: 'E',
        name: 'Огненный Щит',
        description: 'На 12с щит поглощает маг. урон (120–420) и жжёт всех врагов вокруг (30–60 урона/с).',
        cooldown: 24,
        manaCost: 90,
        range: 0,
        radius: 5.8,
        baseDamage: 30,
        damagePerLevel: 10,
        targetType: 'self',
        damageType: 'magical',
        maxLevel: 4,
        color: '#ea580c',
      },
      {
        id: 'fire_remnant',
        key: 'R',
        name: 'Огненный Остаток',
        description: 'Заряды: 3 (5 со скипетром). Дух бежит до точки (45с). Нажмите D для рывка через все копии!',
        cooldown: 0.4,
        manaCost: 60,
        range: 24.0,
        radius: 6.5,
        baseDamage: 120,
        damagePerLevel: 60,
        targetType: 'point',
        damageType: 'magical',
        maxLevel: 3,
        color: '#ef4444',
        castPoint: 0.12,
      },
    ],
  }),
};

export const HERO_CLASS_ORDER: HeroClassId[] = [
  'paladin',
  'berserker',
  'titan',
  'chaos_knight',
  'tiny',
  'furion',
  'assassin',
  'ranger',
  'viper',
  'naga_siren',
  'broodmother',
  'ember_spirit',
  'mage',
  'engineer',
  'chronomancer',
  'storm_spirit',
];

export const ITEMS: ItemDef[] = [
  // === CONSUMABLES ===
  {
    id: 'tango',
    name: 'Tango',
    cost: 90,
    category: 'consumable',
    shortDesc: '4 charges · Eat tree: +22 HP/s (8s)',
    bonuses: {},
    charges: 4,
    maxCharges: 4,
    active: {
      cooldown: 1.0,
      manaCost: 0,
      targetType: 'tree',
      range: 7.5,
      quickcastDefault: true,
    },
    color: '#4ade80',
  },
  {
    id: 'tango_wisp',
    name: 'Life Wisp',
    cost: 120,
    category: 'consumable',
    shortDesc: '+5 DMG · Active: heal 50 HP',
    bonuses: { damage: 5 },
    active: {
      cooldown: 14,
      manaCost: 0,
      targetType: 'self',
    },
    color: '#86efac',
  },
  {
    id: 'salve',
    name: 'Salve',
    cost: 100,
    category: 'consumable',
    shortDesc: 'Active: +35 HP/s (8s, breaks on dmg)',
    bonuses: {},
    charges: 1,
    maxCharges: 1,
    active: {
      cooldown: 1.0,
      manaCost: 0,
      targetType: 'self',
      breakOnDamage: true,
    },
    color: '#22c55e',
  },
  {
    id: 'klyarik',
    name: 'Klyarik',
    cost: 50,
    category: 'consumable',
    shortDesc: 'Active: +30 MP/s (6s, breaks on dmg)',
    bonuses: {},
    charges: 1,
    maxCharges: 1,
    active: {
      cooldown: 1.0,
      manaCost: 0,
      targetType: 'self',
      breakOnDamage: true,
    },
    color: '#38bdf8',
  },
  {
    id: 'tp_scroll',
    name: 'Teleportation Scroll',
    cost: 50,
    category: 'consumable',
    shortDesc: 'Стак до 3 · ТП к башне (Alt: фонтан) · 3с, КД 60с',
    bonuses: {},
    charges: 1,
    maxCharges: 3,
    active: {
      cooldown: 60,
      manaCost: 60,
      targetType: 'tp',
      quickcastDefault: false,
    },
    color: '#93c5fd',
  },
  {
    id: 'observer_ward',
    name: 'Observer Ward',
    cost: 0,
    category: 'consumable',
    shortDesc: 'Обзор 36 · 6 мин · Невидим (макс. 4)',
    bonuses: {},
    charges: 1,
    maxCharges: 4,
    active: {
      cooldown: 0.5,
      manaCost: 0,
      targetType: 'point',
      range: 16.0,
      quickcastDefault: false,
    },
    color: '#facc15',
  },
  {
    id: 'sentry_ward',
    name: 'Sentry Ward',
    cost: 50,
    category: 'consumable',
    shortDesc: 'True Sight 22 · 7 мин · Блокирует кемп',
    bonuses: {},
    charges: 1,
    maxCharges: 6,
    active: {
      cooldown: 0.5,
      manaCost: 0,
      targetType: 'point',
      range: 16.0,
      quickcastDefault: false,
    },
    color: '#38bdf8',
  },
  {
    id: 'smoke_of_deceit',
    name: 'Smoke of Deceit',
    cost: 50,
    category: 'consumable',
    shortDesc: 'Невидимость и +15% скорости себе и союзникам (35с). Спадает рядом с врагом/башней.',
    bonuses: {},
    charges: 1,
    maxCharges: 3,
    active: {
      cooldown: 1.0,
      manaCost: 0,
      targetType: 'self',
      quickcastDefault: true,
    },
    color: '#cbd5e1',
  },
  // === STARTER & LANING ITEMS ===
  {
    id: 'iron_branch',
    name: 'Iron Branch',
    cost: 50,
    category: 'starter',
    shortDesc: '+1 All Stats',
    bonuses: { str: 1, agi: 1, int: 1 },
    color: '#84cc16',
  },
  {
    id: 'circlet',
    name: 'Circlet',
    cost: 155,
    category: 'starter',
    shortDesc: '+2 All Stats',
    bonuses: { str: 2, agi: 2, int: 2 },
    color: '#eab308',
  },
  {
    id: 'gauntlets',
    name: 'Gauntlets of Strength',
    cost: 140,
    category: 'starter',
    shortDesc: '+3 STR',
    bonuses: { str: 3 },
    color: '#ef4444',
  },
  {
    id: 'slippers',
    name: 'Slippers of Agility',
    cost: 140,
    category: 'starter',
    shortDesc: '+3 AGI',
    bonuses: { agi: 3 },
    color: '#22c55e',
  },
  {
    id: 'mantle',
    name: 'Mantle of Intelligence',
    cost: 140,
    category: 'starter',
    shortDesc: '+3 INT',
    bonuses: { int: 3 },
    color: '#3b82f6',
  },
  {
    id: 'quelling_blade',
    name: 'Quelling Blade',
    cost: 100,
    category: 'starter',
    shortDesc: '+12 DMG vs creeps · Active: chop tree',
    bonuses: {},
    active: {
      cooldown: 1.5,
      manaCost: 0,
      targetType: 'tree',
      range: 8.5,
      quickcastDefault: true,
    },
    color: '#fb923c',
  },
  {
    id: 'ring_of_protection',
    name: 'Ring of Protection',
    cost: 175,
    category: 'starter',
    shortDesc: '+2 Armor',
    bonuses: { armor: 2 },
    color: '#cbd5e1',
  },
  {
    id: 'blades_of_attack',
    name: 'Blades of Attack',
    cost: 450,
    category: 'starter',
    shortDesc: '+9 DMG',
    bonuses: { damage: 9 },
    color: '#f87171',
  },
  {
    id: 'gloves_of_haste',
    name: 'Gloves of Haste',
    cost: 450,
    category: 'starter',
    shortDesc: '+20 Attack Speed',
    bonuses: { attackSpeed: 20 },
    color: '#fbbf24',
  },
  {
    id: 'chainmail',
    name: 'Chainmail',
    cost: 550,
    category: 'starter',
    shortDesc: '+4 Armor',
    bonuses: { armor: 4 },
    color: '#94a3b8',
  },
  {
    id: 'mana_mask',
    name: 'Mana Mask',
    cost: 350,
    category: 'starter',
    shortDesc: '+2.0 MP regen',
    bonuses: { manaRegen: 2.0 },
    color: '#60a5fa',
  },
  {
    id: 'faerie_fire',
    name: 'Faerie Fire',
    cost: 70,
    category: 'starter',
    shortDesc: '+2 DMG · Актив: мгновенно +85 HP',
    bonuses: { damage: 2 },
    charges: 1,
    maxCharges: 1,
    active: {
      cooldown: 5,
      manaCost: 0,
      targetType: 'self',
    },
    color: '#f472b6',
  },
  {
    id: 'mango',
    name: 'Enchanted Mango',
    cost: 70,
    category: 'starter',
    shortDesc: '+0.6 HP regen · Актив: мгновенно +110 MP',
    bonuses: { hpRegen: 0.6 },
    charges: 1,
    maxCharges: 1,
    active: {
      cooldown: 0,
      manaCost: 0,
      targetType: 'self',
    },
    color: '#fb923c',
  },
  {
    id: 'stout_shield',
    name: 'Stout Shield',
    cost: 200,
    category: 'starter',
    shortDesc: 'Пасс.: блок 16 (8 дальн.) физ. урона от атак',
    bonuses: { blockDamage: 16 },
    color: '#a8a29e',
  },
  {
    id: 'blight_stone',
    name: 'Blight Stone',
    cost: 300,
    category: 'starter',
    shortDesc: 'Пасс.: атаки снижают броню врага на 2',
    bonuses: { armorShred: 2 },
    color: '#fb7185',
  },
  {
    id: 'cloak',
    name: 'Cloak',
    cost: 450,
    category: 'starter',
    shortDesc: '+15% сопротивления магии',
    bonuses: { magicResist: 0.15 },
    color: '#6366f1',
  },
  {
    id: 'tome_of_knowledge',
    name: 'Tome of Knowledge',
    cost: 150,
    category: 'consumable',
    shortDesc: 'Актив: +700 опыта. В лавке с 5:00 (1 шт. каждые 5 мин)',
    bonuses: {},
    charges: 1,
    maxCharges: 1,
    active: {
      cooldown: 0,
      manaCost: 0,
      targetType: 'self',
    },
    color: '#c084fc',
  },
  {
    id: 'ring_of_basilius',
    name: 'Ring of Basilius',
    cost: 525,
    category: 'basic',
    shortDesc: '+2 ARM, +7 DMG, +1.5 MP regen',
    bonuses: { armor: 2, damage: 7, manaRegen: 1.5 },
    components: ['ring_of_protection', 'mana_mask'],
    recipeCost: 0,
    color: '#38bdf8',
  },
  {
    id: 'ring_of_aquila',
    name: 'Ring of Aquila',
    cost: 1030,
    category: 'basic',
    shortDesc: '+9 DMG, +3 ALL, +6 AGI, +3 ARM, +10 AS, +1.5 MP/s',
    bonuses: { damage: 9, str: 3, agi: 6, int: 3, armor: 3, attackSpeed: 10, manaRegen: 1.5 },
    components: ['wraith_band', 'ring_of_basilius'],
    recipeCost: 0,
    color: '#2dd4bf',
  },
  {
    id: 'iron_talon',
    name: 'Iron Talon',
    cost: 500,
    category: 'basic',
    shortDesc: '+2 ARM, +12 DMG крипам · Актив: -40% тек. HP крипу или срубить дерево',
    bonuses: { armor: 2 },
    components: ['quelling_blade', 'ring_of_protection'],
    recipeCost: 225,
    active: {
      cooldown: 14,
      manaCost: 0,
      targetType: 'unit',
      range: 14,
      quickcastDefault: true,
    },
    color: '#84cc16',
  },
  {
    id: 'medallion_of_courage',
    name: 'Medallion of Courage',
    cost: 1200,
    category: 'basic',
    shortDesc: '+7 ARM, +1.5 MP/s · Актив: ±7 ARM цели и -7 себе (7с)',
    bonuses: { armor: 7, manaRegen: 1.5 },
    components: ['chainmail', 'mana_mask', 'blight_stone'],
    recipeCost: 0,
    active: {
      cooldown: 7,
      manaCost: 0,
      targetType: 'unit',
      range: 16,
      quickcastDefault: true,
    },
    color: '#f59e0b',
  },
  {
    id: 'hood_of_defiance',
    name: 'Hood of Defiance',
    cost: 1725,
    category: 'upgrade',
    shortDesc: '+8 HP/s, +25% маг. сопр. · Актив: барьер 325 маг. урона (12с)',
    bonuses: { hpRegen: 8, magicResist: 0.25 },
    components: ['ring_of_regrowth', 'ring_of_regrowth', 'cloak'],
    recipeCost: 575,
    active: {
      cooldown: 60,
      manaCost: 75,
      targetType: 'self',
    },
    color: '#4ade80',
  },
  // === BASIC & ACTIVE ITEMS ===
  {
    id: 'stick',
    name: 'Stick',
    cost: 200,
    category: 'basic',
    shortDesc: 'Max 17 charges (+13 HP/MP per charge)',
    bonuses: {},
    charges: 0,
    maxCharges: 17,
    active: {
      cooldown: 13,
      manaCost: 0,
      targetType: 'self',
    },
    color: '#a3e635',
  },
  {
    id: 'magic_wand',
    name: 'Magic Wand',
    cost: 450,
    category: 'basic',
    components: ['stick', 'iron_branch'],
    recipeCost: 200,
    shortDesc: '+3 All Stats · Max 20 charges (+15 HP/MP)',
    bonuses: { str: 3, agi: 3, int: 3 },
    charges: 0,
    maxCharges: 20,
    active: {
      cooldown: 13,
      manaCost: 0,
      targetType: 'self',
    },
    color: '#bef264',
  },
  {
    id: 'bracer',
    name: 'Bracer',
    cost: 505,
    category: 'basic',
    components: ['circlet', 'gauntlets'],
    recipeCost: 210,
    shortDesc: '+6 STR, +3 AGI/INT, +3 DMG, +1.0 HP reg',
    bonuses: { str: 6, agi: 3, int: 3, damage: 3, hpRegen: 1.0 },
    color: '#f87171',
  },
  {
    id: 'wraith_band',
    name: 'Wraith Band',
    cost: 505,
    category: 'basic',
    components: ['circlet', 'slippers'],
    recipeCost: 210,
    shortDesc: '+6 AGI, +3 STR/INT, +2 ARM, +6 AS',
    bonuses: { agi: 6, str: 3, int: 3, armor: 2, attackSpeed: 6 },
    color: '#34d399',
  },
  {
    id: 'null_talisman',
    name: 'Null Talisman',
    cost: 505,
    category: 'basic',
    components: ['circlet', 'mantle'],
    recipeCost: 210,
    shortDesc: '+6 INT, +3 STR/AGI, +1.0 MP reg',
    bonuses: { int: 6, str: 3, agi: 3, manaRegen: 1.0 },
    color: '#60a5fa',
  },
  {
    id: 'soul_eater',
    name: 'Soul Eater',
    cost: 900,
    category: 'basic',
    components: ['mana_mask', 'ring_of_regrowth'],
    recipeCost: 200,
    shortDesc: '+3 HP/s, +2 MP/s · Active: -175 HP, +175 MP (10s)',
    bonuses: { hpRegen: 3.0, manaRegen: 2.0 },
    active: {
      cooldown: 25,
      manaCost: 0,
      targetType: 'self',
    },
    color: '#a78bfa',
  },
  {
    id: 'bottle',
    name: 'Rune Bottle',
    cost: 700,
    category: 'basic',
    shortDesc: '3 charges: 120HP/100MP (3s) · Stores Rune',
    bonuses: {},
    charges: 3,
    maxCharges: 3,
    active: {
      cooldown: 0.5,
      manaCost: 0,
      targetType: 'self',
      breakOnDamage: true,
    },
    color: '#38bdf8',
  },
  {
    id: 'boots',
    name: 'Boots of Speed',
    cost: 450,
    category: 'basic',
    shortDesc: '+1.25 Move Speed',
    bonuses: { moveSpeed: 1.25 },
    color: '#60a5fa',
  },
  {
    id: 'solik_dagger',
    name: "Solik's Dagger",
    cost: 2200,
    category: 'basic',
    shortDesc: 'Blink to point (15s CD · 3s dmg break)',
    bonuses: {},
    active: {
      cooldown: 15,
      manaCost: 0,
      targetType: 'point',
      range: 15,
      damageBreakCooldown: 3,
      quickcastDefault: true,
    },
    color: '#2dd4bf',
  },
  {
    id: 'phantom_wand',
    name: 'Phantom Wand',
    cost: 1600,
    category: 'basic',
    shortDesc: '+10 AGI, +6 STR/INT · Ethereal self (20s)',
    bonuses: { agi: 10, str: 6, int: 6 },
    active: {
      cooldown: 20,
      manaCost: 0,
      targetType: 'self',
    },
    color: '#34d399',
  },
  // === UPGRADE ITEMS ===
  {
    id: 'tranquil_boots',
    name: 'Tranquil Boots',
    cost: 975,
    category: 'upgrade',
    components: ['boots', 'ring_of_regrowth', 'ring_of_protection'],
    recipeCost: 0,
    shortDesc: '+1.75 MS, +2 ARM, +12 HP/с (при уроне: +1.1 MS на 8с)',
    bonuses: { moveSpeed: 1.75, armor: 2, hpRegen: 12 },
    color: '#4ade80',
  },
  {
    id: 'arcane_boots',
    name: 'Arcane Boots',
    cost: 1350,
    category: 'upgrade',
    components: ['boots', 'energy_booster'],
    recipeCost: 0,
    shortDesc: '+1.35 MS, +250 MP · Active: +175 MP себе и союзникам (55с)',
    bonuses: { moveSpeed: 1.35, maxMana: 250 },
    active: {
      cooldown: 55,
      manaCost: 0,
      targetType: 'self',
    },
    color: '#38bdf8',
  },
  {
    id: 'power_treads',
    name: 'Power Treads',
    cost: 1400,
    category: 'upgrade',
    components: ['boots', 'gloves_of_haste', 'circlet'],
    recipeCost: 345,
    shortDesc: '+1.45 MS, +25 AS, +10 к выбр. атрибуту · Active: смена СИЛ/ЛОВ/ИНТ',
    bonuses: { moveSpeed: 1.45, attackSpeed: 25 },
    active: {
      cooldown: 0.2,
      manaCost: 0,
      targetType: 'self',
    },
    color: '#a855f7',
  },
  {
    id: 'phase_boots',
    name: 'Phase Boots',
    cost: 1500,
    category: 'upgrade',
    components: ['boots', 'blades_of_attack', 'chainmail'],
    recipeCost: 50,
    shortDesc: '+1.55 MS, +18 DMG, +4 ARM · Active: Phase +28% MS и проход сквозь юнитов (3с, КД 8с)',
    bonuses: { moveSpeed: 1.55, damage: 18, armor: 4 },
    active: {
      cooldown: 8,
      manaCost: 0,
      targetType: 'self',
    },
    color: '#c084fc',
  },
  {
    id: 'traveler_boots',
    name: "Traveler's Boots",
    cost: 2450,
    category: 'upgrade',
    components: ['boots'],
    recipeCost: 2000,
    shortDesc: '+2.0 MS · TP (Alt: Fountain) · 30s CD',
    bonuses: { moveSpeed: 2.0 },
    active: {
      cooldown: 30,
      manaCost: 60,
      targetType: 'tp',
      quickcastDefault: false,
    },
    color: '#f59e0b',
  },
  {
    id: 'dagon_1',
    name: 'Dagon (Lv 1)',
    cost: 2755,
    category: 'upgrade',
    components: ['null_talisman', 'staff_of_wit'],
    recipeCost: 1250,
    shortDesc: '+16 INT, +3 STR/AGI · 400 Magic Burst (35s)',
    bonuses: { int: 16, str: 3, agi: 3, manaRegen: 1.0 },
    active: {
      cooldown: 35,
      manaCost: 180,
      targetType: 'enemy',
      range: 15.5,
      quickcastDefault: true,
    },
    color: '#fb7185',
  },
  {
    id: 'dagon_2',
    name: 'Dagon (Lv 2)',
    cost: 4005,
    category: 'upgrade',
    components: ['dagon_1'],
    recipeCost: 1250,
    shortDesc: '+19 INT, +3 STR/AGI · 500 Magic Burst (30s)',
    bonuses: { int: 19, str: 3, agi: 3, manaRegen: 1.0 },
    active: {
      cooldown: 30,
      manaCost: 160,
      targetType: 'enemy',
      range: 16.5,
      quickcastDefault: true,
    },
    color: '#f43f5e',
  },
  {
    id: 'dagon_3',
    name: 'Dagon (Lv 3)',
    cost: 5255,
    category: 'upgrade',
    components: ['dagon_2'],
    recipeCost: 1250,
    shortDesc: '+22 INT, +3 STR/AGI · 600 Magic Burst (25s)',
    bonuses: { int: 22, str: 3, agi: 3, manaRegen: 1.0 },
    active: {
      cooldown: 25,
      manaCost: 140,
      targetType: 'enemy',
      range: 17.5,
      quickcastDefault: true,
    },
    color: '#e11d48',
  },
  {
    id: 'dagon_4',
    name: 'Dagon (Lv 4)',
    cost: 6505,
    category: 'upgrade',
    components: ['dagon_3'],
    recipeCost: 1250,
    shortDesc: '+25 INT, +3 STR/AGI · 700 Magic Burst (20s)',
    bonuses: { int: 25, str: 3, agi: 3, manaRegen: 1.0 },
    active: {
      cooldown: 20,
      manaCost: 120,
      targetType: 'enemy',
      range: 18.5,
      quickcastDefault: true,
    },
    color: '#be123c',
  },
  {
    id: 'dagon_5',
    name: 'Dagon (Lv 5)',
    cost: 7755,
    category: 'upgrade',
    components: ['dagon_4'],
    recipeCost: 1250,
    shortDesc: '+28 INT, +3 STR/AGI · 800 Magic Burst (15s)',
    bonuses: { int: 28, str: 3, agi: 3, manaRegen: 1.0 },
    active: {
      cooldown: 15,
      manaCost: 100,
      targetType: 'enemy',
      range: 19.5,
      quickcastDefault: true,
    },
    color: '#ff1f5a',
  },
  {
    id: 'force_stick',
    name: 'Force Stick',
    cost: 2200,
    category: 'upgrade',
    components: ['staff_of_wit', 'ring_of_regrowth'],
    recipeCost: 850,
    shortDesc: '+10 INT, +3 HP reg · Push target (15s CD)',
    bonuses: { int: 10, hpRegen: 3 },
    active: {
      cooldown: 15,
      manaCost: 100,
      targetType: 'unit',
      range: 14,
      quickcastDefault: true,
    },
    color: '#67e8f9',
  },
  {
    id: 'magic_breaker',
    name: 'Magic Breaker',
    cost: 4100,
    category: 'upgrade',
    components: ['ogre_axe', 'mithril_blade'],
    recipeCost: 1500,
    shortDesc: '+10 STR, +24 DMG · Spell immunity (85s)',
    bonuses: { str: 10, damage: 24 },
    active: {
      cooldown: 85,
      manaCost: 50,
      targetType: 'self',
    },
    color: '#fbbf24',
  },
  {
    id: 'aether_scythe',
    name: 'Aether Scythe',
    cost: 6000,
    category: 'upgrade',
    components: ['mystic_staff', 'ultimate_orb', 'void_stone'],
    recipeCost: 350,
    shortDesc: '+35 INT, +10 STR/AGI, +5 MP reg · Hex (20s)',
    bonuses: { int: 35, str: 10, agi: 10, manaRegen: 5 },
    active: {
      cooldown: 20,
      manaCost: 150,
      targetType: 'enemy',
      range: 15,
      quickcastDefault: true,
    },
    color: '#c084fc',
  },
  {
    id: 'orchid_malevolence',
    name: 'Orchid Malevolence',
    cost: 4075,
    category: 'upgrade',
    components: ['quarterstaff', 'staff_of_wit', 'void_stone'],
    recipeCost: 1325,
    shortDesc: '+25 INT, +30 AS, +30 DMG, +3 MP reg · Soul Burn (5с, +30%)',
    bonuses: { int: 25, attackSpeed: 30, damage: 30, manaRegen: 3 },
    active: {
      cooldown: 18,
      manaCost: 100,
      targetType: 'enemy',
      range: 15.5,
      quickcastDefault: true,
    },
    color: '#d946ef',
  },
  {
    id: 'necronomicon_1',
    name: 'Necronomicon',
    cost: 2650,
    category: 'upgrade',
    components: ['staff_of_wit', 'ogre_axe'],
    recipeCost: 650,
    shortDesc: '+15 INT, +8 STR · Призыв 2 демонов (40с)',
    bonuses: { int: 15, str: 8 },
    active: {
      cooldown: 95,
      manaCost: 50,
      targetType: 'self',
    },
    color: '#b45309',
  },
  {
    id: 'necronomicon_2',
    name: 'Necronomicon II',
    cost: 3850,
    category: 'upgrade',
    components: ['necronomicon_1'],
    recipeCost: 1200,
    shortDesc: '+21 INT, +12 STR · Призыв 2 демонов II (40с)',
    bonuses: { int: 21, str: 12 },
    active: {
      cooldown: 95,
      manaCost: 50,
      targetType: 'self',
    },
    color: '#ea580c',
  },
  {
    id: 'necronomicon_3',
    name: 'Necronomicon III',
    cost: 5050,
    category: 'upgrade',
    components: ['necronomicon_2'],
    recipeCost: 1200,
    shortDesc: '+24 INT, +16 STR · Демоны III + True Sight (40с)',
    bonuses: { int: 24, str: 16 },
    active: {
      cooldown: 95,
      manaCost: 50,
      targetType: 'self',
    },
    color: '#dc2626',
  },
  {
    id: 'magic_armor',
    name: 'Magic Armor',
    cost: 5600,
    category: 'upgrade',
    components: ['platemail', 'mystic_staff'],
    recipeCost: 1500,
    shortDesc: '+15 ARM, +30 INT · Frost Blast (200 DMG)',
    bonuses: { armor: 15, int: 30 },
    active: {
      cooldown: 27,
      manaCost: 100,
      targetType: 'self',
      usableDuringRearm: true,
      usableDuringTp: true,
    },
    color: '#60a5fa',
  },
  {
    id: 'ethereal_scepter',
    name: 'Ethereal Scepter',
    cost: 4600,
    category: 'upgrade',
    components: ['phantom_wand', 'eagle_horn'],
    recipeCost: 0,
    shortDesc: '+35 AGI, +10 STR/INT · Ethereal Blast',
    bonuses: { agi: 35, str: 10, int: 10 },
    active: {
      cooldown: 20,
      manaCost: 100,
      targetType: 'unit',
      range: 15,
      quickcastDefault: true,
    },
    color: '#10b981',
  },
  // === TRANSITION COMPONENTS ===
  {
    id: 'ring_of_regrowth',
    name: 'Ring of Regrowth',
    cost: 350,
    category: 'component',
    shortDesc: '+3 HP regen',
    bonuses: { hpRegen: 3 },
    color: '#4ade80',
  },
  {
    id: 'staff_of_wit',
    name: 'Staff of Wit',
    cost: 1000,
    category: 'component',
    shortDesc: '+10 INT',
    bonuses: { int: 10 },
    color: '#60a5fa',
  },
  {
    id: 'ogre_axe',
    name: 'Ogre Axe',
    cost: 1000,
    category: 'component',
    shortDesc: '+10 STR',
    bonuses: { str: 10 },
    color: '#f87171',
  },
  {
    id: 'mithril_blade',
    name: 'Mithril Blade',
    cost: 1600,
    category: 'component',
    shortDesc: '+24 DMG',
    bonuses: { damage: 24 },
    color: '#cbd5e1',
  },
  {
    id: 'void_stone',
    name: 'Void Stone',
    cost: 850,
    category: 'component',
    shortDesc: '+3 MP regen',
    bonuses: { manaRegen: 3 },
    color: '#818cf8',
  },
  {
    id: 'platemail',
    name: 'Platemail',
    cost: 1400,
    category: 'component',
    shortDesc: '+10 Armor',
    bonuses: { armor: 10 },
    color: '#94a3b8',
  },
  {
    id: 'mystic_staff',
    name: 'Mystic Staff',
    cost: 2700,
    category: 'component',
    shortDesc: '+25 INT',
    bonuses: { int: 25 },
    color: '#38bdf8',
  },
  {
    id: 'ultimate_orb',
    name: 'Ultimate Orb',
    cost: 2100,
    category: 'component',
    shortDesc: '+10 All Stats',
    bonuses: { str: 10, agi: 10, int: 10 },
    color: '#facc15',
  },
  {
    id: 'eagle_horn',
    name: 'Eagle Horn',
    cost: 3000,
    category: 'component',
    shortDesc: '+25 AGI',
    bonuses: { agi: 25 },
    color: '#34d399',
  },
  // === CLASSIC OLD DOTA 1 (6.xx) PHYSICAL CARRY COMPONENTS ===
  {
    id: 'quarterstaff',
    name: 'Quarterstaff',
    cost: 900,
    category: 'component',
    shortDesc: '+10 DMG, +10 AS',
    bonuses: { damage: 10, attackSpeed: 10 },
    color: '#d97706',
  },
  {
    id: 'morbid_mask',
    name: 'Morbid Mask',
    cost: 900,
    category: 'component',
    shortDesc: '+15% Lifesteal',
    bonuses: { lifesteal: 0.15 },
    color: '#dc2626',
  },
  {
    id: 'blade_of_alacrity',
    name: 'Blade of Alacrity',
    cost: 1000,
    category: 'component',
    shortDesc: '+10 AGI',
    bonuses: { agi: 10 },
    color: '#10b981',
  },
  {
    id: 'robe_of_the_magi',
    name: 'Robe of the Magi',
    cost: 450,
    category: 'component',
    shortDesc: '+6 INT',
    bonuses: { int: 6 },
    color: '#60a5fa',
  },
  {
    id: 'broadsword',
    name: 'Broadsword',
    cost: 1200,
    category: 'component',
    shortDesc: '+18 DMG',
    bonuses: { damage: 18 },
    color: '#cbd5e1',
  },
  {
    id: 'claymore',
    name: 'Claymore',
    cost: 1400,
    category: 'component',
    shortDesc: '+21 DMG',
    bonuses: { damage: 21 },
    color: '#e2e8f0',
  },
  {
    id: 'javelin',
    name: 'Javelin',
    cost: 1500,
    category: 'component',
    shortDesc: '+21 DMG · 20% Mini-Bash',
    bonuses: { damage: 21, miniBashChance: 0.2 },
    color: '#fbbf24',
  },
  {
    id: 'perseverance',
    name: 'Perseverance',
    cost: 1750,
    category: 'component',
    components: ['ring_of_regrowth', 'void_stone'],
    recipeCost: 550,
    shortDesc: '+5 HP/s, +3.5 MP/s',
    bonuses: { hpRegen: 5, manaRegen: 3.5 },
    color: '#34d399',
  },
  {
    id: 'talisman_of_evasion',
    name: 'Talisman of Evasion',
    cost: 1800,
    category: 'component',
    shortDesc: '+25% Evasion',
    bonuses: { evasion: 0.25 },
    color: '#86efac',
  },
  {
    id: 'hyperstone',
    name: 'Hyperstone',
    cost: 2000,
    category: 'component',
    shortDesc: '+55 Attack Speed',
    bonuses: { attackSpeed: 55 },
    color: '#22d3ee',
  },
  {
    id: 'demon_edge',
    name: 'Demon Edge',
    cost: 2400,
    category: 'component',
    shortDesc: '+46 DMG',
    bonuses: { damage: 46 },
    color: '#84cc16',
  },
  // === CLASSIC OLD DOTA 1 (6.xx) RIGHT-CLICK / CARRY ITEMS ===
  {
    id: 'mask_of_madness',
    name: 'Mask of Madness',
    cost: 1900,
    category: 'carry',
    components: ['morbid_mask'],
    recipeCost: 1000,
    shortDesc: '+17% LS · Active: +100 AS, +30% MS (+30% dmg taken)',
    bonuses: { lifesteal: 0.17 },
    active: {
      cooldown: 25,
      manaCost: 25,
      targetType: 'self',
    },
    color: '#ef4444',
  },
  {
    id: 'crystalys',
    name: 'Crystalys',
    cost: 2150,
    category: 'carry',
    components: ['broadsword', 'blades_of_attack'],
    recipeCost: 500,
    shortDesc: '+30 DMG · 20% Crit (1.75x)',
    bonuses: { damage: 30, critChance: 0.2, critMultiplier: 1.75 },
    color: '#f87171',
  },
  {
    id: 'maelstrom',
    name: 'Maelstrom',
    cost: 2700,
    category: 'carry',
    components: ['mithril_blade', 'gloves_of_haste'],
    recipeCost: 650,
    shortDesc: '+24 DMG, +25 AS · 25% Chain Lightning (120, 4)',
    bonuses: { damage: 24, attackSpeed: 25, chainChance: 0.25, chainDamage: 120, chainTargets: 4 },
    color: '#38bdf8',
  },
  {
    id: 'skull_basher',
    name: 'Skull Basher',
    cost: 2950,
    category: 'carry',
    components: ['ogre_axe', 'javelin'],
    recipeCost: 450,
    shortDesc: '+40 DMG, +6 STR · 25% Bash (1.2s stun)',
    bonuses: { damage: 40, str: 6, bashChance: 0.25 },
    color: '#fb923c',
  },
  {
    id: 'diffusal_blade',
    name: 'Diffusal Blade',
    cost: 3150,
    category: 'carry',
    components: ['blade_of_alacrity', 'blade_of_alacrity', 'robe_of_the_magi'],
    recipeCost: 700,
    shortDesc: '+20 AGI, +6 INT · Burns 25 MP · Active: Purge',
    bonuses: { agi: 20, int: 6, manaBurn: 25 },
    active: {
      cooldown: 8,
      manaCost: 0,
      targetType: 'enemy',
      range: 14,
      quickcastDefault: true,
    },
    color: '#818cf8',
  },
  {
    id: 'diffusal_blade_2',
    name: 'Diffusal Blade (Lv 2)',
    cost: 3850,
    category: 'carry',
    components: ['diffusal_blade'],
    recipeCost: 700,
    shortDesc: '+35 AGI, +10 INT · Burns 36 MP · Active: Purge',
    bonuses: { agi: 35, int: 10, manaBurn: 36 },
    active: {
      cooldown: 8,
      manaCost: 0,
      targetType: 'enemy',
      range: 14,
      quickcastDefault: true,
    },
    color: '#6366f1',
  },
  {
    id: 'desolator',
    name: 'Desolator',
    cost: 4100,
    category: 'carry',
    components: ['mithril_blade', 'mithril_blade'],
    recipeCost: 900,
    shortDesc: '+60 DMG · Corruption: -7 Armor (7s)',
    bonuses: { damage: 60, armorShred: 7 },
    color: '#e11d48',
  },
  {
    id: 'battle_fury',
    name: 'Battle Fury',
    cost: 4350,
    category: 'carry',
    components: ['perseverance', 'claymore', 'broadsword'],
    recipeCost: 0,
    shortDesc: '+65 DMG, +6 HP/s, +4 MP/s · 35% Cleave',
    bonuses: { damage: 65, hpRegen: 6, manaRegen: 4, cleave: 0.35 },
    color: '#f59e0b',
  },
  {
    id: 'mjollnir',
    name: 'Mjollnir',
    cost: 5400,
    category: 'carry',
    components: ['maelstrom', 'hyperstone'],
    recipeCost: 700,
    shortDesc: '+24 DMG, +80 AS · 25% Lightning (160, 8) · Static',
    bonuses: { damage: 24, attackSpeed: 80, chainChance: 0.25, chainDamage: 160, chainTargets: 8 },
    active: {
      cooldown: 35,
      manaCost: 50,
      targetType: 'self',
    },
    color: '#22d3ee',
  },
  {
    id: 'monkey_king_bar',
    name: 'Monkey King Bar',
    cost: 5400,
    category: 'carry',
    components: ['demon_edge', 'javelin', 'javelin'],
    recipeCost: 0,
    shortDesc: '+88 DMG, +15 AS · True Strike · 35% Mini-Bash +100',
    bonuses: { damage: 88, attackSpeed: 15, trueStrike: true, miniBashChance: 0.35 },
    color: '#fbbf24',
  },
  {
    id: 'daedalus',
    name: 'Daedalus',
    cost: 5550,
    category: 'carry',
    components: ['crystalys', 'demon_edge'],
    recipeCost: 1000,
    shortDesc: '+81 DMG · 25% Crit (2.4x)',
    bonuses: { damage: 81, critChance: 0.25, critMultiplier: 2.4 },
    color: '#f43f5e',
  },
  {
    id: 'butterfly',
    name: 'Butterfly',
    cost: 6000,
    category: 'carry',
    components: ['eagle_horn', 'quarterstaff', 'talisman_of_evasion'],
    recipeCost: 300,
    shortDesc: '+30 AGI, +30 DMG, +30 AS, +35% Evasion',
    bonuses: { agi: 30, damage: 30, attackSpeed: 30, evasion: 0.35 },
    color: '#4ade80',
  },
  {
    id: 'satanic',
    name: 'Satanic',
    cost: 6150,
    category: 'carry',
    components: ['morbid_mask', 'ogre_axe', 'platemail'],
    recipeCost: 2850,
    shortDesc: '+25 STR, +20 DMG, +5 ARM, +25% LS · Unholy Rage',
    bonuses: { str: 25, damage: 20, armor: 5, lifesteal: 0.25 },
    active: {
      cooldown: 35,
      manaCost: 0,
      targetType: 'self',
    },
    color: '#b91c1c',
  },
  // === BOOSTERS, BLOODSTONE & OCTARINE ===
  {
    id: 'point_booster',
    name: 'Point Booster',
    cost: 1200,
    category: 'component',
    shortDesc: '+200 HP, +150 MP',
    bonuses: { maxHp: 200, maxMana: 150 },
    color: '#a855f7',
  },
  {
    id: 'vitality_booster',
    name: 'Vitality Booster',
    cost: 1100,
    category: 'component',
    shortDesc: '+250 HP',
    bonuses: { maxHp: 250 },
    color: '#ef4444',
  },
  {
    id: 'energy_booster',
    name: 'Energy Booster',
    cost: 900,
    category: 'component',
    shortDesc: '+250 MP',
    bonuses: { maxMana: 250 },
    color: '#38bdf8',
  },
  {
    id: 'soul_booster',
    name: 'Soul Booster',
    cost: 3200,
    category: 'component',
    components: ['point_booster', 'vitality_booster', 'energy_booster'],
    recipeCost: 0,
    shortDesc: '+450 HP, +400 MP, +4 HP/с, +3 MP/с',
    bonuses: { maxHp: 450, maxMana: 400, hpRegen: 4, manaRegen: 3 },
    color: '#e879f9',
  },
  {
    id: 'bloodstone',
    name: 'Bloodstone',
    cost: 4950,
    category: 'upgrade',
    components: ['soul_booster', 'perseverance'],
    recipeCost: 0,
    shortDesc: '+500 HP, +400 MP, +9 HP/с, 8 зарядов (+1 MP/с, −4с респ.) · Суицид (300с)',
    bonuses: { maxHp: 500, maxMana: 400, hpRegen: 9, manaRegen: 4, bloodstoneCharges: 8 },
    charges: 8,
    maxCharges: 40,
    active: {
      cooldown: 300,
      manaCost: 0,
      targetType: 'self',
    },
    color: '#dc2626',
  },
  {
    id: 'octarine_core',
    name: 'Octarine Core',
    cost: 5900,
    category: 'upgrade',
    components: ['soul_booster', 'mystic_staff'],
    recipeCost: 0,
    shortDesc: '+450 HP, +400 MP, +25 ИНТ · −25% перезарядка · 25% вампиризм с заклинаний (5% крипы)',
    bonuses: {
      maxHp: 450,
      maxMana: 400,
      int: 25,
      hpRegen: 4,
      manaRegen: 3,
      cooldownReduction: 0.25,
      spellLifesteal: 0.25,
    },
    color: '#c084fc',
  },
  // === NEW DOTA ARTIFACTS ===
  {
    id: 'yasha',
    name: 'Yasha',
    cost: 2050,
    category: 'basic',
    components: ['blade_of_alacrity', 'gloves_of_haste'],
    recipeCost: 600,
    shortDesc: '+16 AGI, +15 AS, +0.45 MS',
    bonuses: { agi: 16, attackSpeed: 15, moveSpeed: 0.45 },
    color: '#22c55e',
  },
  {
    id: 'kaya',
    name: 'Kaya',
    cost: 2050,
    category: 'basic',
    components: ['staff_of_wit', 'robe_of_the_magi'],
    recipeCost: 600,
    shortDesc: '+16 INT, +10% урон заклинаний, +1.5 MP/с',
    bonuses: { int: 16, spellAmp: 0.1, manaRegen: 1.5 },
    color: '#38bdf8',
  },
  {
    id: 'zhroliks_scepter',
    name: "Zhrolik's Scepter",
    cost: 4200,
    category: 'upgrade',
    components: ['point_booster', 'ogre_axe', 'blade_of_alacrity', 'staff_of_wit'],
    recipeCost: 0,
    shortDesc: '+10 All Stats, +200 HP, +150 MP · Улучшает способности каждого героя (как Aghanim!)',
    bonuses: { str: 10, agi: 10, int: 10, maxHp: 200, maxMana: 150, hasScepter: true },
    color: '#06b6d4',
  },
  {
    id: 'eye_of_skadi',
    name: 'Eye of Skadi',
    cost: 5400,
    category: 'carry',
    components: ['ultimate_orb', 'ultimate_orb', 'point_booster'],
    recipeCost: 0,
    shortDesc: '+25 All Stats, +250 HP, +200 MP · Пасс.: атаки замедляют на 35% и режут отхил на 40%',
    bonuses: { str: 25, agi: 25, int: 25, maxHp: 250, maxMana: 200, skadiSlow: 0.35 },
    color: '#38bdf8',
  },
  {
    id: 'manta_style',
    name: 'Manta Style',
    cost: 4950,
    category: 'carry',
    components: ['yasha', 'ultimate_orb'],
    recipeCost: 800,
    shortDesc: '+26 AGI, +10 STR, +10 INT, +15 AS, +0.58 MS · Актив: рассеивание + 2 иллюзии (20с)',
    bonuses: { agi: 26, str: 10, int: 10, attackSpeed: 15, moveSpeed: 0.58 },
    active: {
      cooldown: 30,
      manaCost: 125,
      targetType: 'self',
    },
    color: '#60a5fa',
  },
  {
    id: 'heart_of_tarrasque',
    name: 'Heart of Tarrasque',
    cost: 5000,
    category: 'upgrade',
    components: ['vitality_booster', 'vitality_booster', 'ogre_axe'],
    recipeCost: 1800,
    shortDesc: '+40 STR, +450 HP, +22 HP regen',
    bonuses: { str: 40, maxHp: 450, hpRegen: 22 },
    color: '#ef4444',
  },
  {
    id: 'shivas_guard',
    name: "Shiva's Guard",
    cost: 4700,
    category: 'upgrade',
    components: ['platemail', 'mystic_staff'],
    recipeCost: 600,
    shortDesc: '+15 ARM, +30 INT · Актив: волна холода вокруг героя (можно при ТП/Реарме)',
    bonuses: { armor: 15, int: 30 },
    active: {
      cooldown: 27,
      manaCost: 100,
      targetType: 'self',
      usableDuringRearm: true,
      usableDuringTp: true,
    },
    color: '#7dd3fc',
  },
  {
    id: 'abyssal_blade',
    name: 'Abyssal Blade',
    cost: 6250,
    category: 'carry',
    components: ['skull_basher', 'demon_edge'],
    recipeCost: 900,
    shortDesc: '+65 DMG, +10 STR, 25% bash · Актив: стан на 1.8с сквозь BKB + 100 чистого урона',
    bonuses: { damage: 65, str: 10, bashChance: 0.25 },
    active: {
      cooldown: 35,
      manaCost: 75,
      targetType: 'unit',
      range: 9.0,
      quickcastDefault: true,
    },
    color: '#f43f5e',
  },
  {
    id: 'savins_offering',
    name: "Savin's Offering",
    cost: 2250,
    category: 'basic',
    components: ['ring_of_basilius', 'morbid_mask'],
    recipeCost: 750,
    shortDesc: 'Аура: +15% вампиризм, +15% урон, +4 ARM, +1.5 MP/с союзникам',
    bonuses: { armor: 3, manaRegen: 1.5, lifestealAura: 0.15, damageAura: 0.15, armorAura: 4, manaRegenAura: 1.5 },
    color: '#f59e0b',
  },
  {
    id: 'urn_of_shadows',
    name: 'Urn of Shadows',
    cost: 875,
    category: 'basic',
    components: ['mana_mask', 'ring_of_protection', 'circlet'],
    recipeCost: 225,
    shortDesc: '+2 All, +2 ARM, +1 MP/с · Заряды от смертей врагов · Актив: лечение союзника / DoT врагу',
    bonuses: { str: 2, agi: 2, int: 2, armor: 2, manaRegen: 1.0 },
    charges: 2,
    maxCharges: 20,
    active: {
      cooldown: 7,
      manaCost: 0,
      targetType: 'unit',
      range: 16.0,
      quickcastDefault: true,
    },
    color: '#a3e635',
  },
  {
    id: 'blade_mail',
    name: 'Blade Mail',
    cost: 2150,
    category: 'basic',
    components: ['broadsword', 'chainmail', 'robe_of_the_magi'],
    recipeCost: 0,
    shortDesc: '+22 DMG, +6 ARM, +10 INT · Актив: возврат 100% входящего урона атакующему (4.5с)',
    bonuses: { damage: 22, armor: 6, int: 10 },
    active: {
      cooldown: 25,
      manaCost: 25,
      targetType: 'self',
    },
    color: '#e11d48',
  },
  {
    id: 'desolyasha',
    name: 'DesoYasha',
    cost: 5550,
    category: 'carry',
    components: ['desolator', 'yasha'],
    recipeCost: 0,
    shortDesc: '+65 DMG, +20 AGI, +20 AS, +0.65 MS, −8 ARM · 22% рана: −35% MS и 1.5% макс HP/с (4с)',
    bonuses: { damage: 65, agi: 20, attackSpeed: 20, moveSpeed: 0.65, armorShred: 8, woundChance: 0.22 },
    color: '#fb7185',
  },
  {
    id: 'refresher_orb',
    name: 'Refresher Orb',
    cost: 5000,
    category: 'upgrade',
    components: ['perseverance', 'perseverance'],
    recipeCost: 1600,
    shortDesc: '+12 HP/с, +6 MP/с · Актив: сбрасывает перезарядку всех способностей и предметов',
    bonuses: { hpRegen: 12, manaRegen: 6 },
    active: {
      cooldown: 160,
      manaCost: 300,
      targetType: 'self',
    },
    color: '#34d399',
  },
  {
    id: 'aether_lens',
    name: 'Aether Lens',
    cost: 2275,
    category: 'basic',
    components: ['energy_booster', 'void_stone'],
    recipeCost: 550,
    shortDesc: '+300 MP, +3.0 MP/с, +3.5 дальность скиллов, +8% урон заклинаний',
    bonuses: { maxMana: 300, manaRegen: 3.0, castRangeBonus: 3.5, spellAmp: 0.08 },
    color: '#22d3ee',
  },
  {
    id: 'aether_kaya',
    name: 'Aether Kaya',
    cost: 4825,
    category: 'upgrade',
    components: ['aether_lens', 'kaya'],
    recipeCost: 500,
    shortDesc: '+22 INT, +400 MP, +5 MP/с, +4.5 дальность, +22% урон скиллов · Актив (150 MP): 8с криты скиллами (25% ×2)',
    bonuses: { int: 22, maxMana: 400, manaRegen: 5.0, castRangeBonus: 4.5, spellAmp: 0.22 },
    active: {
      cooldown: 35,
      manaCost: 150,
      targetType: 'self',
    },
    color: '#818cf8',
  },
];

export const UNIT_TARGET_SPELLS = new Set<string>([
  'laser',
  'electric_vortex',
  'chaos_bolt',
  'ensnare',
  'spawn_spiderlings',
  'poison_spit',
  'reality_rift',
]);

export const SCEPTER_UPGRADES: Record<HeroClassId, string> = {
  storm_spirit: 'Шаровая Молния (R) оставляет Статический Остаток каждые 9 ед. пролечённого пути.',
  ember_spirit: '5 зарядов Огненного Остатка (R), дальность и скорость полёта копий ×2.5.',
  engineer: 'Ракеты (W): 4 шт. и микростан 0.25с. Лазер (Q): бесконечные отскоки в радиусе 14.5.',
  broodmother: 'Ненасытный Голод (R): +160 урона, 125% вампиризм, +100% урона заклинаний (КД 40с).',
  paladin: 'Молот (Q): +80 урона и +0.4с стана. Эгида (W): +150 к щиту.',
  berserker: 'Вихрь (Q): +40% радиус и вампиризм. Землетрясение (R): +1.0с стана.',
  titan: 'Топот (Q): +80 урона и +0.6с стана. Разлом (E): +25% дальность и +100 урона.',
  chaos_knight: 'Фантазм (R): +1 иллюзия. Стрела Хаоса (Q): +75 урона и +0.6с стана.',
  tiny: 'Бросок (W): +120 урона и +25% дальность. Лавина (Q): +100 урона.',
  furion: 'Гнев Природы (R): +4 цели и +80 базового урона. Зов Природы (E): +2 энта.',
  assassin: 'Омнислеш (R): +2 удара. Шаг в тень (W): −2с перезарядки.',
  ranger: 'Залп (Q): +2 стрелы. Фокус (R): −8с перезарядки и +100% скорости атаки.',
  viper: 'Ядовитая Нова (R): +140 урона и замедление по площади 7.0. Плевок (Q): +30 урона.',
  naga_siren: 'Зеркальные Образы (Q): +1 клон. Обратная Волна (E): +80 урона и −2с КД.',
  mage: 'Метеор (R): +30% радиус и +150 урона. Цепная молния (W): +2 отскока.',
  chronomancer: 'Коллапс Стазиса (R): +1.0с стана и +140 урона. Разрыв Времени (Q): −2с КД.',
};

export const COURIER_MAX_HP = 150;
export const COURIER_RESPAWN_TIME = 60;
export const COURIER_SPEED = 7.6;
export const COURIER_SPEED_PER_LEVEL = 0.28;
export const COURIER_FLY_LEVEL = 10;
export const COURIER_FLY_SPEED_BONUS = 2.0;
export const COURIER_BURST_SPEED = 12.8;
export const COURIER_BURST_DURATION = 6;
export const COURIER_BURST_COOLDOWN = 40;
export const COURIER_BOUNTY_TEAM = 125;
export const COURIER_BOUNTY_KILLER = 175;
export const SHOP_BUY_RADIUS = 18;


export const ITEMS_BY_ID: Record<string, ItemDef> = Object.fromEntries(ITEMS.map((it) => [it.id, it]));

export const TEAM_COLORS = {
  radiant: {
    primary: '#34d399',
    bright: '#6ee7b7',
    accent: '#f5b942',
    dark: '#0f3d2e',
    hex: 0x34d399,
    glow: 0x5ef2be,
  },
  dire: {
    primary: '#ef4444',
    bright: '#fb7185',
    accent: '#fb923c',
    dark: '#450a0a',
    hex: 0xef4444,
    glow: 0xff5a3d,
  },
};

export const RUNE_META: Record<string, { label: string; color: string; hex: number }> = {
  haste: { label: 'Haste', color: '#f87171', hex: 0xff4d4d },
  damage: { label: 'Double Damage', color: '#60a5fa', hex: 0x3b82f6 },
  regen: { label: 'Regeneration', color: '#4ade80', hex: 0x22c55e },
  bounty: { label: 'Bounty Rune', color: '#facc15', hex: 0xfacc15 },
};

export interface HighGroundPlateau {
  id: string;
  side: Team;
  x: number;
  z: number;
  radius: number;
  height: number;
  /** Exact world-space polygon outline from the user's yellow map contours */
  polygon: Vec2[];
}

// 4 exact high-ground plateaus matching the yellow outlines on the user's annotated map
export const HIGH_GROUND_PLATEAUS: HighGroundPlateau[] = [
  {
    id: 'dir-hg-mid',
    side: 'dire',
    x: -27,
    z: -61,
    radius: 30,
    height: 3.1,
    polygon: [
      { x: 1, z: -55 }, { x: 2, z: -42 }, { x: -18, z: -28 }, { x: -32, z: -44 },
      { x: -41, z: -52 }, { x: -56, z: -68 }, { x: -56, z: -89 }, { x: -51, z: -95 },
      { x: -33, z: -85 }, { x: -25, z: -70 }, { x: 2, z: -70 },
    ],
  },
  {
    id: 'rad-hg-tri',
    side: 'radiant',
    x: -69,
    z: 0,
    radius: 29,
    height: 3.1,
    polygon: [
      { x: -47, z: -5 }, { x: -47, z: 21 }, { x: -54, z: 26 }, { x: -77, z: 32 },
      { x: -82, z: 32 }, { x: -92, z: 22 }, { x: -96, z: 5 }, { x: -87, z: -5 },
      { x: -77, z: -28 }, { x: -63, z: -36 }, { x: -60, z: -31 }, { x: -43, z: -15 },
    ],
  },
  {
    id: 'dir-hg-tri',
    side: 'dire',
    x: 71,
    z: 1,
    radius: 29,
    height: 3.1,
    polygon: [
      { x: 93, z: 6 }, { x: 98, z: 21 }, { x: 92, z: 22 }, { x: 65, z: 26 },
      { x: 48, z: 24 }, { x: 37, z: 14 }, { x: 37, z: 10 }, { x: 48, z: -9 },
      { x: 64, z: -23 }, { x: 78, z: -28 }, { x: 91, z: -28 }, { x: 98, z: -22 },
    ],
  },
  {
    id: 'rad-hg-south',
    side: 'radiant',
    x: 22,
    z: 59,
    radius: 30,
    height: 3.1,
    polygon: [
      { x: 54, z: 68 }, { x: 56, z: 90 }, { x: 51, z: 94 }, { x: 27, z: 81 },
      { x: 13, z: 70 }, { x: -1, z: 67 }, { x: -8, z: 58 }, { x: -11, z: 37 },
      { x: -4, z: 32 }, { x: 15, z: 25 }, { x: 30, z: 51 }, { x: 34, z: 55 },
    ],
  },
];

export interface HighGroundStair {
  id: string;
  plateauId: string;
  side: Team;
  /** Midpoint along the plateau polygon edge */
  x: number;
  z: number;
  /** Outward unit normal pointing down the staircase (high ground -> low ground) */
  nx: number;
  nz: number;
  width: number;
}

const HIGH_GROUND_STAIR_PICKS: { plateauId: string; edgeIndex: number; width?: number }[] = [
  { plateauId: 'dir-hg-mid', edgeIndex: 1, width: 5.8 },
  { plateauId: 'dir-hg-mid', edgeIndex: 5, width: 5.6 },
  { plateauId: 'rad-hg-tri', edgeIndex: 0, width: 5.8 },
  { plateauId: 'rad-hg-tri', edgeIndex: 5, width: 5.6 },
  { plateauId: 'rad-hg-tri', edgeIndex: 2, width: 5.4 },
  { plateauId: 'dir-hg-tri', edgeIndex: 6, width: 5.8 },
  { plateauId: 'dir-hg-tri', edgeIndex: 11, width: 5.6 },
  { plateauId: 'dir-hg-tri', edgeIndex: 2, width: 5.4 },
  { plateauId: 'rad-hg-south', edgeIndex: 6, width: 5.8 },
  { plateauId: 'rad-hg-south', edgeIndex: 2, width: 5.6 },
];

export const HIGH_GROUND_STAIRS: HighGroundStair[] = HIGH_GROUND_STAIR_PICKS.map((pick) => {
  const p = HIGH_GROUND_PLATEAUS.find((pl) => pl.id === pick.plateauId)!;
  const a = p.polygon[pick.edgeIndex];
  const b = p.polygon[(pick.edgeIndex + 1) % p.polygon.length];
  const mx = (a.x + b.x) * 0.5;
  const mz = (a.z + b.z) * 0.5;
  const len = Math.hypot(b.x - a.x, b.z - a.z) || 1;
  let nx = -(b.z - a.z) / len;
  let nz = (b.x - a.x) / len;
  if (signedDistToPoly(mx + nx * 2, mz + nz * 2, p.polygon) < 0) {
    nx = -nx;
    nz = -nz;
  }
  return {
    id: `${pick.plateauId}-stair-${pick.edgeIndex}`,
    plateauId: pick.plateauId,
    side: p.side,
    x: mx,
    z: mz,
    nx,
    nz,
    width: pick.width ?? 5.6,
  };
});

// =============================================================================================
// SYMMETRICAL ELEVATED FORTIFIED BASES (Radiant SW & Dire NE — exact 180° rotational mirrors)
// Both bases sit on a flat raised stone plateau (height = BASE_ELEVATION = 3.2).
// Perimeter walls stand STRICTLY ON the elevated plateau, with 3 wide carved stone staircases
// descending directly in front of the Top, Mid, and Bot T3 towers.
// =============================================================================================
export const BASE_ELEVATION = 3.2;
export const BASE_GATE_STAIR_WIDTH = 14.0;
export const BASE_GATE_OPENING_WIDTH = 15.6;

/** Mirror-symmetric across x = -z so Top & Bot edges of Radiant's fortress are exact twins. */
export const RADIANT_BASE_POLY: Vec2[] = [
  { x: -130, z: 148 }, // 0: Rear SW corner
  { x: -80, z: 148 },  // 1: South flank
  { x: -60, z: 128 },  // 2: Bot gate S corner
  { x: -60, z: 88 },   // 3: Bot gate N corner  (edge 2->3 midpoint (-60, 108), Bot T3 at (-67, 108))
  { x: -88, z: 60 },   // 4: Mid gate W corner  (edge 3->4 midpoint (-74, 74),  Mid T3 at (-79, 79))
  { x: -128, z: 60 },  // 5: Top gate W corner  (edge 4->5 midpoint (-108, 60), Top T3 at (-108, 67))
  { x: -148, z: 80 },  // 6: West flank
  { x: -148, z: 130 }, // 7: Rear NW corner
];

export const DIRE_BASE_POLY: Vec2[] = RADIANT_BASE_POLY.map((p) => ({ x: -p.x, z: -p.z }));

export const BASE_GATE_EDGE_INDICES = [2, 3, 4] as const;

export const BASE_PLATEAUS: HighGroundPlateau[] = [
  {
    id: 'radiant-base',
    side: 'radiant',
    x: -108,
    z: 108,
    radius: 56,
    height: BASE_ELEVATION,
    polygon: RADIANT_BASE_POLY,
  },
  {
    id: 'dire-base',
    side: 'dire',
    x: 108,
    z: -108,
    radius: 56,
    height: BASE_ELEVATION,
    polygon: DIRE_BASE_POLY,
  },
];

function buildBaseStairs(poly: Vec2[], side: Team): HighGroundStair[] {
  const prefix = side === 'radiant' ? 'rad-base' : 'dir-base';
  const labels = ['bot', 'mid', 'top'];
  return BASE_GATE_EDGE_INDICES.map((edgeIdx, idx) => {
    const a = poly[edgeIdx];
    const b = poly[(edgeIdx + 1) % poly.length];
    const mx = (a.x + b.x) * 0.5;
    const mz = (a.z + b.z) * 0.5;
    const len = Math.hypot(b.x - a.x, b.z - a.z) || 1;
    let nx = -(b.z - a.z) / len;
    let nz = (b.x - a.x) / len;
    if (signedDistToPoly(mx + nx * 2, mz + nz * 2, poly) < 0) {
      nx = -nx;
      nz = -nz;
    }
    return {
      id: `${prefix}-stair-${labels[idx]}`,
      plateauId: `${side}-base`,
      side,
      x: mx,
      z: mz,
      nx,
      nz,
      width: BASE_GATE_STAIR_WIDTH,
    };
  });
}

export const BASE_STAIRS: HighGroundStair[] = [
  ...buildBaseStairs(RADIANT_BASE_POLY, 'radiant'),
  ...buildBaseStairs(DIRE_BASE_POLY, 'dire'),
];

const ALL_STAIRS: HighGroundStair[] = [...HIGH_GROUND_STAIRS, ...BASE_STAIRS];

/** True when (x, z) falls inside any high-ground or base staircase corridor or its landing. */
export function isNearHighGroundStair(x: number, z: number, extraPad = 0): boolean {
  for (let i = 0; i < ALL_STAIRS.length; i++) {
    const s = ALL_STAIRS[i];
    const isBase = s.plateauId.endsWith('-base');
    const dx = x - s.x;
    const dz = z - s.z;
    const along = dx * s.nx + dz * s.nz;
    const across = Math.abs(-dx * s.nz + dz * s.nx);
    const maxAlong = isBase ? 11.2 : 7.8;
    const minAlong = isBase ? -5.8 : -4.8;
    if (along >= minAlong - extraPad && along <= maxAlong + extraPad && across <= s.width * 0.5 + 1.8 + extraPad) {
      return true;
    }
  }
  return false;
}

/** 1 inside any stone staircase corridor (smooth ramp), smoothly fading to 0 across the flanking wall. */
export function stairBlendFactor(x: number, z: number): number {
  let best = 0;
  for (let i = 0; i < HIGH_GROUND_STAIRS.length; i++) {
    const s = HIGH_GROUND_STAIRS[i];
    const dx = x - s.x;
    const dz = z - s.z;
    const along = dx * s.nx + dz * s.nz;
    if (along < -5.2 || along > 8.4) continue;
    const across = Math.abs(-dx * s.nz + dz * s.nx);
    const halfW = s.width * 0.5 + 0.35;
    if (across > halfW + 1.4) continue;
    const acrossT = across <= halfW ? 1 : 1 - smoothstep(halfW, halfW + 1.4, across);
    const alongT =
      along < -3.6
        ? smoothstep(-5.2, -3.6, along)
        : along > 6.8
          ? 1 - smoothstep(6.8, 8.4, along)
          : 1;
    const f = acrossT * alongT;
    if (f > best) best = f;
  }
  return best;
}

/** Smooth ramp blend strictly for the 6 fortress base gate staircases (directly in front of T3 towers). */
export function baseStairBlendFactor(x: number, z: number): number {
  let best = 0;
  for (let i = 0; i < BASE_STAIRS.length; i++) {
    const s = BASE_STAIRS[i];
    const dx = x - s.x;
    const dz = z - s.z;
    const along = dx * s.nx + dz * s.nz;
    if (along < -4.2 || along > 11.4) continue;
    const across = Math.abs(-dx * s.nz + dz * s.nx);
    const halfW = s.width * 0.5 + 0.8;
    if (across > halfW + 1.8) continue;
    const acrossT = across <= halfW ? 1 : 1 - smoothstep(halfW, halfW + 1.8, across);
    const alongT =
      along < -2.6
        ? smoothstep(-4.2, -2.6, along)
        : along > 9.8
          ? 1 - smoothstep(9.8, 11.4, along)
          : 1;
    const f = acrossT * alongT;
    if (f > best) best = f;
  }
  return best;
}

/**
 * Prevents ground units from walking straight across steep high-ground earthen cliff walls or
 * fortress base retaining walls. Units slide smoothly along the cliff edge unless passing
 * through a carved stone staircase.
 */
export function resolvePlateauCliffMove(
  fromX: number,
  fromZ: number,
  toX: number,
  toZ: number,
): { x: number; z: number } {
  // Inside a jungle or base gate staircase opening -> allow free vertical travel
  const midX = (fromX + toX) * 0.5;
  const midZ = (fromZ + toZ) * 0.5;
  if (
    stairBlendFactor(fromX, fromZ) > 0.35 ||
    stairBlendFactor(toX, toZ) > 0.35 ||
    stairBlendFactor(midX, midZ) > 0.35 ||
    baseStairBlendFactor(fromX, fromZ) > 0.35 ||
    baseStairBlendFactor(toX, toZ) > 0.35 ||
    baseStairBlendFactor(midX, midZ) > 0.35
  ) {
    return { x: toX, z: toZ };
  }
  // Enforce steep fortress base plateau perimeter walls outside the 3 T3 gate staircases
  for (let i = 0; i < BASE_PLATEAUS.length; i++) {
    const bp = BASE_PLATEAUS[i];
    if (Math.hypot(toX - bp.x, toZ - bp.z) > bp.radius + 14) continue;
    const sdFrom = signedDistToPoly(fromX, fromZ, bp.polygon);
    const sdTo = signedDistToPoly(toX, toZ, bp.polygon);
    if ((sdFrom >= -1.8 && sdTo < -1.8) || (sdFrom < -1.8 && sdTo >= -1.8)) {
      const sdTryX = signedDistToPoly(toX, fromZ, bp.polygon);
      if ((sdFrom >= -1.8 && sdTryX >= -1.8) || (sdFrom < -1.8 && sdTryX < -1.8)) {
        return { x: toX, z: fromZ };
      }
      const sdTryZ = signedDistToPoly(fromX, toZ, bp.polygon);
      if ((sdFrom >= -1.8 && sdTryZ >= -1.8) || (sdFrom < -1.8 && sdTryZ < -1.8)) {
        return { x: fromX, z: toZ };
      }
      return { x: fromX, z: fromZ };
    }
  }
  for (let i = 0; i < HIGH_GROUND_PLATEAUS.length; i++) {
    const p = HIGH_GROUND_PLATEAUS[i];
    if (Math.hypot(toX - p.x, toZ - p.z) > p.radius + 20) continue;
    const sdFrom = signedDistToPoly(fromX, fromZ, p.polygon);
    const sdTo = signedDistToPoly(toX, toZ, p.polygon);
    // Allow crossing when a lane overlaps the polygon corner
    const midLaneDist = Math.abs(toX + toZ) / Math.SQRT2;
    const onLane =
      midLaneDist < 7.8 ||
      Math.abs(toX + 108) < 11.5 ||
      Math.abs(toZ + 108) < 11.5 ||
      Math.abs(toX - 108) < 11.5 ||
      Math.abs(toZ - 108) < 11.5;
    if (onLane) continue;
    // Block crossing the cliff lip (sd = 0.0) in either direction
    if ((sdFrom >= 0 && sdTo < 0) || (sdFrom < 0 && sdTo >= 0)) {
      // Slide along the cliff edge by keeping the axis that stays on the same side
      const sdTryX = signedDistToPoly(toX, fromZ, p.polygon);
      if ((sdFrom >= 0 && sdTryX >= 0) || (sdFrom < 0 && sdTryX < 0)) {
        return { x: toX, z: fromZ };
      }
      const sdTryZ = signedDistToPoly(fromX, toZ, p.polygon);
      if ((sdFrom >= 0 && sdTryZ >= 0) || (sdFrom < 0 && sdTryZ < 0)) {
        return { x: fromX, z: toZ };
      }
      return { x: fromX, z: fromZ };
    }
  }
  return { x: toX, z: toZ };
}

export function pointInPoly(x: number, z: number, poly: Vec2[]): boolean {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i].x;
    const zi = poly[i].z;
    const xj = poly[j].x;
    const zj = poly[j].z;
    if ((zi > z) !== (zj > z) && x < ((xj - xi) * (z - zi)) / (zj - zi + 1e-9) + xi) {
      inside = !inside;
    }
  }
  return inside;
}

/** Signed distance to polygon edge (negative inside, positive outside). */
export function signedDistToPoly(x: number, z: number, poly: Vec2[]): number {
  let bestSq = Infinity;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const ax = poly[j].x;
    const az = poly[j].z;
    const dx = poly[i].x - ax;
    const dz = poly[i].z - az;
    const vx = x - ax;
    const vz = z - az;
    const t = Math.max(0, Math.min(1, (vx * dx + vz * dz) / (dx * dx + dz * dz + 1e-9)));
    const ex = vx - dx * t;
    const ez = vz - dz * t;
    const d2 = ex * ex + ez * ez;
    if (d2 < bestSq) bestSq = d2;
  }
  const d = Math.sqrt(bestSq);
  return pointInPoly(x, z, poly) ? -d : d;
}

export function isInsideRoshanPit(x: number, z: number): number {
  for (let i = 0; i < ROSHAN_PITS.length; i++) {
    const p = ROSHAN_PITS[i].pos;
    if (Math.hypot(x - p.x, z - p.z) <= ROSHAN_PIT_RADIUS * 0.92) return i;
  }
  return -1;
}

/**
 * Dota-style discrete elevation tier for vision blocking:
 * 0 = river channel (low ground)
 * 1 = standard jungle / lane ground
 * 2 = high-ground plateau or Radiant/Dire base
 */
export function elevationTierAt(x: number, z: number): 0 | 1 | 2 {
  for (let i = 0; i < BASE_PLATEAUS.length; i++) {
    if (pointInPoly(x, z, BASE_PLATEAUS[i].polygon)) return 2;
  }
  for (let i = 0; i < HIGH_GROUND_PLATEAUS.length; i++) {
    if (pointInPoly(x, z, HIGH_GROUND_PLATEAUS[i].polygon)) return 2;
  }
  const midLaneDist = Math.abs(x + z) / Math.SQRT2;
  if (riverDist(x, z) < 11.5) return 0;
  if (midLaneDist < 5.0 || Math.abs(x + 108) < 10 || Math.abs(z + 108) < 10 || Math.abs(x - 108) < 10 || Math.abs(z - 108) < 10) {
    return 1;
  }
  return 1;
}

// ---------------------------------------------------------------------------------------------
// River: an S-shaped channel like the Dota minimap. It enters from the west edge above the top
// lane's first Radiant tower, bends down through the centre (mid-lane bridge) and leaves through
// the east edge below the bottom lane's first Dire tower. Point-symmetric around the origin.
// ---------------------------------------------------------------------------------------------
const RIVER_CONTROL: Vec2[] = [
  { x: -230, z: -52 },
  { x: -130, z: -52 },
  { x: -80, z: -52 },
  { x: -46, z: -50 },
  { x: -30, z: -34 },
  { x: -16, z: -13 },
  { x: 0, z: 0 },
  { x: 16, z: 13 },
  { x: 30, z: 34 },
  { x: 46, z: 50 },
  { x: 80, z: 52 },
  { x: 130, z: 52 },
  { x: 230, z: 52 },
];

function smoothRiverPath(ctrl: Vec2[], sub: number): Vec2[] {
  const out: Vec2[] = [];
  for (let i = 0; i < ctrl.length - 1; i++) {
    const p0 = ctrl[Math.max(0, i - 1)];
    const p1 = ctrl[i];
    const p2 = ctrl[i + 1];
    const p3 = ctrl[Math.min(ctrl.length - 1, i + 2)];
    for (let k = 0; k < sub; k++) {
      const t = k / sub;
      const t2 = t * t;
      const t3 = t2 * t;
      out.push({
        x: 0.5 * (2 * p1.x + (-p0.x + p2.x) * t + (2 * p0.x - 5 * p1.x + 4 * p2.x - p3.x) * t2 + (-p0.x + 3 * p1.x - 3 * p2.x + p3.x) * t3),
        z: 0.5 * (2 * p1.z + (-p0.z + p2.z) * t + (2 * p0.z - 5 * p1.z + 4 * p2.z - p3.z) * t2 + (-p0.z + 3 * p1.z - 3 * p2.z + p3.z) * t3),
      });
    }
  }
  out.push(ctrl[ctrl.length - 1]);
  return out;
}

/** Dense river centre-line (west -> east). */
export const RIVER_PATH: Vec2[] = smoothRiverPath(RIVER_CONTROL, 10);

export const RIVER_HALF_WIDTH = 9.5;

// Signed-distance field of the river centre-line, baked once on a 1-unit grid.
// Negative = Radiant side (south-west of the river), positive = Dire side (north-east).
const SDF_HALF = 200;
const SDF_N = SDF_HALF * 2 + 1;
const riverSdf = (() => {
  const grid = new Float32Array(SDF_N * SDF_N);
  const segs = RIVER_PATH.length - 1;
  for (let iz = 0; iz < SDF_N; iz++) {
    const z = iz - SDF_HALF;
    for (let ix = 0; ix < SDF_N; ix++) {
      const x = ix - SDF_HALF;
      let best = Infinity;
      let sign = 1;
      for (let i = 0; i < segs; i++) {
        const a = RIVER_PATH[i];
        const b = RIVER_PATH[i + 1];
        const dx = b.x - a.x;
        const dz = b.z - a.z;
        const vx = x - a.x;
        const vz = z - a.z;
        let t = (vx * dx + vz * dz) / (dx * dx + dz * dz);
        t = t < 0 ? 0 : t > 1 ? 1 : t;
        const ex = vx - dx * t;
        const ez = vz - dz * t;
        const d2 = ex * ex + ez * ez;
        if (d2 < best) {
          best = d2;
          // Below the river (larger z) is the Radiant side
          sign = dx * vz - dz * vx > 0 ? -1 : 1;
        }
      }
      grid[iz * SDF_N + ix] = sign * Math.sqrt(best);
    }
  }
  return grid;
})();

/** Signed distance to the river centre-line (< 0 on the Radiant side, > 0 on the Dire side). */
export function riverSigned(x: number, z: number): number {
  const fx = Math.max(0, Math.min(SDF_N - 1.001, x + SDF_HALF));
  const fz = Math.max(0, Math.min(SDF_N - 1.001, z + SDF_HALF));
  const ix = Math.floor(fx);
  const iz = Math.floor(fz);
  const tx = fx - ix;
  const tz = fz - iz;
  const i00 = iz * SDF_N + ix;
  const a = riverSdf[i00] * (1 - tx) + riverSdf[i00 + 1] * tx;
  const b = riverSdf[i00 + SDF_N] * (1 - tx) + riverSdf[i00 + SDF_N + 1] * tx;
  return a * (1 - tz) + b * tz;
}

export function riverDist(x: number, z: number): number {
  return Math.abs(riverSigned(x, z));
}

/** True on the Radiant (south-west) bank of the river. */
export function isRadiantSide(x: number, z: number): boolean {
  return riverSigned(x, z) < 0;
}

export function isInRiver(x: number, z: number): boolean {
  return riverDist(x, z) < RIVER_HALF_WIDTH;
}

// River crossings: mid bridge at the centre plus one for each outer lane.
export const LANE_BRIDGES: Vec2[] = [
  { x: -108, z: -52 },
  { x: 108, z: 52 },
];

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

export function groundHeightAt(x: number, z: number): number {
  const dRiver = riverDist(x, z);
  const distFromCenter = Math.hypot(x, z);
  const midLaneDist = Math.abs(x + z) / Math.SQRT2;
  const topBotBridge =
    (Math.abs(x + 108) < 11.5 && Math.abs(z + 52) < 15.5) ||
    (Math.abs(x - 108) < 11.5 && Math.abs(z - 52) < 15.5);

  let h = 0;

  if (topBotBridge) return 0.14;

  // Sunken river channel runs continuously through Mid (no mid bridge — carved stone staircases descend on both banks)
  if (dRiver < 14.5 && distFromCenter < 178) {
    const isMidCorridor = midLaneDist < 5.2 && distFromCenter < 26;
    const s = isMidCorridor
      ? smoothstep(5.5, 13.5, dRiver) // Crisp walkable stair ramp slope down into the river at mid
      : smoothstep(6.2, 14.5, dRiver);
    h = -1.95 * (1 - s);
  }

  const radBaseDist = Math.hypot(x - RADIANT_ANCIENT_POS.x, z - RADIANT_ANCIENT_POS.z);
  const direBaseDist = Math.hypot(x - DIRE_ANCIENT_POS.x, z - DIRE_ANCIENT_POS.z);

  // Symmetrical flat-topped elevated fortress base plateaus (Radiant & Dire)
  let inBaseFootprint = false;
  for (let i = 0; i < BASE_PLATEAUS.length; i++) {
    const bp = BASE_PLATEAUS[i];
    if (Math.hypot(x - bp.x, z - bp.z) > bp.radius + 14) continue;
    const sd = signedDistToPoly(x, z, bp.polygon);
    if (sd < 10.6) {
      if (sd < 2.2) inBaseFootprint = true;
      const bRamp = baseStairBlendFactor(x, z);
      // Crisp steep fortified cliff outside gate staircases; exact linear stone ramp at T3 stairs
      const linT = Math.max(0, Math.min(1, (sd + 2.2) / 11.6));
      const sRamp = 1 - linT;
      const sCliff = 1 - smoothstep(-0.35, 1.35, sd);
      const s = sCliff * (1 - bRamp) + sRamp * bRamp;
      h = Math.max(h, bp.height * s);
    }
  }

  const onLane =
    !inBaseFootprint &&
    (midLaneDist < 5.2 ||
      Math.abs(x + 108) < 11.5 ||
      Math.abs(z + 108) < 11.5 ||
      Math.abs(x - 108) < 11.5 ||
      Math.abs(z - 108) < 11.5);

  if (!onLane) {
    for (let i = 0; i < HIGH_GROUND_PLATEAUS.length; i++) {
      const p = HIGH_GROUND_PLATEAUS[i];
      if (Math.hypot(x - p.x, z - p.z) > p.radius + 18) continue;
      const sd = signedDistToPoly(x, z, p.polygon);
      if (sd < 6.4) {
        const rampBlend = stairBlendFactor(x, z);
        // Smooth walkable ramp ONLY at the carved stone staircases; steep crisp cliff drop everywhere else
        const sRamp = 1 - smoothstep(-2.4, 5.8, sd);
        const sCliff = 1 - smoothstep(-0.55, 0.95, sd);
        const s = sCliff * (1 - rampBlend) + sRamp * rampBlend;
        h = Math.max(h, p.height * s);
      }
    }

    if (dRiver > 15.5 && radBaseDist > 46 && direBaseDist > 46) {
      let campMask = 1;
      for (let i = 0; i < NEUTRAL_CAMPS.length; i++) {
        const c = NEUTRAL_CAMPS[i];
        const dc = Math.hypot(x - c.pos.x, z - c.pos.z);
        if (dc < c.clearingRadius + 5) {
          campMask = Math.min(campMask, smoothstep(c.clearingRadius * 0.72, c.clearingRadius + 5, dc));
        }
      }
      for (let i = 0; i < ROSHAN_PITS.length; i++) {
        const p = ROSHAN_PITS[i];
        const dp = Math.hypot(x - p.pos.x, z - p.pos.z);
        if (dp < ROSHAN_PIT_RADIUS + 5.5) {
          campMask = Math.min(campMask, smoothstep(ROSHAN_PIT_RADIUS * 0.85, ROSHAN_PIT_RADIUS + 5.5, dp));
        }
      }
      for (let i = 0; i < LOTUS_POOLS.length; i++) {
        const l = LOTUS_POOLS[i];
        const dl = Math.hypot(x - l.pos.x, z - l.pos.z);
        if (dl < 11.5) {
          campMask = Math.min(campMask, smoothstep(6.2, 11.5, dl));
        }
      }
      for (let i = 0; i < PORTAL_GATES.length; i++) {
        const g = PORTAL_GATES[i];
        const dg = Math.hypot(x - g.pos.x, z - g.pos.z);
        if (dg < 11.5) {
          campMask = Math.min(campMask, smoothstep(6.2, 11.5, dg));
        }
      }
      const wave =
        Math.sin(x * 0.045) * Math.cos(z * 0.042) * 0.75 +
        Math.sin(x * 0.09 - z * 0.07) * 0.35 +
        Math.cos((x + z) * 0.03) * 0.22;
      h += Math.max(0, wave + 0.35) * 0.78 * campMask;
    }
  }

  // Carve flat stone terraces at both Roshan pits so river trench, waves & plateau skirts never clip through the pit floor
  for (let i = 0; i < ROSHAN_PITS.length; i++) {
    const p = ROSHAN_PITS[i].pos;
    const dp = Math.hypot(x - p.x, z - p.z);
    if (dp < ROSHAN_PIT_RADIUS + 6.8) {
      const t = smoothstep(ROSHAN_PIT_RADIUS + 1.0, ROSHAN_PIT_RADIUS + 6.8, dp);
      h = 0 * (1 - t) + h * t;
    }
  }

  const edge = Math.max(Math.abs(x), Math.abs(z));
  if (edge > MAP_HALF + 1) {
    const t = edge - (MAP_HALF + 1);
    const slope = t * 0.58;
    const peaks =
      Math.abs(Math.sin(x * 0.042 + z * 0.025)) * 8.5 +
      Math.sin(x * 0.085) * Math.cos(z * 0.078) * 4.8 +
      Math.cos(x * 0.022 - z * 0.031) * 5.2;
    const ramp = smoothstep(0, 14, t);
    h = Math.max(h, Math.min(44, slope + Math.max(0, peaks) * ramp));
  }

  return h;
}
