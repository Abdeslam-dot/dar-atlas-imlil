{
const $ = id => document.getElementById(id), all = q => [...document.querySelectorAll(q)];
const PHONE = '212676738329', PRICE = { deluxe: 96, standard: 65, family: 120 }, SLEEPS = { deluxe: 2, standard: 2, family: 4 }; /* standard and family are example prices */
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ---------- Languages: English lives in the HTML, French here ---------- */
const FR = {
n1:'Votre guide',n2:"L'ascension",n3:'Chambres',n4:'Nous trouver',n5:'Réserver',
h1:"Une maison d'hôtes familiale à Imlil, tenue par un guide de montagne.",h2:'Choisir vos dates',h3:"Voir l'ascension",
g1:'Votre hôte est votre guide de montagne',g2:"Vous dormez chez lui, vous prenez le petit-déjeuner préparé par sa famille, puis vous partez à pied depuis la porte. Celui qui connaît votre chambre connaît aussi le sentier.",g3:"Il adapte la marche à votre rythme : quelques heures entre les villages, ou deux jours jusqu'au plus haut sommet d'Afrique du Nord. À la maison, on parle arabe, anglais, français et espagnol.",g4:"Vous montez au Toubkal ? Un guide local est obligatoire et les passeports sont contrôlés sur le sentier. Gardez le vôtre avec vous.",g5:'Choisir une randonnée',
t1:"Trois façons de marcher d'ici",t2:'Journée dans la vallée',t3:"Vergers, terrasses et villages berbères autour d'Imlil, retour à la maison pour le dîner.",t4:"Une journée, facile à modérée, toute l'année",t5:'Ajouter à mon séjour',t6:'De village en village',t7:"Par les cols entre deux vallées voisines, avec une nuit dans un village en chemin.",t8:'Deux jours, modérée, idéale de mars à novembre',t9:'Sommet du Toubkal',t10:"Marche jusqu'au refuge le premier jour, 4 167 m le matin du deuxième, puis retour à la maison.",t11:"Deux jours, exigeante, idéale à la fin du printemps et au début de l'automne. Crampons et piolet en hiver.",t12:"Randonnées proposées pour cet aperçu. L'hôte confirme les itinéraires et donne le prix selon vos dates et votre groupe.",
r1:'Des chambres face aux montagnes',r2:'Chambre deluxe avec balcon',r3:'la nuit pour 2, taxes comprises (prix habituel 120 €)',r4:'Demander cette chambre',r5:'Chambre double ou twin',r7:'Une chambre simple et chaleureuse pour deux, après une journée de marche.',r8:'Chambre familiale',r9:'Un lit double et deux lits simples, pour quatre personnes.',r10:'Le prix de la chambre deluxe est celui affiché sur Booking.com le 29 décembre 2026. Les deux autres sont des exemples pour cet aperçu.',r11:'la nuit pour 2 (prix d’exemple)',r12:'la nuit pour 4 (prix d’exemple)',
f1:'Lit double ou lits jumeaux',f2:'Balcon',f3:'Salle de bains privée',f4:'Vue montagne',f5:'Climatisation',f6:'2 personnes',f7:'4 personnes',f8:'Enfants bienvenus',
s1:'Wi-Fi gratuit',s2:'Toit-terrasse',s3:'Jardin',s4:'Restaurant',s5:'Parking',s6:'Navette aéroport (payante)',s7:'Arrivée dès 12 h',
b1:"Un petit-déjeuner berbère avant l'ascension",b2:"Pains chauds, œufs, miel, olives et thé à la menthe, servis au salon ou sur la terrasse. Les voyageurs disent qu'il tient une bonne partie de la journée.",b3:"Le restaurant prépare aussi le déjeuner et le dîner, avec des plats végétariens, véganes et halal. Dites-nous le matin si vous aurez faim le soir.",
v1:'La maison et sa vallée',c1:'La terrasse en automne',c2:"Villages de la vallée d'Imlil",c3:"L'allée du jardin jusqu'à la porte",c4:"Soir d'hiver, la neige au-dessus des noyers",c5:'Les marches en pierre à côté de la maison',c6:"Les vergers au début de l'été",c7:'La table est prête',
d1:'Comment trouver la maison',d2:"Dar Atlas se trouve au Douar Ait Souka, à environ 15 minutes à pied du centre d'Imlil. La fin est un court sentier qui monte depuis la route. Envoyez un WhatsApp en arrivant à Imlil pour prévenir la famille.",d3:'Ouvrir dans Google Maps',d4:'66 km de route',d5:'15 min à pied',
e1:'sur 5 sur Google, 297 avis. Les lire',e2:'sur 5 sur Tripadvisor, 77 avis. Les lire',
k1:'Demandez vos dates',k2:"Remplissez ces champs : votre demande s'ouvre dans WhatsApp, prête à envoyer. La famille répond pour confirmer la chambre et le prix.",k3:'Arrivée',k4:'Départ',k5:'Personnes',k6:'Votre nom',k7:'Chambre',k8:'Randonnée',k9:'Ouvrir dans WhatsApp',k10:'Ou écrivez à',
o1:"Maison d'hôtes et restaurant berbère<br>Douar Ait Souka, Imlil 42152, Maroc",o2:"Aperçu du site préparé par Max Reach pour validation par le propriétaire. Textes, chambres, prix et photos seront confirmés avant la mise en ligne.",
a1:"Maison d'hôtes Dar Atlas, murs orange et balcons bleus au-dessus des noyers, le village et les montagnes derrière",a2:'Selfie sur le sentier avec trois randonneurs souriants, montagnes derrière',a3:"L'ascension de Dar Atlas au sommet du Toubkal",a4:'Lit double à couverture rouge et noire, lanternes et tapis berbère au mur',a5:'Quatre vues de chambre twin avec couvertures rouge, bleue, verte et violette',a6:"Terrasse de la maison au-dessus de la vallée d'Imlil",a7:'Table du petit-déjeuner : touchez un plat pour voir son nom',a8:'Photo précédente',a9:'Photo suivante',a10:'Trajet de Marrakech à Imlil, puis à pied jusqu’à Dar Atlas',a11:'Moins de personnes',a12:'Plus de personnes',a13:'Écrire à Dar Atlas sur WhatsApp'};
const X = {
en:{rooms:{deluxe:'Deluxe room with balcony',standard:'Double or twin room',family:'Family room'},treks:{none:'No trek for now',day:'Valley day walk',village:'Village to village, 2 days',toubkal:'Toubkal summit, 2 days'},
 hi:'Hello Dar Atlas, I would like to book a stay.',l:['Arrival','Departure','Guests','Room','Trek','Name'],nights:n=>n+(n>1?' nights':' night'),pick:'(choose a date)',tot:(p,n)=>`€${p} for ${n}, before confirmation`,err:'Choose a departure date after your arrival.',need:'Choose your arrival and departure dates first.',cap:(n,k)=>`For ${n} guests you need ${k} rooms of this type. Total shown for all rooms.`,
 dishes:['Msemen flatbread','Mint tea','Honey','Eggs','Olives','Tagine','Olive oil'],
 stops:[['Dar Atlas, Imlil','Lace your boots at the front door. The path starts between walnut trees.'],['Aroumd','The last big village. Passports and guides are checked near here before the trail climbs.'],['Sidi Chamharouch','A small shrine beside the stream, with tea stalls. Time for a rest before the steep part.'],['Toubkal refuge','Five to six hours after leaving, a hot meal and an early night under the stars.'],['Toubkal summit','Sunrise on the highest point in North Africa. Then back down to the house for mint tea.']]},
fr:{rooms:{deluxe:'Chambre deluxe avec balcon',standard:'Chambre double ou twin',family:'Chambre familiale'},treks:{none:'Pas de randonnée pour le moment',day:'Journée dans la vallée',village:'De village en village, 2 jours',toubkal:'Sommet du Toubkal, 2 jours'},
 hi:'Bonjour Dar Atlas, je souhaite réserver un séjour.',l:['Arrivée','Départ','Personnes','Chambre','Randonnée','Nom'],nights:n=>n+(n>1?' nuits':' nuit'),pick:'(choisissez une date)',tot:(p,n)=>`${p} € pour ${n}, avant confirmation`,err:"Choisissez un départ après la date d'arrivée.",need:"Choisissez d'abord vos dates d'arrivée et de départ.",cap:(n,k)=>`Pour ${n} personnes, il faut ${k} chambres de ce type. Total affiché pour toutes les chambres.`,
 dishes:['Msemen','Thé à la menthe','Miel','Œufs','Olives','Tajine',"Huile d'olive"],
 stops:[['Dar Atlas, Imlil','Lacez vos chaussures devant la porte. Le sentier commence entre les noyers.'],['Aroumd','Le dernier grand village. Passeports et guides sont contrôlés près d’ici avant la montée.'],['Sidi Chamharouch','Un petit sanctuaire au bord du torrent, avec des buvettes. Une pause avant la pente raide.'],['Refuge du Toubkal','Cinq à six heures après le départ, un repas chaud et une nuit courte sous les étoiles.'],['Sommet du Toubkal',"Lever du soleil sur le point culminant de l'Afrique du Nord. Puis retour à la maison pour un thé à la menthe."]]}};
const EN = {};
all('[data-i]').forEach(e => EN[e.dataset.i] ??= e.innerHTML);
all('[data-a]').forEach(e => EN[e.dataset.a] = e.alt || e.getAttribute('aria-label'));
let lang = 'en';
const store = (k, v) => { try { return v === undefined ? sessionStorage.getItem(k) : sessionStorage.setItem(k, v) } catch { return null } };

/* ---------- Climb scene ---------- */
const W = 1000, H = 2700, NS = 'http://www.w3.org/2000/svg';
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t), hex = h => [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16)), rgb = c => `rgb(${c.map(v => Math.max(0, Math.min(255, v)) | 0)})`;
const ramp = (stops, t) => { let i = 1; while (i < stops.length - 1 && t > stops[i][0]) i++; const [a, b] = [stops[i - 1], stops[i]]; return mix(hex(a[1]), hex(b[1]), Math.max(0, Math.min(1, (t - a[0]) / (b[0] - a[0])))) };
const ROCK = [[0, '#2d7a3c'], [.13, '#4d8a3e'], [.24, '#c98a50'], [.4, '#b9683f'], [.55, '#8d5a56'], [.68, '#7c7892'], [.76, '#c9d5ea'], [1, '#ffffff']];
const TOP = 190, half = t => 26 + 900 * Math.pow(1 - t, .82);
{
  const rows = 34, cols = 13, P = [];
  for (let r = 0; r <= rows; r++) { const t = r / rows, y = H - t * (H - TOP), hw = half(t); P.push(Array.from({ length: cols + 1 }, (_, c) => { const u = c / cols * 2 - 1, e = r === rows; return { x: W / 2 + u * hw + (e ? 0 : (rnd() - .5) * hw * .13), y: y + (e ? Math.abs(u) * 26 : (rnd() - .5) * 60), z: rnd() * 1.2 + Math.cos(u * 1.6 + t * 5) * .9, t } })) }
  let tri = '';
  const face = (a, b, c) => { const m = (a.t + b.t + c.t) / 3, w = Math.max(60, half(m) * .16), lx = ((b.z - a.z) * (c.y - a.y) - (c.z - a.z) * (b.y - a.y)) / (w * 74), L = 1 + Math.max(-.26, Math.min(.2, lx * .16 + (rnd() - .5) * .07)); const k = ramp(ROCK, Math.max(0, Math.min(1, m + (rnd() - .5) * .06))).map(v => v * L), f = rgb(k); tri += `<path d="M${a.x | 0} ${a.y | 0}L${b.x | 0} ${b.y | 0}L${c.x | 0} ${c.y | 0}z" fill="${f}" stroke="${f}"/>` };
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const [a, b, d, e] = [P[r][c], P[r][c + 1], P[r + 1][c], P[r + 1][c + 1]]; if ((r + c) % 2) { face(a, b, d); face(b, e, d) } else { face(a, e, d); face(a, b, e) } }
  const ridge = (y0, amp, col, s) => { let d = `M-900 ${H}V${y0}`; for (let x = -900; x <= 1900; x += 95) d += `L${x} ${y0 - Math.abs(Math.sin(x * s)) * amp - rnd() * 60 | 0}`; return `<path d="${d}V${H}z" fill="${col}"/>` };
  const tree = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-3 0h6v-22h-6z" fill="#5b3a22"/><circle cx="-12" cy="-28" r="15" fill="#1f6a33"/><circle cx="12" cy="-30" r="16" fill="#2b8040"/><circle cy="-42" r="17" fill="#3a9950"/></g>`;
  const box = (x, y, w, h, c = '#d98a58') => `<path d="M${x} ${y}h${w}v${-h}h${-w}z" fill="${c}"/><path d="M${x + w * .62} ${y}h${w * .38}v${-h}h${-w * .38}z" fill="#00000022"/><path d="M${x + w * .18} ${y - h * .4}h${w * .2}v${-h * .28}h${-w * .2}z" fill="#3b2233"/>`;
  const PTS = [[505, 2585], [600, 2500], [690, 2420], [560, 2330], [430, 2262], [360, 2170], [500, 2090], [640, 2010], [560, 1920], [420, 1850], [350, 1750], [480, 1660], [610, 1570], [500, 1470], [390, 1390], [470, 1290], [570, 1210], [480, 1110], [410, 1020], [500, 930], [570, 830], [490, 740], [440, 640], [510, 540], [535, 440], [490, 340], [500, 214]];
  let d = `M${PTS[0]}`; for (let i = 0; i < PTS.length - 1; i++) { const p = PTS[i - 1] || PTS[i], a = PTS[i], b = PTS[i + 1], n = PTS[i + 2] || b; d += `C${a[0] + (b[0] - p[0]) / 6} ${a[1] + (b[1] - p[1]) / 6} ${b[0] - (n[0] - a[0]) / 6} ${b[1] - (n[1] - a[1]) / 6} ${b[0]} ${b[1]}` }
  let deco = ''; for (let i = 0; i < 46; i++) { const y = 2690 - rnd() * 330, x = -330 + rnd() * 1660; if (Math.abs(x - 560) > 190 || y > 2650) deco += tree(x | 0, y | 0, .8 + rnd() * .7) }
  const village = [[250, 0, 60, 44], [205, 14, 54, 38], [300, 10, 58, 50], [262, 44, 66, 44], [330, 52, 50, 36], [212, 58, 48, 40], [180, 40, 40, 30]].map(([x, y, w, h], i) => box(x, 2250 + y, w, h, ['#d98a58', '#c8764a', '#e09b6b'][i % 3])).join('');
  const house = `<g transform="translate(395 2612)"><path d="M0 0h104v-96H0z" fill="#ef8a43"/><path d="M68 0h36v-96H68z" fill="#d06f2f"/><path d="M14-14h20v-30H14zM14-56h20v-24H14zM46 0h16v-28H46z" fill="#24345f"/><path d="M8-14h32v-14H8zM8-56h32v-13H8zM-2-96h108v-12H-2z" fill="none" stroke="#1637c4" stroke-width="4"/><path d="M58-108v-20h42v20" fill="none" stroke="#c9103a" stroke-width="3"/></g>`;
  const shrine = `<g transform="translate(610 1912)"><path d="M0 0h50v-30H0z" fill="#fff"/><path d="M8-30a17 17 0 0 1 34 0z" fill="#fff"/><path d="M20 0h11v-16H20z" fill="#1c5f31"/><path d="M58 0h34v-20H58z" fill="#b9683f"/></g>`;
  const refuge = `<g transform="translate(300 1030)"><path d="M0 0h88v-46H0z" fill="#8a7f86"/><path d="M-6-46l50-28 50 28z" fill="#5a5264"/><g id="lamps" fill="#ffe08a"><path d="M10-14h14v-16H10zM36-14h14v-16H36zM62-14h14v-16H62z"/></g></g>`;
  const summit = `<path d="M500 122l-24 82h48z" fill="none" stroke="#c9103a" stroke-width="5" stroke-linejoin="round"/><path d="M487 166h26" stroke="#c9103a" stroke-width="5"/>`;
  $('world').innerHTML = `<svg viewBox="0 0 ${W} ${H}" xmlns="${NS}"><g id="far">${ridge(1500, 330, '#a9c8ea', .0052)}${ridge(1900, 300, '#86a9d2', .0071)}</g>${tri}<path d="M-900 ${H - 40}H1900V${H + 900}H-900z" fill="#2d7a3c"/>${deco}${village}${house}${shrine}${refuge}${summit}<path d="${d}" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="5" stroke-dasharray="2 14" stroke-linecap="round"/><path id="tr1" d="${d}" fill="none" stroke="#c9103a" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><g id="wk"><g id="wf"><circle r="34" cy="-26" fill="#fff"/><path d="M-12-22c-4-16 2-22 8-22l-1 24z" fill="#1637c4"/><path d="M-5-44h12l3 24H-5z" fill="#ef8a43"/><circle cx="4" cy="-51" r="7" fill="#8b5a3c"/><path d="M-4-53a8 8 0 0 1 16 0z" fill="#e4d51c"/><path id="l1" d="M0-21L-5-2" stroke="#101c3d" stroke-width="5" stroke-linecap="round"/><path id="l2" d="M3-21L9-2" stroke="#101c3d" stroke-width="5" stroke-linecap="round"/><path d="M8-36l9 12M17-32l3 30" stroke="#101c3d" stroke-width="2.500" stroke-linecap="round"/></g></g></svg>`;
}
{ let s = ''; for (let i = 0; i < 90; i++) s += `<circle cx="${(rnd() * 100).toFixed(1)}%" cy="${(rnd() * 80).toFixed(1)}%" r="${(rnd() * 1.4 + .5).toFixed(1)}" fill="#fff"/>`; $('stars').innerHTML = s }
const path = $('tr1'), LEN = path.getTotalLength(), ALT = [1740, 1900, 2310, 3207, 4167], STOPY = [2585, 2262, 1920, 1020, 214];
const AT = STOPY.map(y => { let best = 0, bd = 1e9; for (let i = 0; i <= 600; i++) { const v = Math.abs(path.getPointAtLength(LEN * i / 600).y - y); if (v < bd) { bd = v; best = i / 600 } } return best }); AT[0] = 0; AT[4] = 1;
path.style.strokeDasharray = LEN;
const SKY1 = [[0, '#4fa4f6'], [.45, '#3f86dc'], [.62, '#e07a4a'], [.74, '#0f1f5e'], [.86, '#101d58'], [1, '#3c78d8']], SKY2 = [[0, '#d2eaff'], [.45, '#bfe0ff'], [.62, '#ffd29a'], [.74, '#2a3f8f'], [.86, '#4a4f9c'], [1, '#ffc58a']], NIGHT = [[0, 0], [.55, 0], [.72, .42], [.84, .42], [1, 0]];
const lin = (s, t) => { let i = 1; while (i < s.length - 1 && t > s[i][0]) i++; const [a, b] = [s[i - 1], s[i]]; return a[1] + (b[1] - a[1]) * Math.max(0, Math.min(1, (t - a[0]) / (b[0] - a[0]))) };
let stop = -1, lastX = 0;
const fmt = n => n.toLocaleString(lang === 'fr' ? 'fr-FR' : 'en-GB') + ' m';
const showStop = i => { stop = i; const [a, b] = X[lang].stops[i]; $('st').textContent = a; $('sp').textContent = b; all('#dots button').forEach((e, k) => e.classList.toggle('on', k <= i)) };
/* every stop holds for a moment, then the walker moves on */
const walk = p => { const q = Math.max(0, Math.min(.9999, p)) * 4.5 - .2, i = Math.max(0, Math.min(3, Math.floor(q))), f = Math.max(0, Math.min(1, (q - i - .12) / .76)); return [i, f * f * (3 - 2 * f)] };
function climb() {
  const s = $('climb'), r = s.getBoundingClientRect(), vh = $('cam').offsetHeight; if (r.top > vh || r.bottom < 0) return;
  const [i, f] = walk(-r.top / (r.height - vh)), t = AT[i] + (AT[i + 1] - AT[i]) * f, pt = path.getPointAtLength(LEN * t), k = $('world').offsetWidth / W, small = innerWidth <= 860;
  const y = Math.min(vh * (small ? .3 : .06), Math.max(vh * (small ? .66 : 1) - H * k, vh * (small ? .42 : .56) - pt.y * k));
  $('world').style.transform = `translate3d(${small ? (W / 2 - pt.x) * k * .7 : 0}px,${y}px,0)`;
  $('far').setAttribute('transform', `translate(0 ${-t * 900})`);
  path.style.strokeDashoffset = LEN * (1 - t);
  $('wk').setAttribute('transform', `translate(${pt.x} ${pt.y})`);
  if (Math.abs(pt.x - lastX) > .4) { $('wf').setAttribute('transform', `scale(${pt.x < lastX ? -1 : 1} 1)`); lastX = pt.x }
  const g = Math.sin(t * 420) * 6; $('l1').setAttribute('d', `M0-21L${-2 - g}-2`); $('l2').setAttribute('d', `M3-21L${4 + g}-2`);
  $('alt').textContent = fmt(Math.round(ALT[i] + (ALT[i + 1] - ALT[i]) * f));
  const p = (i + f) / 4; $('sky').style.background = `linear-gradient(${rgb(ramp(SKY1, p))},${rgb(ramp(SKY2, p))})`;
  const n = lin(NIGHT, p); $('night').style.opacity = n; $('stars').style.opacity = n * 2; $('sun').style.opacity = Math.max(0, (p - .93) / .07);
  const now = f > .5 ? i + 1 : i; if (now !== stop) showStop(now);
}
$('dots').innerHTML = ALT.map(() => '<button type="button"></button>').join('');
all('#dots button').forEach((b, i) => b.onclick = () => { const s = $('climb'); scrollTo({ top: s.offsetTop + (s.offsetHeight - innerHeight) * Math.min(1, (i + .2) / 4.5), behavior: calm ? 'auto' : 'smooth' }) });

