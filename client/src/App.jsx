import { useEffect, useRef, useState } from 'react';
import { DECOR_PRICE, addXp, arrivalGap, canBuy, newAtLevel, orderWithSpecial, payFor, specialFor, unlockedGuests, xpToNext } from './game/rules';
import { kit, net } from './net';
import { onLocale, t } from './i18n';
import { BookPanel, ChefPanel, DecorPanel, GuestBanner, GuestsPanel, LevelUp, SpecialPanel, WelcomeBack } from './panels';

/** Table spots on the 390×844 stage (from the board's main screen). */
const SPOTS = [
  { x: 92, y: 520, set: 'cozy' },
  { x: 262, y: 508, set: 'retro' },
  { x: 100, y: 672, set: 'garden' },
  { x: 288, y: 668, set: 'cozy' },
];

/** Where bought decor goes in the room. */
const DECOR_AT = {
  lamp: { left: 280, top: 92, size: 64 },
  herbbox: { left: 296, top: 196, size: 64 },
  lights: { left: 150, top: 120, size: 70 },
  breadshelf: { left: 300, top: 236, size: 74 },
  record: { left: 150, top: 760, size: 58 },
  cakestand: { left: 250, top: 330, size: 48 },
};

const WAIT_LIMIT_S = 40;
const SYNC_EVERY_MS = 15000;
/** A short absence is collected without the welcome-back card. */
const WELCOME_AFTER_MIN = 5;

const fmt = (n) => n.toLocaleString('en-US');
/** The local calendar date (YYYY-MM-DD) that picks today's special. */
const today = () => new Date().toLocaleDateString('en-CA');
const now = () => performance.now() / 1000;

