(() => {
'use strict';
const $ = id => document.getElementById(id), K = self.Kundali, ND = self.NepaliDate.default || self.NepaliDate, T = self.TEXT.en, KEYS = Object.keys(K.MAX);
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';'), land = c => self.PLACE_COUNTRIES[c];
const range = (a, b) => a === b ? a : a + '–' + b;
let cal = 'bs', place = null, me = null, all = []; const liked = new Set(), logs = {};

/* ---------- Two-way matching ---------- */
const wants = w => ({ min: w[0], max: w[1], guna: w[2], same: w[3], mang: w[4] });
const isManglik = k => k.manglik ?? k.manglikMoon; // the Moon is the fallback when no time is known
// What person a asked for, checked against person b. Returns [text, ok] rows.
function check(a, b, r) {
  const w = a.wants, rows = [[`Age ${w.min}–${w.max}`, b.age >= w.min && b.age <= w.max], [`${w.guna}+ gunas`, r.min >= w.guna]];
  if (w.same) rows.push(['Same country', a.home === b.home]);
  if (w.mang) rows.push(['Mangal dosha to match', isManglik(a.k) === isManglik(b.k)]);
  return rows;
}
function compare(a, b) {
  const g = K.compare(...(a.sex === 'w' ? [a.k, b.k] : [b.k, a.k]));
  const r = g.exact ? { min: g.total, max: g.total, lo: g.scores, hi: g.scores } : g;
  const mine = check(a, b, r), theirs = check(b, a, r);
  return { p: b, r, mine, theirs, miss: [...mine, ...theirs].filter(x => !x[1]).length };
}
const ageOn = (y, m, d) => { const n = new Date(); return n.getFullYear() - y - (n.getMonth() + 1 < m || (n.getMonth() + 1 === m && n.getDate() < d) ? 1 : 0); };
const town = n => self.PLACES.find(p => p[1] === 'NP' && p[0].startsWith(n));
const chartOf = (y, m, d, hh, mm, p) => K.person({ y, m, d, hh, mm, lat: p[2], lon: p[3], tz: self.PLACE_ZONES[p[4]] });
const PEOPLE = self.PEOPLE.map(([name, sex, date, time, from, home, work, about, w], id) => {
  const [y, m, d] = date.split('-').map(Number), [hh, mm] = time ? time.split(':').map(Number) : [null, null];
  return { id, name, sex, from, home, work, about, age: ageOn(y, m, d), k: chartOf(y, m, d, hh, mm, town(from)), wants: wants(w) };
});

/* ---------- Chart ---------- */
const SPOT = [[150, 76], [75, 27], [27, 75], [75, 150], [27, 225], [75, 272], [150, 226], [225, 272], [273, 225], [225, 150], [273, 75], [225, 27]];
function chart(k) {
  let s = '<svg viewBox="0 0 300 300" aria-hidden="true"><path class="ln" d="M2 2H298V298H2ZM2 2L298 298M298 2L2 298M150 2L298 150L150 298L2 150Z"/>';
  if (k) for (let h = 0, f = Math.floor((k.known ? k.lagna : k.planets.Moon) / 30); h < 12; h++) {
    const here = Object.keys(k.planets).filter(x => Math.floor(k.planets[x] / 30) === (f + h) % 12).map(x => self.TEXT.ne.pl[x]), rows = [];
    while (here.length) rows.push(here.splice(0, 2).join(' '));
    rows.forEach((r, i) => s += `<text class="pl" x="${SPOT[h][0]}" y="${SPOT[h][1] + (i - (rows.length - 1) / 2) * 23}" text-anchor="middle" dominant-baseline="middle">${r}</text>`);
  }
  return s + '</svg>';
}
const uniq = (k, f) => [...new Set((k.known ? [k.moon] : k.options).map(f))].join(' / ');
const star = k => uniq(k, m => T.rashi[m.rashi]) + ', ' + uniq(k, m => T.nak[m.nak]);

/* ---------- Form ---------- */
const months = () => { const v = $('m').value; $('m').innerHTML = '<option value="">Month</option>' + (cal === 'bs' ? T.months : T.adMonths).map((x, i) => `<option value="${i + 1}">${x}</option>`).join(''); $('m').value = v; };
const digits = s => +s.replace(/[०-९]/g, c => c.charCodeAt(0) - 0x966);
function readDate() {
  const y = digits($('y').value), m = +$('m').value, d = digits($('d').value); if (!y || !m || !d) return null;
  if (cal === 'ad') { const t = new Date(Date.UTC(y, m - 1, d)); return y > 1899 && t.getUTCMonth() === m - 1 && t.getUTCDate() === d ? [y, m, d] : null; }
  try { const n = new ND(y, m - 1, d); if (n.getMonth() !== m - 1 || n.getDate() !== d) return null; const a = n.getAD(); return [a.year, a.month + 1, a.date]; } catch { return null; }
}
function read() {
  const date = readDate(), no = $('notime').checked, t = $('time').value, lo = +$('amin').value, hi = +$('amax').value, err = {};
  if (!date) err.date = 'Enter a real date: year, month and day.'; else if (ageOn(...date) < 18) err.date = 'You need to be 18 or older to use this app.';
  if (!no && !t) err.time = 'Enter a time, or tick “I don’t know”.';
  if (!place) err.place = 'Choose a place from the list.';
  if (!(lo >= 18 && hi >= lo)) err.age = 'Use ages from 18 up, youngest first.';
  const [hh, mm] = no ? [null, null] : t.split(':').map(Number);
  const k = !err.date && !err.time && !err.place ? chartOf(...date, hh, mm, place) : null;
  return { err, date, k, lo, hi };
}
function live() {
  const r = read(); $('mychart').innerHTML = chart(r.k); $('gout').textContent = $('gmin').value;
  $('other').textContent = r.date && cal === 'bs' ? `= ${r.date[2]} ${T.adMonths[r.date[1] - 1]} ${r.date[0]}` : '';
  $('mysum').textContent = r.k ? star(r.k) : 'Your kundali draws here as you fill in your birth details.';
}
/* ---------- Sign up: demo only, nothing leaves the page ---------- */
let step = 0, signup = true, way = '';
const AT = { name: 'name', date: 'y', time: 'time', place: 'place', age: 'amin' }, NEED = [['name'], ['date', 'time', 'place'], ['age']];
function authView(v) { for (const x of ['ways', 'ask', 'otp']) $(x).hidden = x !== v; }
function setTab(isNew) { signup = isNew; $('t-new').setAttribute('aria-pressed', isNew); $('t-in').setAttribute('aria-pressed', !isNew); $('auth-h').textContent = isNew ? 'Find your jodi' : 'Welcome back'; authView('ways'); }
$('t-new').onclick = () => setTab(true); $('t-in').onclick = () => setTab(false);
function signedIn() { if (signup) goStep(0); else if (me) enter('discover'); else sample(); }
document.querySelectorAll('[data-way]').forEach(b => b.onclick = () => {
  way = b.dataset.way; if (way === 'Google' || way === 'Apple') return signedIn();
  $('f-phone').hidden = way !== 'phone'; $('f-email').hidden = way !== 'email'; $('ask-h').textContent = way === 'phone' ? 'Your phone number' : 'Your email'; $('e-ask').textContent = ''; authView('ask'); $(way).focus();
});
document.querySelectorAll('[data-back]').forEach(b => b.onclick = () => authView('ways'));
$('ask').onsubmit = e => {
  e.preventDefault(); const v = $(way).value.trim(), ok = way === 'phone' ? /^[\d\s-]{7,15}$/.test(v) : /^\S+@\S+\.\S+$/.test(v);
  $('e-ask').textContent = ok ? '' : way === 'phone' ? 'Enter a phone number, digits only.' : 'Enter an email like name@example.com.'; if (!ok) return $(way).focus();
  $('otp-to').textContent = 'For ' + (way === 'phone' ? $('code').value + ' ' : '') + v; $('pin').value = ''; $('e-otp').textContent = ''; authView('otp'); $('pin').focus();
};
$('otp').onsubmit = e => { e.preventDefault(); if (!/^\d{6}$/.test($('pin').value)) { $('e-otp').textContent = 'The code has six digits.'; return $('pin').focus(); } signedIn(); };
function goStep(n) {
  step = n; $('auth').hidden = true; $('form').hidden = false; $('stage').classList.add('steps');
  document.querySelectorAll('[data-step]').forEach(f => f.hidden = +f.dataset.step !== n);
  [...$('bar').children].forEach((b, i) => b.className = i <= n ? 'on' : ''); $('stepno').textContent = `Step ${n + 1} of 3`; $('next').textContent = n === 2 ? 'Find my match' : 'Next';
}
$('prev').onclick = () => { if (step) goStep(step - 1); else if (me) enter('you'); else { $('form').hidden = true; $('auth').hidden = false; $('stage').classList.remove('steps'); authView('ways'); } };
$('form').onsubmit = e => {
  e.preventDefault(); const r = read(); if (!$('name').value.trim()) r.err.name = 'Add your first name.';
  for (const k of NEED[step]) { $('e-' + k).textContent = r.err[k] || ''; if (r.err[k]) $(AT[k]).setAttribute('aria-invalid', 'true'); else $(AT[k]).removeAttribute('aria-invalid'); }
  const bad = NEED[step].find(k => r.err[k]); if (bad) return $(AT[bad]).focus();
  if (step < 2) return goStep(step + 1); find(r);
};
function find(r) {
  const sex = $('s-w').checked ? 'w' : 'm', name = $('name').value.trim();
  if (me && me.sex !== sex) { liked.clear(); passed.clear(); }
  me = { id: 30 + name.length, name, sex, age: ageOn(...r.date), photos: [...photos], home: $('home').value, work: $('work').value.trim(), k: r.k, wants: wants([r.lo, r.hi, +$('gmin').value, $('where').value === 'same', $('mang').checked]) };
  all = PEOPLE.filter(p => p.sex !== sex).map(p => compare(me, p)).sort((a, b) => a.miss - b.miss || b.r.min - a.r.min || b.r.max - a.r.max); enter('discover');
}

/* ---------- Photos: resized in the browser, which also drops location data ---------- */
let photos = [];
async function shrink(file) {
  const u = await new Promise((ok, no) => { const f = new FileReader(); f.onload = () => ok(f.result); f.onerror = no; f.readAsDataURL(file); });
  const im = new Image(); im.src = u; await im.decode();
  const W = 720, H = 912, k = Math.max(W / im.naturalWidth, H / im.naturalHeight), w = im.naturalWidth * k, h = im.naturalHeight * k, c = document.createElement('canvas');
  c.width = W; c.height = H; c.getContext('2d').drawImage(im, (W - w) / 2, (H - h) * .3, w, h); // keep a little more of the top, where faces are
  return c.toDataURL('image/jpeg', .85);
}
function drawPhotos() {
  $('photos').innerHTML = [0, 1, 2, 3].map(i => photos[i] ? `<div class="ph"><img src="${photos[i]}" alt="Photo ${i + 1}">${i ? `<button type="button" class="mk" data-main="${i}">Make main</button>` : '<span class="mk">Main</span>'}<button type="button" class="rm" data-rm="${i}" aria-label="Remove photo ${i + 1}">×</button></div>`
    : i === photos.length ? '<button type="button" class="ph add" data-add>Add photo</button>' : '<div class="ph"></div>').join('');
}
$('photos').onclick = e => {
  const t = e.target.closest('button'); if (!t) return;
  if ('add' in t.dataset) return $('pick').click();
  if (t.dataset.rm) photos.splice(+t.dataset.rm, 1); else photos.unshift(photos.splice(+t.dataset.main, 1)[0]); drawPhotos();
};
$('pick').onchange = async e => {
  const files = [...e.target.files]; e.target.value = ''; $('e-photo').textContent = files.length > 4 - photos.length ? 'You can add up to 4 photos.' : '';
  for (const f of files.slice(0, 4 - photos.length)) try { photos.push(await shrink(f)); } catch { $('e-photo').textContent = 'That file didn’t open. Try a JPG or PNG photo.'; }
  drawPhotos();
};
drawPhotos();

/* ---------- App ---------- */
const passed = new Set(); let tab = 'discover';
const ICON = { discover: 'M12 20S3 14.500 3 8.500A4.500 4.500 0 0 1 12 7a4.500 4.500 0 0 1 9 1.500C21 14.500 12 20 12 20z', matches: 'M4 4h6v7H4zM14 4h6v7h-6zM4 15h6v5H4zM14 15h6v5h-6z', chats: 'M4 5h16v11H10l-5 4v-4H4z', you: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-5 4-7 8-7s8 2 8 7z' };
const score = x => range(x.r.min, x.r.max), good = () => all.filter(x => !x.miss), chats = () => all.filter(x => liked.has(x.p.id) && !x.miss), byId = id => all.find(x => x.p.id === +id);
const TICK = '<svg class="tick" viewBox="0 0 24 24" role="img" aria-label="Verified"><circle cx="12" cy="12" r="11" fill="#ffb21a"/><path d="M7 12.500l3.500 3.500L17 9" fill="none" stroke="#332000" stroke-width="2.800"/></svg>';
const ring = x => `<div class="ring"><svg viewBox="0 0 88 88"><circle cx="44" cy="44" r="38" fill="none" stroke="#ffffff33" stroke-width="7"/><circle cx="44" cy="44" r="38" fill="none" stroke="#ffb21a" stroke-width="7" stroke-linecap="round" pathLength="36" stroke-dasharray="${x.r.min} 36" transform="rotate(-90 44 44)"/></svg><div><b class="${score(x).length > 4 ? 'long' : ''}">${score(x)}</b><small>of 36</small></div></div>`;
const low = s => s.replace(/^[AS]/, c => c.toLowerCase());
const missText = x => [...x.mine.filter(r => !r[1]).map(r => 'You want ' + low(r[0])), ...x.theirs.filter(r => !r[1]).map(r => x.p.name + ' wants ' + low(r[0]))].join('. ');
const fits = rows => `<ul>${rows.map(r => `<li class="${r[1] ? '' : 'no'}">${r[0]}</li>`).join('')}</ul>`;
const why = x => `<div class="fit"><div><h3>You asked for</h3>${fits(x.mine)}</div><div><h3>${x.p.name} asked for</h3>${fits(x.theirs)}</div></div>
  <div class="pairc"><div>${chart(me.k)}<p><b>${esc(me.name)}</b><br>${star(me.k)}</p></div><div>${chart(x.p.k)}<p><b>${x.p.name}</b><br>${star(x.p.k)}${isManglik(x.p.k) ? ', Manglik' : ''}</p></div></div>
  ${KEYS.map(k => `<div class="kt"><span>${T.k[k][0]}</span><div class="bar"><i data-w="${x.r.hi[k] / K.MAX[k] * 100}"></i></div><span>${range(x.r.lo[k], x.r.hi[k])} / ${K.MAX[k]}</span></div>`).join('')}`;
const bars = el => el.querySelectorAll('.bar i').forEach(i => i.style.width = i.dataset.w + '%');
function enter(t) { tab = t; $('stage').hidden = true; $('app').hidden = false; draw(); scrollTo(0, 0); $('view').focus({ preventScroll: true }); }
const mini = x => `<button type="button" class="mini" data-open="${x.p.id}">${portrait(x.p)}${ring(x)}<span class="t"><h3>${x.p.name}, ${x.p.age}</h3>${x.p.work}, ${land(x.p.home)}${x.miss ? `<em>${missText(x)}</em>` : liked.has(x.p.id) ? '<em>Liked</em>' : ''}</span></button>`;
const VIEW = {
  discover() {
    const g = good(), x = g.find(x => !liked.has(x.p.id) && !passed.has(x.p.id));
    if (!x) return `<div class="empty">${chart(me.k)}<h2>${g.length ? 'You’ve seen everyone' : 'No full match yet'}</h2><p>${g.length ? 'Look again at the people you passed, or widen what you’re looking for.' : 'Try a wider age range or a lower guna score.'}</p><div class="btns">${passed.size ? '<button type="button" class="go" data-do="again">See them again</button>' : ''}<button type="button" data-do="wants">Change what I want</button></div></div>`;
    return `<div class="deck"><div class="stack"><div class="card" id="card">${portrait(x.p)}${x === g[0] ? '<span class="tag">Best match</span>' : ''}${ring(x)}<div class="cap"><h2>${x.p.name}, ${x.p.age} ${TICK}</h2><p>${x.p.work}, ${land(x.p.home)}</p><p>${x.p.about}</p></div><span class="glare"></span></div>
      <div class="acts"><button type="button" data-pass="${x.p.id}">Pass</button><button type="button" class="like" data-like="${x.p.id}">Like</button></div></div>
      <section class="why"><h2>${score(x)} of 36 gunas match</h2><p>${x.p.name} is what you asked for, and you’re what ${x.p.name} asked for. Exact birth date and time stay hidden.</p>${why(x)}</section></div>`;
  },
  matches() {
    const g = good(), near = all.filter(x => x.miss === 1);
    return `<h2>Fits both ways</h2>${g.length ? `<div class="grid">${g.map(mini).join('')}</div>` : '<p>Nobody yet. Try widening what you’re looking for.</p><br>'}${near.length ? `<h2>Almost a match</h2><p>One thing doesn’t fit.</p><div class="grid">${near.map(mini).join('')}</div>` : ''}`;
  },
  chats() {
    const c = chats(); return c.length ? `<h2>Chats</h2><div class="chats">${c.map(x => `<button type="button" data-chat="${x.p.id}"><span class="face">${portrait(x.p)}</span><span><h3>${x.p.name}</h3>${esc(logs[x.p.id]?.at(-1) ? 'You: ' + logs[x.p.id].at(-1) : 'Say namaste')}</span><b>${score(x)}</b></button>`).join('')}</div>` : `<div class="empty">${chart()}<h2>No chats yet</h2><p>When you and someone else like each other, the chat opens here.</p><button type="button" class="go" data-tab="discover">See who matches</button></div>`;
  },
  you() {
    const w = me.wants; return `<div class="you"><div>${portrait(me)}</div><div>${me.photos.length > 1 ? `<div class="photos more">${me.photos.slice(1).map((p, i) => `<img src="${p}" alt="Your photo ${i + 2}">`).join('')}</div>` : ''}<h2>${esc(me.name)}, ${me.age}</h2><p>${esc([me.work, land(me.home)].filter(Boolean).join(', '))}</p><dl><dt>Rashi</dt><dd>${star(me.k)}</dd><dt>Mangal dosha</dt><dd>${isManglik(me.k) ? 'Manglik' : 'Not Manglik'}</dd><dt>Looking for</dt><dd>Age ${w.min}–${w.max}, ${w.guna}+ gunas, ${w.same ? 'same country' : 'anywhere'}</dd></dl><div class="btns"><button type="button" class="go" data-do="edit">${me.photos.length ? 'Edit profile' : 'Add photos'}</button><button type="button" data-do="wants">Change what I want</button><button type="button" data-do="out">Log out</button></div></div></div>`;
  }
};
function draw() {
  const n = chats().length;
  $('nav').innerHTML = Object.entries({ discover: 'Discover', matches: 'Matches', chats: 'Chats', you: 'You' }).map(([k, t]) => `<button type="button" data-tab="${k}" ${k === tab ? 'aria-current="page"' : ''}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICON[k]}"/></svg>${t}${k === 'chats' && n ? `<b>${n}</b>` : ''}</button>`).join('');
  $('view').innerHTML = VIEW[tab](); bars($('view')); if ($('card')) swipe($('card')); $('view').querySelectorAll('.mini,.pairc>div').forEach(e => tilt(e, 16));
}
function show(html, cls = '') { $('dlg').className = cls; $('dlg').innerHTML = html; bars($('dlg')); if (!$('dlg').open) $('dlg').showModal(); $('dlg').scrollTop = 0; }
const CLOSE = '<button type="button" class="x" data-close>Close</button>';
function open(x) { show(`<div class="dh"><div><h2>${x.p.name}, ${x.p.age}</h2><p>${x.p.work}. From ${x.p.from}, lives in ${land(x.p.home)}.<br>${x.p.about}</p></div>${CLOSE}</div>${why(x)}<br><div class="btns">${liked.has(x.p.id) ? (x.miss ? `<p>You liked ${x.p.name}. Chat opens if they like you back.</p>` : `<button type="button" class="go" data-chat="${x.p.id}">Open chat</button>`) : `<button type="button" class="like" data-like="${x.p.id}">Like ${x.p.name}</button>`}</div>`); }
function like(x) {
  liked.add(x.p.id); passed.delete(x.p.id); draw(); if (x.miss) return open(x);
  show(`<h2>जोडी मिल्यो!</h2><p>You and ${x.p.name} like each other</p><div class="duo"><span class="face">${portrait(me)}</span>${ring(x)}<span class="face">${portrait(x.p)}</span></div><div class="btns"><button type="button" class="go" data-chat="${x.p.id}">Say namaste</button><button type="button" data-close>Keep looking</button></div>`, 'match'); petals($('dlg').querySelector('.duo'));
}
function chat(x) {
  const log = logs[x.p.id] ??= [];
  show(`<div class="dh"><div><h2>${x.p.name}</h2><p>${score(x)} of 36 gunas</p></div>${CLOSE}</div><div id="log"></div><form id="chat"><input id="say" maxlength="300" placeholder="Write a message" aria-label="Message" autocomplete="off"><button class="go">Send</button></form>`);
  const put = () => $('log').innerHTML = `<p class="sys">${x.p.name} is a sample profile, so there won’t be a reply.</p>` + log.map(m => `<p>${esc(m)}</p>`).join('');
  put(); $('say').focus(); $('chat').onsubmit = e => { e.preventDefault(); const v = $('say').value.trim(); if (v) { log.push(v); $('say').value = ''; put(); if (tab === 'chats') draw(); } };
}
function leave(right) { // card flies off, then the choice is applied
  const c = $('card'), id = c.parentElement.querySelector('[data-like]').dataset.like, x = byId(id); if (c.dataset.gone) return; c.dataset.gone = 1;
  c.classList.remove('drag', 'tilt'); c.style.transform = `translate3d(${right ? 110 : -110}%, 0, 120px) rotateY(${right ? 55 : -55}deg) rotateZ(${right ? 10 : -10}deg)`; c.style.opacity = 0;
  setTimeout(() => { if (right) like(x); else { passed.add(x.p.id); draw(); } }, 300);
}
// 3D tilt that follows the mouse. Touch screens get the same depth while swiping.
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
function tilt(el, deg, ok = () => true) {
  if (calm) return;
  el.addEventListener('pointermove', e => {
    if (e.pointerType === 'touch' || !ok()) return;
    const r = el.parentElement.getBoundingClientRect(), b = el === $('card') ? r : el.getBoundingClientRect(), x = (e.clientX - b.left) / b.width - .5, y = (e.clientY - b.top) / b.height - .5;
    el.classList.add('tilt'); el.style.transform = `perspective(900px) rotateX(${-y * deg}deg) rotateY(${x * deg * 1.4}deg) scale(1.015)`;
    el.style.setProperty('--gx', (x + .5) * 100 + '%'); el.style.setProperty('--gy', (y + .5) * 100 + '%');
  });
  el.addEventListener('pointerleave', () => { if (ok()) { el.classList.remove('tilt'); el.style.transform = ''; } });
}
function petals(box) { // marigold petals tumble out from the middle
  if (calm) return;
  for (let i = 0; i < 34; i++) {
    const p = document.createElement('i'), a = Math.random() * Math.PI * 2, d = 120 + Math.random() * 260; p.className = 'petal';
    p.animate([{ transform: 'translate3d(0,0,0) scale(.2)', opacity: 1 }, { transform: `translate3d(${Math.cos(a) * d}px,${Math.sin(a) * d * .7 - 60}px,${Math.random() * 300 - 100}px) rotateX(${Math.random() * 720}deg) rotateY(${Math.random() * 720}deg)`, opacity: 1, offset: .55 }, { transform: `translate3d(${Math.cos(a) * d * 1.2}px,${Math.sin(a) * d * .7 + 260}px,0) rotateX(${900 * Math.random()}deg) rotateY(${900 * Math.random()}deg)`, opacity: 0 }], { duration: 2200 + Math.random() * 1400, delay: 380, easing: 'cubic-bezier(.15,.7,.4,1)', fill: 'both' }).onfinish = () => p.remove();
    if (i % 3) p.classList.add('o'); box.append(p);
  }
}
function swipe(c) {
  let x0 = null, dx = 0;
  tilt(c, 11, () => x0 === null && !c.dataset.gone);
  c.onpointerdown = e => { x0 = e.clientX; dx = 0; c.setPointerCapture(e.pointerId); c.classList.add('drag'); };
  c.onpointermove = e => { if (x0 === null || c.dataset.gone) return; dx = e.clientX - x0; c.style.transform = `translate3d(${dx}px, 0, 40px) rotateY(${Math.max(-40, Math.min(40, dx / 7))}deg) rotateZ(${dx / 30}deg)`; };
  c.onpointerup = c.onpointercancel = e => { if (x0 === null) return; x0 = null; c.classList.remove('drag'); if (e.type === 'pointerup' && Math.abs(dx) > 90) leave(dx > 0); else c.style.transform = ''; };
}
function back(n) { $('app').hidden = true; $('stage').hidden = false; goStep(n); scrollTo(0, 0); }
const DO = { again() { passed.clear(); draw(); }, wants: () => back(2), edit: () => back(0), out() { $('app').hidden = true; $('stage').hidden = false; $('stage').classList.remove('steps'); $('form').hidden = true; $('auth').hidden = false; setTab(false); scrollTo(0, 0); } };
document.addEventListener('click', e => {
  const t = e.target.closest('[data-like],[data-pass],[data-open],[data-chat],[data-tab],[data-do],[data-close]');
  if (!t) { if (e.target === $('dlg')) $('dlg').close(); return; } const d = t.dataset;
  if (d.like) { if (t.closest('.acts')) leave(true); else like(byId(d.like)); } else if (d.pass) leave(false); else if (d.open) open(byId(d.open)); else if (d.chat) chat(byId(d.chat)); else if (d.tab) enter(d.tab); else if (d.do) DO[d.do](); else $('dlg').close();
});
function sample() {
  photos = []; drawPhotos();
  cal = 'bs'; $('c-bs').checked = true; $('s-m').checked = true; months(); $('name').value = 'Sagar'; $('work').value = 'IT student'; $('y').value = 2055; $('m').value = 6; $('d').value = 21; $('time').value = '07:30'; $('time').disabled = $('notime').checked = false;
  place = town('Pokhara'); $('place').value = 'Pokhara, Nepal'; $('home').value = 'AU'; live(); find(read());
}
$('try').onclick = sample;

/* ---------- Place search ---------- */
const squash = s => s.toLowerCase().replace(/[^a-z0-9\u0900-\u097f]/g, '');
const INDEX = self.PLACES.map(p => [squash(p[0]), (p[0].toLowerCase().replace(/[^a-z]+/g, ' ') + ' ' + (p[6] || '')).split(' ').filter(Boolean)]);
function search(q) {
  q = squash(q); if (!q) return self.PLACES.slice(0, 8);
  const hit = []; INDEX.forEach(([n, w], i) => { if (n.startsWith(q) || w.some(x => x.startsWith(q))) hit.push([self.PLACES[i][1] === 'NP' ? 0 : 1, -self.PLACES[i][5], i]); });
  return hit.sort((a, b) => a[0] - b[0] || a[1] - b[1]).slice(0, 8).map(h => self.PLACES[h[2]]);
}
{
  const box = $('place'), list = $('list'); let found = [], at = 0;
  const close = () => { list.hidden = true; box.setAttribute('aria-expanded', 'false'); };
  const draw = () => { list.innerHTML = found.map((p, i) => `<li role="option" data-i="${i}" aria-selected="${i === at}">${esc(p[0])} <small>${esc(land(p[1]))}</small></li>`).join('') || '<li>No match. Try the nearest larger town.</li>'; list.hidden = false; box.setAttribute('aria-expanded', 'true'); list.children[at]?.scrollIntoView({ block: 'nearest' }); };
  const pick = i => { if (!found[i]) return; place = found[i]; box.value = place[0] + ', ' + land(place[1]); close(); live(); };
  box.oninput = () => { place = null; found = search(box.value); at = 0; draw(); };
  box.onfocus = () => { if (!place) { found = search(box.value); at = 0; draw(); } };
  box.onblur = () => { if (!list.hidden && box.value && !place) pick(at); close(); };
  box.onkeydown = e => { if (list.hidden) return; if (/^Arrow(Up|Down)$/.test(e.key)) { e.preventDefault(); at = (at + (e.key === 'ArrowDown' ? 1 : -1) + found.length) % (found.length || 1); draw(); } else if (e.key === 'Enter') { e.preventDefault(); pick(at); } else if (e.key === 'Escape') close(); };
  list.onpointerdown = e => e.preventDefault(); list.onclick = e => { const li = e.target.closest('[data-i]'); if (li) pick(+li.dataset.i); };
}
$('home').innerHTML = ['AU', 'NP', 'US', 'GB', 'CA', 'JP', 'IN', 'NZ', 'AE', 'QA', 'MY', 'KR'].map(c => `<option value="${c}">${land(c)}</option>`).join('');
for (const c of ['bs', 'ad']) $('c-' + c).onchange = () => {
  const a = readDate(); cal = c; months();
  if (a) { let v = a; if (c === 'bs') { const n = new ND(new Date(a[0], a[1] - 1, a[2])); v = [n.getYear(), n.getMonth() + 1, n.getDate()]; } ['y', 'm', 'd'].forEach((f, i) => $(f).value = v[i]); } live();
};
$('form').addEventListener('input', live);
$('notime').addEventListener('change', e => { $('time').disabled = e.target.checked; live(); });
months(); live();
})();