/* ---------- Scroll ---------- */
const title = document.querySelector('.hero h1'), front = document.querySelector('.hero .fr');
let tick = 0;
const onScroll = () => { tick = 0; const y = scrollY; $('nav').classList.toggle('on', y > innerHeight * .72); if (y < innerHeight && !calm) { title.style.transform = `translateY(${y * .42}px)`; front.style.marginTop = y * .12 + 'px' } climb(); const c = $('climb').getBoundingClientRect(), b = $('book').getBoundingClientRect(); $('fab').classList.toggle('hid', y < innerHeight * .5 || (c.top < innerHeight * .5 && c.bottom > innerHeight * .6 && innerWidth <= 860) || (b.top < innerHeight * .7 && b.bottom > 80)) };
addEventListener('scroll', () => tick ||= requestAnimationFrame(onScroll), { passive: true }); addEventListener('resize', onScroll);
const seen = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); seen.unobserve(e.target) } }), { threshold: .35 }); seen.observe($('fd'));

/* ---------- Rooms ---------- */
const rooms = [...$('rl').children], pics = all('#ph img');
rooms.forEach((li, i) => li.querySelector('.h').onclick = () => { if (li.classList.contains('on')) return; rooms.forEach((o, k) => { o.classList.toggle('on', k === i); o.querySelector('.h').setAttribute('aria-expanded', k === i) }); pics.forEach(p => { p.classList.toggle('was', p.classList.contains('on')); p.classList.remove('on') }); pics[i].classList.remove('was'); void pics[i].offsetWidth; pics[i].classList.add('on') });

