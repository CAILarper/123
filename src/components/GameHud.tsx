import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Volume2,
  VolumeX,
  Lock,
  Unlock,
  Pause,
  ShoppingBag,
  Coins,
  List,
  X,
  Sun,
  Moon,
  Settings,
  Eye,
  EyeOff,
  Plus,
  Search,
  Shield,
  Sword,
  Footprints,
  Check,
  Package,
  Home,
  Zap,
  Users,
  Pin,
  PinOff,
  Flame,
  Castle,
  Sparkles,
} from 'lucide-react';
import { HERO_CLASSES, ITEMS, ITEMS_BY_ID, RUNE_META } from '../game/constants';
import { GAME_MODES, HudSnapshot, InventorySlot, ROLE_META } from '../game/types';
import { AbilityIcon, AttributeGem, HeroEmblem, ItemIcon } from './Icons';
import { HeroPortrait3D } from './HeroPortrait3D';

interface GameHudProps {
  hud: HudSnapshot;
  onBindMinimap: (canvas: HTMLCanvasElement | null) => void;
  onMinimapPointer: (normX: number, normY: number, isRightClick: boolean) => void;
  onCastAbility: (idx: number) => void;
  onCastSubAbility?: (key: 'D' | 'F') => void;
  onHoverAbility?: (key: 'Q' | 'W' | 'E' | 'R' | 'D' | 'F' | null) => void;
  onLevelUpAbility: (idx: number) => void;
  onLevelUpAttributeBonus: () => void;
  onBuyItem: (itemId: string) => void;
  onSellItem: (slotIdx: number) => void;
  onSellStashSlot: (slotIdx: number) => void;
  onUseItem: (slotIdx: number) => void;
  onSwapInventory: (fromIdx: number, toIdx: number) => void;
  onStashToInventory: (stashIdx: number, invIdx: number) => void;
  onInventoryToStash: (invIdx: number) => void;
  onActivateGlyph: () => void;
  onBuyback: () => void;
  onClearInspect: () => void;
  getEffectiveItemCost: (itemId: string) => { total: number; ownedSlots: number[]; ownedStashSlots: number[] };
  getBuildsInto: (itemId: string) => string[];
  onCourierDeliver: () => void;
  onCourierReturn: () => void;
  onCourierBurst: () => void;
  onSelectHeroUnit: () => void;
  onSelectAllUnits: () => void;
  onSelectOtherUnits: () => void;
  onSelectControlGroup: (groupKey: number) => void;
  onAssignControlGroup: (groupKey: number) => void;
  onOpenSettings: () => void;
  onToggleCameraLock: () => void;
  onToggleMute: () => void;
  onTogglePause: () => void;
  onlineRoomCode?: string | null;
}

type ShopCategory = 'all' | 'boots' | 'starter' | 'consumable' | 'carry' | 'active' | 'component' | '685';

const SHOP_CATEGORIES: { id: ShopCategory; label: string }[] = [
  { id: 'all', label: 'Все' },
  { id: 'boots', label: 'Сапоги' },
  { id: 'starter', label: 'Старт' },
  { id: 'consumable', label: 'Расходн.' },
  { id: 'carry', label: 'Керри' },
  { id: 'active', label: 'База' },
  { id: 'component', label: 'Комп.' },
  { id: '685', label: 'Ядра' },
];

const BOOTS_IDS = new Set([
  'boots',
  'tranquil_boots',
  'arcane_boots',
  'power_treads',
  'phase_boots',
  'traveler_boots',
]);

const PATCH_685_IDS = new Set([
  'bloodstone',
  'octarine_core',
  'soul_booster',
  'point_booster',
  'vitality_booster',
  'energy_booster',
]);

const QUICKBUY_CONSUMABLES = ['tp_scroll', 'observer_ward', 'sentry_ward', 'smoke_of_deceit'] as const;
const QUICKBUY_PIN_KEY = 'dota3d_quickbuy_pin_v1';

const STREAK_LABELS: Record<number, string> = {
  3: 'SPREE',
  4: 'DOMIN',
  5: 'MEGA',
  6: 'UNSTP',
  7: 'WICKED',
  8: 'MONST',
  9: 'GOD',
  10: 'BEYOND',
};

type DragSource = { from: 'inv' | 'stash'; idx: number };
type ItemContextMenu = {
  source: 'inv' | 'stash';
  idx: number;
  x: number;
  y: number;
};

function calcRefundAmount(slot: InventorySlot, matchTime: number): { amount: number; fullRefund: boolean } {
  const def = ITEMS_BY_ID[slot.itemId];
  if (!def) return { amount: 0, fullRefund: false };
  const fullRefund = slot.boughtAt !== undefined && matchTime - slot.boughtAt <= 10;
  return {
    amount: fullRefund ? def.cost : Math.floor(def.cost * 0.5),
    fullRefund,
  };
}

const DMG_TYPE_DOT: Record<string, string> = {
  pure: '#fde047',
  physical: '#fb923c',
  magical: '#60a5fa',
};

