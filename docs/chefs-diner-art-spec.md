# Chef's Diner · art spec

Board: `Board · Chef's Diner.html`. Every asset below is a standalone React/SVG component under `src/game/`. Tokens live in `src/game/diner-tokens.js` (`window.DINER`).

## Files
- `diner-tokens.js`: palette and font tokens
- `diner-dishes.jsx`: `DinerDish`, `DinerIcon`
- `diner-chars.jsx`: `ChefDiner`, `GuestChar` (+ character CSS)
- `diner-props.jsx`: `DinerStation`, `DinerTable`, `DinerChair`, `DinerDecor`
- `diner-scene.jsx`: `DinerScene`, `DinerTopBar`, `DinerActionBar`, `GamePhone`
- `diner-ui.jsx`: `DinerWelcomeBack`, `DinerSpecialCard`, `DinerRecipeBook`, `DinerDecorShop`, `DinerGuestProfile`, `DinerLevelUp`
- `diner-story.jsx`: `DinerKeyArt`, `DinerStoryboard`
- Shared: `src/chef-rig.jsx` (Şef rig, direction B). One additive change: `chfHandItem` falls back to `window.CHF_EXTRA_ITEMS`.

## Asset list
All sizes are viewBox units. `size` sets rendered width in px; height follows the ratio.

| Asset | Component | viewBox | Ground line | Sizes used |
|---|---|---|---|---|
| Şef, 6 poses: idle, cooking, serving, carrying, cheering, sleeping | `ChefDiner pose` | 240×276 (0 −36) | y 236 | 132 scene, 150 sheet, 210 level-up |
| Guests ×8: olive, pepper, moss, clem, brioche, nori, plum, mallow | `GuestChar id pose` | 160×190 | y 166 | 70 arriving, 106 seated, 150 profile |
| Guest poses: arrive, wait, happy | `pose` prop | | | |
| Stations ×6: stove, grill, oven, counter, sink, fridge | `DinerStation id` | 120×140 | y 134 | 82–96 scene, 130 sheet |
| Tables ×3: cozy, retro, garden | `DinerTable set` | 120×90 | y 86, top centre y 35 | 112 scene |
| Chairs ×3: cozy, retro, garden | `DinerChair set` | 80×100 | y 96 | 70 scene |
| Decor ×12: monstera, lamp, clock, chalkboard, rug, lights, breadshelf, herbbox, record, lemontree, vase, cakestand | `DinerDecor id` | 96×96 | y 92 | 40–70 scene, 96 shop |
| Dishes ×12 + cloche: pasta, burger, pancakes, soup, salad, pizza, sushi, curry, cake, tacos, ramen, smoothie | `DinerDish id` | 96×96 | y 83 | 26 timer, 46 bubble, 74 book, 96 sheet |
| Locked dish | `DinerDish locked` | | | plum silhouette at 22% |
| UI icons ×15: coin, star, gear, book, decor, hat, heart, guests, pot, crown, clock, lock, check, close, plus | `DinerIcon name` | 48×48 | | 24–28 inline, 34 bar, 44 Special |

Guest data (name, line, favourite dish, unlock level, VIP) is in `DINER_GUESTS`.