/* ---------- Breakfast ---------- */
const SPOTS = [[50.6, 15.7], [87.5, 27, 'r'], [51.5, 61], [45, 43], [66, 57], [10.5, 64, 'l'], [90.5, 68, 'r']];
$('pl').innerHTML = SPOTS.map(([x, y, c]) => `<button type="button" class="${c || ''}" style="left:${x}%;top:${y}%"><span></span></button>`).join('');
all('#pl button').forEach(b => b.onclick = () => all('#pl button').forEach(o => o.classList.toggle('on', o === b && !b.classList.contains('on'))));

/* ---------- Gallery ---------- */
const gl = $('gl'), move = s => gl.scrollBy({ left: s * Math.min(gl.clientWidth * .7, 560), behavior: calm ? 'auto' : 'smooth' });
$('pv').onclick = () => move(-1); $('nx').onclick = () => move(1);
gl.onkeydown = e => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); move(e.key === 'ArrowRight' ? 1 : -1) } };

/* ---------- Booking ---------- */
const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`, day = s => { const [y, m, d] = s.split('-'); return new Date(y, m - 1, d) }, plus = (s, n) => { const d = day(s); d.setDate(d.getDate() + n); return iso(d) };
const nice = s => s ? day(s).toLocaleDateString(lang === 'fr' ? 'fr-FR' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) : X[lang].pick;
$('ci').min = iso(new Date()); $('co').min = plus($('ci').min, 1);
let ready = false;
function draw() {
  const L = X[lang], a = $('ci').value, b = $('co').value, n = a && b ? Math.round((day(b) - day(a)) / 864e5) : 0, ro = $('ro').value, tr = $('tr').value, g = +$('gu').value, nr = Math.ceil(g / SLEEPS[ro]);
  const v = [nice(a), nice(b) + (n > 0 ? ` (${L.nights(n)})` : ''), g, L.rooms[ro], L.treks[tr], $('nm').value.trim()];
  const m = L.hi + '\n\n' + L.l.map((k, i) => v[i] === '' || (i === 4 && tr === 'none') ? '' : k + (lang === 'fr' ? ' : ' : ': ') + v[i]).filter(Boolean).join('\n');
  ready = n > 0; $('msg').textContent = m; $('er').textContent = a && b && n <= 0 ? L.err : '';
  $('tot').textContent = n > 0 ? L.tot(PRICE[ro] * n * nr, L.nights(n)) + (nr > 1 ? '. ' + L.cap(g, nr) : '') : '';
  $('go').href = `https://wa.me/${PHONE}?text=${encodeURIComponent(m)}`;
  store('dar', JSON.stringify({ ci: a, co: b, gu: g, ro, tr, nm: $('nm').value, lang }));
}
$('go').onclick = e => { if (!ready) { e.preventDefault(); $('er').textContent = $('ci').value && $('co').value ? X[lang].err : X[lang].need; ($('ci').value ? $('co') : $('ci')).focus() } };
$('ci').onchange = () => { if ($('ci').value) { const nx = plus($('ci').value, 1); $('co').min = nx; if (!$('co').value || $('co').value < nx) $('co').value = nx } draw() };
$('co').onchange = $('ro').onchange = $('tr').onchange = $('nm').oninput = draw;
$('gm').onclick = () => { $('gu').value = Math.max(1, $('gu').value - 1); draw() }; $('gp').onclick = () => { $('gu').value = Math.min(14, +$('gu').value + 1); draw() };
$('f').onsubmit = e => e.preventDefault();
const toBook = () => $('book').scrollIntoView();
all('[data-room]').forEach(b => b.onclick = () => { $('ro').value = b.dataset.room; draw(); toBook() });
all('[data-trek]').forEach(b => b.onclick = () => { $('tr').value = b.dataset.trek; draw(); toBook() });