function formatClock(sec: number): string {
  const neg = sec < 0;
  const s = neg ? Math.ceil(Math.abs(sec)) : Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${neg && s > 0 ? '-' : ''}${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
}

function formatKeyCode(code: string): string {
  if (code.startsWith('Key')) return code.slice(3);
  if (code.startsWith('Digit')) return code.slice(5);
  if (code === 'Space') return 'SPC';
  return code;
}

export const GameHud: React.FC<GameHudProps> = ({
  hud,
  onBindMinimap,
  onMinimapPointer,
  onCastAbility,
  onCastSubAbility,
  onHoverAbility,
  onLevelUpAbility,
  onLevelUpAttributeBonus,
  onBuyItem,
  onSellItem,
  onSellStashSlot,
  onUseItem,
  onSwapInventory,
  onStashToInventory,
  onInventoryToStash,
  onActivateGlyph,
  onBuyback,
  onClearInspect,
  getEffectiveItemCost,
  getBuildsInto,
  onCourierDeliver,
  onCourierReturn,
  onCourierBurst,
  onSelectHeroUnit,
  onSelectAllUnits,
  onSelectOtherUnits,
  onSelectControlGroup,
  onAssignControlGroup,
  onOpenSettings,
  onToggleCameraLock,
  onToggleMute,
  onTogglePause,
  onlineRoomCode,
}) => {
  const minimapRef = useRef<HTMLCanvasElement | null>(null);
  const [shopOpen, setShopOpen] = useState(false);
  const [shopCat, setShopCat] = useState<ShopCategory>('all');
  const [shopSearch, setShopSearch] = useState('');
  const [previewItemId, setPreviewItemId] = useState<string>('observer_ward');
  const [boardOpen, setBoardOpen] = useState(false);
  const [ghostHpPct, setGhostHpPct] = useState(100);
  const [ghostMpPct, setGhostMpPct] = useState(100);
  const [pinnedItemId, setPinnedItemId] = useState<string | null>(() => {
    try {
      const saved = localStorage.getItem(QUICKBUY_PIN_KEY);
      return saved && ITEMS_BY_ID[saved] ? saved : null;
    } catch {
      return null;
    }
  });
  const [dragSrc, setDragSrc] = useState<DragSource | null>(null);
  const [dragOver, setDragOver] = useState<{ target: 'inv' | 'stash-zone'; idx?: number } | null>(null);
  const [ctxMenu, setCtxMenu] = useState<ItemContextMenu | null>(null);

  const pinQuickbuy = (itemId: string | null) => {
    setPinnedItemId(itemId);
    try {
      if (itemId) localStorage.setItem(QUICKBUY_PIN_KEY, itemId);
      else localStorage.removeItem(QUICKBUY_PIN_KEY);
    } catch {
      // ignore storage errors
    }
  };

  useEffect(() => {
    onBindMinimap(minimapRef.current);
    return () => onBindMinimap(null);
  }, [onBindMinimap]);

  useEffect(() => {
    if (!ctxMenu) return;
    const close = () => setCtxMenu(null);
    window.addEventListener('pointerdown', close);
    return () => window.removeEventListener('pointerdown', close);
  }, [ctxMenu]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' && e.code !== 'Escape') return;

      if (hud.phase !== 'playing') return;
      const isBoundGameKey =
        e.code === hud.keybinds.selectAllUnits ||
        e.code === hud.keybinds.selectHero ||
        e.code === hud.keybinds.selectOtherUnits ||
        e.code === hud.keybinds.courierDeliver ||
        e.code === hud.keybinds.shop ||
        e.code === hud.keybinds.glyph ||
        Object.values(hud.keybinds.abilities).includes(e.code) ||
        hud.keybinds.items.includes(e.code) ||
        hud.keybinds.controlGroups.includes(e.code);

      if (e.code === hud.keybinds.shop) {
        setShopOpen((v) => !v);
      } else if (e.code === 'Tab' && !isBoundGameKey) {
        e.preventDefault();
        setBoardOpen((v) => !v);
      } else if (e.code === 'Escape') {
        if (ctxMenu) setCtxMenu(null);
        else if (shopOpen) setShopOpen(false);
        else if (boardOpen) setBoardOpen(false);
        else if (hud.inspectedUnit) onClearInspect();
      }
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [hud.phase, hud.keybinds, hud.inspectedUnit, shopOpen, boardOpen, ctxMenu, onClearInspect]);

  const radiantHeroes = hud.heroes.filter((h) => h.team === 'radiant');
  const direHeroes = hud.heroes.filter((h) => h.team === 'dire');
  const p = hud.player;
  const pHpPct = Math.max(0, Math.min(100, (p.hp / Math.max(1, p.maxHp)) * 100));
  const pMpPct = Math.max(0, Math.min(100, (p.mana / Math.max(1, p.maxMana)) * 100));
  const pXpPct = Math.max(0, Math.min(100, (p.xp / Math.max(1, p.xpNext)) * 100));
  const pClassCfg = HERO_CLASSES[p.classId];
  const playerGpm = Math.round(p.gold / Math.max(0.5, hud.matchTime / 60));
  const activeMode = GAME_MODES.find((m) => m.id === hud.gameMode);

  useEffect(() => {
    if (pHpPct >= ghostHpPct) {
      setGhostHpPct(pHpPct);
      return;
    }
    const id = window.setTimeout(() => setGhostHpPct(pHpPct), 220);
    return () => window.clearTimeout(id);
  }, [pHpPct, ghostHpPct]);

  useEffect(() => {
    if (pMpPct >= ghostMpPct) {
      setGhostMpPct(pMpPct);
      return;
    }
    const id = window.setTimeout(() => setGhostMpPct(pMpPct), 200);
    return () => window.clearTimeout(id);
  }, [pMpPct, ghostMpPct]);

  const xpRingRadius = 12.5;
  const xpRingCirc = 2 * Math.PI * xpRingRadius;
  const xpRingOffset = xpRingCirc * (1 - pXpPct / 100);

  const filteredItems = useMemo(() => {
    const q = shopSearch.trim().toLowerCase();
    return ITEMS.filter((it) => {
      if (shopCat === 'boots' && !BOOTS_IDS.has(it.id)) return false;
      if (shopCat === 'starter' && it.category !== 'starter') return false;
      if (shopCat === 'consumable' && it.category !== 'consumable') return false;
      if (shopCat === 'carry' && it.category !== 'carry') return false;
      if (shopCat === 'active' && it.category !== 'basic' && it.category !== 'upgrade') return false;
      if (shopCat === 'component' && it.category !== 'component') return false;
      if (shopCat === '685' && !PATCH_685_IDS.has(it.id)) return false;
      if (q && !it.name.toLowerCase().includes(q) && !it.shortDesc.toLowerCase().includes(q)) return false;
      return true;
    }).sort((a, b) => a.cost - b.cost || a.name.localeCompare(b.name));
  }, [shopCat, shopSearch]);

  const previewItem = ITEMS_BY_ID[previewItemId] ?? filteredItems[0] ?? ITEMS[0];
  const previewEff = getEffectiveItemCost(previewItem.id);
  const previewOwnedTotal = previewEff.ownedSlots.length + previewEff.ownedStashSlots.length;
  const tomeStock = hud.tomeStock ?? 0;
  const tomeRestockIn = hud.tomeRestockIn ?? 0;
  const isPreviewTomeOos = previewItem.id === 'tome_of_knowledge' && hud.gameMode !== 'demo' && tomeStock <= 0;
  const previewCanBuy =
    !isPreviewTomeOos &&
    p.gold >= previewEff.total &&
    (p.inventory.some((s) => s === null) ||
      p.stash.some((s) => s === null) ||
      previewOwnedTotal > 0 ||
      previewItem.id === 'observer_ward' ||
      previewItem.id === 'sentry_ward' ||
      previewItem.id === 'tp_scroll');
  const previewDiscounted = previewOwnedTotal > 0 && previewEff.total < previewItem.cost;
  const previewBuildsInto = useMemo(
    () => (previewItem ? getBuildsInto(previewItem.id) : []),
    [previewItem, getBuildsInto],
  );

  const handleMinimapEvent = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    onMinimapPointer(nx, ny, e.button === 2);
  };

  const playerTeam = hud.heroes.find((h) => h.isPlayer)?.team ?? 'radiant';
  const teamGlyphCd = playerTeam === 'radiant' ? hud.glyph.radiantCd : hud.glyph.direCd;
  const teamGlyphActive = playerTeam === 'radiant' ? hud.glyph.radiantActive : hud.glyph.direActive;
  const glyphKeyLabel = formatKeyCode(hud.keybinds.glyph);
  const shopKeyLabel = formatKeyCode(hud.keybinds.shop);

  const pinnedItem = pinnedItemId ? ITEMS_BY_ID[pinnedItemId] ?? null : null;
  const pinnedEff = pinnedItem ? getEffectiveItemCost(pinnedItem.id) : null;
  const pinnedMissingParts = useMemo(() => {
    if (!pinnedItem) return [];
    const ownedPool: string[] = [];
    for (const s of p.inventory) if (s) ownedPool.push(s.itemId);
    for (const s of p.stash) if (s) ownedPool.push(s.itemId);
    for (const s of hud.courier.items) if (s) ownedPool.push(s.itemId);
    const consume = (id: string) => {
      const idx = ownedPool.indexOf(id);
      if (idx !== -1) {
        ownedPool.splice(idx, 1);
        return true;
      }
      return false;
    };
    const missing: string[] = [];
    const expandMissing = (id: string, isRoot: boolean) => {
      if (!isRoot && consume(id)) return;
      const def = ITEMS_BY_ID[id];
      if (def?.components && def.components.length > 0) {
        for (const cid of def.components) expandMissing(cid, false);
      } else {
        missing.push(id);
      }
    };
    if (!pinnedItem.components || pinnedItem.components.length === 0) {
      return consume(pinnedItem.id) ? [] : [pinnedItem.id];
    }
    expandMissing(pinnedItem.id, true);
    return missing;
  }, [pinnedItem, p.inventory, p.stash, hud.courier.items]);

  const pinnedOwnedCount = useMemo(() => {
    if (!pinnedItemId) return 0;
    let count = 0;
    for (const s of p.inventory) if (s?.itemId === pinnedItemId) count++;
    for (const s of p.stash) if (s?.itemId === pinnedItemId) count++;
    for (const s of hud.courier.items) if (s?.itemId === pinnedItemId) count++;
    return count;
  }, [pinnedItemId, p.inventory, p.stash, hud.courier.items]);

  const prevPinnedRef = useRef<{ id: string | null; count: number }>({ id: null, count: 0 });
  useEffect(() => {
    if (pinnedItemId && prevPinnedRef.current.id === pinnedItemId && pinnedOwnedCount > prevPinnedRef.current.count) {
      pinQuickbuy(null);
      prevPinnedRef.current = { id: null, count: 0 };
      return;
    }
    prevPinnedRef.current = { id: pinnedItemId, count: pinnedOwnedCount };
  }, [pinnedItemId, pinnedOwnedCount]);

  const canSellDirectly = p.nearShop || hud.gameMode === 'demo';

  return (
    <div className="fixed inset-0 z-10 pointer-events-none select-none">
      {/* Smoke of Deceit visual screen vignette while hero is smoked */}
      {p.smokeTimer > 0 && (
        <div
          className="fixed inset-0 pointer-events-none z-0 transition-opacity duration-300"
          style={{
            background:
              'radial-gradient(circle at center, rgba(139,92,246,0) 48%, rgba(88,28,135,0.28) 82%, rgba(46,16,101,0.48) 100%)',
          }}
        >
          <div className="absolute top-14 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-[2px] bg-violet-950/75 border border-violet-400/55 text-[10px] font-display tracking-[0.14em] text-violet-200 uppercase">
            В дыму · {p.smokeTimer}с
          </div>
        </div>
      )}
      {/* Top-Left Dota 2 Menu, Settings & Utility Bar (all controls grouped on the left) */}
      <div className="absolute top-1.5 left-2 flex items-center gap-1 pointer-events-auto flex-wrap max-w-[38vw]">
        <button
          onClick={onTogglePause}
          title="Меню паузы (Esc)"
          className="dota-panel-subtle h-8 px-2.5 rounded-[2px] hover:border-amber-400/70 flex items-center gap-1.5 text-xs font-display tracking-wider text-amber-200 cursor-pointer transition-colors whitespace-nowrap"
        >
          <Pause className="w-3.5 h-3.5 shrink-0" />
          <span className="hidden sm:inline">Меню</span>
        </button>
        <button
          onClick={onOpenSettings}
          title="Настройки (графика, звук, клавиши)"
          className="dota-panel-subtle w-8 h-8 rounded-[2px] flex items-center justify-center cursor-pointer transition-colors text-stone-200 hover:border-amber-400/70"
        >
          <Settings className="w-4 h-4" />
        </button>
        <button
          onClick={onToggleCameraLock}
          title={hud.cameraLocked ? 'Камера привязана (Y)' : 'Свободная камера (Y)'}
          className="dota-panel-subtle w-8 h-8 rounded-[2px] hover:border-amber-400/70 flex items-center justify-center text-stone-200 cursor-pointer"
        >
          {hud.cameraLocked ? <Lock className="w-4 h-4 text-amber-400" /> : <Unlock className="w-4 h-4" />}
        </button>
        <button
          onClick={onToggleMute}
          title={hud.muted ? 'Включить звук' : 'Выключить звук'}
          className="dota-panel-subtle w-8 h-8 rounded-[2px] hover:border-amber-400/70 flex items-center justify-center text-stone-200 cursor-pointer"
        >
          {hud.muted ? <VolumeX className="w-4 h-4 text-stone-400" /> : <Volume2 className="w-4 h-4" />}
        </button>
        <button
          onClick={() => setBoardOpen((v) => !v)}
          title="Таблица счёта (Tab)"
          className={`h-8 px-2.5 rounded-[2px] flex items-center gap-1.5 text-xs font-semibold cursor-pointer transition-colors whitespace-nowrap ${
            boardOpen ? 'dota-slot-active text-amber-300' : 'dota-panel-subtle text-stone-200 hover:border-amber-400/60'
          }`}
        >
          <List className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Счёт (Tab)</span>
        </button>
        {hud.settings.showFps && (
          <span
            className={`dota-panel-subtle h-8 px-2 rounded-[2px] flex items-center text-[11px] font-mono-tabular font-bold tabular-nums whitespace-nowrap ${
              hud.fps >= 50
                ? 'text-emerald-400'
                : hud.fps >= 30
                  ? 'text-amber-300'
                  : 'text-rose-400'
            }`}
          >
            {hud.fps} FPS
          </span>
        )}
        {onlineRoomCode && (
          <span className="dota-panel-subtle h-8 px-2.5 rounded-[2px] border-emerald-500/45 flex items-center text-[10.5px] font-mono-tabular font-bold text-emerald-300 tracking-wider whitespace-nowrap">
            ОНЛАЙН · {onlineRoomCode}
          </span>
        )}
      </div>

      {/* Top Dota 2 Scoreboard & Center Clock Shield (flush to top edge) */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 flex items-start pointer-events-auto">
        <div className="flex items-stretch">
          {/* Radiant Team Strip */}
          <div className="dota-panel border-t-0 border-r-0 rounded-bl-[4px] px-2 sm:px-3 py-1 flex items-center gap-1.5">
            {radiantHeroes.map((h) => {
              const hpPct = Math.max(0, Math.min(100, (h.hp / Math.max(1, h.maxHp)) * 100));
              const mpPct = Math.max(0, Math.min(100, (h.mana / Math.max(1, h.maxMana)) * 100));
              return (
                <div
                  key={h.id}
                  title={`${h.name} · Ур. ${h.level} · ${h.kills}/${h.deaths}/${h.assists}`}
                  className="flex flex-col items-center gap-[1px]"
                >
                  <div
                    className={`relative w-8 h-7 sm:w-9 sm:h-8 rounded-[1px] border flex items-center justify-center bg-[#0f1714] ${
                      h.isPlayer ? 'border-amber-400 shadow-[0_0_8px_rgba(245,197,66,0.4)]' : 'border-emerald-800/80'
                    } ${!h.alive ? 'opacity-45 grayscale' : ''}`}
                  >
                    <HeroEmblem classId={h.classId} team="radiant" className="w-5 h-5 sm:w-6 sm:h-6" />
                    {!h.alive && (
                      <span className="absolute inset-0 flex items-center justify-center text-[11px] font-mono-tabular font-extrabold text-white bg-black/75">
                        {h.respawnTimer}
                      </span>
                    )}
                  </div>
                  <div className="w-8 sm:w-9 h-[3px] bg-black overflow-hidden">
                    <div className="h-full dota-hp-bar" style={{ width: `${h.alive ? hpPct : 0}%` }} />
                  </div>
                  <div className="w-8 sm:w-9 h-[2px] bg-black overflow-hidden">
                    <div className="h-full dota-mp-bar" style={{ width: `${h.alive ? mpPct : 0}%` }} />
                  </div>
                </div>
              );
            })}
            <span className="font-mono-tabular text-xl sm:text-2xl font-extrabold text-emerald-400 min-w-[28px] text-center pl-1 dota-text-shadow">
              {hud.radiantKills}
            </span>
          </div>

          {/* Center Dota 2 Clock Shield */}
          <div className="dota-clock-shield rounded-b-[6px] px-3 sm:px-4 py-1 flex flex-col items-center justify-center min-w-[116px]">
            <div className="flex items-center gap-1.5 font-mono-tabular text-sm font-extrabold text-stone-100 leading-none">
              {hud.isNight ? (
                <Moon className="w-3.5 h-3.5 text-sky-300 shrink-0" />
              ) : (
                <Sun className="w-3.5 h-3.5 text-amber-300 shrink-0" />
              )}
              <span>{formatClock(hud.matchTime)}</span>
            </div>
            <div className="text-[9.5px] text-stone-400 font-mono-tabular leading-tight whitespace-nowrap mt-1">
              {hud.matchTime < 0 ? (
                <span className="text-amber-300 font-semibold">Предыгра · Руны богатства</span>
              ) : (
                <>
                  {hud.isNight ? 'Ночь' : 'День'} {formatClock(hud.dayNightTimeLeft)} · Р {formatClock(hud.nextRuneIn)}
                  {hud.gameMode !== 'classic' && activeMode ? ` · ${activeMode.shortTag}` : ''}
                </>
              )}
            </div>
          </div>

          {/* Dire Team Strip */}
          <div className="dota-panel border-t-0 border-l-0 rounded-br-[4px] px-2 sm:px-3 py-1 flex items-center gap-1.5">
            <span className="font-mono-tabular text-xl sm:text-2xl font-extrabold text-rose-400 min-w-[28px] text-center pr-1 dota-text-shadow">
              {hud.direKills}
            </span>
            {direHeroes.map((h) => {
              const hpPct = Math.max(0, Math.min(100, (h.hp / Math.max(1, h.maxHp)) * 100));
              const mpPct = Math.max(0, Math.min(100, (h.mana / Math.max(1, h.maxMana)) * 100));
              return (
                <div
                  key={h.id}
                  title={`${h.name} · Ур. ${h.level} · ${h.kills}/${h.deaths}/${h.assists}`}
                  className="flex flex-col items-center gap-[1px]"
                >
                  <div
                    className={`relative w-8 h-7 sm:w-9 sm:h-8 rounded-[1px] border border-rose-900/90 flex items-center justify-center bg-[#1b1012] ${
                      !h.alive ? 'opacity-45 grayscale' : ''
                    }`}
                  >
                    <HeroEmblem classId={h.classId} team="dire" className="w-5 h-5 sm:w-6 sm:h-6" />
                    {!h.alive && (
                      <span className="absolute inset-0 flex items-center justify-center text-[11px] font-mono-tabular font-extrabold text-white bg-black/75">
                        {h.respawnTimer}
                      </span>
                    )}
                  </div>
                  <div className="w-8 sm:w-9 h-[3px] bg-black overflow-hidden">
                    <div className="h-full dota-hp-enemy" style={{ width: `${h.alive ? hpPct : 0}%` }} />
                  </div>
                  <div className="w-8 sm:w-9 h-[2px] bg-black overflow-hidden">
                    <div className="h-full dota-mp-bar" style={{ width: `${h.alive ? mpPct : 0}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Left-Side Scoreboard Drawer (Tab) */}
      {boardOpen && (
        <div className="fixed top-12 left-0 bottom-[214px] z-30 w-[360px] sm:w-[404px] max-w-[94vw] pointer-events-auto flex flex-col">
          <div className="dota-panel border-l-0 rounded-tr-[5px] rounded-br-[5px] h-full flex flex-col overflow-hidden shadow-2xl">
            <div className="px-3 py-2 flex items-center justify-between border-b border-stone-800 bg-[#0d1218] shrink-0">
              <div className="flex flex-col leading-tight">
                <span className="font-display text-xs tracking-wider text-amber-300">
                  СЧЁТ · {formatClock(hud.matchTime)}
                </span>
                <span className="text-[10px] font-mono-tabular text-stone-400">
                  Башни {hud.radiantTowersLeft}:{hud.direTowersLeft} · Казармы {hud.radiantBarracksLeft}:{hud.direBarracksLeft}
                </span>
              </div>
              <button
                onClick={() => setBoardOpen(false)}
                className="text-stone-400 hover:text-stone-100 cursor-pointer p-1"
                aria-label="Закрыть счёт"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto divide-y divide-stone-800/90">
              {([
                { title: 'СИЛЫ СВЕТА', list: radiantHeroes, rad: true, kills: hud.radiantKills },
                { title: 'СИЛЫ ТЬМЫ', list: direHeroes, rad: false, kills: hud.direKills },
              ] as const).map(({ title, list, rad, kills }) => (
                <div key={title} className="p-2">
                  <div
                    className={`flex items-center justify-between text-[10px] font-display tracking-wider mb-1.5 px-1 ${
                      rad ? 'text-emerald-400' : 'text-rose-400'
                    }`}
                  >
                    <span>
                      {title} · {kills}
                    </span>
                    <span className="text-stone-500 font-mono-tabular">УР · У/С/П · ЛХ · ЗОЛ</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    {list.map((h) => (
                      <div
                        key={h.id}
                        className={`flex flex-col gap-1 px-1.5 py-1.5 rounded-[2px] text-[11px] border ${
                          h.isPlayer
                            ? 'bg-amber-500/12 border-amber-500/40'
                            : 'bg-[#0b0f14]/80 border-stone-800/70'
                        } ${!h.alive ? 'opacity-75' : ''}`}
                      >
                        <div className="flex items-center gap-1.5">
                          <div className="relative w-6 h-6 rounded-[1px] bg-stone-900 border border-stone-700 flex items-center justify-center shrink-0">
                            <HeroEmblem classId={h.classId} team={h.team} className="w-4 h-4" />
                            {!h.alive && (
                              <span className="absolute inset-0 flex items-center justify-center text-[9px] font-mono-tabular font-extrabold text-rose-200 bg-black/75">
                                {h.respawnTimer}
                              </span>
                            )}
                          </div>
                          {h.teamRole && (
                            <span
                              title={`${h.teamRole}. ${ROLE_META[h.teamRole].name}`}
                              className="w-3.5 h-3.5 rounded-[2px] text-[8.5px] font-mono-tabular font-extrabold flex items-center justify-center shrink-0 text-[#0a0e13]"
                              style={{ background: ROLE_META[h.teamRole].color }}
                            >
                              {h.teamRole}
                            </span>
                          )}
                          <div className="min-w-0 flex-1 flex items-center gap-1">
                            <span className={`font-semibold truncate ${rad ? 'text-emerald-200' : 'text-rose-200'}`}>
                              {h.name}
                            </span>
                            {(h.killStreak ?? 0) >= 3 && (
                              <span
                                title={`Серия убийств: ${h.killStreak}`}
                                className="px-1 py-[1px] rounded-[2px] text-[8px] font-mono-tabular font-extrabold bg-amber-500/20 border border-amber-400/50 text-amber-300 shrink-0"
                              >
                                {STREAK_LABELS[Math.min(10, h.killStreak!)] ?? h.killStreak}
                              </span>
                            )}
                            {h.smoked && (
                              <span
                                title="Под дымом (Smoke of Deceit)"
                                className="text-violet-300 shrink-0"
                              >
                                <EyeOff className="w-3 h-3" />
                              </span>
                            )}
                          </div>
                          <span className="font-mono-tabular text-[10px] text-stone-400 w-5 text-center shrink-0">
                            {h.level}
                          </span>
                          <span className="font-mono-tabular text-[10px] text-stone-100 w-12 text-center whitespace-nowrap shrink-0">
                            {h.kills}/{h.deaths}/{h.assists}
                          </span>
                          <span className="font-mono-tabular text-[10px] text-stone-300 w-6 text-center shrink-0">
                            {h.cs}
                          </span>
                          <span className="font-mono-tabular text-[10px] text-amber-400 font-bold w-10 text-right shrink-0">
                            {h.gold}
                          </span>
                        </div>
                        <div className="flex items-center justify-between gap-2 pl-7">
                          <div className="flex items-center gap-1">
                            {(h.items ?? [null, null, null, null, null, null]).slice(0, 6).map((itemId, sIdx) => {
                              const def = itemId ? ITEMS_BY_ID[itemId] : null;
                              return (
                                <div
                                  key={sIdx}
                                  title={def ? def.name : 'Пусто'}
                                  className={`w-5 h-4 rounded-[1px] flex items-center justify-center border ${
                                    def ? 'border-stone-700 bg-[#121821]' : 'border-stone-800/70 bg-black/45'
                                  }`}
                                >
                                  {def && <ItemIcon id={def.id} color={def.color} className="w-3.5 h-3.5" />}
                                </div>
                              );
                            })}
                          </div>
                          <span
                            title={
                              (h.buybackCooldown ?? 0) > 0
                                ? `Выкуп на перезарядке (${Math.ceil(h.buybackCooldown!)}с)`
                                : h.hasBuyback
                                  ? 'Выкуп готов'
                                  : 'Не хватает золота на выкуп'
                            }
                            className={`text-[8.5px] font-mono-tabular font-bold px-1 rounded-[1px] border whitespace-nowrap ${
                              (h.buybackCooldown ?? 0) > 0
                                ? 'border-stone-700 text-stone-400 bg-black/40'
                                : h.hasBuyback
                                  ? 'border-emerald-500/50 text-emerald-300 bg-emerald-950/50'
                                  : 'border-stone-800 text-stone-600 bg-black/30'
                            }`}
                          >
                            {(h.buybackCooldown ?? 0) > 0
                              ? `BB ${Math.ceil(h.buybackCooldown!)}с`
                              : h.hasBuyback
                                ? 'BB'
                                : 'no BB'}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Inspected Unit Panel (left-click visible enemy / ally / structure) */}
      {hud.inspectedUnit && (
        <div
          className={`fixed top-12 z-20 w-[290px] max-w-[90vw] pointer-events-auto transition-[left] duration-150 ${
            boardOpen ? 'left-[414px] hidden md:block' : 'left-2'
          }`}
        >
          {(() => {
            const u = hud.inspectedUnit;
            const uHpPct = Math.max(0, Math.min(100, (u.hp / Math.max(1, u.maxHp)) * 100));
            const uMpPct = Math.max(0, Math.min(100, (u.mana / Math.max(1, u.maxMana)) * 100));
            const uBorder =
              u.team === 'radiant'
                ? 'border-emerald-500/65'
                : u.team === 'dire'
                  ? 'border-rose-500/65'
                  : 'border-amber-500/55';
            const uTitle =
              u.team === 'radiant'
                ? 'text-emerald-300'
                : u.team === 'dire'
                  ? 'text-rose-300'
                  : 'text-amber-200';
            const isStructure = u.kind === 'tower' || u.kind === 'barracks' || u.kind === 'ancient';
            return (
              <div className={`dota-panel rounded-[3px] overflow-hidden shadow-xl border ${uBorder}`}>
                <div className="px-2.5 py-1.5 flex items-center justify-between gap-2 bg-[#0d1218] border-b border-stone-800">
                  <div className="flex items-center gap-2 min-w-0">
                    <div className="relative w-8 h-8 rounded-[2px] bg-[#090e14] border border-stone-700 flex items-center justify-center shrink-0">
                      {u.classId ? (
                        <HeroEmblem
                          classId={u.classId}
                          team={u.team === 'dire' ? 'dire' : 'radiant'}
                          className="w-6 h-6"
                        />
                      ) : isStructure ? (
                        <Castle className={`w-5 h-5 ${uTitle}`} />
                      ) : (
                        <Shield className={`w-4 h-4 ${uTitle}`} />
                      )}
                      {u.level !== undefined && (
                        <span className="absolute -bottom-1 -right-1 px-1 rounded-[1px] bg-black border border-amber-500/60 text-[8.5px] font-mono-tabular font-extrabold text-amber-300 leading-tight">
                          {u.level}
                        </span>
                      )}
                    </div>
                    <div className="min-w-0 leading-tight">
                      <div className={`font-display text-xs tracking-wide truncate ${uTitle}`}>{u.name}</div>
                      <div className="flex items-center gap-1 flex-wrap mt-0.5">
                        {u.kind === 'hero' && (
                          <span className="text-[9.5px] font-mono-tabular text-stone-300">
                            {u.kills ?? 0}/{u.deaths ?? 0}/{u.assists ?? 0} · ЛХ {u.cs ?? 0}
                          </span>
                        )}
                        {u.fortified && (
                          <span className="px-1 py-[1px] rounded-[1px] text-[8px] font-mono-tabular font-extrabold bg-amber-500/20 border border-amber-400/70 text-amber-200">
                            УКРЕПЛЁН
                          </span>
                        )}
                        {u.backdoorProtected && (
                          <span className="px-1 py-[1px] rounded-[1px] text-[8px] font-mono-tabular font-extrabold bg-sky-500/20 border border-sky-400/60 text-sky-200">
                            BACKDOOR
                          </span>
                        )}
                        {u.smoked && (
                          <span className="px-1 py-[1px] rounded-[1px] text-[8px] font-mono-tabular font-extrabold bg-violet-500/20 border border-violet-400/60 text-violet-200">
                            ДЫМ
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={onClearInspect}
                    className="text-stone-400 hover:text-stone-100 cursor-pointer p-0.5 shrink-0"
                    aria-label="Снять выделение"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="p-2 flex flex-col gap-1.5 bg-[#0b1016]/95">
                  <div className="relative h-4 bg-black rounded-[2px] overflow-hidden border border-stone-900">
                    <div
                      className={`h-full ${u.team === 'dire' ? 'dota-hp-enemy' : 'dota-hp-bar'}`}
                      style={{ width: `${uHpPct}%` }}
                    />
                    <span className="absolute inset-0 flex items-center justify-center text-[10px] font-mono-tabular font-extrabold text-white dota-text-shadow">
                      {Math.round(u.hp)} / {Math.round(u.maxHp)}
                      {!u.isEnemy && u.hpRegen && u.hpRegen > 0 ? ` (+${u.hpRegen.toFixed(1)})` : ''}
                    </span>
                  </div>
                  {u.maxMana > 0 && (
                    <div className="relative h-3.5 bg-[#08101c] rounded-[2px] overflow-hidden border border-stone-900">
                      <div className="h-full dota-mp-bar" style={{ width: `${uMpPct}%` }} />
                      <span className="absolute inset-0 flex items-center justify-center text-[9.5px] font-mono-tabular font-bold text-white dota-text-shadow">
                        {Math.round(u.mana)} / {Math.round(u.maxMana)}
                        {!u.isEnemy && u.manaRegen && u.manaRegen > 0 ? ` (+${u.manaRegen.toFixed(1)})` : ''}
                      </span>
                    </div>
                  )}

                  <div className="flex items-center justify-between text-[10px] font-mono-tabular text-stone-200 px-0.5">
                    <span className="flex items-center gap-1" title="Урон">
                      <Sword className="w-3 h-3 text-amber-400" />
                      {u.damage}
                    </span>
                    <span className="flex items-center gap-1" title="Броня">
                      <Shield className="w-3 h-3 text-stone-300" />
                      {u.armor}
                    </span>
                    <span className="flex items-center gap-1" title="Скорость">
                      <Footprints className="w-3 h-3 text-sky-300" />
                      {u.moveSpeed}
                    </span>
                    {!u.isEnemy && u.str !== undefined && (
                      <span className="text-[9.5px] font-bold">
                        <span className="text-rose-400">{u.str}</span>/
                        <span className="text-emerald-400">{u.agi}</span>/
                        <span className="text-sky-400">{u.int}</span>
                      </span>
                    )}
                  </div>

                  {!u.isEnemy && u.abilities && u.abilities.length > 0 && (
                    <div className="grid grid-cols-4 gap-1 pt-1 border-t border-stone-800/80">
                      {u.abilities.map((ab) => (
                        <div
                          key={ab.key}
                          title={`${ab.name} (${ab.level}/${ab.maxLevel})`}
                          className={`px-1 py-1 rounded-[2px] border text-center leading-tight ${
                            ab.level > 0
                              ? 'border-stone-700 bg-[#111720]'
                              : 'border-stone-800/70 bg-black/45 opacity-55'
                          }`}
                        >
                          <div className="text-[9px] font-mono-tabular font-extrabold" style={{ color: ab.color }}>
                            {ab.key} · {ab.level}
                          </div>
                          <div className="text-[8.5px] font-mono-tabular text-stone-300">
                            {ab.cooldownLeft > 0 ? `${Math.ceil(ab.cooldownLeft)}с` : 'гот.'}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {u.inventory && (
                    <div className="grid grid-cols-6 gap-1 pt-1 border-t border-stone-800/80">
                      {u.inventory.slice(0, 6).map((slot, idx) => {
                        const def = slot ? ITEMS_BY_ID[slot.itemId] : null;
                        return (
                          <div
                            key={idx}
                            title={def ? `${def.name} — ${def.shortDesc}` : 'Пусто'}
                            className={`relative h-8 rounded-[2px] flex items-center justify-center border ${
                              def ? 'border-stone-700 bg-[#131a24]' : 'border-stone-800/70 bg-black/45'
                            }`}
                          >
                            {def && <ItemIcon id={def.id} color={def.color} className="w-5 h-5" />}
                            {slot?.charges !== undefined && (
                              <span className="absolute bottom-0 right-0.5 text-[7.5px] font-mono-tabular font-bold text-amber-200 leading-none">
                                {slot.charges}
                              </span>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            );
          })()}
        </div>
      )}

      {/* Event / Kill Announcement Banner */}
      {hud.announcement && (
        <div className="absolute top-16 left-1/2 -translate-x-1/2 text-center pointer-events-none z-20">
          <div
            className={`dota-panel px-6 py-2 rounded-[2px] ${
              hud.announcement.team === 'radiant'
                ? 'border-emerald-500/65 text-emerald-300'
                : hud.announcement.team === 'dire'
                  ? 'border-rose-500/65 text-rose-300'
                  : 'border-amber-400/65 text-amber-300'
            }`}
          >
            <div className="font-display text-lg tracking-wider dota-title-shadow whitespace-nowrap">
              {hud.announcement.text}
            </div>
            {hud.announcement.subtext && (
              <div className="text-xs text-stone-300 mt-0.5 whitespace-nowrap">{hud.announcement.subtext}</div>
            )}
          </div>
        </div>
      )}

      {/* Respawn overlay banner with Buyback button when dead */}
      {!p.alive && (
        <div className="absolute top-[30%] left-1/2 -translate-x-1/2 text-center dota-panel border-rose-500/70 px-7 py-3.5 rounded-[3px] pointer-events-auto z-20 shadow-2xl">
          <div className="font-display text-xl text-rose-400 tracking-wider">ВЫ ПОГИБЛИ</div>
          <div className="text-sm text-stone-300 font-mono-tabular mt-1">Возрождение через {p.respawnTimer} с</div>
          <button
            type="button"
            onClick={onBuyback}
            disabled={!p.canBuyback}
            className={`mt-3 w-full px-4 py-2 rounded-[2px] font-display text-xs tracking-wider transition-all flex items-center justify-center gap-1.5 whitespace-nowrap ${
              p.canBuyback
                ? 'dota-gold-btn cursor-pointer'
                : 'bg-stone-900/90 border border-stone-700 text-stone-400 cursor-not-allowed'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 shrink-0" />
            {p.buybackCooldown > 0
              ? `ВЫКУП (КД ${Math.ceil(p.buybackCooldown)}с)`
              : p.gold < p.buybackCost
                ? `ВЫКУП · ${p.buybackCost} ЗОЛ. (НЕ ХВАТАЕТ ${p.buybackCost - p.gold})`
                : `ВЫКУПИТЬСЯ · ${p.buybackCost} ЗОЛ.`}
          </button>
        </div>
      )}

      {/* Bottom-Left Dota 2 Minimap Frame + Glyph Button */}
      <div className="absolute bottom-0 left-0 flex items-end gap-1.5 pointer-events-auto">
        <div className="dota-console border-l-0 border-b-0 rounded-tr-[5px] p-1.5 pb-1">
          <canvas
            ref={minimapRef}
            width={176}
            height={176}
            onMouseDown={handleMinimapEvent}
            onContextMenu={(e) => e.preventDefault()}
            className="block rounded-[2px] cursor-crosshair border border-stone-800"
          />
          <div className="mt-1 flex items-center justify-between text-[10px] text-stone-400 px-0.5 font-mono-tabular">
            <span className="flex items-center gap-1 text-stone-300">
              <Eye className="w-3 h-3 text-amber-300/80" />
              {p.visionRange}
            </span>
            <span>Волна {formatClock(hud.nextCreepWaveIn)}</span>
          </div>
        </div>

        {/* Glyph of Fortification button */}
        <button
          type="button"
          onClick={onActivateGlyph}
          disabled={teamGlyphCd > 0}
          title={`Укрепление (${glyphKeyLabel}): здания неуязвимы 8с, крипы 4с · КД 300с`}
          className={`mb-1.5 relative w-11 h-11 rounded-[3px] flex flex-col items-center justify-center border transition-all ${
            teamGlyphActive > 0
              ? 'border-amber-300 bg-amber-500/30 text-amber-200 shadow-[0_0_14px_rgba(251,191,36,0.65)] animate-pulse cursor-default'
              : teamGlyphCd > 0
                ? 'dota-panel border-stone-700 text-stone-500 cursor-not-allowed'
                : 'dota-panel border-amber-500/60 text-amber-300 hover:border-amber-300 hover:bg-amber-500/15 cursor-pointer'
          }`}
        >
          <Shield className="w-4 h-4" />
          <span className="text-[8.5px] font-mono-tabular font-extrabold leading-none mt-0.5">
            {teamGlyphActive > 0
              ? `${Math.ceil(teamGlyphActive)}с`
              : teamGlyphCd > 0
                ? formatClock(teamGlyphCd)
                : glyphKeyLabel}
          </span>
        </button>
      </div>

      {/* Hero / Announcer Voice Subtitle Toast */}
      {hud.voiceSubtitle && (
        <div className="absolute bottom-[156px] left-1/2 -translate-x-1/2 z-20 pointer-events-none max-w-[92vw]">
          <div
            className={`dota-panel px-3.5 py-1.5 rounded-[2px] flex items-center gap-2.5 shadow-xl ${
              hud.voiceSubtitle.team === 'radiant'
                ? 'border-emerald-500/60'
                : hud.voiceSubtitle.team === 'dire'
                  ? 'border-rose-500/60'
                  : 'border-amber-400/65'
            }`}
          >
            <div className="w-7 h-7 rounded-[1px] bg-[#0b1016] border border-stone-700/90 flex items-center justify-center shrink-0">
              {hud.voiceSubtitle.classId ? (
                <HeroEmblem
                  classId={hud.voiceSubtitle.classId}
                  team={hud.voiceSubtitle.team === 'dire' ? 'dire' : 'radiant'}
                  className="w-4 h-4"
                />
              ) : (
                <Volume2 className="w-4 h-4 text-amber-300" />
              )}
            </div>
            <div className="min-w-0 leading-snug">
              <div className="text-[9.5px] font-display tracking-wider text-amber-300">
                {hud.voiceSubtitle.speaker}
              </div>
              <div className="text-xs text-stone-100 font-medium">«{hud.voiceSubtitle.text}»</div>
            </div>
          </div>
        </div>
      )}

      {/* Bottom-Center Authentic Dota 2 Hero, Abilities, HP/MP & Inventory Console (flush to bottom) */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 flex flex-col items-center pointer-events-auto">
        {/* Active Buffs strip floating cleanly above console */}
        {p.activeBuffs.length > 0 && (
          <div className="flex flex-wrap items-center justify-center gap-2 text-[10.5px] font-mono-tabular mb-1 px-2.5 py-0.5 rounded-[2px] bg-[#0b0f14]/88 border border-stone-800/80">
            {p.activeBuffs.map((b) => (
              <span key={b.label} style={{ color: b.color }} className="whitespace-nowrap font-semibold">
                {b.label} {b.timeLeft}s
              </span>
            ))}
          </div>
        )}

        {/* Control Groups Strip (F1/F2/F4 + 1..9 persistent groups) */}
        <div className="flex items-center gap-1 mb-1 px-2 py-0.5 rounded-[2px] bg-[#0b0f14]/88 border border-stone-800/85 text-[9.5px] font-mono-tabular">
          <Users className="w-3 h-3 text-amber-300/85 shrink-0" />
          <button
            onClick={onSelectHeroUnit}
            title={`Выбрать героя (${formatKeyCode(hud.keybinds.selectHero)})`}
            className={`px-1.5 py-0.5 rounded-[2px] border cursor-pointer transition-colors ${
              hud.controlGroups.selectedCount === 1 && hud.controlGroups.selectedLabel.toLowerCase().includes('герой')
                ? 'border-amber-400 bg-amber-500/20 text-amber-200'
                : 'border-stone-700/80 bg-[#0d131a] text-stone-300 hover:border-amber-400/60'
            }`}
          >
            {formatKeyCode(hud.keybinds.selectHero)}
          </button>
          <button
            onClick={onSelectAllUnits}
            title={`Выбрать всех персонажей и юнитов (${formatKeyCode(hud.keybinds.selectAllUnits)})`}
            className={`px-1.5 py-0.5 rounded-[2px] border cursor-pointer transition-colors ${
              hud.controlGroups.controlledUnits.length > 1 &&
              hud.controlGroups.selectedCount === hud.controlGroups.controlledUnits.length
                ? 'border-amber-400 bg-amber-500/20 text-amber-200'
                : 'border-stone-700/80 bg-[#0d131a] text-stone-300 hover:border-amber-400/60'
            }`}
          >
            {formatKeyCode(hud.keybinds.selectAllUnits)} Все ({hud.controlGroups.controlledUnits.length})
          </button>
          <button
            onClick={onSelectOtherUnits}
            title={`Выбрать всех кроме героя (${formatKeyCode(hud.keybinds.selectOtherUnits)})`}
            className="px-1.5 py-0.5 rounded-[2px] border border-stone-700/80 bg-[#0d131a] text-stone-300 hover:border-amber-400/60 cursor-pointer transition-colors"
          >
            {formatKeyCode(hud.keybinds.selectOtherUnits)} Юн. ({Math.max(0, hud.controlGroups.controlledUnits.length - 1)})
          </button>
          <div className="w-[1px] h-3.5 bg-stone-700/80 mx-0.5" />
          {[1, 2, 3, 4].map((keyNum) => {
            const g = hud.controlGroups.groups.find((item) => item.key === keyNum);
            const hasUnits = Boolean(g && g.count > 0);
            const cgLabel = formatKeyCode(hud.keybinds.controlGroups[keyNum - 1] ?? `Digit${keyNum}`);
            return (
              <button
                key={keyNum}
                onClick={() => onSelectControlGroup(keyNum)}
                onContextMenu={(e) => {
                  e.preventDefault();
                  onAssignControlGroup(keyNum);
                }}
                title={
                  hasUnits && g
                    ? `Группа ${keyNum} (${cgLabel}): ${g.label} (${g.count}) — ЛКМ: выбрать · ПКМ/Ctrl+${cgLabel}: сохранить`
                    : `Группа ${keyNum} (${cgLabel}) пуста — ПКМ или Ctrl+${cgLabel} чтобы сохранить выделение`
                }
                className={`px-1.5 py-0.5 rounded-[2px] border cursor-pointer transition-colors whitespace-nowrap ${
                  g?.active
                    ? 'border-emerald-400 bg-emerald-500/20 text-emerald-200'
                    : hasUnits
                      ? 'border-amber-500/60 bg-amber-500/10 text-amber-200 hover:border-amber-400'
                      : 'border-stone-800 bg-[#090d12] text-stone-500 hover:border-stone-600 hover:text-stone-300'
                }`}
              >
                {cgLabel}
                {hasUnits && g ? `:${g.count}` : ''}
              </button>
            );
          })}
          {hud.controlGroups.groups
            .filter((g) => g.key > 4 && g.count > 0)
            .map((g) => (
              <button
                key={g.key}
                onClick={() => onSelectControlGroup(g.key)}
                onContextMenu={(e) => {
                  e.preventDefault();
                  onAssignControlGroup(g.key);
                }}
                title={`Группа ${g.key}: ${g.label} (${g.count}) — ЛКМ: выбрать · ПКМ/Ctrl+${g.key}: сохранить`}
                className={`px-1.5 py-0.5 rounded-[2px] border cursor-pointer transition-colors whitespace-nowrap ${
                  g.active
                    ? 'border-emerald-400 bg-emerald-500/20 text-emerald-200'
                    : 'border-amber-500/60 bg-amber-500/10 text-amber-200 hover:border-amber-400'
                }`}
              >
                {g.key}:{g.count}
              </button>
            ))}
          <span className="hidden lg:inline text-stone-400 pl-1 max-w-[110px] truncate">
            {hud.controlGroups.selectedLabel}
          </span>
        </div>

        <div className="dota-console border-b-0 rounded-t-[6px] px-3 pt-2.5 pb-2 flex items-end gap-3">
          {/* LEFT: Dota 2 Portrait Frame + Circular Level/XP Badge + Stats Column */}
          <div className="flex items-stretch gap-2.5 shrink-0 pr-2.5 border-r border-stone-800/90">
            <div className="flex flex-col items-center justify-between">
              <div className="relative w-[86px] h-[86px] rounded-[2px] dota-slot-active flex items-center justify-center bg-[#090e14] overflow-hidden">
                <HeroPortrait3D
                  classId={p.classId}
                  team="radiant"
                  framing="bust"
                  alive={p.alive}
                  accentColor={pClassCfg.accentColor}
                  className="w-full h-full"
                />
                {!p.alive && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/55 font-mono-tabular text-2xl font-extrabold text-rose-300 dota-text-shadow">
                    {p.respawnTimer}
                  </div>
                )}
                <div className="absolute top-1 left-1 pointer-events-none">
                  <AttributeGem attribute={pClassCfg.attribute} className="w-4 h-4" />
                </div>
                {/* Circular Gold Level Badge with live XP arc */}
                <div className="absolute bottom-0.5 right-0.5 w-7 h-7 flex items-center justify-center pointer-events-none">
                  <svg viewBox="0 0 32 32" className="w-7 h-7 -rotate-90">
                    <circle cx="16" cy="16" r={xpRingRadius} fill="#0a0e13" stroke="#2c2a26" strokeWidth="3" />
                    <circle
                      cx="16"
                      cy="16"
                      r={xpRingRadius}
                      fill="none"
                      stroke="#f5c542"
                      strokeWidth="3"
                      strokeDasharray={xpRingCirc}
                      strokeDashoffset={xpRingOffset}
                      strokeLinecap="round"
                    />
                  </svg>
                  <span className="absolute text-[10.5px] font-mono-tabular font-extrabold text-amber-300 leading-none">
                    {p.level}
                  </span>
                </div>
              </div>
              <div className="text-[10px] font-display text-amber-200/95 max-w-[88px] truncate leading-none mt-1.5">
                {pClassCfg.name}
              </div>
            </div>

            {/* Vertical Dota 2 Attack / Armor / Speed + STR/AGI/INT Column */}
            <div className="hidden md:flex flex-col justify-between py-0.5 text-[11px] font-mono-tabular min-w-[78px]">
              <div className="flex flex-col gap-1 text-stone-200">
                <div className="flex items-center justify-between gap-2" title="Урон">
                  <Sword className="w-3 h-3 text-amber-400 shrink-0" />
                  <span className="font-bold text-stone-100">{p.damage}</span>
                </div>
                <div className="flex items-center justify-between gap-2" title="Броня">
                  <Shield className="w-3 h-3 text-stone-300 shrink-0" />
                  <span>{p.armor}</span>
                </div>
                <div className="flex items-center justify-between gap-2" title="Скорость">
                  <Footprints className="w-3 h-3 text-sky-300 shrink-0" />
                  <span className="text-sky-200">{p.moveSpeed}</span>
                </div>
              </div>
              <div className="h-[1px] bg-stone-800/90 my-1" />
              <div className="flex flex-col gap-0.5 text-[10px] font-bold leading-tight">
                <div className="flex items-center justify-between">
                  <span className="text-rose-400">СИЛ</span>
                  <span className="text-stone-100">{p.str}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-emerald-400">ЛОВ</span>
                  <span className="text-stone-100">{p.agi}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sky-400">ИНТ</span>
                  <span className="text-stone-100">{p.int}</span>
                </div>
              </div>
            </div>
          </div>

          {/* CENTER: Dota 2 Ability Row + Iconic Thick HP & Mana Bars */}
          <div className="flex flex-col gap-1.5 min-w-[260px] sm:min-w-[330px]">
            <div className="flex items-end justify-center gap-1.5">
              {p.abilities.map((ab, idx) => {
                const cdPct = ab.cooldownTotal > 0 ? Math.min(100, (ab.cooldownLeft / ab.cooldownTotal) * 100) : 0;
                const bindLabel = formatKeyCode(hud.keybinds.abilities[ab.key]);
                const isPending = p.pendingAbilityKey === ab.key;
                return (
                  <div key={ab.id} className="relative flex flex-col items-center">
                    {ab.canLevelUp ? (
                      <button
                        onClick={() => onLevelUpAbility(idx)}
                        title={`Улучшить ${ab.name} (Ctrl+${bindLabel})`}
                        className="dota-gold-btn absolute -top-6 left-1/2 -translate-x-1/2 w-full py-0.5 rounded-[2px] font-mono-tabular font-extrabold text-[11px] leading-none cursor-pointer whitespace-nowrap flex items-center justify-center gap-0.5"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    ) : p.skillPoints > 0 && ab.level < ab.maxLevel && p.level < ab.requiredHeroLevel ? (
                      <span
                        title={`Требуется ур. ${ab.requiredHeroLevel}`}
                        className="absolute -top-5 left-1/2 -translate-x-1/2 px-1.5 py-0.5 rounded-[1px] bg-black/90 border border-stone-700 text-[9px] font-mono-tabular text-stone-400 whitespace-nowrap"
                      >
                        Ур {ab.requiredHeroLevel}
                      </span>
                    ) : null}
                    <button
                      onClick={() => onCastAbility(idx)}
                      onMouseEnter={() => onHoverAbility?.(ab.key)}
                      onMouseLeave={() => onHoverAbility?.(null)}
                      title={`${bindLabel}: ${ab.name} — ${ab.description} (${ab.manaCost} MP)`}
                      className={`relative w-[52px] h-[52px] sm:w-[56px] sm:h-[56px] rounded-[2px] overflow-hidden flex items-center justify-center transition-all cursor-pointer ${
                        isPending
                          ? 'dota-slot-active ring-2 ring-amber-400'
                          : ab.canCast
                            ? 'dota-slot hover:border-amber-400'
                            : 'bg-[#090d12] border border-stone-800/90 opacity-60'
                      }`}
                    >
                      <AbilityIcon id={ab.id} color={ab.level > 0 ? ab.color : '#64748b'} className="w-8 h-8" />
                      {ab.maxCharges !== undefined ? (
                        <>
                          {(ab.charges ?? 0) === 0 && (ab.chargeCooldownLeft ?? 0) > 0 && (
                            <>
                              <div
                                className="absolute bottom-0 left-0 right-0 bg-black/78"
                                style={{
                                  height: `${Math.min(100, ((ab.chargeCooldownLeft ?? 0) / Math.max(1, ab.chargeCooldownTotal ?? 20)) * 100)}%`,
                                }}
                              />
                              <span className="relative z-10 font-mono-tabular text-sm font-extrabold text-white dota-text-shadow">
                                {(ab.chargeCooldownLeft ?? 0).toFixed((ab.chargeCooldownLeft ?? 0) < 3 ? 1 : 0)}
                              </span>
                            </>
                          )}
                          {(ab.charges ?? 0) > 0 && (ab.charges ?? 0) < ab.maxCharges && (ab.chargeCooldownLeft ?? 0) > 0 && (
                            <div className="absolute top-0 left-0 right-0 h-[3px] bg-black/70">
                              <div
                                className="h-full bg-slate-200"
                                style={{
                                  width: `${Math.max(0, Math.min(100, (1 - (ab.chargeCooldownLeft ?? 0) / Math.max(1, ab.chargeCooldownTotal ?? 20)) * 100))}%`,
                                }}
                              />
                            </div>
                          )}
                          <span
                            title={`Заряды: ${ab.charges ?? 0}/${ab.maxCharges}${(ab.chargeCooldownLeft ?? 0) > 0 ? ` · след. через ${Math.ceil(ab.chargeCooldownLeft!)}с` : ''}`}
                            className={`absolute bottom-0.5 left-1 px-1 rounded-[1px] text-[10px] font-mono-tabular font-extrabold leading-tight ${
                              (ab.charges ?? 0) > 0
                                ? 'bg-slate-900/90 text-slate-100 border border-slate-400/70'
                                : 'bg-rose-950/90 text-rose-300 border border-rose-500/70'
                            }`}
                          >
                            {ab.charges ?? 0}
                          </span>
                        </>
                      ) : ab.cooldownLeft > 0 ? (
                        <>
                          <div className="absolute bottom-0 left-0 right-0 bg-black/78" style={{ height: `${cdPct}%` }} />
                          <span className="relative z-10 font-mono-tabular text-sm font-extrabold text-white dota-text-shadow">
                            {ab.cooldownLeft.toFixed(ab.cooldownLeft < 3 ? 1 : 0)}
                          </span>
                        </>
                      ) : null}
                      <span className="absolute top-0.5 left-1 text-[9.5px] font-mono-tabular font-bold text-stone-200 bg-black/55 px-1 rounded-[1px] leading-tight">
                        {bindLabel}
                      </span>
                      <span
                        className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full"
                        style={{ background: DMG_TYPE_DOT[ab.damageType] ?? '#94a3b8' }}
                      />
                      <span className="absolute bottom-0.5 right-1 text-[9px] font-mono-tabular font-bold text-sky-300 dota-text-shadow">
                        {ab.manaCost}
                      </span>
                    </button>
                    {/* Dota 2 Square Golden Skill Pips */}
                    <div className="flex items-center gap-[3px] mt-1">
                      {Array.from({ length: ab.maxLevel }).map((_, i) => (
                        <span
                          key={i}
                          className={`w-2.5 h-[5px] rounded-[1px] border ${
                            i < ab.level
                              ? 'bg-gradient-to-b from-amber-300 to-amber-500 border-amber-200/80 shadow-[0_0_4px_rgba(245,197,66,0.55)]'
                              : 'bg-[#090c10] border-stone-700/80'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                );
              })}

              {/* Sub-ability slot (D — ONLY for Ember Spirit: Activate Fire Remnant) */}
              {(p.subAbilities ?? []).length > 0 &&
                (p.subAbilities ?? []).map((sub) => {
                  const subCdPct = sub.cooldownTotal > 0 ? Math.min(100, (sub.cooldownLeft / sub.cooldownTotal) * 100) : 0;
                  return (
                    <div key={sub.key} className="relative flex flex-col items-center">
                      <button
                        onClick={() => onCastSubAbility?.(sub.key)}
                        onMouseEnter={() => onHoverAbility?.(sub.key)}
                        onMouseLeave={() => onHoverAbility?.(null)}
                        title={`${sub.key}: ${sub.name} — ${sub.description}${sub.manaCost > 0 ? ` (${sub.manaCost} MP)` : ''}`}
                        className={`relative w-[42px] h-[52px] sm:w-[44px] sm:h-[56px] rounded-[2px] overflow-hidden flex items-center justify-center transition-all cursor-pointer ${
                          sub.canCast
                            ? 'dota-slot hover:border-amber-400'
                            : 'bg-[#090d12] border border-stone-800/90 opacity-65'
                        }`}
                      >
                        <AbilityIcon id={sub.id} color={sub.color} className="w-6 h-6" />
                        {sub.cooldownLeft > 0 && (
                          <>
                            <div className="absolute bottom-0 left-0 right-0 bg-black/78" style={{ height: `${subCdPct}%` }} />
                            <span className="relative z-10 font-mono-tabular text-xs font-extrabold text-white dota-text-shadow">
                              {sub.cooldownLeft.toFixed(sub.cooldownLeft < 3 ? 1 : 0)}
                            </span>
                          </>
                        )}
                        <span className="absolute top-0.5 left-1 text-[9px] font-mono-tabular font-bold text-stone-200 bg-black/60 px-1 rounded-[1px] leading-tight">
                          {sub.key}
                        </span>
                        {sub.charges !== undefined && (
                          <span
                            className={`absolute bottom-0.5 left-1 px-1 rounded-[1px] text-[9.5px] font-mono-tabular font-extrabold leading-tight ${
                              sub.charges > 0
                                ? 'bg-amber-950/90 text-amber-200 border border-amber-400/70'
                                : 'bg-stone-900/90 text-stone-400 border border-stone-700'
                            }`}
                          >
                            {sub.charges}
                          </span>
                        )}
                        {sub.manaCost > 0 && (
                          <span className="absolute bottom-0.5 right-1 text-[8.5px] font-mono-tabular font-bold text-sky-300 dota-text-shadow">
                            {sub.manaCost}
                          </span>
                        )}
                      </button>
                      <div className="text-[8px] font-mono-tabular mt-1 text-stone-500">
                        {sub.key}
                      </div>
                    </div>
                  );
                })}

              {/* Dota 2 Attribute Bonus (+) Button */}
              <div className="relative flex flex-col items-center ml-0.5">
                {p.canLevelAttributeBonus && (
                  <button
                    onClick={onLevelUpAttributeBonus}
                    title="Бонус характеристик (+2 СИЛ/ЛОВ/ИНТ)"
                    className="dota-gold-btn absolute -top-6 left-1/2 -translate-x-1/2 w-full py-0.5 rounded-[2px] font-mono-tabular font-extrabold text-[10px] leading-none cursor-pointer flex items-center justify-center"
                  >
                    <Plus className="w-3 h-3" />
                  </button>
                )}
                <button
                  onClick={onLevelUpAttributeBonus}
                  disabled={!p.canLevelAttributeBonus}
                  title={`Бонус атрибутов ${p.attributeBonusLevel}/10 (+2 ко всем)`}
                  className={`w-9 h-[52px] sm:h-[56px] rounded-[2px] flex flex-col items-center justify-center gap-0.5 transition-all ${
                    p.canLevelAttributeBonus
                      ? 'dota-slot-active text-amber-300 cursor-pointer hover:brightness-110'
                      : 'bg-[#090d12] border border-stone-800/90 text-stone-500 cursor-default'
                  }`}
                >
                  <Plus className="w-4 h-4" />
                  <span className="font-mono-tabular text-[9px] font-bold">{p.attributeBonusLevel}</span>
                </button>
                <div className="text-[8px] font-mono-tabular text-stone-500 mt-1">АТР</div>
              </div>
            </div>

            {/* Iconic Thick Dota 2 Health Bar (ghost damage drain, centered numbers, right regen, 250/1000 ticks) */}
            <div className="relative w-full h-[25px] bg-[#0b130d] rounded-[2px] overflow-hidden border border-black shadow-[inset_0_2px_5px_rgba(0,0,0,0.88)]">
              <div
                className="absolute inset-y-0 left-0 bg-gradient-to-b from-amber-200/80 to-rose-500/80 transition-[width] duration-300 ease-out"
                style={{ width: `${ghostHpPct}%` }}
              />
              <div
                className="relative h-full dota-hp-bar transition-[width] duration-75"
                style={{ width: `${pHpPct}%` }}
              />
              {p.shield > 0 && (
                <div
                  className="absolute top-0 left-0 h-[5px] bg-sky-300/90"
                  style={{ width: `${Math.min(100, (p.shield / Math.max(1, p.maxHp)) * 100)}%` }}
                />
              )}
              <div className="absolute inset-0 dota-hp-ticks pointer-events-none" />
              <div className="absolute left-2 inset-y-0 flex items-center text-[9.5px] font-display tracking-wider text-emerald-100/85 dota-text-shadow pointer-events-none">
                ХП
              </div>
              <div className="absolute inset-0 flex items-center justify-center text-[12px] font-mono-tabular font-extrabold text-white dota-text-shadow">
                {p.hp} / {p.maxHp}
                {p.shield > 0 ? ` (+${p.shield})` : ''}
              </div>
              <div className="absolute right-2 inset-y-0 flex items-center text-[10.5px] font-mono-tabular font-bold text-emerald-100 dota-text-shadow">
                +{p.hpRegen}
              </div>
            </div>

            {/* Iconic Thick Dota 2 Mana Bar (ghost spend drain, centered numbers, right regen) */}
            <div className="relative w-full h-[20px] bg-[#08101c] rounded-[2px] overflow-hidden border border-black shadow-[inset_0_2px_5px_rgba(0,0,0,0.88)]">
              <div
                className="absolute inset-y-0 left-0 bg-sky-200/60 transition-[width] duration-300 ease-out"
                style={{ width: `${ghostMpPct}%` }}
              />
              <div
                className="relative h-full dota-mp-bar transition-[width] duration-75"
                style={{ width: `${pMpPct}%` }}
              />
              <div className="absolute left-2 inset-y-0 flex items-center text-[9px] font-display tracking-wider text-sky-100/85 dota-text-shadow pointer-events-none">
                МП
              </div>
              <div className="absolute inset-0 flex items-center justify-center text-[11px] font-mono-tabular font-extrabold text-white dota-text-shadow">
                {p.mana} / {p.maxMana}
              </div>
              <div className="absolute right-2 inset-y-0 flex items-center text-[9.5px] font-mono-tabular font-bold text-sky-100 dota-text-shadow">
                +{p.manaRegen}
              </div>
            </div>
          </div>

          {/* RIGHT: Interactive Drag-and-Drop 3×2 Inventory Grid + KDA/CS Strip */}
          <div className="pl-2.5 border-l border-stone-800/90 flex flex-col gap-1.5">
            <div className="grid grid-cols-3 gap-1">
              {p.inventory.map((slot, idx) => {
                const item = slot ? ITEMS_BY_ID[slot.itemId] : null;
                const bindLabel = formatKeyCode(hud.keybinds.items[idx]);
                const cdLeft = slot?.cooldownLeft ?? 0;
                const cdTotal = slot?.cooldownTotal ?? 0;
                const cdPct = cdTotal > 0 ? Math.min(100, (cdLeft / cdTotal) * 100) : 0;
                const isPending = p.pendingItemSlot === idx;
                const runeMeta = slot?.storedRune ? RUNE_META[slot.storedRune] : null;
                const isDropTarget = dragOver?.target === 'inv' && dragOver.idx === idx;
                const refund = slot ? calcRefundAmount(slot, hud.matchTime) : null;

                return (
                  <button
                    key={idx}
                    draggable={Boolean(item)}
                    onDragStart={(e) => {
                      if (!item) return;
                      e.dataTransfer.effectAllowed = 'move';
                      e.dataTransfer.setData('text/plain', `inv:${idx}`);
                      setDragSrc({ from: 'inv', idx });
                    }}
                    onDragEnd={() => {
                      setDragSrc(null);
                      setDragOver(null);
                    }}
                    onDragOver={(e) => {
                      if (!dragSrc) return;
                      e.preventDefault();
                      e.dataTransfer.dropEffect = 'move';
                      setDragOver({ target: 'inv', idx });
                    }}
                    onDragLeave={() => {
                      setDragOver((cur) => (cur?.target === 'inv' && cur.idx === idx ? null : cur));
                    }}
                    onDrop={(e) => {
                      e.preventDefault();
                      const src = dragSrc;
                      setDragSrc(null);
                      setDragOver(null);
                      if (!src) return;
                      if (src.from === 'inv' && src.idx !== idx) {
                        onSwapInventory(src.idx, idx);
                      } else if (src.from === 'stash') {
                        onStashToInventory(src.idx, idx);
                      }
                    }}
                    onClick={() => item && onUseItem(idx)}
                    onContextMenu={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      if (item) {
                        setCtxMenu({ source: 'inv', idx, x: e.clientX, y: e.clientY });
                      }
                    }}
                    title={
                      item && refund
                        ? `${bindLabel}: ${item.name} — ${item.shortDesc} (ЛКМ: исп. · ПКМ: меню · Перетащить: слот · Продажа: +${refund.amount}${refund.fullRefund ? ' [100%]' : ''})`
                        : `Пустой слот (${bindLabel})`
                    }
                    className={`relative w-[46px] h-[44px] rounded-[2px] flex items-center justify-center overflow-hidden transition-all ${
                      isDropTarget
                        ? 'dota-slot-active ring-2 ring-amber-400 cursor-copy'
                        : isPending
                          ? 'dota-slot-active ring-2 ring-emerald-400 cursor-pointer'
                          : item
                            ? 'dota-slot hover:border-amber-400/85 cursor-grab active:cursor-grabbing'
                            : 'dota-slot-empty cursor-default'
                    }`}
                  >
                    {item && <ItemIcon id={item.id} color={runeMeta ? runeMeta.color : item.color} className="w-6 h-6" />}

                    {cdLeft > 0 && (
                      <>
                        <div className="absolute bottom-0 left-0 right-0 bg-black/78" style={{ height: `${cdPct}%` }} />
                        <span className="relative z-10 font-mono-tabular text-[11px] font-extrabold text-white dota-text-shadow">
                          {cdLeft.toFixed(cdLeft < 3 ? 1 : 0)}
                        </span>
                      </>
                    )}

                    <span className="absolute top-0.5 left-0.5 px-0.5 text-[8px] font-mono-tabular font-bold text-stone-300 bg-black/65 leading-none rounded-[1px]">
                      {bindLabel}
                    </span>

                    {slot && slot.charges !== undefined && (
                      <span className="absolute bottom-0.5 right-0.5 px-1 text-[9.5px] font-mono-tabular font-extrabold text-amber-200 bg-black/80 leading-tight rounded-[1px]">
                        {slot.charges}
                      </span>
                    )}

                    {slot && slot.itemId === 'power_treads' && (
                      <span
                        className="absolute bottom-0.5 right-0.5 px-1 text-[8px] font-mono-tabular font-extrabold leading-tight rounded-[1px] bg-black/85"
                        style={{
                          color:
                            (slot.treadsAttr ?? 'str') === 'str'
                              ? '#f87171'
                              : slot.treadsAttr === 'int'
                                ? '#60a5fa'
                                : '#4ade80',
                        }}
                      >
                        {(slot.treadsAttr ?? 'str') === 'str'
                          ? 'СИЛ'
                          : slot.treadsAttr === 'int'
                            ? 'ИНТ'
                            : 'ЛОВ'}
                      </span>
                    )}

                    {runeMeta && (
                      <span
                        className="absolute top-0.5 right-0.5 w-2 h-2 rounded-full border border-white/80"
                        style={{ background: runeMeta.color }}
                      />
                    )}
                  </button>
                );
              })}
            </div>
            <div className="flex items-center justify-between gap-2 text-[10px] font-mono-tabular text-stone-300 px-0.5 leading-none">
              <span className="text-stone-100 font-semibold flex items-center gap-1" title="Убийства / Смерти / Помощи">
                {p.kills}/{p.deaths}/{p.assists}
                {p.killStreak >= 3 && (
                  <span className="text-amber-300 flex items-center" title={`Серия: ${p.killStreak}`}>
                    <Flame className="w-2.5 h-2.5" />
                    {p.killStreak}
                  </span>
                )}
              </span>
              <span className="text-stone-400">ЛХ {p.cs}</span>
              <span className="text-amber-300 font-bold flex items-center gap-0.5" title="Золото">
                <Coins className="w-2.5 h-2.5" />
                {p.gold}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Right-Side Full-Height Shop Drawer */}
      {shopOpen && (
        <div className="fixed top-11 right-0 bottom-[214px] z-30 w-[390px] sm:w-[446px] max-w-[96vw] pointer-events-auto flex flex-col">
          <div className="dota-panel border-r-0 rounded-tl-[6px] rounded-bl-[6px] h-full flex flex-col overflow-hidden shadow-2xl">
            {/* Shop Header + Live Gold + Search */}
            <div className="px-3 py-2 flex items-center justify-between gap-2 border-b border-amber-500/25 bg-[#0d1218] shrink-0">
              <div className="flex items-center gap-1.5 shrink-0">
                <ShoppingBag className="w-4 h-4 text-amber-300" />
                <span className="font-display text-xs tracking-wider text-amber-300">ЛАВКА ({shopKeyLabel})</span>
                <span
                  title={
                    p.nearShop
                      ? 'Вы рядом с лавкой — покупки сразу в инвентарь'
                      : `Вдали от лавки — покупки в тайник (${formatKeyCode(hud.keybinds.courierDeliver)} курьер)`
                  }
                  className={`px-1.5 py-0.5 rounded-[2px] text-[9px] font-mono-tabular font-bold border whitespace-nowrap ${
                    p.nearShop
                      ? 'border-emerald-500/45 bg-emerald-950/50 text-emerald-300'
                      : 'border-sky-500/45 bg-sky-950/50 text-sky-300'
                  }`}
                >
                  {p.nearShop ? 'У лавки' : 'Тайник'}
                </span>
              </div>
              <div className="relative flex-1 max-w-[160px]">
                <Search className="w-3.5 h-3.5 text-stone-500 absolute left-2 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={shopSearch}
                  onChange={(e) => setShopSearch(e.target.value)}
                  placeholder="Поиск..."
                  className="w-full h-7 pl-7 pr-6 bg-[#080b0f] border border-stone-700/90 rounded-[3px] text-[11px] text-stone-100 placeholder:text-stone-500 focus:outline-none focus:border-amber-400"
                />
                {shopSearch && (
                  <button
                    onClick={() => setShopSearch('')}
                    aria-label="Очистить поиск"
                    className="absolute right-1.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-100 cursor-pointer"
                  >
                    <X className="w-3 h-3" />
                  </button>
                )}
              </div>
              <button
                onClick={() => setShopOpen(false)}
                className="text-stone-400 hover:text-stone-100 cursor-pointer shrink-0 p-0.5"
                aria-label="Закрыть лавку"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Category Tabs */}
            <div className="grid grid-cols-8 border-b border-stone-800 bg-[#0a0f14] shrink-0">
              {SHOP_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setShopCat(cat.id)}
                  className={`py-2 px-0.5 text-[9.5px] font-semibold cursor-pointer transition-colors whitespace-nowrap border-b-2 ${
                    shopCat === cat.id
                      ? 'text-amber-300 border-amber-400 bg-amber-500/12'
                      : 'text-stone-400 hover:text-stone-100 border-transparent'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Scrollable Item Grid */}
            <div className="p-2 grid grid-cols-2 gap-1.5 flex-1 overflow-y-auto bg-[#0b1016] content-start">
              {filteredItems.map((item) => {
                const eff = getEffectiveItemCost(item.id);
                const canAfford = p.gold >= eff.total;
                const isSelected = previewItem?.id === item.id;
                const isPinned = pinnedItemId === item.id;
                const ownedInv = p.inventory.some((s) => s?.itemId === item.id);
                const ownedStash = p.stash.some((s) => s?.itemId === item.id);
                const isTome = item.id === 'tome_of_knowledge';
                const isTomeOos = isTome && hud.gameMode !== 'demo' && tomeStock <= 0;
                const discounted =
                  (eff.ownedSlots.length > 0 || eff.ownedStashSlots.length > 0) && eff.total < item.cost;

                return (
                  <div
                    key={item.id}
                    role="button"
                    tabIndex={0}
                    onClick={(e) => {
                      if (e.shiftKey) {
                        pinQuickbuy(isPinned ? null : item.id);
                      } else {
                        setPreviewItemId(item.id);
                      }
                    }}
                    onDoubleClick={() => onBuyItem(item.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') onBuyItem(item.id);
                    }}
                    onContextMenu={(e) => {
                      e.preventDefault();
                      setPreviewItemId(item.id);
                      onBuyItem(item.id);
                    }}
                    title={`${item.name} (${eff.total} зол.) — ЛКМ: осмотр · Shift+ЛКМ: Quickbuy · ПКМ/2×ЛКМ: купить`}
                    className={`group relative flex items-center gap-1.5 p-1.5 rounded-[3px] border cursor-pointer transition-all ${
                      isSelected
                        ? 'border-amber-400 bg-[#1a1610] shadow-[inset_0_0_0_1px_rgba(251,191,36,0.28)]'
                        : discounted && canAfford
                          ? 'border-emerald-500/55 bg-[#0e1a16] hover:border-emerald-400'
                          : 'border-stone-800/90 bg-[#0f151d] hover:border-stone-600 hover:bg-[#141c26]'
                    } ${(!canAfford && !ownedInv) || isTomeOos ? 'opacity-60' : ''}`}
                  >
                    <div className="relative w-8 h-8 rounded-[2px] bg-black/55 border border-stone-700/70 flex items-center justify-center shrink-0">
                      <ItemIcon id={item.id} color={item.color} className="w-5 h-5" />
                      {isTome && hud.gameMode !== 'demo' ? (
                        <span className={`absolute -bottom-0.5 -right-0.5 px-0.5 text-[7.5px] font-mono-tabular font-bold bg-black/90 rounded-[1px] leading-tight ${tomeStock > 0 ? 'text-purple-300' : 'text-stone-400'}`}>
                          {tomeStock > 0 ? `${tomeStock}` : '0'}
                        </span>
                      ) : item.charges !== undefined && (
                        <span className="absolute -bottom-0.5 -right-0.5 px-0.5 text-[7.5px] font-mono-tabular font-bold bg-black/90 text-stone-200 rounded-[1px] leading-tight">
                          {item.charges}×
                        </span>
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-[10.5px] font-semibold text-stone-100 truncate leading-tight">
                        {item.name}
                      </div>
                      <div className="flex items-center gap-1 mt-0.5">
                        <span
                          className={`text-[9.5px] font-mono-tabular font-bold leading-none ${
                            isTomeOos ? 'text-purple-300/80' : eff.total === 0 ? 'text-emerald-300' : canAfford ? 'text-amber-300' : 'text-stone-400'
                          }`}
                        >
                          {isTomeOos ? `КД ${formatClock(tomeRestockIn)}` : eff.total === 0 ? 'Готово' : `${eff.total}`}
                        </span>
                        {discounted && (
                          <span className="text-[8.5px] font-mono-tabular text-stone-500 line-through leading-none">
                            {item.cost}
                          </span>
                        )}
                        {ownedInv && (
                          <span className="px-1 py-[1px] rounded-[2px] text-[7.5px] font-bold bg-emerald-950 text-emerald-300 border border-emerald-500/40 leading-none">
                            Есть
                          </span>
                        )}
                        {!ownedInv && ownedStash && (
                          <span className="px-1 py-[1px] rounded-[2px] text-[7.5px] font-bold bg-sky-950 text-sky-300 border border-sky-500/40 leading-none">
                            Тайн.
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="flex flex-col gap-0.5 shrink-0">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          pinQuickbuy(isPinned ? null : item.id);
                        }}
                        title={isPinned ? 'Убрать из Quickbuy' : 'Закрепить в Quickbuy'}
                        className={`p-0.5 rounded-[2px] border cursor-pointer transition-colors ${
                          isPinned
                            ? 'border-sky-400 bg-sky-500/25 text-sky-200'
                            : 'border-stone-700/80 bg-black/40 text-stone-500 hover:text-sky-300 hover:border-sky-500/60'
                        }`}
                      >
                        <Pin className="w-2.5 h-2.5" />
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setPreviewItemId(item.id);
                          onBuyItem(item.id);
                        }}
                        disabled={!canAfford}
                        title="Купить в 1 клик"
                        className={`px-1 py-[1px] rounded-[2px] text-[9px] font-bold font-mono-tabular leading-none ${
                          canAfford
                            ? 'bg-amber-500/25 hover:bg-amber-500/45 text-amber-200 border border-amber-400/50 cursor-pointer'
                            : 'bg-stone-900/60 text-stone-600 border border-stone-800 cursor-not-allowed'
                        }`}
                      >
                        +
                      </button>
                    </div>
                  </div>
                );
              })}
              {filteredItems.length === 0 && (
                <div className="col-span-2 py-8 text-center text-xs text-stone-500">Ничего не найдено</div>
              )}
            </div>

            {/* Selected Item Inspector / Recipe / Pin Quickbuy */}
            {previewItem && (
              <div className="p-2.5 border-t border-stone-800 bg-[#10161d] flex flex-col gap-2 shrink-0">
                <div className="flex items-start gap-2">
                  <div className="w-10 h-10 rounded-[3px] dota-slot flex items-center justify-center shrink-0">
                    <ItemIcon id={previewItem.id} color={previewItem.color} className="w-6 h-6" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-stone-100 truncate">{previewItem.name}</span>
                      <span className="flex items-center gap-1 text-[11px] font-mono-tabular font-bold text-amber-400 shrink-0">
                        <Coins className="w-3 h-3" />
                        {previewEff.total}
                        {previewDiscounted && (
                          <span className="text-[9.5px] text-stone-500 line-through">{previewItem.cost}</span>
                        )}
                      </span>
                    </div>
                    <div className="text-[10px] text-stone-300/90 leading-snug mt-0.5 line-clamp-2">
                      {previewItem.shortDesc}
                    </div>
                  </div>
                </div>

                {previewItem.components && previewItem.components.length > 0 && (
                  <div className="flex items-center gap-1 flex-wrap pt-1 border-t border-stone-800/80">
                    {previewItem.components.map((cid, i) => {
                      const comp = ITEMS_BY_ID[cid];
                      if (!comp) return null;
                      const owned =
                        p.inventory.some((s) => s?.itemId === cid) || p.stash.some((s) => s?.itemId === cid);
                      return (
                        <button
                          key={`${cid}-${i}`}
                          onClick={() => setPreviewItemId(cid)}
                          onDoubleClick={() => onBuyItem(cid)}
                          title={`${comp.name} (${comp.cost}) — 2×ЛКМ: купить`}
                          className={`flex items-center gap-1 px-1.5 py-0.5 rounded-[2px] border cursor-pointer hover:border-amber-400 ${
                            owned
                              ? 'border-emerald-400/70 bg-emerald-950/50 text-emerald-200'
                              : 'border-stone-700 bg-black/55 text-stone-300'
                          }`}
                        >
                          <ItemIcon id={comp.id} color={comp.color} className="w-3.5 h-3.5" />
                          <span className="text-[9px] max-w-[74px] truncate">{comp.name}</span>
                          {owned ? (
                            <Check className="w-2.5 h-2.5 text-emerald-300 shrink-0" />
                          ) : (
                            <span className="text-[8.5px] font-mono-tabular text-amber-300">{comp.cost}</span>
                          )}
                        </button>
                      );
                    })}
                    {previewItem.recipeCost && previewItem.recipeCost > 0 && (
                      <span className="text-[9px] font-mono-tabular text-amber-300/85 ml-auto">
                        +свиток {previewItem.recipeCost}
                      </span>
                    )}
                  </div>
                )}

                {previewBuildsInto.length > 0 && (
                  <div className="flex items-center gap-1 pt-1 border-t border-stone-800/70 flex-wrap">
                    <span className="text-[9px] text-stone-400 shrink-0">В:</span>
                    {previewBuildsInto.map((uid) => {
                      const upg = ITEMS_BY_ID[uid];
                      if (!upg) return null;
                      return (
                        <button
                          key={uid}
                          onClick={() => setPreviewItemId(uid)}
                          className="flex items-center gap-1 px-1.5 py-0.5 rounded-[2px] border border-amber-600/45 bg-[#15120c] hover:border-amber-300 cursor-pointer"
                        >
                          <ItemIcon id={upg.id} color={upg.color} className="w-3 h-3" />
                          <span className="text-[9px] text-amber-100/90 max-w-[80px] truncate">{upg.name}</span>
                        </button>
                      );
                    })}
                  </div>
                )}

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => onBuyItem(previewItem.id)}
                    disabled={!previewCanBuy}
                    className={`flex-1 py-1.5 rounded-[3px] font-display text-[11px] tracking-wider transition-all ${
                      previewCanBuy
                        ? 'dota-gold-btn cursor-pointer'
                        : 'bg-stone-900 border border-stone-800 text-stone-500 cursor-not-allowed'
                    }`}
                  >
                    {isPreviewTomeOos
                      ? `НЕТ В НАЛИЧИИ · ${formatClock(tomeRestockIn)}`
                      : previewEff.total === 0
                        ? 'СОБРАТЬ БЕСПЛАТНО'
                        : p.nearShop
                          ? `КУПИТЬ · ${previewEff.total} ЗОЛ.`
                          : `В ТАЙНИК · ${previewEff.total} ЗОЛ.`}
                  </button>
                  <button
                    type="button"
                    onClick={() => pinQuickbuy(pinnedItemId === previewItem.id ? null : previewItem.id)}
                    title={pinnedItemId === previewItem.id ? 'Убрать из Quickbuy' : 'Закрепить в Quickbuy'}
                    className={`px-2.5 py-1.5 rounded-[3px] border text-[10.5px] font-semibold flex items-center gap-1 cursor-pointer shrink-0 ${
                      pinnedItemId === previewItem.id
                        ? 'border-sky-400 bg-sky-500/20 text-sky-200'
                        : 'dota-slot text-stone-200 hover:border-sky-400/70'
                    }`}
                  >
                    {pinnedItemId === previewItem.id ? <PinOff className="w-3.5 h-3.5" /> : <Pin className="w-3.5 h-3.5" />}
                    <span>QB</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Bottom-Right Gold, Stash, Courier, Quickbuy & Shop Dock */}
      <div className="absolute bottom-0 right-0 flex flex-col items-end pointer-events-auto">
        <div className="dota-console border-r-0 border-b-0 rounded-tl-[5px] px-2.5 pt-2 pb-2 flex flex-col gap-1.5 w-[252px]">
          {/* Stash 6-slot drop zone */}
          <div
            onDragOver={(e) => {
              if (dragSrc?.from !== 'inv') return;
              e.preventDefault();
              setDragOver({ target: 'stash-zone' });
            }}
            onDragLeave={() => {
              setDragOver((cur) => (cur?.target === 'stash-zone' ? null : cur));
            }}
            onDrop={(e) => {
              e.preventDefault();
              const src = dragSrc;
              setDragSrc(null);
              setDragOver(null);
              if (src?.from === 'inv') onInventoryToStash(src.idx);
            }}
            className={`rounded-[2px] transition-colors ${
              dragOver?.target === 'stash-zone' ? 'ring-1 ring-sky-400 bg-sky-500/10' : ''
            }`}
          >
            {(p.stash.some(Boolean) || hud.courier.carryingCount > 0 || dragSrc?.from === 'inv') && (
              <div className="flex flex-col gap-1">
                <div className="flex items-center justify-between text-[8.5px] font-display tracking-wider text-stone-400 px-0.5">
                  <span>ТАЙНИК</span>
                  <span className="font-mono-tabular text-sky-300/90">
                    {dragSrc?.from === 'inv' ? 'Бросьте сюда' : 'ПКМ — меню'}
                  </span>
                </div>
                <div className="grid grid-cols-6 gap-1">
                  {p.stash.map((slot, idx) => {
                    const item = slot ? ITEMS_BY_ID[slot.itemId] : null;
                    return (
                      <button
                        key={idx}
                        draggable={Boolean(item)}
                        onDragStart={(e) => {
                          if (!item) return;
                          e.dataTransfer.effectAllowed = 'move';
                          e.dataTransfer.setData('text/plain', `stash:${idx}`);
                          setDragSrc({ from: 'stash', idx });
                        }}
                        onDragEnd={() => {
                          setDragSrc(null);
                          setDragOver(null);
                        }}
                        onContextMenu={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          if (item) {
                            setCtxMenu({ source: 'stash', idx, x: e.clientX, y: e.clientY });
                          }
                        }}
                        title={
                          item
                            ? `${item.name} (в тайнике) — ПКМ: меню · ${formatKeyCode(hud.keybinds.courierDeliver)}: курьер`
                            : 'Пустой слот тайника'
                        }
                        className={`relative h-[28px] rounded-[2px] flex items-center justify-center ${
                          item
                            ? 'dota-slot border-sky-500/45 cursor-grab hover:border-amber-400'
                            : 'dota-slot-empty cursor-default'
                        }`}
                      >
                        {item && <ItemIcon id={item.id} color={item.color} className="w-4 h-4" />}
                        {slot && slot.charges !== undefined && (
                          <span className="absolute bottom-0 right-0.5 text-[7px] font-mono-tabular font-bold text-amber-200 leading-none">
                            {slot.charges}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Personal Courier Bar */}
          <div className="rounded-[2px] border border-stone-800 bg-[#0b1016] px-1.5 py-1 flex flex-col gap-1">
            <div className="flex items-center justify-between gap-1 text-[9px] font-mono-tabular">
              <span className="flex items-center gap-1 font-display tracking-wider text-amber-200/90">
                <Package className="w-3 h-3 text-amber-400 shrink-0" />
                КУРЬЕР
              </span>
              {!hud.courier.alive ? (
                <span className="text-rose-400 font-bold">УБИТ · {hud.courier.respawnTimer}с</span>
              ) : hud.courier.state === 'delivering' ? (
                <span className="text-emerald-300 font-bold">НЕСЁТ ({hud.courier.carryingCount})</span>
              ) : hud.courier.state === 'returning' ? (
                <span className="text-sky-300 font-bold">ДОМОЙ</span>
              ) : (
                <span className="text-stone-400">
                  {hud.courier.hp}/{hud.courier.maxHp}
                </span>
              )}
            </div>
            {hud.courier.alive && (
              <div className="w-full h-[3px] bg-black rounded-full overflow-hidden">
                <div
                  className="h-full bg-emerald-400 transition-[width] duration-150"
                  style={{ width: `${Math.max(0, Math.min(100, (hud.courier.hp / Math.max(1, hud.courier.maxHp)) * 100))}%` }}
                />
              </div>
            )}
            <div className="grid grid-cols-3 gap-1">
              <button
                onClick={onCourierDeliver}
                disabled={!hud.courier.alive}
                title={`Доставить предметы из тайника (${formatKeyCode(hud.keybinds.courierDeliver)})`}
                className={`py-0.5 px-1 rounded-[2px] border text-[9px] font-mono-tabular font-bold flex items-center justify-center gap-0.5 whitespace-nowrap ${
                  hud.courier.alive
                    ? 'border-emerald-600/60 bg-emerald-950/45 text-emerald-200 hover:border-emerald-400 cursor-pointer'
                    : 'border-stone-800 bg-stone-900/50 text-stone-600 cursor-not-allowed'
                }`}
              >
                <Package className="w-2.5 h-2.5 shrink-0" />
                {formatKeyCode(hud.keybinds.courierDeliver)}
              </button>
              <button
                onClick={onCourierReturn}
                disabled={!hud.courier.alive}
                title="Вернуть курьера на базу"
                className={`py-0.5 px-1 rounded-[2px] border text-[9px] font-mono-tabular font-bold flex items-center justify-center gap-0.5 whitespace-nowrap ${
                  hud.courier.alive
                    ? 'border-stone-700 bg-[#10161e] text-stone-200 hover:border-amber-400/70 cursor-pointer'
                    : 'border-stone-800 bg-stone-900/50 text-stone-600 cursor-not-allowed'
                }`}
              >
                <Home className="w-2.5 h-2.5 shrink-0" />
                База
              </button>
              <button
                onClick={onCourierBurst}
                disabled={!hud.courier.alive || hud.courier.burstCooldown > 0}
                title="Ускорение курьера (40с КД)"
                className={`py-0.5 px-1 rounded-[2px] border text-[9px] font-mono-tabular font-bold flex items-center justify-center gap-0.5 whitespace-nowrap ${
                  hud.courier.alive && hud.courier.burstCooldown <= 0
                    ? 'border-amber-500/60 bg-amber-950/40 text-amber-200 hover:border-amber-300 cursor-pointer'
                    : 'border-stone-800 bg-stone-900/50 text-stone-500 cursor-not-allowed'
                }`}
              >
                <Zap className="w-2.5 h-2.5 shrink-0" />
                {hud.courier.burstActive > 0
                  ? `${Math.ceil(hud.courier.burstActive)}с`
                  : hud.courier.burstCooldown > 0
                    ? `${Math.ceil(hud.courier.burstCooldown)}`
                    : 'Рывок'}
              </button>
            </div>
          </div>

          {/* Pinned Quickbuy Target & Components */}
          {pinnedItem && pinnedEff && (
            <div className="rounded-[2px] border border-sky-500/40 bg-[#0a1219] px-1.5 py-1 flex flex-col gap-1">
              <div className="flex items-center justify-between gap-1">
                <button
                  onClick={() => onBuyItem(pinnedItem.id)}
                  disabled={p.gold < pinnedEff.total}
                  title={`Купить ${pinnedItem.name} (${pinnedEff.total} зол.)`}
                  className={`flex items-center gap-1 min-w-0 text-[9.5px] font-semibold cursor-pointer ${
                    p.gold >= pinnedEff.total ? 'text-emerald-300' : 'text-sky-200'
                  }`}
                >
                  <ItemIcon id={pinnedItem.id} color={pinnedItem.color} className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">{pinnedItem.name}</span>
                  <span className="font-mono-tabular text-[9px] text-amber-300 shrink-0">{pinnedEff.total}</span>
                </button>
                <button
                  onClick={() => pinQuickbuy(null)}
                  title="Открепить"
                  className="text-stone-500 hover:text-stone-200 cursor-pointer shrink-0"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
              {pinnedMissingParts.length > 0 && (
                <div className="flex items-center gap-1 flex-wrap">
                  {pinnedMissingParts.map((cid, i) => {
                    const comp = ITEMS_BY_ID[cid];
                    if (!comp) return null;
                    const afford = p.gold >= comp.cost;
                    return (
                      <button
                        key={`${cid}-${i}`}
                        onClick={() => onBuyItem(cid)}
                        disabled={!afford}
                        title={`Купить ${comp.name} (${comp.cost} зол.)`}
                        className={`relative w-8 h-7 rounded-[2px] flex items-center justify-center border transition-all ${
                          afford
                            ? 'border-amber-400/80 bg-[#1c170b] hover:bg-amber-500/20 cursor-pointer'
                            : 'border-stone-800 bg-black/50 opacity-50 cursor-not-allowed'
                        }`}
                      >
                        <ItemIcon id={comp.id} color={comp.color} className="w-4 h-4" />
                        <span className="absolute bottom-0 right-0.5 text-[7px] font-mono-tabular font-bold text-amber-300 leading-none">
                          {comp.cost}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* Gold Readout + Consumable Quickbuy Row */}
          <div className="dota-gold-panel rounded-[2px] px-2.5 py-1 flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 min-w-0">
              <Coins className="w-4 h-4 text-amber-400 shrink-0" />
              <div className="font-mono-tabular text-base font-extrabold text-amber-300 leading-none">
                {p.gold}
              </div>
            </div>
            <div className="text-right font-mono-tabular leading-tight shrink-0">
              <div className="text-[9px] text-amber-200/80">{playerGpm} зол/мин</div>
              <div className="text-[8.5px] text-stone-400">
                Выкуп: {p.buybackCost}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-1">
            {QUICKBUY_CONSUMABLES.map((qid) => {
              const it = ITEMS_BY_ID[qid];
              if (!it) return null;
              const canAfford = p.gold >= it.cost;
              return (
                <button
                  key={qid}
                  onClick={() => onBuyItem(qid)}
                  disabled={!canAfford}
                  title={`${it.name} (${it.cost}) — ${it.shortDesc}`}
                  className={`relative h-8 rounded-[2px] flex items-center justify-center transition-all ${
                    canAfford ? 'dota-shop-tile cursor-pointer' : 'dota-slot-empty opacity-45 cursor-not-allowed'
                  }`}
                >
                  <ItemIcon id={it.id} color={it.color} className="w-4 h-4" />
                  <span className="absolute bottom-0 right-0.5 text-[7px] font-mono-tabular font-bold text-amber-300 leading-none">
                    {it.cost}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Shop Toggle Button */}
          <button
            onClick={() => setShopOpen((v) => !v)}
            className="dota-gold-btn flex items-center justify-center gap-2 px-3 py-1.5 rounded-[2px] text-[11px] font-display tracking-wider cursor-pointer transition-transform active:scale-[0.98] whitespace-nowrap w-full"
          >
            <ShoppingBag className="w-3.5 h-3.5 shrink-0" />
            <span>{shopOpen ? `ЗАКРЫТЬ (${shopKeyLabel})` : `ЛАВКА (${shopKeyLabel})`}</span>
          </button>
        </div>
      </div>

      {/* Right-click Context Menu for Inventory & Stash Slots */}
      {ctxMenu && (() => {
        const slot = ctxMenu.source === 'inv' ? p.inventory[ctxMenu.idx] : p.stash[ctxMenu.idx];
        const def = slot ? ITEMS_BY_ID[slot.itemId] : null;
        if (!slot || !def) return null;
        const refund = calcRefundAmount(slot, hud.matchTime);
        const freeInvSlot = p.inventory.findIndex((s) => s === null);
        const canSellNow = ctxMenu.source === 'stash' || canSellDirectly;
        const menuLeft = Math.min(window.innerWidth - 196, Math.max(8, ctxMenu.x - 90));
        const menuTop = Math.min(window.innerHeight - 150, Math.max(8, ctxMenu.y - 125));
        return (
          <div
            onPointerDown={(e) => e.stopPropagation()}
            style={{ left: menuLeft, top: menuTop }}
            className="fixed z-50 w-44 dota-panel rounded-[3px] overflow-hidden shadow-2xl border border-amber-500/50 pointer-events-auto text-[11px]"
          >
            <div className="px-2.5 py-1.5 bg-[#0d1218] border-b border-stone-800 flex items-center gap-1.5">
              <ItemIcon id={def.id} color={def.color} className="w-4 h-4 shrink-0" />
              <span className="font-semibold text-stone-100 truncate">{def.name}</span>
            </div>
            <div className="p-1 flex flex-col gap-0.5 bg-[#0b1016]">
              {ctxMenu.source === 'inv' && def.active && (
                <button
                  onClick={() => {
                    onUseItem(ctxMenu.idx);
                    setCtxMenu(null);
                  }}
                  className="px-2 py-1 rounded-[2px] text-left text-emerald-200 hover:bg-emerald-500/15 cursor-pointer"
                >
                  Использовать ({formatKeyCode(hud.keybinds.items[ctxMenu.idx])})
                </button>
              )}
              {ctxMenu.source === 'inv' && (
                <button
                  disabled={!canSellDirectly}
                  onClick={() => {
                    onInventoryToStash(ctxMenu.idx);
                    setCtxMenu(null);
                  }}
                  className={`px-2 py-1 rounded-[2px] text-left ${
                    canSellDirectly
                      ? 'text-sky-200 hover:bg-sky-500/15 cursor-pointer'
                      : 'text-stone-500 cursor-not-allowed'
                  }`}
                >
                  В тайник {canSellDirectly ? '' : '(у лавки)'}
                </button>
              )}
              {ctxMenu.source === 'stash' && (
                <button
                  disabled={!canSellDirectly || freeInvSlot === -1}
                  onClick={() => {
                    onStashToInventory(ctxMenu.idx, freeInvSlot);
                    setCtxMenu(null);
                  }}
                  className={`px-2 py-1 rounded-[2px] text-left ${
                    canSellDirectly && freeInvSlot !== -1
                      ? 'text-sky-200 hover:bg-sky-500/15 cursor-pointer'
                      : 'text-stone-500 cursor-not-allowed'
                  }`}
                >
                  В инвентарь {canSellDirectly ? '' : '(у лавки)'}
                </button>
              )}
              <button
                onClick={() => {
                  pinQuickbuy(def.id);
                  setCtxMenu(null);
                }}
                className="px-2 py-1 rounded-[2px] text-left text-stone-200 hover:bg-stone-700/40 cursor-pointer"
              >
                Закрепить в Quickbuy
              </button>
              <button
                disabled={!canSellNow}
                onClick={() => {
                  if (ctxMenu.source === 'inv') onSellItem(ctxMenu.idx);
                  else onSellStashSlot(ctxMenu.idx);
                  setCtxMenu(null);
                }}
                className={`px-2 py-1 rounded-[2px] text-left font-semibold ${
                  canSellNow
                    ? 'text-amber-300 hover:bg-amber-500/15 cursor-pointer'
                    : 'text-stone-500 cursor-not-allowed'
                }`}
              >
                {canSellNow
                  ? `Продать +${refund.amount}${refund.fullRefund ? ' (100%)' : ''}`
                  : 'Продажа только у лавки'}
              </button>
            </div>
          </div>
        );
      })()}
    </div>
  );
};
