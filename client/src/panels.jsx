import { DECOR_PRICE, unlockedDishes, unlockedGuests, GUEST_UNLOCK, DISH_UNLOCK } from './game/rules';

const W = () => window;
const fmt = (n) => n.toLocaleString('en-US');
const Btn = ({ children, onClick, kind, disabled, icon }) => {
  const { DnBtn } = W();
  return <button className="btn" onClick={onClick} disabled={disabled}><DnBtn kind={kind} icon={icon} style={{ width: '100%', opacity: disabled ? 0.5 : 1 }}>{children}</DnBtn></button>;
};
const Close = ({ onClose }) => {
  const { DinerIcon } = W();
  return <button className="close" aria-label="Close" onClick={onClose}><DinerIcon name="close" size={24} /></button>;
};

/** "While you were away" — the diner's earnings since the last visit, claimed from the server. */
export const WelcomeBack = ({ away, onCollect }) => {
  const { DnDim, DnCard, DnT, ChefDiner, DinerIcon, DN_DISP, DN_C } = W();
  const h = Math.floor(away.minutes / 60);
  const m = away.minutes % 60;
  return <DnDim><DnCard ribbon="While you were away">
    <div className="col">
      <div className="portrait"><ChefDiner pose="cheering" size={118} style={{ marginBottom: -10 }} /></div>
      <p style={DnT.p}>{h > 0 ? `${h} h ${m} min` : `${m} min`}. Your diner stayed open.</p>
      <div className="row"><DinerIcon name="coin" size={46} /><span style={{ fontFamily: DN_DISP, fontSize: 46, color: DN_C.ink, lineHeight: 1 }}>+{fmt(away.earned)}</span></div>
      <Btn onClick={onCollect}>Collect</Btn>
      <span className="fine">The diner earns for up to 8 hours while you’re away.</span>
    </div>
  </DnCard></DnDim>;
};

/** Level-up moment: the new level and what it unlocked. */
export const LevelUp = ({ info, onClose }) => {
  const { DnDim, DnCard, DnT, ChefDiner, GuestChar, DinerDish, DN_DISP } = W();
  return <DnDim><DnCard ribbon={`Level ${info.level}!`}>
    <div className="col">
      <ChefDiner pose="cheering" size={150} />
      {(info.guests.length > 0 || info.dishes.length > 0) && <p style={DnT.p}>New at your diner:</p>}
      <div className="row wrap">
        {info.guests.map((g) => <GuestChar key={g} id={g} pose="happy" size={70} noFx />)}
        {info.dishes.map((d) => <DinerDish key={d} id={d} size={60} />)}
      </div>
      <Btn onClick={onClose}><span style={{ fontFamily: DN_DISP }}>Hooray!</span></Btn>
    </div>
  </DnCard></DnDim>;
};

/** Decor shop: buy with coins; bought decor appears in the room. */
export const DecorPanel = ({ save, onBuy, onClose }) => {
  const { DnT, DinerDecor, DinerIcon, DINER_DECOR } = W();
  const name = Object.fromEntries(DINER_DECOR);
  return <div className="sheet">
    <Close onClose={onClose} />
    <h2 style={DnT.h}>Decor shop</h2>
    <div className="grid">
      {Object.keys(DECOR_PRICE).map((id) => {
        const owned = save.decor.includes(id);
        const short = save.coins < DECOR_PRICE[id];
        return <button key={id} className="tile" disabled={owned || short} onClick={() => onBuy(id)}>
          <DinerDecor id={id} size={72} />
          <span className="lbl">{name[id] ?? id}</span>
          <span className="price">{owned ? <><DinerIcon name="check" size={18} />Owned</> : <><DinerIcon name="coin" size={18} />{fmt(DECOR_PRICE[id])}</>}</span>
        </button>;
      })}
    </div>
  </div>;
};

/** Recipe book: every dish, locked ones as silhouettes with the level that unlocks them. */
export const BookPanel = ({ level, onClose }) => {
  const { DnT, DinerDish, DINER_DISHES } = W();
  const open = unlockedDishes(level);
  return <div className="sheet tall">
    <Close onClose={onClose} />
    <h2 style={DnT.h}>Recipe book</h2>
    <p style={DnT.p}>{open.length} of {DINER_DISHES.length} dishes</p>
    <div className="grid three">
      {DINER_DISHES.map(([id, label]) => <div key={id} className="tile">
        <DinerDish id={id} size={64} locked={!open.includes(id)} />
        <span className="lbl">{open.includes(id) ? label : `Level ${DISH_UNLOCK[id]}`}</span>
      </div>)}
    </div>
  </div>;
};

/** Guests: regulars met so far, with their line and favourite dish. */
export const GuestsPanel = ({ level, onClose }) => {
  const { DnT, GuestChar, DinerDish, DINER_GUESTS } = W();
  const met = unlockedGuests(level);
  return <div className="sheet tall">
    <Close onClose={onClose} />
    <h2 style={DnT.h}>Guests</h2>
    <div className="list">
      {DINER_GUESTS.map((g) => met.includes(g.id)
        ? <div key={g.id} className="guest"><GuestChar id={g.id} pose="happy" size={64} noFx still /><div><b>{g.name}</b><p>{g.line}</p></div><DinerDish id={g.fav} size={40} /></div>
        : <div key={g.id} className="guest locked"><div className="q">?</div><div><b>Arrives at level {GUEST_UNLOCK[g.id]}</b></div></div>)}
    </div>
  </div>;
};

/** Guest players keep their diner on this device; signing in to Recipely keeps it everywhere. */
export const GuestBanner = ({ onClose }) => <div className="banner">
  <span>Playing as a guest. Open the game from Recipely while signed in to keep your diner on every device.</span>
  <button aria-label="Dismiss" onClick={onClose}>×</button>
</div>;
