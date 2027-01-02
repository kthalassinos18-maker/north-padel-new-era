/* ============ LOYALTY + COMBOS — shared by the booking form, the player menu and admin ============
 * Every 8 played (not cancelled) member bookings made on the site → the next booking is a Combo
 * (food of choice + beers + premium balls) at the plain court price. A gift booking is stored with
 * loyaltyGift:true and doesn't count towards the next 8; cancelling it gives the gift back. */
(function(){
  const EVERY = 8;
  window.npCombos = [
    { id: '1', icon: '🍕', el: 'Πίτσα + 4 μπύρες',            en: 'Pizza + 4 beers',           de: 'Pizza + 4 Bier' },
    { id: '2', icon: '🥪', el: 'Club sandwich + 4 μπύρες',    en: 'Club sandwich + 4 beers',   de: 'Club-Sandwich + 4 Bier' },
    { id: '3', icon: '🍔', el: '4 μπέργκερ + 4 μπύρες',       en: '4 burgers + 4 beers',       de: '4 Burger + 4 Bier' },
  ];
  window.npComboName = (id, lang) => { const c = window.npCombos.find(x => x.id === String(id)); return c ? c.icon + ' ' + (c[lang || 'el'] || c.el) : ''; };
  const startMs = (b) => b.startsAt || Date.parse((b.date || '') + 'T' + ((b.time || '00:00').split('-')[0]) + ':00') || 0;
  window.npLoyalty = function(u){
    const bs = ((u && u.bookings) || []).filter(b => b && b.status !== 'cancelled' && !b.guest);
    const now = Date.now();
    const played = bs.filter(b => !b.loyaltyGift && startMs(b) && startMs(b) < now).length;
    const used = bs.filter(b => b.loyaltyGift).length;
    const earned = Math.floor(played / EVERY);
    const available = Math.max(0, earned - used);
    const progress = played % EVERY;
    return { every: EVERY, played, used, earned, available, progress, toNext: EVERY - progress };
  };
})();