/** Fits the 390×844 stage to any screen, centred, never stretched. */
const useStageScale = () => {
  const [s, setS] = useState(1);
  useEffect(() => {
    const fit = () => setS(Math.min(window.innerWidth / 390, window.innerHeight / 844));
    fit();
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, []);
  return s;
};

/**
 * Chef's Diner — the diner keeps running while you're away; short visits serve guests, collect
 * coins, decorate and unlock more guests and dishes.
 *
 * - Coins are the server's: earnings while away come from `collect`, active play is reported to
 *   `serve` every 15 s (bounded there), purchases go through `save` (coins can only go down).
 * - Art: the Board · Chef's Diner components (Claude Design), rendered as they were drawn.
 */
export const App = () => {
  const scale = useStageScale();
  // Re-render in the app's language when the Recipely launch message sets it.
  const [, setLang] = useState(null);
  useEffect(() => onLocale(setLang), []);
  const [phase, setPhase] = useState('loading');
  const [save, setSave] = useState(null);
  const [isGuest, setIsGuest] = useState(true);
  const [outfit, setOutfit] = useState(undefined);
  const [away, setAway] = useState(null);
  const [tables, setTables] = useState([null, null, null, null]);
  const [arriving, setArriving] = useState(null);
  const [chefPose, setChefPose] = useState('cooking');
  const [panel, setPanel] = useState(null);
  const [levelUp, setLevelUp] = useState(null);
  const [bannerOpen, setBannerOpen] = useState(true);
  const version = useRef(1);
  const pending = useRef({ coins: 0, since: now() });
  const nextArrival = useRef(now() + 1.5);
  const saveRef = useRef(null);
  saveRef.current = save;

  // Start: open the session with the game server (Recipely token or guest).
  useEffect(() => {
    kit.ready();
    void net.start().then((r) => {
      if (r === null) return setPhase('offline');
      setSave({ xp: 0, ...r.save });
      version.current = r.version ?? 1;
      setIsGuest(r.isGuest);
      const look = r.profile?.look;
      if (look) setOutfit({ aura: look.aura, hat: look.hat, top: look.top, apron: look.apron, acc: look.accessory ?? 'none' });
      if (r.away?.earned > 0 && r.away.minutes >= WELCOME_AFTER_MIN) setAway(r.away);
      setPhase('ready');
      if (r.away?.earned > 0 && r.away.minutes < WELCOME_AFTER_MIN) void collectQuietly();
    });
  }, []);

  const persist = async (next) => {
    const r = await net.save(next, version.current);
    if (r.status === 200) {
      version.current = r.json.version;
      setSave((s) => ({ ...s, ...r.json.save }));
    } else if (r.status === 409) {
      version.current = r.json.version;
      setSave((s) => ({ ...s, ...r.json.save }));
    }
  };

  // Report active-play coins to the server now and then (and when the page hides).
  const flush = async () => {
    const p = pending.current;
    if (p.coins <= 0) return;
    const seconds = Math.max(1, Math.round(now() - p.since));
    const claimed = p.coins;
    pending.current = { coins: 0, since: now() };
    const r = await net.serve(claimed, seconds);
    if (r.status === 200) {
      version.current = r.json.version;
      setSave((s) => (s ? { ...s, coins: r.json.coins } : s));
    }
  };
  useEffect(() => {
    if (phase !== 'ready') return undefined;
    const id = setInterval(() => void flush(), SYNC_EVERY_MS);
    const hide = () => document.hidden && void flush();
    document.addEventListener('visibilitychange', hide);
    return () => {
      clearInterval(id);
      document.removeEventListener('visibilitychange', hide);
    };
  }, [phase]);

  // The diner's clock: guests walk in, sit, wait; patient ones eventually leave.
  useEffect(() => {
    if (phase !== 'ready') return undefined;
    const id = setInterval(() => {
      const s = saveRef.current;
      if (s === null || panel !== null || away !== null || levelUp !== null) return;
      const t = now();
      setTables((ts) => ts.map((x) => (x && x.pose === 'wait' && t - x.since > WAIT_LIMIT_S ? null : x)));
      if (t >= nextArrival.current && arriving === null) {
        const free = tables.map((x, i) => (x === null ? i : -1)).filter((i) => i >= 0);
        if (free.length > 0) {
          const pool = unlockedGuests(s.level).filter((g) => !tables.some((x) => x?.guest === g));
          const guest = pool[Math.floor(Math.random() * pool.length)];
          if (guest) {
            const seat = free[Math.floor(Math.random() * free.length)];
            setArriving(guest);
            setTimeout(() => {
              setArriving(null);
              const fav = window.DINER_GUESTS.find((g) => g.id === guest)?.fav;
              const special = specialFor(today(), s.level);
              setTables((ts) => ts.map((x, i) => (i === seat && x === null ? { guest, pose: 'wait', order: orderWithSpecial(guest, fav, s.level, special), vip: guest === 'brioche' || Math.random() < 0.08, since: now() } : x)));
            }, 1400);
          }
        }
        nextArrival.current = t + arrivalGap(s.level);
      }
    }, 250);
    return () => clearInterval(id);
  }, [phase, panel, away, levelUp, arriving, tables]);

  const gainXp = (gained) => {
    const s = saveRef.current;
    const r = addXp(s.level, s.xp ?? 0, gained);
    setSave({ ...s, level: r.level, xp: r.xp });
    if (r.levelUps > 0) {
      setLevelUp({ level: r.level, ...newAtLevel(r.level) });
      kit.haptic('success');
      void flush().then(() => persist({ ...saveRef.current, level: r.level, xp: r.xp }));
    }
  };

  const tapTable = (i) => {
    const x = tables[i];
    if (x === null) return;
    if (x.pose === 'wait') {
      setChefPose('serving');
      kit.haptic('light');
      setTables((ts) => ts.map((y, j) => (j === i ? { ...y, pose: 'happy', dish: y.order, waited: now() - y.since } : y)));
      setTimeout(() => setChefPose('cooking'), 700);
      const special = specialFor(today(), saveRef.current.level);
      setTimeout(() => setTables((ts) => ts.map((y, j) => (j === i && y?.pose === 'happy' ? { coins: payFor(y.order, y.waited, y.vip, special), left: now() } : y))), 1500);
      gainXp(x.vip ? 20 : 10);
    } else if (x.coins) {
      pending.current.coins += x.coins;
      setSave((s) => ({ ...s, coins: s.coins + x.coins }));
      setTables((ts) => ts.map((y, j) => (j === i ? null : y)));
      setChefPose('cheering');
      setTimeout(() => setChefPose('cooking'), 900);
    }
  };

  const collectQuietly = async () => {
    const r = await net.collect();
    if (r.status === 200) {
      version.current = r.json.version;
      setSave((s) => (s ? { ...s, coins: r.json.coins } : s));
    }
    return r.status === 200;
  };

  const collectAway = async () => {
    if (await collectQuietly()) kit.haptic('success');
    setAway(null);
  };

  const buy = async (item) => {
    const s = saveRef.current;
    if (!canBuy(s.coins, s.decor, item)) return;
    await flush();
    const next = { ...saveRef.current, coins: saveRef.current.coins - DECOR_PRICE[item], decor: [...saveRef.current.decor, item] };
    setSave(next);
    kit.haptic('success');
    await persist(next);
  };

  const { DinerScene, DinerTopBar, DinerActionBar, DinerDecor } = window;
  const spots = SPOTS.map((p, i) => {
    const x = tables[i];
    if (x === null) return p;
    if (x.coins) return { ...p, coins: x.coins };
    return { ...p, guest: x.guest, pose: x.pose, vip: x.vip, dish: x.dish };
  });

  return (
    <div className="viewport">
      <div className="stage" style={{ transform: `scale(${scale})` }}>
        {phase === 'ready' && save ? (
          <DinerScene chefPose={chefPose} spots={spots} arriving={arriving} hud={false} outfit={outfit}>
            {save.decor.map((d) => DECOR_AT[d] && (
              <div key={d} className="decor" style={{ left: DECOR_AT[d].left, top: DECOR_AT[d].top }}><DinerDecor id={d} size={DECOR_AT[d].size} /></div>
            ))}
            {/* The waiting guest's order, shown as a bubble above their table. */}
            {tables.map((x, i) => x && x.pose === 'wait' && (
              <div key={`b${i}`} className="order dn-float" style={{ left: SPOTS[i].x - 26, top: SPOTS[i].y - 150 }}><window.DinerDish id={x.order} size={40} /></div>
            ))}
            {SPOTS.map((p, i) => (
              <button key={`t${i}`} className="tap" aria-label={tables[i]?.coins ? t('tapCollect') : tables[i] ? t('tapServe') : t('tapEmpty')} style={{ left: p.x - 64, top: p.y - 150, width: 128, height: 190 }} onClick={() => tapTable(i)} />
            ))}
            <DinerTopBar level={save.level} coins={fmt(save.coins)} xp={(save.xp ?? 0) / xpToNext(save.level)} />
            <DinerActionBar active={panel ?? undefined} badge={null} />
            <div className="actions">
              {['book', 'decor', 'special', 'guests', 'chef'].map((a) => (
                <button key={a} aria-label={a} onClick={() => setPanel(a)} />
              ))}
            </div>
            {isGuest && bannerOpen && <GuestBanner onClose={() => setBannerOpen(false)} />}
            {away && <WelcomeBack away={away} onCollect={collectAway} />}
            {levelUp && <LevelUp info={levelUp} onClose={() => setLevelUp(null)} />}
            {panel === 'decor' && <DecorPanel save={save} onBuy={buy} onClose={() => setPanel(null)} />}
            {panel === 'book' && <BookPanel level={save.level} onClose={() => setPanel(null)} />}
            {panel === 'guests' && <GuestsPanel level={save.level} onClose={() => setPanel(null)} />}
            {panel === 'special' && <SpecialPanel dish={specialFor(today(), save.level)} onClose={() => setPanel(null)} />}
            {panel === 'chef' && <ChefPanel outfit={outfit} isGuest={isGuest} onClose={() => setPanel(null)} />}
          </DinerScene>
        ) : (
          <div className="boot">{phase === 'offline' ? t('offline') : t('opening')}</div>
        )}
      </div>
    </div>
  );
};
