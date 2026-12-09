import { t, tl } from './i18n';
import { DECOR_PRICE, unlockedDishes, unlockedGuests, GUEST_UNLOCK, DISH_UNLOCK } from './game/rules';

const W = () => window;
const fmt = (n) => n.toLocaleString('en-US');
const Btn = ({ children, onClick, kind, disabled, icon }) => {
  const { DnBtn } = W();
  return <button className="btn" onClick={onClick} disabled={disabled}><DnBtn kind={kind} icon={icon} style={{ width: '100%', opacity: disabled ? 0.5 : 1 }}>{children}</DnBtn></button>;
};
const Close = ({ onClose }) => {
  const { DinerIcon } = W();
  return <button className="close" aria-label={t('close')} onClick={onClose}><DinerIcon name="close" size={24} /></button>;
};

/** "While you were away" — the diner's earnings since the last visit, claimed from the server. */
export const WelcomeBack = ({ away, onCollect }) => {
  const { DnDim, DnCard, DnT, ChefDiner, DinerIcon, DN_DISP, DN_C } = W();
  const h = Math.floor(away.minutes / 60);
  const m = away.minutes % 60;
  return <DnDim><DnCard ribbon={t('whileAway')}>
    <div className="col">
      <div className="portrait"><ChefDiner pose="cheering" size={118} style={{ marginBottom: -10 }} /></div>
      <p style={DnT.p}>{t('stayedOpen', { time: h > 0 ? t('hm', { h, m }) : t('min', { m }) })}</p>
      <div className="row"><DinerIcon name="coin" size={46} /><span style={{ fontFamily: DN_DISP, fontSize: 46, color: DN_C.ink, lineHeight: 1 }}>+{fmt(away.earned)}</span></div>
      <Btn onClick={onCollect}>{t('collect')}</Btn>
      <span className="fine">{t('awayFine')}</span>
    </div>
  </DnCard></DnDim>;
};

/** Level-up moment: the new level and what it unlocked. */
export const LevelUp = ({ info, onClose }) => {
  const { DnDim, DnCard, DnT, ChefDiner, GuestChar, DinerDish, DN_DISP } = W();
  return <DnDim><DnCard ribbon={t('levelUp', { n: info.level })}>
    <div className="col">
      <ChefDiner pose="cheering" size={150} />
      {(info.guests.length > 0 || info.dishes.length > 0) && <p style={DnT.p}>{t('newAt')}</p>}
      <div className="row wrap">
        {info.guests.map((g) => <GuestChar key={g} id={g} pose="happy" size={70} noFx />)}
        {info.dishes.map((d) => <DinerDish key={d} id={d} size={60} />)}
      </div>
      <Btn onClick={onClose}><span style={{ fontFamily: DN_DISP }}>{t('hooray')}</span></Btn>
    </div>
  </DnCard></DnDim>;
};

/** Decor shop: buy with coins; bought decor appears in the room. */
export const DecorPanel = ({ save, onBuy, onClose }) => {
  const { DnT, DinerDecor, DinerIcon, DINER_DECOR } = W();
  const name = Object.fromEntries(DINER_DECOR);
  return <div className="sheet">
    <Close onClose={onClose} />
    <h2 style={DnT.h}>{t('decorShop')}</h2>
    <div className="grid">
      {Object.keys(DECOR_PRICE).map((id) => {
        const owned = save.decor.includes(id);
        const short = save.coins < DECOR_PRICE[id];
        return <button key={id} className="tile" disabled={owned || short} onClick={() => onBuy(id)}>
          <DinerDecor id={id} size={72} />
          <span className="lbl">{tl(name[id] ?? id)}</span>
          <span className="price">{owned ? <><DinerIcon name="check" size={18} />{t('owned')}</> : <><DinerIcon name="coin" size={18} />{fmt(DECOR_PRICE[id])}</>}</span>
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
    <h2 style={DnT.h}>{t('recipeBook')}</h2>
    <p style={DnT.p}>{t('dishesOf', { a: open.length, b: DINER_DISHES.length })}</p>
    <div className="grid three">
      {DINER_DISHES.map(([id, label]) => <div key={id} className="tile">
        <DinerDish id={id} size={64} locked={!open.includes(id)} />
        <span className="lbl">{open.includes(id) ? tl(label) : t('levelLock', { n: DISH_UNLOCK[id] })}</span>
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
    <h2 style={DnT.h}>{t('guests')}</h2>
    <div className="list">
      {DINER_GUESTS.map((g) => met.includes(g.id)
        ? <div key={g.id} className="guest"><GuestChar id={g.id} pose="happy" size={64} noFx still /><div><b>{g.name}</b><p>{t(`g.${g.id}`) === `g.${g.id}` ? g.line : t(`g.${g.id}`)}</p></div><DinerDish id={g.fav} size={40} /></div>
        : <div key={g.id} className="guest locked"><div className="q">?</div><div><b>{t('arrives', { n: GUEST_UNLOCK[g.id] })}</b></div></div>)}
    </div>
  </div>;
};

/** Guest players keep their diner on this device; signing in to Recipely keeps it everywhere. */
export const GuestBanner = ({ onClose }) => <div className="banner">
  <span>{t('guestBanner')}</span>
  <button aria-label={t('dismiss')} onClick={onClose}>×</button>
</div>;

/** Today's special: one dish a day pays 50 % more (and guests order it more often). */
export const SpecialPanel = ({ dish, onClose }) => {
  const { DnDim, DnCard, DnT, DinerDish, DINER_DISHES, DN_DISP, DN_C } = W();
  const name = tl(Object.fromEntries(DINER_DISHES)[dish] ?? dish);
  return <DnDim><DnCard ribbon={t('special')}>
    <div className="col">
      <DinerDish id={dish} size={120} />
      <span style={{ fontFamily: DN_DISP, fontSize: 30, color: DN_C.ink }}>{name}</span>
      <p style={DnT.p}>{t('specialText')}</p>
      <Btn onClick={onClose}>{t('letsCook')}</Btn>
    </div>
  </DnCard></DnDim>;
};

/** The player's chef, in their Recipely outfit, and where to change it. */
export const ChefPanel = ({ outfit, isGuest, onClose }) => {
  const { DnDim, DnCard, DnT, ChefDiner } = W();
  return <DnDim><DnCard ribbon={t('yourChef')}>
    <div className="col">
      <div className="portrait"><ChefDiner pose="cheering" size={118} outfit={outfit} style={{ marginBottom: -10 }} /></div>
      <p style={DnT.p}>{isGuest ? t('chefGuest') : t('chefSigned')}</p>
      <Btn onClick={onClose}>{t('backToDiner')}</Btn>
    </div>
  </DnCard></DnDim>;
};
