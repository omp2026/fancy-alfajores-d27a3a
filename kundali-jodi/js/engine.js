/* Kundali engine: planet positions, lagna and Ashtakoot (36 guna) matching.
   Pure functions, no network, no storage. Works in the browser and in Node. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('../vendor/astronomy.browser.min.js'));
  else root.Kundali = factory(root.Astronomy);
})(typeof self !== 'undefined' ? self : this, function (A) {
  'use strict';
  const RAD = Math.PI / 180;
  const mod = (x, n) => ((x % n) + n) % n;
  const PLANETS = ['Sun', 'Moon', 'Mars', 'Mercury', 'Jupiter', 'Venus', 'Saturn'];

  /* ---------- Time ---------- */
  // Offset of an IANA zone at an instant, in ms. Includes history: Nepal was +5:30 before 1986.
  const fmts = {};
  function zoneOffset(ms, tz) {
    const f = fmts[tz] || (fmts[tz] = new Intl.DateTimeFormat('en-US', {
      timeZone: tz, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric',
      hour: 'numeric', minute: 'numeric', second: 'numeric' }));
    const p = {};
    for (const x of f.formatToParts(new Date(ms))) p[x.type] = +x.value;
    return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second) - Math.floor(ms / 1000) * 1000;
  }
  function localToUTC(y, m, d, hh, mm, tz) {
    const wall = Date.UTC(y, m - 1, d, hh, mm);
    let utc = wall - zoneOffset(wall, tz);
    utc = wall - zoneOffset(utc, tz);
    return utc;
  }

  /* ---------- Sky ---------- */
  // Lahiri (Chitrapaksha) ayanamsa, mean, degrees.
  function ayanamsa(time) {
    const T = time.tt / 36525;
    return 23.857092 + (5028.796195 * T + 1.1054348 * T * T) / 3600;
  }
  function nutation(time) { // longitude, degrees; main terms
    const T = time.tt / 36525;
    const om = (125.04452 - 1934.136261 * T) * RAD, L = (280.4665 + 36000.7698 * T) * RAD, l = (218.3165 + 481267.8813 * T) * RAD;
    return (-17.2 * Math.sin(om) - 1.32 * Math.sin(2 * L) - 0.23 * Math.sin(2 * l) + 0.21 * Math.sin(2 * om)) / 3600;
  }
  // Sidereal longitudes at a UTC instant (ms).
  function moonLongitude(ms) {
    const t = A.MakeTime(new Date(ms));
    return mod(A.Ecliptic(A.GeoVector('Moon', t, true)).elon - nutation(t) - ayanamsa(t), 360);
  }
  function positions(ms) {
    const t = A.MakeTime(new Date(ms)), shift = nutation(t) + ayanamsa(t), out = {};
    for (const b of PLANETS) out[b] = mod(A.Ecliptic(A.GeoVector(b, t, true)).elon - shift, 360);
    const T = t.tt / 36525; // mean lunar node
    out.Rahu = mod(125.0445479 - 1934.1362891 * T + 0.0020754 * T * T - ayanamsa(t), 360);
    out.Ketu = mod(out.Rahu + 180, 360);
    return out;
  }
  function lagna(ms, lat, lon) {
    const t = A.MakeTime(new Date(ms));
    const ramc = mod(A.SiderealTime(t) * 15 + lon, 360) * RAD, eps = A.e_tilt ? A.e_tilt(t).tobl * RAD : (23.4392911 - 0.0130042 * t.tt / 36525) * RAD;
    const asc = Math.atan2(Math.cos(ramc), -(Math.sin(ramc) * Math.cos(eps) + Math.tan(lat * RAD) * Math.sin(eps))) / RAD;
    return mod(asc - nutation(t) - ayanamsa(t), 360);
  }

  /* ---------- Matching tables (rows: bride, columns: groom) ---------- */
  const VARNA = [1, 2, 3, 0, 1, 2, 3, 0, 1, 2, 3, 0]; // 0 Brahmin 1 Kshatriya 2 Vaishya 3 Shudra, by Moon sign
  const VASHYA = [[2, 1, 1, .5, 1], [1, 2, .5, 0, 1], [1, .5, 2, 1, 1], [0, 0, 0, 2, 0], [1, 1, 1, 0, 2]];
  const YONI = [0, 1, 2, 3, 3, 4, 5, 2, 5, 6, 6, 7, 8, 9, 8, 9, 10, 10, 4, 11, 12, 11, 13, 0, 13, 7, 1];
  const YONI_PTS = [
    [4, 2, 2, 3, 2, 2, 2, 1, 0, 1, 1, 3, 2, 1], [2, 4, 3, 3, 2, 2, 2, 2, 3, 1, 2, 3, 2, 0],
    [2, 3, 4, 2, 1, 2, 1, 3, 3, 1, 2, 0, 3, 1], [3, 3, 2, 4, 2, 1, 1, 1, 1, 2, 2, 2, 0, 2],
    [2, 2, 1, 2, 4, 2, 1, 2, 2, 1, 0, 2, 1, 1], [2, 2, 2, 1, 2, 4, 0, 2, 2, 1, 3, 3, 2, 1],
    [2, 2, 1, 1, 1, 0, 4, 2, 2, 2, 2, 2, 1, 2], [1, 2, 3, 1, 2, 2, 2, 4, 3, 0, 3, 2, 2, 1],
    [0, 3, 3, 1, 2, 2, 2, 3, 4, 1, 2, 2, 2, 1], [1, 1, 1, 2, 1, 1, 2, 0, 1, 4, 1, 1, 2, 1],
    [1, 2, 2, 2, 0, 3, 2, 3, 2, 1, 4, 2, 2, 1], [3, 3, 0, 2, 2, 3, 2, 2, 2, 1, 2, 4, 3, 2],
    [2, 2, 3, 0, 1, 2, 1, 2, 2, 2, 2, 3, 4, 2], [1, 0, 1, 2, 1, 1, 2, 1, 1, 1, 1, 2, 2, 4]];
  // Sun Moon Mars Mercury Jupiter Venus Saturn
  const LORD = [2, 5, 3, 1, 0, 3, 5, 2, 4, 6, 6, 4];
  const MAITRI = [[5, 5, 5, 4, 5, 0, 0], [5, 5, 4, 1, 4, .5, .5], [5, 4, 5, .5, 5, 3, .5], [4, 1, .5, 5, .5, 5, 4],
    [5, 4, 5, .5, 5, .5, 3], [0, .5, 3, 5, .5, 5, 5], [0, .5, .5, 4, 3, 5, 5]];
  const GANA = [0, 1, 2, 1, 0, 1, 0, 0, 2, 2, 1, 1, 0, 2, 0, 2, 0, 2, 2, 1, 1, 0, 2, 2, 1, 1, 0]; // 0 Deva 1 Manushya 2 Rakshasa
  const GANA_PTS = [[6, 5, 1], [6, 6, 0], [0, 0, 6]];
  const NADI = [0, 1, 2, 2, 1, 0]; // repeats every 6 nakshatras: Adi Madhya Antya Antya Madhya Adi
  const MAX = { varna: 1, vashya: 2, tara: 3, yoni: 4, maitri: 5, gana: 6, bhakoot: 7, nadi: 8 };

  // Everything matching needs, from the Moon's sidereal longitude alone.
  function moonInfo(lon) {
    const rashi = Math.floor(lon / 30), nak = Math.floor(lon / (40 / 3)), pada = Math.floor((lon % (40 / 3)) / (10 / 3));
    const half = lon % 30 >= 15;
    let vashya = [0, 0, 1, 2, 3, 1, 1, 4, 1, 0, 1, 2][rashi];
    if (rashi === 8) vashya = half ? 0 : 1;
    if (rashi === 9) vashya = half ? 2 : 0;
    return { lon, rashi, nak, pada, vashya, varna: VARNA[rashi], yoni: YONI[nak], lord: LORD[rashi], gana: GANA[nak], nadi: NADI[nak % 6] };
  }
  const badTara = (from, to) => [3, 5, 7].includes((mod(to - from, 27) + 1) % 9);
  function match(bride, groom) {
    const b = bride, g = groom, dist = mod(g.rashi - b.rashi, 12);
    const s = {
      varna: g.varna <= b.varna ? 1 : 0,
      vashya: VASHYA[b.vashya][g.vashya],
      tara: (badTara(b.nak, g.nak) ? 0 : 1.5) + (badTara(g.nak, b.nak) ? 0 : 1.5),
      yoni: YONI_PTS[b.yoni][g.yoni],
      maitri: MAITRI[b.lord][g.lord],
      gana: GANA_PTS[b.gana][g.gana],
      bhakoot: [1, 4, 5, 7, 8, 11].includes(dist) ? 0 : 7,
      nadi: b.nadi === g.nadi ? 0 : 8
    };
    const total = Object.values(s).reduce((a, x) => a + x, 0);
    const notes = [];
    if (!s.nadi && ((b.rashi === g.rashi && b.nak !== g.nak) || (b.nak === g.nak && b.pada !== g.pada))) notes.push('nadiCancel');
    if (!s.bhakoot && (b.lord === g.lord || MAITRI[b.lord][g.lord] === 5)) notes.push('bhakootCancel');
    return { scores: s, total, notes };
  }

  /* ---------- People ---------- */
  const manglikHouse = h => [1, 4, 7, 8, 12].includes(h);
  const house = (lon, from) => mod(Math.floor(lon / 30) - Math.floor(from / 30), 12) + 1;
  // p: {y,m,d, hh,mm (null when unknown), lat, lon, tz}
  function person(p) {
    const known = p.hh != null;
    const ms = localToUTC(p.y, p.m, p.d, known ? p.hh : 12, known ? p.mm : 0, p.tz);
    const planets = positions(ms), asc = known ? lagna(ms, p.lat, p.lon) : null;
    const from = known ? ms - 15 * 6e4 : localToUTC(p.y, p.m, p.d, 0, 0, p.tz);
    const to = known ? ms + 15 * 6e4 : localToUTC(p.y, p.m, p.d, 23, 59, p.tz);
    return {
      known, ms, planets, lagna: asc, moon: moonInfo(planets.Moon),
      options: moonOptions(from, to),
      offset: zoneOffset(ms, p.tz) / 6e4,
      mars: { lagna: known ? house(planets.Mars, asc) : null, moon: house(planets.Mars, planets.Moon) },
      manglik: known ? manglikHouse(house(planets.Mars, asc)) : null,
      manglikMoon: manglikHouse(house(planets.Mars, planets.Moon))
    };
  }
  // Distinct Moon states between two instants (the Moon moves about 0.5 degree an hour).
  function moonOptions(from, to) {
    const seen = new Map(), n = Math.max(2, Math.ceil((to - from) / 3e5));
    for (let i = 0; i <= n; i++) {
      const m = moonInfo(moonLongitude(from + (to - from) * i / n));
      seen.set([m.nak, m.pada, m.rashi, m.vashya].join(), m);
    }
    return [...seen.values()];
  }
  // Exact match plus the lowest and highest result inside each person's time window.
  function compare(bride, groom) {
    const main = match(bride.moon, groom.moon), lo = {}, hi = {};
    let min = 36, max = 0;
    for (const b of bride.options) for (const g of groom.options) {
      const r = match(b, g);
      min = Math.min(min, r.total); max = Math.max(max, r.total);
      for (const k in MAX) { lo[k] = Math.min(lo[k] ?? 9, r.scores[k]); hi[k] = Math.max(hi[k] ?? 0, r.scores[k]); }
    }
    return { ...main, min, max, lo, hi, exact: bride.known && groom.known };
  }
  return { localToUTC, zoneOffset, positions, lagna, moonInfo, match, person, compare, house, MAX, YONI, GANA };
});