## Palette tokens (`DINER`)
- apricot 50 #FFF1E4 · 100 #FFE0C7 · 300 #FFB47A · **500 #FF8A3D** · 700 #D9621C · 900 #8A3A10. Brand. Primary buttons, level badge, chef hair.
- cream 0 #FFFDF9 · 50 #FFF8EF · 100 #FFF1E2 · 200 #F7E3CC · 300 #EBCDAE · 400 #D9B08C. Cards and panels. Card border cream 300, bottom edge #E2C2A2.
- plum 900 #3A2430 · 700 #5C3A4A · 500 #8A6070 · 300 #C7A9B4 · 100 #EFE3E7. Text and neutral outlines. Shadows #5C2840 at 16–22%.
- butter 300 #FFE49A · 500 #FFC94A · 700 #E39A1B · 900 #A86A0C. Coins, stars, VIP.
- mint 100 #E3F7EC · 300 #BFEBD8 · 500 #7FCFAE · 700 #3E9C76 · 900 #1F6B4E. XP, success, cabinets.
- berry 300 #FFB3C1 · 500 #FF6B81 · 700 #D9445E. Hearts and badges.
- blue 100 #DBEAFE · 300 #9DB8FF · 500 #2F5BD6 · 700 #1D4ED8. Recipely links only: real-recipe tag, sign-in, "Open in Recipely".
- wood 300 #E7B27E · 500 #C98854 · 700 #9A5A34 · 900 #5E321D.
- sage 300 #CFE3C2 · 500 #A8C79A · 700 #6E9A63. Wainscot.
- wall top #FCEBD6 · bottom #F6DCC0 · pattern #F2C9A2. floor light #FAEBD9 · dark #EDC39C · grout #E2B48C.
- night sky #2A2350 · tint #3B3570 · glow #FFC27A.

Type: display `Lilita One` (titles, all numbers, buttons 22). UI `Baloo 2` 600–800 (body 15/600, labels 13.5/800, bar labels 12.5/800, captions 12 caps). Minimum 12px.

## Render rules
- Light: key from the top-left window. Shade shape lower right at 13% of the outline colour, rim light upper left (white, 40%), one specular (white, 75%).
- Outline: darkest tone of the fill. 3 units on guests, 2–2.4 on chef/props, 1.2–1.8 on dishes. Never black.
- Contact shadow under every grounded object: ellipse, #5C2840 at 18–22%.
- Scene overlays (`DinerLight`): window beam at 50%, plum vignette 32%; evening adds #2A2350 at 42% and #FFC27A glows.
- SVG gradient ids are prefixed per instance (`dnUid`), so any number of copies can share a screen.

## Animation notes
All loops are CSS. Everything stops under Reduce Motion and holds the static pose. Thumbnails pass `still`.

**Şef** (shared rig, `chf-*` classes)
- idle: breathe 3.6s, sway 7.2s, arm swing ±5°, blink every 5.2s.
- cooking (`working`): head down, stirs the pot; steam 2.1s loop.
- serving (`dinerServe`): right arm up at −120° with the cloche; breathe 2.4s, arm swing −6°.
- carrying (`dinerCarry`): both arms forward holding a 72px dish; walk bob 0.9s (−4px, ±1.2°).
- cheering (`happy`): hop 1.3s with sparkles.
- sleeping: slow doze 5s, Zzz 4.5s staggered.
- Outfit comes from `chefLoad()` (the player's Recipely wardrobe). Guests without an account get the default outfit.

**Guests** (`gst-*` classes, one rig for all 8)
- arrive: walk tilt 3–7° and 4px bounce at 0.62s alternate, right arm waves −140° to −165°, three dust puffs 1.24s staggered.
- wait: breathe 3.2s (1.5% squash), request bubble bobs 4px at 2.4s, eyes glance toward the bubble, blink 4.6s.
- happy: hop 1.1s (12px, squash 1.05/0.94 on landing), shadow shrinks to 78% at the top, two hearts rise and fade 1.1s.
- Per character: Moss's cap and Pepper's stem should lag the body by 80ms in the build (not in the board yet). Sir Brioche's monocle chain sways with the body. Mallow blushes at 85% in happy.

**Scene and UI**
- Floating coin pill, VIP tag and cook timer: float 4px at 2.4s.
- Steam: 2.1s rise and fade, three wisps offset 0.7s.
- Level up: rays rotate 40s per turn, sparkles twinkle 1.8s.
- Tutorial tap ring: pulse 1.4s.

## Open items
- Key art is built from the game components. A painted version for the store needs an illustrator; the board sets the composition and palette.
- Moss/Pepper secondary motion and a run cycle for guests leaving are not drawn yet.
