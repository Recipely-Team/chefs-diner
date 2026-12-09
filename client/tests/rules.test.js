import { describe, expect, it } from 'vitest';
import { addXp, arrivalGap, canBuy, newAtLevel, orderFor, orderWithSpecial, payFor, specialFor, unlockedDishes, unlockedGuests, xpToNext } from '../src/game/rules';

describe('Chef’s Diner rules', () => {
  it('opens with two guests and two dishes, more with every level', () => {
    expect(unlockedGuests(1)).toEqual(['olive', 'clem']);
    expect(unlockedDishes(1)).toEqual(['pancakes', 'pasta']);
    expect(unlockedGuests(8)).toHaveLength(8);
    expect(newAtLevel(8)).toEqual({ guests: ['brioche'], dishes: ['ramen'] });
  });

  it('orders a guest’s favourite only once it is on the menu', () => {
    expect(orderFor('pepper', 'tacos', 2, () => 0.1)).not.toBe('tacos');
    expect(orderFor('pepper', 'tacos', 3, () => 0.1)).toBe('tacos');
  });

  it('pays more for a quick serve and double for a VIP', () => {
    expect(payFor('pancakes', 3, false)).toBeGreaterThan(payFor('pancakes', 20, false));
    expect(payFor('pancakes', 20, true)).toBe(payFor('pancakes', 20, false) * 2);
  });

  it('levels up with carried-over XP', () => {
    expect(addXp(1, 90, 20)).toEqual({ level: 2, xp: 10, levelUps: 1 });
    expect(addXp(1, 0, xpToNext(1) + xpToNext(2))).toEqual({ level: 3, xp: 0, levelUps: 2 });
  });

  it('only sells decor you can afford and do not own', () => {
    expect(canBuy(200, [], 'lamp')).toBe(true);
    expect(canBuy(200, ['lamp'], 'lamp')).toBe(false);
    expect(canBuy(10, [], 'lamp')).toBe(false);
    expect(canBuy(999, [], 'unicorn')).toBe(false);
  });

  it('never sends guests faster than one every four seconds', () => {
    expect(arrivalGap(50, () => 0)).toBe(4);
  });

  it('picks one special per day from the unlocked dishes, the same for everyone that day', () => {
    expect(specialFor('2026-11-20', 8)).toBe(specialFor('2026-11-20', 8));
    expect(unlockedDishes(1)).toContain(specialFor('2026-11-21', 1));
    const week = new Set(['2026-11-20', '2026-11-21', '2026-11-22', '2026-11-23', '2026-11-24', '2026-11-25', '2026-11-26'].map((d) => specialFor(d, 8)));
    expect(week.size).toBeGreaterThan(1);
  });

  it('pays 50 % more for the special and makes it a common order', () => {
    expect(payFor('soup', 20, false, 'soup')).toBe(Math.round(payFor('soup', 20, false) * 1.5));
    expect(orderWithSpecial('olive', 'pasta', 3, 'soup', () => 0.1)).toBe('soup');
  });
});