/* ---------- Apply language ---------- */
function setLang(l) {
  lang = l; document.documentElement.lang = l; const T = l === 'fr' ? FR : EN;
  all('[data-i]').forEach(e => e.innerHTML = T[e.dataset.i]);
  all('[data-a]').forEach(e => e.tagName === 'IMG' ? e.alt = T[e.dataset.a] : e.setAttribute('aria-label', T[e.dataset.a]));
  all('.gl figure').forEach(f => f.firstElementChild.alt = f.lastElementChild.textContent);
  all('#lang button').forEach(b => b.setAttribute('aria-pressed', b.dataset.l === l));
  for (const [id, k] of [['ro', 'rooms'], ['tr', 'treks']]) { const v = $(id).value; $(id).innerHTML = Object.entries(X[l][k]).map(([a, b]) => `<option value="${a}">${b}</option>`).join(''); if (v) $(id).value = v }
  all('#pl span').forEach((s, i) => s.textContent = X[l].dishes[i]); all('#dots button').forEach((b, i) => b.setAttribute('aria-label', X[l].stops[i][0]));
  all('[data-p]').forEach(e => e.textContent = l === 'fr' ? e.dataset.p + '\u00a0€' : '€' + e.dataset.p);
  $('alt').textContent = fmt(ALT[Math.max(0, stop)]); showStop(Math.max(0, stop)); draw(); climb();
}
all('#lang button').forEach(b => b.onclick = () => setLang(b.dataset.l));
let was = {}; try { was = JSON.parse(store('dar')) || {} } catch {}
setLang(was.lang === 'fr' ? 'fr' : 'en');
for (const k of ['ci', 'co', 'gu', 'ro', 'tr', 'nm']) if (was[k]) $(k).value = was[k];
draw(); onScroll();
}
