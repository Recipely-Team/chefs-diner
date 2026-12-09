/**
 * Chef's Diner rules (pure, unit-tested). The server owns coins (collect / serve / save never mint);
 * these rules decide what the diner shows and what the player may buy.
 */

/** Guests unlock with the diner's level (the first two are there from day one). */
export const GUEST_UNLOCK = { olive: 1, clem: 1, pepper: 2, moss: 3, nori: 4, mallow: 5, plum: 6, brioche: 8 };

/** Dishes unlock with level; each guest orders their favourite when it is unlocked, else any unlocked dish. */
export const DISH_UNLOCK = { pancakes: 1, pasta: 1, soup: 2, salad: 2, tacos: 3, burger: 3, pizza: 4, curry: 5, cake: 6, smoothie: 6, sushi: 7, ramen: 8 };

/** Decor prices (coins). */
/** Decor in the shop (the room's starter decor — clock, specials board, monstera, vase, lemon tree — is always there). */
export const DECOR_PRICE = { lamp: 120, herbbox: 180, lights: 200, breadshelf: 260, record: 320, cakestand: 500 };

export const unlockedGuests = (level) => Object.keys(GUEST_UNLOCK).filter((g) => GUEST_UNLOCK[g] <= level);
export const unlockedDishes = (level) => Object.keys(DISH_UNLOCK).filter((d) => DISH_UNLOCK[d] <= level);

export const orderFor = (guest, favourite, level, rnd = Math.random) => {
  const dishes = unlockedDishes(level);
  if (favourite && dishes.includes(favourite) && rnd() < 0.6) return favourite;
  return dishes[Math.floor(rnd() * dishes.length)] ?? 'pancakes';
};

/** Coins a guest leaves: base by dish tier, a tip for a short wait, double for a VIP, +50 % for today's special. */
export const payFor = (dish, waitedSec, vip, special = null) => {
  const tier = DISH_UNLOCK[dish] ?? 1;
  const base = 8 + tier * 4;
  const tip = waitedSec < 6 ? Math.round(base * 0.5) : waitedSec < 12 ? Math.round(base * 0.25) : 0;
  const coins = (base + tip) * (vip ? 2 : 1);
  return dish === special ? Math.round(coins * 1.5) : coins;
};

/**
 * Today's special: one unlocked dish per calendar day (the same for everyone on that date), so a
 * daily visit has something new. `date` is YYYY-MM-DD.
 */
export const specialFor = (date, level) => {
  const dishes = unlockedDishes(level);
  let h = 0;
  for (const ch of date) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return dishes[h % dishes.length] ?? 'pancakes';
};

/** Guests are a little more likely to order the special (it is on the board). */
export const orderWithSpecial = (guest, favourite, level, special, rnd = Math.random) =>
  special !== null && unlockedDishes(level).includes(special) && rnd() < 0.3 ? special : orderFor(guest, favourite, level, rnd);

/** XP needed to finish a level. */
export const xpToNext = (level) => 60 + level * 40;

export const addXp = (level, xp, gained) => {
  let l = level;
  let x = xp + gained;
  let ups = 0;
  while (x >= xpToNext(l)) {
    x -= xpToNext(l);
    l += 1;
    ups += 1;
  }
  return { level: l, xp: x, levelUps: ups };
};

/** Which guests just became regulars when reaching `level` (for the level-up card). */
export const newAtLevel = (level) => ({
  guests: Object.keys(GUEST_UNLOCK).filter((g) => GUEST_UNLOCK[g] === level),
  dishes: Object.keys(DISH_UNLOCK).filter((d) => DISH_UNLOCK[d] === level),
});

export const canBuy = (coins, owned, item) => DECOR_PRICE[item] !== undefined && !owned.includes(item) && coins >= DECOR_PRICE[item];

/** Seconds until the next guest walks in: busier at higher levels, never frantic (cozy). */
export const arrivalGap = (level, rnd = Math.random) => Math.max(4, 9 - level * 0.4) + rnd() * 3;
