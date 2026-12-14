// Zero-dependency static build:  node build.mjs  ->  dist/
import { readFileSync, writeFileSync, appendFileSync, existsSync, rmSync, mkdirSync, cpSync } from 'node:fs';
import * as C from './src/content.mjs';
import { FILMS, FILM_BESIDE } from './src/films.mjs';
import { CHAPTERS, STOPS } from './src/tour.mjs';
import { BESIDE, GOVERNOR_PICTURES, ROWS, TURBANED } from './src/placing.mjs';

const credits = JSON.parse(readFileSync(new URL('./src/photos.json', import.meta.url)));
const out = new URL('./dist/', import.meta.url);
// The unlicensed headline font stays in private/, which git ignores. `OSWALD=1 node build.mjs` builds what the public gets.
const hidden = new URL('./private/', import.meta.url);
const MUSTOPHA = !process.env.OSWALD && existsSync(new URL('mustopha.otf', hidden));
const SITE = 'Ibrahim Sulu-Gambari';
const LINE = 'Judge. Scholar. Emir.';
const BASE = 'https://bn-bushra.github.io/emir-of-ilorin/';
const ISSUES = 'https://github.com/Bn-Bushra/emir-of-ilorin/issues';
const now = new Date();
const reign = now.getFullYear() - 1995 - (now < new Date(now.getFullYear(), 7, 28) ? 1 : 0);

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function cite(keys, label = '') {
  return keys.map(k => {
    if (!C.SOURCES[k]) throw new Error(`Unknown source "${k}" ${label}`);
    const [name, url] = C.SOURCES[k];
    return `<a class="link" href="${esc(url)}" target="_blank" rel="noopener">${esc(name)}</a>`;
  }).join(' · ');
}
const mustCite = (keys, label) => {
  if (!keys?.length) throw new Error(`No source for "${label}"`);
  return `<p class="cite">${cite(keys, label)}</p>`;
};

// Commons pictures are described in content.mjs; posted pictures carry their own caption in photos.json.
const POS = { 'emir-66': '50% 72%', 'emir-39': '62% 50%', 'emir-05': '30% 30%', 'emir-70': '50% 60%', 'emir-76': '0 0', 'emir-16': '70% 40%', 'emir-01': '60% 10%', 'emir-03': '50% 5%', 'sarkin-gobir': '50% 22%', nagode: '50% 22%', shagaya: '50% 12%', baraje: '50% 25%', jonathan: '50% 15%', buhari: '50% 20%', 'aisha-buhari': '50% 12%', ahmed: '50% 20%', abdulsalami: '50% 15%', 'jay-z': '10% 50%' };
const day = d => /^\d{4}-\d\d$/.test(d) ? new Date(d + '-15').toLocaleDateString('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' }) : /^\d{4}-\d\d-\d\d/.test(d) ? new Date(d.slice(0, 10) + 'T12:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }) : d;
function look(key) {
  const c = credits[key];
  return C.PHOTOS[key] ?? (c?.caption && [c.caption, c.alt, `${c.licenseUrl || c.license === 'Public domain' ? 'Photograph by' : 'Published by'} ${c.artist}, ${day(c.date)}.`, POS[key] ?? '50% 30%']);
}

function photo(key, { cls = '', sizes = '100vw', eager = false, info = true, decorative = false } = {}) {
  const c = credits[key], p = look(key);
  if (!c || !p) throw new Error(`Missing photo "${key}"`);
  const [caption, alt, desc, pos] = p, f = w => `media/photos/${key}-${w}.webp`;
  return `<figure class="photo ${cls}"${info ? ` data-photo data-caption="${esc(caption)}" data-desc="${esc(desc)}" data-credit="${esc(c.artist)}" data-license="${esc(c.license)}" data-source="${esc(c.source)}" data-full="${f(c.widths.at(-1))}"` : ''}>
<img src="${f(c.widths[0])}" srcset="${c.widths.map(w => `${f(w)} ${w}w`).join(', ')}" sizes="${sizes}" width="${c.w}" height="${c.h}" alt="${decorative ? '' : esc(alt)}" style="object-position:${pos}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">
${info ? `<button type="button" class="photo__info" aria-label="About this photograph: ${esc(caption)}"><span aria-hidden="true">i</span></button>` : ''}</figure>`;
}

// Menu groups: [heading, [[file, label, menu picture], ...]]
const GROUPS = [
  ['The man', [['story', 'Story', 'market'], ['reign', 'The reign', 'emir-44'], ['visits', 'Visits', 'emir-05'], ['offices', 'Offices', 'sword']]],
  ['The emirate', [['emirate', 'The Emirate', 'aerial'], ['tour', 'Palace tour', 'palace'], ['chiefs', 'Chiefs and titles', 'guards']]],
  ['The record', [['media', 'Films and pictures', 'riders'], ['voices', 'Voices', 'trumpet'], ['questions', 'Questions', 'greeting'], ['sources', 'Sources', 'abdulkadir']]],
];
const NAV = GROUPS.flatMap(g => g[1]);

function page(file, title, desc, body, { dark = false } = {}) {
  const link = ([h, t]) => `<li><a class="link" href="${h}.html"${file === h ? ' aria-current="page"' : ''}>${t}</a></li>`;
  const full = file === 'index' ? `${SITE} · ${LINE}` : `${title} · ${SITE}`;
  return `<!doctype html>
<html lang="en-NG">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(full)}</title><meta name="description" content="${esc(desc)}">
<meta property="og:title" content="${esc(full)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:type" content="website">
<meta property="og:url" content="${BASE}${file === 'index' ? '' : file + '.html'}"><meta property="og:image" content="${BASE}media/share.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0b0b0b"><link rel="icon" href="favicon.ico" sizes="32x32"><link rel="icon" href="favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="apple-touch-icon.png"><link rel="manifest" href="site.webmanifest">
<link rel="preload" href="${MUSTOPHA ? 'fonts/mustopha.otf' : 'fonts/oswald-latin.woff2'}" as="font" type="font/${MUSTOPHA ? 'otf' : 'woff2'}" crossorigin>
<link rel="stylesheet" href="css/site.css"><script>document.documentElement.classList.add('js')</script><script src="js/site.js" defer></script>
</head>
<body class="${dark ? 'ink' : 'paper'}">
<a class="skip" href="#main">Skip to content</a>
<header class="bar ink"><a href="index.html" class="bar__home" aria-label="${SITE}, home"><img class="bar__mark" src="media/mark.webp" width="32" height="32" alt=""><span class="display">Sulu-Gambari</span></a>
<div class="bar__end"><a class="link bar__extra" href="reign.html">The reign</a><a class="link bar__extra" href="emirate.html">The Emirate</a><button type="button" class="kicker bar__menu" aria-controls="nav" aria-expanded="false"><span data-label>Menu</span><span class="bars" aria-hidden="true"></span></button></div></header>
<nav id="nav" class="nav ink" aria-label="Site" hidden><div class="nav__frames" aria-hidden="true">${NAV.map(n => photo(n[2], { cls: 'fill', sizes: '42vw', info: false, decorative: true })).join('')}</div>
<div class="nav__groups">${GROUPS.map(([g, items]) => `<section><h2 class="kicker">${g}</h2><ol>${items.map(([h, t]) => `<li><a class="display" href="${h}.html"${file === h ? ' aria-current="page"' : ''}>${t}</a></li>`).join('')}</ol></section>`).join('')}</div>
<p class="hairline nav__foot">An independent website about the eleventh Emir of Ilorin.</p></nav>
<main id="main">${body}</main>
<footer class="foot ink"><div class="hairline foot__grid"><div><p class="display foot__name">${SITE}</p><p class="mist">${LINE} An independent website about the Emir of Ilorin. Not an official channel of the palace or the Emirate Council.</p></div>
<ul>${NAV.map(link).join('')}</ul></div>
<p class="hairline foot__note mist">Pictures belong to the people who took or posted them, named on each picture and in the <a class="link" href="sources.html#photographs">picture list</a>. Is one of them yours? <a class="link" href="${ISSUES}" target="_blank" rel="noopener">Ask us to credit or remove it</a>. Every fact is linked to its <a class="link" href="sources.html">source</a>.</p></footer>
${file === 'questions' ? '' : '<a class="ask" href="questions.html"><svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><path d="M2 3h12v8H7l-3 2.5V11H2z"/></svg>Ask a question</a>'}
<dialog class="box" aria-label="Photograph"><img alt=""><div class="box__text"><p class="display" data-b="caption"></p><p data-b="desc"></p><p class="mist"><span data-b="credit"></span> · <span data-b="license"></span> · <a class="link" data-b="source" target="_blank" rel="noopener">Original</a></p></div><button type="button" class="kicker box__close">Close</button></dialog>
</body></html>`;
}

const head = (k, h, lead) => `<header class="head"><h1 class="display" data-reveal>${h}</h1><p class="prose" data-reveal>${lead}</p></header>`;
const credit = key => { const c = credits[key]; return `<p class="credit mist">Picture: ${esc(c.artist)}, ${esc(day(c.date))}</p>`; };
const shot = (key, opts) => `<div class="shot">${photo(key, opts)}<p class="under">${esc(look(key)[0])}</p>${credit(key)}</div>`;
// Looks up the picture for an entry, and remembers it so that a misspelt title stops the build.
const placed = new Set();
const beside = (list, title) => { const k = BESIDE[list][title]; if (k) placed.add(list + title); return k; };
// A film is a poster that links to its maker's YouTube page; site.js swaps in the player on click.
const watch = id => `https://www.youtube.com/watch?v=${id}`;
const film = (key, { live = false, text = true } = {}) => {
  if (!FILMS[key]) throw new Error(`Missing film "${key}"`);
  const [id, title, by, date, length, about] = FILMS[key];
  return `<figure class="film" data-film="${id}"${live ? ' data-live' : ''}><div class="film__frame"><a href="${watch(id)}" target="_blank" rel="noopener" aria-label="Play the film: ${esc(title)}, ${length}"><img src="media/films/${key}.webp" width="960" height="540" alt="" loading="lazy" decoding="async"><span class="film__play" aria-hidden="true"></span><span class="film__time" aria-hidden="true">${length}</span></a></div><figcaption>${text ? `<strong class="display">${esc(title)}</strong><span>${esc(about)}</span>` : ''}<span class="credit mist">Film: <a class="link" href="${watch(id)}" target="_blank" rel="noopener">${esc(by)}</a>, ${esc(day(date))}</span></figcaption></figure>`;
};
const filmFor = (list, title) => { const k = FILM_BESIDE[list][title]; if (k) placed.add('film' + list + title); return k ? film(k) : ''; };
const strip = (name, cls = 'r32') => `<div class="grid3 strip strip--${ROWS[name].length}">${ROWS[name].map(k => shot(k, { cls, sizes: '(min-width:768px) 32vw, 92vw' })).join('')}</div>`;
const face = (key, opts) => C.PICTURED[key] ? `<div class="pictured">${photo(key, opts)}<span>${esc(C.PICTURED[key])}</span></div>` : photo(key, opts);
const event = list => ([when, title, text, src]) => `<li class="hairline event" data-reveal><p class="numeral mist">${esc(when)}</p><div><h3 class="display">${esc(title)}</h3><p class="prose">${esc(text)}</p>${mustCite(src, title)}${beside(list, title) ? shot(beside(list, title), { sizes: '(min-width:768px) 30vw, 92vw' }) : ''}</div></li>`;
const tribute = t => `<li class="hairline tribute"><p class="tribute__text${t.quote ? ' is-quote' : ''}">${esc(t.text)}</p><p class="small mist"><strong>${esc(t.who)}</strong>, ${esc(t.role)} · ${esc(t.date)}</p>${mustCite([t.src], t.who)}</li>`;

const index = `
<section class="hero ink">${photo('emir-36', { cls: 'hero__pic', eager: true })}<div class="hero__text"><p class="hero__name">Alhaji (Dr) Ibrahim Kolapo Sulu-Gambari, CFR</p><h1 class="display" data-reveal>Emir of <br>Ilorin</h1>
<div class="hero__foot"><p>${LINE}</p><span aria-hidden="true"></span></div></div></section>

<section class="band"><div class="split split--75"><div><h2 class="display h-xl">He gave up the bench to take the throne</h2>
<div class="prose" data-reveal><p>Born in Ilorin in 1940, grandson of one Emir and son of another, he went to London for the law and came home to practise it. By 1995 he was presiding over the Court of Appeal in Lagos. That August, Ilorin called him home.</p>
<p>Since then he has worn the turban, not the wig. The record is set out here plainly, and each date is linked to where it was published.</p><p><a href="story.html">Read it from the beginning</a>, or start with <a href="questions.html">the questions people ask</a>.</p></div></div>
${shot('emir-04', { cls: 'tall', sizes: '(min-width:768px) 40vw, 92vw' })}</div>
<div class="pair"><div>${photo('emir-01', { cls: 'r34', sizes: '(min-width:768px) 46vw, 92vw' })}<p class="under">The barrister, 1967</p></div><div>${photo('emir-03', { cls: 'r34', sizes: '(min-width:768px) 46vw, 92vw' })}<p class="under">The judge</p></div></div></section>

<section class="band ink"><div class="row"><h2 class="display h-xl">Seven chapters</h2><a class="link" href="story.html">Read his story</a></div>
<ol class="eras">${C.CHAPTERS.map((c, i) => `<li class="era"${c.id === 'emir' ? ' data-active' : ''}>${photo(c.photo, { cls: 'fill grey', sizes: '(min-width:768px) 34vw, 100vw', info: false, decorative: true })}<div class="scrim"></div><a href="story.html#${c.id}"><span class="kicker">${c.year}</span><span class="display">${c.name}</span><span class="era__tease">${esc(c.teaser)}</span></a></li>`).join('')}</ol></section>

<section class="band"><h2 class="sr">In numbers</h2><ol class="numbers">${C.NUMBERS.map(([n, t, h]) => { const v = n.replace('{reign}', reign); return `<li class="hairline" data-reveal><a href="${h}"><span class="numeral" data-count>${v}</span><span>${esc(t)}</span></a></li>`; }).join('')}</ol></section>

<section class="band"><div class="row"><h2 class="display h-xl">Who comes to the palace</h2><a class="link" href="visits.html">All the visits</a></div>
<div class="grid3">${[['emir-66', 'The First Lady and the Governor, January 2025'], ['emir-59', 'The Sultan of Sokoto'], ['emir-16', 'A former governor, April 2025']].map(([k, t]) => `<div>${photo(k, { cls: 'r32', sizes: '(min-width:768px) 32vw, 92vw' })}<p class="under">${t}</p></div>`).join('')}</div></section>

<section class="band ink"><div class="row"><div><h2 class="display h-xl">Once a year,<br>the city rides out</h2></div><a class="link" href="media.html">All the pictures</a></div>
<div class="grid2">${photo('riders', { cls: 'r32', sizes: '(min-width:768px) 48vw, 92vw' })}${photo('carriage', { cls: 'r32', sizes: '(min-width:768px) 48vw, 92vw' })}</div>
<div class="grid3">${['guards', 'trumpet', 'drum'].map(k => photo(k, { cls: 'r43', sizes: '(min-width:768px) 32vw, 92vw' })).join('')}</div></section>

<section class="band"><div class="row"><div><h2 class="display h-lg">What people<br>said of him</h2></div><a class="link" href="voices.html">Read all the tributes</a></div><ol class="tributes">${C.TRIBUTES.slice(0, 3).map(tribute).join('')}</ol></section>

<section class="wide ink">${photo('aerial', { cls: 'fill' })}<div class="veil"></div><div class="scrim"></div><div class="wide__text"><h2 class="display h-md">Mosque and palace, side by side</h2><a class="btn" href="tour.html">Take the 3D tour</a></div></section>

<section class="band ink"><div class="split"><div><h2 class="display h-lg">Where north<br>and south<br>meet</h2></div><div class="prose low" data-reveal><p>Yoruba, Fulani, Hausa, Bariba: Ilorin was built by people who came from somewhere else and stayed. The emirate that holds them together is two centuries old.</p><p>Eleven men have led it, all of them descended from one scholar.</p><p><a href="emirate.html">How it began</a></p><p><a href="emirate.html#rulers">The eleven Emirs</a></p><p><a href="chiefs.html">The chiefs, the Baloguns and their lines</a></p></div></div></section>

<section class="band"><div class="split split--75 split--film"><div>${film('interview')}</div><div><h2 class="display h-lg">In his own<br>words</h2><div class="prose"><p>Channels Television posted this long conversation with the Emir in October 2016.</p><p><a href="voices.html#watch">Watch the rest of it</a></p></div></div></div></section>

<section class="band ink"><div class="row"><h2 class="display h-xl">The horses<br>of Bareke</h2><p class="prose">The day after Eid, the Emir rides out to greet the Governor.</p></div>${film('bareke', { live: true, text: false })}</section>

<section class="band"><div class="split"><div><h2 class="display h-lg">Three universities, one chancellor</h2></div><div class="prose low" data-reveal><p>Awka in the east, Makurdi in the middle belt, Kano in the north. Through a reign that began with a law degree, he has put on the chancellor’s gown in three corners of the country.</p><p><a href="offices.html">Every office he has held</a></p></div></div>${photo('gate', { cls: 'r219 gap', sizes: '94vw' })}</section>

<section class="band ink"><h2 class="display h-lg">Lately</h2><ol class="lately">${C.LATELY.map(([d, t, x, s]) => `<li class="hairline" data-reveal>${photo(beside('lately', t), { cls: 'r32', sizes: '(min-width:768px) 30vw, 92vw' })}<p class="mist">${d}</p><h3 class="display">${esc(t)}</h3><p>${esc(x)}</p>${mustCite(s, t)}</li>`).join('')}</ol></section>

<section class="band"><div class="split split--75"><div><h2 class="display h-lg">Ask anything.<br>Check the answer.</h2></div><div class="low" data-reveal><p class="prose">Short answers about the Emir, his family, the throne and the city, with the source under each one.</p><p><a class="btn" href="questions.html">Ask a question</a></p></div></div></section>

<section class="band close"><p class="display" data-reveal>Our diversity<br>is our strength.</p><p class="mist" data-reveal>After his message for Nigeria at 66</p></section>`;

const story = head('The story', 'The judge<br>who became<br>the Emir', 'From a Monday in April 1940 to his thirty-first year on the throne, in seven chapters.')
  + `<section class="pad"><div class="split split--75 mid">${photo('market', { cls: 'r32' })}${photo('abdulkadir', { cls: 'r32 ' , sizes: '(min-width:768px) 40vw, 92vw' })}</div></section>`
  + C.CHAPTERS.map((c, i) => `<section id="${c.id}" class="band chapter ${i % 2 ? 'paper' : 'ink'}"><div class="split split--57"><div class="stick"><h2 class="display h-ch">${c.name}</h2><p class="prose">${esc(c.lead)}</p>${shot(c.photo, { cls: 'chapter__pic', sizes: '(min-width:768px) 34vw, 92vw' })}</div><ol>${c.events.map(event('story')).join('')}</ol></div></section>`).join('');

const rows = (list, cls = '') => `<ol class="table ${cls}">${list}</ol>`;
const li = (when, main, note, src, label) => `<li class="hairline"><span class="numeral mist">${esc(when)}</span><div><h3 class="display">${esc(main)}</h3>${note ? `<p class="mist">${esc(note)}</p>` : ''}</div>${mustCite(src, label ?? main)}</li>`;

const districts = `<svg class="map" viewBox="0 0 640 640" role="img" aria-label="Diagram: Ilorin town at the centre, with the districts of ${C.DISTRICTS.join(', ')} around it">${C.DISTRICTS.map((d, i) => {
  const a = i / C.DISTRICTS.length * 2 * Math.PI - Math.PI / 2, at = r => [320 + r * Math.cos(a), 320 + r * Math.sin(a)].map(n => n.toFixed(1));
  const [x1, y1] = at(96), [x2, y2] = at(196), [x, y] = at(244);
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/><text x="${x}" y="${y}">${d}</text>`;
}).join('')}<circle cx="320" cy="320" r="92"/><text class="map__mid" x="320" y="320">Ilorin</text></svg>`;

const emirate = head('The Emirate', 'Two centuries,<br>eleven Emirs', 'Ilorin sits where the savannah meets the forest and the north meets the south. Its history is one of alliance, war, scholarship and trade.')
  + `<section class="pad">${photo('palace', { cls: 'r219', sizes: '94vw' })}
<ul class="jump">${[['history', 'History'], ['districts', 'What it comprises'], ['rulers', 'The eleven Emirs'], ['wards', 'The four wards'], ['scholars', 'The scholars'], ['stakeholders', 'Who has a say'], ['associations', 'Associations']].map(([h, t]) => `<li><a class="link" href="#${h}">${t}</a></li>`).join('')}</ul>
<p><a class="btn" href="tour.html">Walk round the palace in 3D</a></p></section>
<section class="band ink" id="history"><div class="split split--57"><div class="stick"><h2 class="display h-ch">History</h2><p class="prose">A stone, a scholar and a warlord.</p></div><ol>${C.HISTORY.map(event('history')).join('')}</ol></div></section>
<section class="band" id="districts"><div class="split"><div><h2 class="display h-lg">One town,<br>ten districts</h2><div class="prose"><p>The constitution of the descendants’ union names Ilorin town and ten districts. Today they fall within five local governments: ${C.LGAS.slice(0, -1).join(', ')} and ${C.LGAS.at(-1)}.</p><p>The diagram shows names only, not borders. Some people in Moro have contested the emirate’s claim there, and the council and Afon community leaders have answered in its favour.</p></div>${mustCite(['iedC', 'iedU', 'ti24', 'mo17', 'asa20'], 'districts')}${shot('district-map', { cls: 'map-photo', sizes: '(min-width:768px) 22vw, 60vw' })}</div>${districts}</div>
<div id="daudu" class="gap"><h2 class="display h-md">The district heads</h2><p class="prose">Each is called Daudu. These are the names the Durbar committee listed about 2022, with the changes we found since. Others may have changed too.</p>${rows(C.DAUDU.map(([d, n, x, s = ['durC']]) => li(d, n, x, s, d)).join(''), 'table--off')}</div></section>
<section class="band ink" id="rulers"><div class="row"><h2 class="display h-xl">The eleven</h2><p class="small mist">Dates follow the published list of rulers. The palace’s Durbar committee begins the first reign in 1816, and some others differ by a year or so.</p></div><ol class="table">${C.RULERS.map(([n, a, b, d]) => `<li class="hairline"><span class="numeral mist">${n}</span><span class="display">${a}</span><span class="mist">${b}</span><span class="numeral">${d}</span></li>`).join('')}</ol>${mustCite(['wikiEmirate', 'durH'], 'rulers')}</section>
<section class="band" id="wards"><div class="row"><h2 class="display h-lg">Four wards,<br>many peoples</h2><a class="link" href="chiefs.html#baloguns">The Baloguns and their lines</a></div><ul class="cards">${C.BALOGUNS.map(x => `<li class="hairline"><a href="chiefs.html#${x.id}"><h3 class="display">${x.name}</h3><p>First led by ${x.founder}. ${x.people} in origin.</p></a></li>`).join('')}</ul></section>
<section class="band ink" id="scholars"><div class="row"><h2 class="display h-lg">The scholars</h2><p class="prose">The Chief Imam leads the Friday prayer at the Central Mosque. Two imams stand next to him, and the Emir appoints all three.</p></div><ul class="people">${[['emir-39', 'Chief Imam', 'Sheikh Muhammad Bashir Dasuki', 'The thirteenth, turbaned in July 2026.'], ...C.IMAMS].map(([k, t, n, x]) => `<li>${face(k, { cls: 'r11', sizes: '(min-width:768px) 18vw, 46vw' })}<h3 class="display">${esc(t)}</h3><p>${esc(n)}</p><p class="mist small">${esc(x)}</p></li>`).join('')}</ul>${mustCite(['durC', 'mosq', 'mb20', 'ci26'], 'scholars')}</section>
<section class="band" id="stakeholders"><h2 class="display h-lg">Who has a say</h2><div class="gap-s">${shot('emir-32', { cls: 'r219', sizes: '94vw' })}</div><ul class="cards cards--3">${C.STAKEHOLDERS.map(([t, x, h]) => `<li class="hairline"><a href="${h}"><h3 class="display">${esc(t)}</h3><p>${esc(x)}</p></a></li>`).join('')}</ul></section>
<section class="band ink" id="associations"><div class="split split--57"><div class="stick"><h2 class="display h-lg">Sons and daughters, organised</h2><p class="prose">Groups that work in the emirate’s name. Political groups are left out.</p></div><div><ul class="plain">${C.ASSOCIATIONS.map(([t, x, s]) => `<li class="hairline"><h3 class="display">${esc(t)}</h3><p class="prose">${esc(x)}</p>${mustCite(s, t)}${beside('associations', t) ? shot(beside('associations', t), { sizes: '(min-width:768px) 50vw, 92vw' }) : ''}</li>`).join('')}</ul><h3 class="display h-sub">Institutions</h3><ul class="plain">${C.INSTITUTIONS.map(([t, x, s]) => `<li class="hairline"><h4 class="display">${esc(t)}</h4><p class="prose">${esc(x)}</p>${mustCite(s, t)}</li>`).join('')}</ul></div></div></section>
<section class="band"><h2 class="display h-lg">The Durbar on film</h2><div class="films films--3">${['durbar', 'cinematic', 'palace'].map(k => film(k)).join('')}</div></section>
<section class="band ink"><h2 class="display h-lg">Drum, trumpet, seat</h2><div class="grid3 gap-s">${['tambari', 'kakaki', 'seat'].map(k => `<div>${photo(k, { cls: 'r45', sizes: '(min-width:768px) 32vw, 92vw' })}<p class="small mist under">${esc(C.PHOTOS[k][2])}</p></div>`).join('')}</div></section>`;

// Runs of years with nothing dated are folded into one line.
const runs = C.REIGN.reduce((out, [y, ev]) => {
  const last = out.at(-1);
  if (!ev.length && last && !last.ev.length) last.to = y; else out.push({ from: y, to: y, ev });
  return out;
}, []);
const reignPage = head('The reign', `${reign} years,<br>one by one`, 'What each year brought, as newspapers, universities and the palace recorded it. Where nothing with a date could be found, the page says so.')
  + `<nav class="pad years__nav" aria-label="Years"><ol>${C.REIGN.map(([y, ev]) => ev.length ? `<li><a href="#y${y}">${y}</a></li>` : `<li class="mist">${y}</li>`).join('')}</ol></nav>
<section class="pad"><ol class="years">${runs.map(({ from, to, ev }) => !ev.length
    ? `<li class="hairline year year--quiet"><h2 class="numeral">${from === to ? from : `${from} to ${to}`}</h2><p class="prose">We found nothing with a date from ${from === to ? 'this year' : 'these years'}. <a href="${ISSUES}" target="_blank" rel="noopener">Do you have a picture or a story?</a></p></li>`
    : `<li class="hairline year" id="y${from}"><h2 class="numeral">${from}</h2><div class="year__events">${ev.map(([t, x, s]) => `<div><h3 class="display">${esc(t)}</h3><p class="prose">${esc(x)}</p>${mustCite(s, `${from} ${t}`)}</div>`).join('')}</div><div class="year__pics">${ev.map(e => beside('reign', e[0]) ?? e[3]).filter(Boolean).map(k => shot(k, { cls: credits[k].group === 'guest' && credits[k].h > credits[k].w ? 'r11' : '', sizes: '(min-width:768px) 26vw, 92vw' })).join('')}${ev.map(e => filmFor('reign', e[0])).join('')}</div></li>`).join('')}</ol></section>
<section class="band ink"><h2 class="display h-xl">What he did</h2><ul class="cards cards--3">${C.ACHIEVEMENTS.map(([t, x, s]) => `<li>${photo(beside('achievements', t), { cls: 'r32', sizes: '(min-width:768px) 30vw, 92vw' })}<p class="credit mist">${esc(look(beside('achievements', t))[0])}</p><h3 class="display">${esc(t)}</h3><p>${esc(x)}</p>${mustCite(s, t)}</li>`).join('')}</ul></section>
<section class="band"><div class="split split--57"><div><h2 class="display h-lg">What Ilorin did in his time</h2><p class="prose">These belong to many people. The sources credit them to his reign, not to him alone.</p>${strip('universities')}</div><ul class="plain">${C.IN_HIS_TIME.map(([t, x, s]) => `<li class="hairline"><h3 class="display">${esc(t)}</h3><p class="prose">${esc(x)}</p>${mustCite(s, t)}</li>`).join('')}</ul></div></section>`;

const WHERE = { palace: 'At the palace', house: 'At Government House', event: 'Elsewhere' };
const visits = head('Visits', 'The road to<br>the palace', 'Presidents, kings, governors and a rapper. These are the visits we could confirm, not every visit there has been. Where we found no picture of the meeting, a portrait of the guest is shown and dated.')
  + `<section class="band ink"><h2 class="display h-lg">Heads of state and guests</h2><ol class="guests">${C.GUESTS.map(([d, w, x, s, own]) => { const k = beside('guests', w) ?? own, f = filmFor('guests', w); return `<li class="hairline${k || f ? ' has-pic' : ''}"><p class="numeral mist">${esc(d)}</p><div><h3 class="display">${esc(w)}</h3><p class="prose">${esc(x)}</p>${mustCite(s, w)}</div>${k || f ? `<div class="guest__pics">${f}${k ? shot(k, { cls: credits[k].h > credits[k].w ? 'r11' : '', sizes: '(min-width:768px) 26vw, 92vw' }) : ''}</div>` : ''}</li>`; }).join('')}</ol></section>
<section class="band" id="governors"><div class="row"><h2 class="display h-xl">The governors</h2><p class="prose">Visits go both ways. At Sallah the Emir usually goes to Government House, a homage called Bareke.</p></div>${C.GOVERNORS.map(([n, t, , v]) => `<section class="gov hairline"><div><h3 class="display h-sub">${esc(n)}</h3><p class="mist">Governor ${esc(t)}</p>${(GOVERNOR_PICTURES[n] ?? []).map(k => shot(k, { cls: credits[k].h > credits[k].w ? 'r11' : '', sizes: '(min-width:768px) 30vw, 92vw' })).join('')}${filmFor('governors', n)}</div>${v.length ? `<ol class="plain">${v.map(([d, p, x, s]) => `<li class="hairline gov__row"><span class="numeral mist">${esc(d)}</span><div><p>${esc(x)}</p><p class="small where where--${p}">${WHERE[p]}</p></div>${mustCite(s, `${n} ${d}`)}</li>`).join('')}</ol>` : '<p class="prose">No dated visit found. Very little news from these years is online.</p>'}</section>`).join('')}
<section class="gov hairline"><div><h3 class="display h-sub">From other states</h3></div><div><p class="prose">${esc(C.VISITING_GOVERNORS[0])}</p>${mustCite(C.VISITING_GOVERNORS[1], 'visiting governors')}${shot('imam-gambari-guests', { sizes: '(min-width:768px) 55vw, 92vw' })}</div></section></section>
<section class="band ink" id="commissionings"><h2 class="display h-lg">What he opened</h2>${strip('opened')}${rows(C.COMMISSIONINGS.map(([d, t, x, s]) => li(d, t, x, s)).join(''), 'table--off')}</section>`;

const STATE = { turbaned: 'Turbaned', appointed: 'Appointed', announced: 'Announced' };
const chiefs = head('Chiefs and titles', 'The people around<br>the throne', 'The council that advises the Emir, the four Baloguns and their long lines, and the titles he has given.')
  + `<section class="band ink" id="council"><div class="row"><h2 class="display h-lg">The council</h2><p class="prose">Seven of them are kingmakers. Each entry says how recent our information is. Wikipedia lists the Baba Isale as a kingmaker in place of the Magajin Gari; the Durbar committee’s list is followed here.</p></div><ul class="people people--3">${C.COUNCIL.map(([k, t, n, x, d, king, s, alt]) => `<li>${face(k || alt, { cls: 'r11', sizes: '(min-width:768px) 30vw, 92vw' })}<h3 class="display">${esc(t)}</h3><p>${esc(n)}</p><p class="small where">${king ? 'Kingmaker · ' : ''}${esc(d)}</p><p class="mist">${esc(x)}</p>${mustCite(s, t)}</li>`).join('')}</ul></section>
<section class="band" id="baloguns"><div class="row"><h2 class="display h-xl">The four Baloguns</h2><p class="prose">Their founders led the army that turned back the Nupe. Accounts number the holders differently, so the names are given in order without numbers.</p></div>${C.BALOGUNS.map((x, i) => `<details class="balogun hairline" id="${x.id}" name="balogun"${i ? '' : ' open'}><summary><span class="display">${x.name}</span><span class="mist">${x.people}, from ${x.founder}</span></summary><div class="balogun__in"><div>${photo(x.photo, { cls: 'r11', sizes: '(min-width:768px) 26vw, 92vw' })}<p class="under">${esc(credits[x.photo].caption)}</p>${credit(x.photo)}</div><div><h3 class="display">Where they came from</h3><p class="prose">${esc(x.origin)}</p><h3 class="display">In war and politics</h3><p class="prose">${esc(x.story)}</p>${x.family ? `<h3 class="display">Family ties on record</h3><p class="prose">${esc(x.family)}</p>` : ''}${mustCite(x.src, x.name)}</div><div><h3 class="display">Those who held the title</h3><ol class="line">${x.holders.map(h => `<li>${esc(h)}</li>`).join('')}</ol></div></div></details>`).join('')}</section>
<section class="band ink" id="titles"><div class="split split--57"><div class="stick"><h2 class="display h-lg">What the titles mean</h2><p class="prose">Daily Trust counts more than a hundred hereditary titles in the emirate and at least thirty honorary ones.</p>${mustCite(['ti24', 'ijoh', 'durM'], 'titles')}</div><dl>${C.TITLES.map(([t, x]) => `<div class="hairline"><dt class="display">${esc(t)}</dt><dd class="prose">${esc(x)}</dd></div>`).join('')}</dl></div></section>
<section class="band" id="turbanings"><div class="row"><h2 class="display h-xl">Those he turbaned</h2><p class="prose">The turbanings and appointments we could confirm. The word beside each says which it was: a title can be announced months before the turban is tied.</p></div><ul class="people people--4">${TURBANED.map(([k, n, t]) => `<li>${photo(k, { cls: 'r11', sizes: '(min-width:768px) 23vw, 46vw' })}<h3 class="display">${esc(n)}</h3><p>${esc(t)}</p><p class="credit mist">Picture: ${esc(credits[k].artist)}</p></li>`).join('')}</ul>${rows(C.TURBANINGS.map(([d, st, w, t, s]) => `<li class="hairline"><span class="numeral mist">${esc(d)}</span><div><h3 class="display">${esc(w)}</h3><p>${esc(t)}</p><p class="small where where--${st}">${STATE[st]}</p></div>${mustCite(s, w)}</li>`).join(''), 'table--off')}</section>`;

const offices = head('Offices & honours', 'Wig, gown<br>and turban', 'The posts he has held in the law, the universities and the palace.')
  + C.OFFICES.map((o, i) => `<section id="${o.id}" class="band ${i % 2 ? 'paper' : 'ink'}"><h2 class="display h-lg">${esc(o.name)}</h2>${strip(o.id, o.id === 'bench' ? 'r45' : 'r32')}<ol class="table table--off">${o.rows.map(([d, t, x, s]) => `<li class="hairline"><span class="numeral mist">${d}</span><div><h3 class="display">${esc(t)}</h3><p class="mist">${esc(x)}</p></div>${mustCite(s, t)}</li>`).join('')}</ol></section>`).join('');

const FILTERS = [['portrait', 'Portraits'], ['people', 'People he met'], ['faith', 'Faith'], ['travel', 'Travel'], ['chief', 'The chiefs'], ['guest', 'Guests and titleholders'], ['city', 'City and Durbar']];
const gallery = [...Object.keys(credits).filter(k => credits[k].group && credits[k].group !== 'crop'), ...Object.keys(C.PHOTOS)];
const ofEmir = gallery.filter(k => k.startsWith('emir-')).length;
const media = head('Pictures', 'The Emir on<br>film and in pictures', `${ofEmir} pictures of him, from 1966 to 2026, with his guests, his chiefs, his city and the Durbar. Open any picture to see who published it, and when.`)
  + `<nav class="pad" aria-label="On this page"><ul class="jump jump--top"><li><a class="link" href="#films">Films</a></li><li><a class="link" href="#pictures">Pictures</a></li></ul></nav>
<section class="band ink" id="films"><div class="row"><h2 class="display h-xl">Films</h2><p class="prose">Each film plays from its maker’s own YouTube page.</p></div><div class="films">${Object.keys(FILMS).map(k => film(k)).join('')}</div></section>
<section class="band" id="pictures"><h2 class="display h-xl">Pictures</h2><div class="filter" role="group" aria-label="Show" hidden><button type="button" aria-pressed="true" data-show="">All</button>${FILTERS.map(([k, t]) => `<button type="button" aria-pressed="false" data-show="${k}">${t}</button>`).join('')}<span class="mist" role="status" data-count-shown></span></div>
<div class="masonry">${gallery.map(k => `<div data-group="${credits[k].group ?? 'city'}">${photo(k, { sizes: '(min-width:1100px) 32vw, (min-width:700px) 48vw, 92vw' })}<p class="under small">${esc(look(k)[0])} <span class="mist">${esc(credits[k].artist)}</span></p></div>`).join('')}</div></section>`;

// Stills of the same model, rendered in Blender by blender/scene.py
const RENDERS = [['air', 'From the air', 'The mosque, the road and the palace, with the town behind.'], ['front', 'The palace front', 'The gatehouse, the two wings and the round wall of the four pillars.'], ['pillars', 'The four pillars', 'The carved posts inside their green wall, with the mosque behind.'], ['hall', 'Shehu Abdulkadir Hall', 'The lobed canopy and the verse on the wall above it.'], ['court', 'The inner court', 'Shehu Shitta Chambers, with its balcony of round arches.'], ['mosque', 'Ilorin Central Mosque', 'The west porch, from the court. The verse says that a person gains only what they strive for (Quran 53:39–42).'], ['mecca', 'The wall facing Mecca', 'The east side has no doors. Its medallion reads “God is greatest”, under a verse on why people were created (Quran 51:56).'], ['gate', 'Sheikh Alimi Gate', 'Gate 1 of the Central Mosque, across from the palace.'], ['villa', 'Sultan Saad Abubakar III Villa', 'The guest villa and its yard, where a covered carriage and a long blue car stood on film.'], ['kofar', 'Kofar Sheikh Alimi', 'The gate on the road west of the palace.'], ['shitta', 'Kofar Shitta', 'The leaning arch that closes the lane south of the palace, seen from the palace side.'], ['old', 'The old palace mosque', 'Behind its wall beside Kofar Shitta. Its plaque gives the year 1351 of the Hijra, about 1932.'], ['beere', 'The house of Daudu Beere', 'Seen across the open ground, with Kofar Daudu Beere before it.']];
// The 3D model starts in site.js. Without it, or without JavaScript, the walk in pictures below carries the whole tour.
const views = CHAPTERS.flatMap(([, stops], light) => stops.map(([id, , , text, , view, via, indoors]) => ({ id, view, via, light, indoors: !!indoors, read: text.length })));
const first = CHAPTERS.map((_, i) => CHAPTERS.slice(0, i).flatMap(c => c[1]).length);
const tour = `<section class="tour ink" data-tour='${JSON.stringify(views)}' aria-label="The palace and mosque in 3D">
<div class="tour__stage"><img class="tour__still" src="media/tour-still.webp" width="1600" height="900" alt=""><div class="tour__model" aria-hidden="true"></div></div>
<div class="tour__photos" aria-hidden="true">${STOPS.map(([id, , , , pic]) => { const c = credits[pic]; return `<img data-for="${id}" data-src="media/photos/${pic}-${c.widths.find(w => w >= 1400) ?? c.widths.at(-1)}.webp" alt="" style="object-position:${look(pic)[3]}">`; }).join('')}</div>
<div class="tour__title"><h1 class="display">The palace tour</h1><p>${STOPS.length} stops round the palace and the mosque, from afternoon to sunset.</p><div class="tour__begin" hidden><button type="button" class="tour__step tour__main" data-tour-play>Play the tour</button><button type="button" class="tour__step" data-tour-walk>Walk it yourself</button></div></div>
<ol class="tour__chapters" hidden>${CHAPTERS.map(([t, stops], i) => `<li><button type="button" data-tour-to="${first[i]}"><span>${esc(t)}</span><span class="tour__marks" aria-hidden="true">${'<i></i>'.repeat(stops.length)}</span></button></li>`).join('')}</ol>
<div class="tour__tools" hidden><button type="button" data-tour-turn="1" aria-label="Turn left">←</button><button type="button" data-tour-turn="-1" aria-label="Turn right">→</button><button type="button" data-tour-zoom=".8" aria-label="Move closer">+</button><button type="button" data-tour-zoom="1.25" aria-label="Move back">−</button></div>
<div class="tour__panel"><div aria-live="polite">${STOPS.map(([id, place, title, text, pic], i) => `<article data-stop="${id}"${i ? ' hidden' : ''}><p class="mist small">${place === 'Both' ? 'Palace and mosque' : place}, stop ${i + 1} of ${STOPS.length}</p><h2 class="display">${esc(title)}</h2><p>${esc(text)}</p>${credit(pic)}</article>`).join('')}</div>
<div class="tour__go" hidden><button type="button" class="tour__step" data-tour-step="-1">Back</button><button type="button" class="tour__step tour__main" data-tour-step="1">Next</button><button type="button" class="tour__step" data-tour-play>Play</button><button type="button" class="link" data-tour-photo aria-pressed="false">See the photograph</button><button type="button" class="link" data-tour-list aria-expanded="false" aria-controls="stops">All stops</button></div></div>
<div class="tour__list" id="stops" hidden><div class="tour__listhead"><h2 class="display h-sub">All stops</h2><button type="button" class="tour__step" data-tour-list>Close</button></div><div class="tour__cols">${CHAPTERS.map(([t, stops], i) => `<div><h3 class="display">${esc(t)}</h3><ol>${stops.map(([, , title], n) => `<li><button type="button" data-tour-to="${first[i] + n}">${esc(title)}</button></li>`).join('')}</ol></div>`).join('')}</div></div></section>
<section class="pad tour__note"><p class="prose">Drag to look round. The changing light is for effect. The outlines, the roofs of the town and the larger trees were traced from a satellite picture of May 2025, and the details come from photographs and film, down to the lettering on the walls. The heights of the palace front were worked out from a drone picture, to about 15 centimetres. The inner court was measured from one photograph, film and the satellite picture together, then checked on a moment of film not used to build it: half the points tested were within about 7 centimetres, and the worst faults that turned up were corrected. Kofar Sheikh Alimi was measured from one photograph and checked on a second: most of the points tested were within about 8 centimetres, taking its overall size from the first. Kofar Shitta and the old mosque were placed from a photograph taken at the four pillars. The arch was then checked on a picture from the market side, not used to build it: most of the points tested were within about 15 centimetres. The mosque’s size and heights were worked out from four photographs of its west side with the satellite picture, then checked on a photograph of its south side, not used to build it: half the points tested were within about 11 centimetres, and the worst about 60. The long verses on its west and south porches (Quran 53:39–42 and 39:53) are the real lettering, cut from photographs; eight others (16:90, 17:23, 23:1–2, 39:9, 47:24 and 60:4 on the porches, 3:173 and 6:162 on the east wall), and the middle verse of the east wall, 51:56, have the right words set in a typeface. The medallion beside it is redrawn by hand after a photograph and a film, because neither shows all of it. The widths on the east wall were worked out from one photograph; its depth is an estimate. Its star pattern, the Chief Imam’s door, the Administrative Block and the sago palms by the south porch follow two films of 2026 by KingHamad TheDj, <a class="link" href="https://www.youtube.com/watch?v=ffw80xBiBNQ" target="_blank" rel="noopener">of the mosque</a> and <a class="link" href="https://www.youtube.com/watch?v=Jn4SrcqmrKQ" target="_blank" rel="noopener">of the palace</a>, used for reference only. The kerbs, planted beds, small trees and roof plant round the mosque, and three of the court’s paved plots, were placed from a drone film by <a class="link" href="https://www.youtube.com/watch?v=FT_zRJB5Hok" target="_blank" rel="noopener">The Vision Media</a>, also for reference only; the roof edges tested against it were within about 70 centimetres. The verses on the north porch and at the right of the east wall, the names of the court’s halls, the plots and paving of the mosque’s court, its boundary wall and wash houses, and the outside stair in the palace court were read from Google Street View and visitors’ pictures on Google Maps, used for reference only. On Wikimedia Commons, <a class="link" href="https://commons.wikimedia.org/wiki/File:Emir_of_Ilorin_Palace4.jpg" target="_blank" rel="noopener">Eukoha</a>’s pictures gave the two old gates and the house of Daudu Beere, <a class="link" href="https://commons.wikimedia.org/wiki/File:Emir%27s_Palace,_Ilorin_102.jpg" target="_blank" rel="noopener">Akintundedaniel</a>’s the villa, the old mosque, the palace side of Kofar Shitta and the lettering, and <a class="link" href="https://commons.wikimedia.org/wiki/File:Sheikh_Abdulkadir_hall,_Emir%27s_palace_Ilorin.jpg" target="_blank" rel="noopener">Abdurrazaq A.F.O</a>’s the court, and <a class="link" href="https://commons.wikimedia.org/wiki/File:Beautiful_architectural_building_of_the_Ilorin_mosque.jpg" target="_blank" rel="noopener">Adunni12</a>’s and <a class="link" href="https://commons.wikimedia.org/wiki/File:Ilorin_Central_Mosque_2_Oja_Oba.jpg" target="_blank" rel="noopener">MubarakahSidiq</a>’s the mosque and its verses, and <a class="link" href="https://commons.wikimedia.org/wiki/File:Ilorin_central_mosque.jpg" target="_blank" rel="noopener">Braimah Abdulrasak</a>’s its east wall. The court, the stables and the villa’s yard also follow four films, by <a class="link" href="https://www.youtube.com/watch?v=UJ95qF0bL0E" target="_blank" rel="noopener">Yetty’s Adventures</a>, <a class="link" href="https://www.youtube.com/watch?v=4Y6OUvq5dso" target="_blank" rel="noopener">The Vera Frank</a>, <a class="link" href="https://www.youtube.com/watch?v=mYhpnrGsIJA" target="_blank" rel="noopener">Theresa Adido</a> and <a class="link" href="https://www.youtube.com/watch?v=uCMjKG0SuhM" target="_blank" rel="noopener">AarengaTV</a>, less exactly. It is not a survey: three of the mosque’s bands of writing, two on its east side and one on its west porch, are left blank because no picture clear enough to read them was found, a pavilion seen going up on the Durbar ground in 2026 is not shown, the backs of some buildings have not been seen, and the heights of the town’s houses are estimates. The indoor stops show real photographs.</p></section>
<section class="band ink"><div class="row"><h2 class="display h-xl">The model,<br>rendered</h2><p class="prose">These are computer pictures, not photographs: the model above, lit by an afternoon sun. Marks of rain and dust on the walls are added for effect.</p></div><ul class="renders">${RENDERS.map(([k, t, x]) => `<li><img src="media/renders/${k}-960.webp" srcset="media/renders/${k}-960.webp 960w, media/renders/${k}-1920.webp 1920w" sizes="${k === 'air' ? '94vw' : '(min-width:768px) 46vw, 92vw'}" width="1920" height="1080" alt="Computer picture. ${esc(x)}" loading="lazy" decoding="async"><h3 class="display">${esc(t)}</h3><p class="mist">${esc(x)}</p></li>`).join('')}</ul></section>
${['Palace', 'Mosque'].map((p, n) => `<section class="band${n ? ' ink' : ''}"><h2 class="display h-xl">The ${p.toLowerCase()}<br>in pictures</h2><ol class="walk">${STOPS.filter(s => s[1] === p).map(([, , title, text, pic]) => `<li>${photo(pic, { cls: 'r32', sizes: '(min-width:1100px) 32vw, (min-width:768px) 46vw, 92vw' })}<h3 class="display">${esc(title)}</h3><p>${esc(text)}</p>${credit(pic)}${{ 'tour-library': () => mustCite(['lib'], title), 'tour-pillars': () => mustCite(['fourp'], title) }[pic]?.() ?? ''}</li>`).join('')}</ol></section>`).join('\n')}
<section class="band"><h2 class="display h-lg">Walk it on film</h2><div class="films films--2">${['palace', 'walls', 'courtfilm', 'mosquefilm'].map(k => film(k)).join('')}</div></section>`;

const voices = head('Voices', 'Said of him,<br>and by him', 'What others have said about the Emir, and what he has said in public. Most of it is summarised; follow the link for the full words.')
  + `<section class="pad" id="watch"><h2 class="display h-lg">Hear him speak</h2><div class="films films--3">${['interview', 'interview2', 'nation'].map(k => film(k)).join('')}</div></section>
<section class="band ink"><h2 class="display h-lg">Tributes</h2>${strip('tributes')}<ol class="tributes">${C.TRIBUTES.map(tribute).join('')}</ol></section>
<section class="band"><div class="split split--57"><div class="stick"><h2 class="display h-ch">His messages</h2><p class="prose">As reported, through his spokesman or at the palace.</p></div><ol>${C.MESSAGES.map(event('messages')).join('')}</ol></div></section>`;

const questions = head('Questions', 'Ask anything', 'Type a word or a whole question. Every factual answer carries its source.')
  + `<section class="pad"><form class="find" role="search" hidden><label class="sr" for="q">Search the questions</label><input id="q" type="search" placeholder="Where did he study?" autocomplete="off"><p class="small mist" role="status" data-status></p></form>
<ol class="faq">${C.QUESTIONS.map(x => `<li class="hairline" data-tags="${esc(x.tags)}"><details><summary class="display">${esc(x.q)}</summary><div class="prose"><p>${esc(x.a)}</p></div>${x.sources.length ? `<p class="cite">${cite(x.sources)}</p>` : ''}</details></li>`).join('')}</ol><h2 class="display h-md gap">Questions at the palace</h2>${strip('palace')}</section>`;

const sources = head('Sources', 'How we<br>know', 'This is an independent website. It was written from published sources, listed here, and not by or for the palace.')
  + `<section class="band ink"><h2 class="display h-lg">Reading</h2><ol class="table table--src">${Object.values(C.SOURCES).map(([n, u]) => `<li class="hairline"><a class="link" href="${esc(u)}" target="_blank" rel="noopener">${esc(n)}</a></li>`).join('')}</ol></section>
<section class="band"><div class="split"><h2 class="display h-lg">Where they disagree</h2><div class="prose"><p><strong>Law studies.</strong> The Biographical Legacy and Research Foundation has him at the Nigerian Law School in 1967 to 1968. Wikipedia says 1969 to 1971. The story page gives the decade only.</p><p><strong>Court of Appeal.</strong> The Foundation dates his appointment to 1983; Wikipedia says 1978. We follow the Foundation, which also accounts for his years at the High Court of Borno.</p><p><strong>Appeal divisions.</strong> Ibadan and Lagos both appear. A 2024 tribute explains it: he sat in Ibadan first, then presided in Lagos.</p><p><strong>The accession.</strong> The Durbar committee’s profile dates it to 1996 in one line and 1995 in another. Every other source says 1995.</p><p><strong>The kingmakers.</strong> The Durbar committee counts the Magajin Gari among the seven. Wikipedia has the Baba Isale instead.</p><p><strong>The Baloguns.</strong> Newspapers and the Durbar committee number the holders differently, and one list of the Alanamu line starts a generation later.</p><p><strong>The Sardauna turbaning.</strong> Most reports say Wednesday 16 September 2026. One says the 17th.</p></div></div></section>
<section class="band ink" id="photographs"><h2 class="display h-lg">Photographs</h2><p class="prose">Pictures of the Emir and his chiefs were published by newspapers, broadcasters, universities and people online. They are shown with credit; the rights stay with their owners. Pictures of the city and the Durbar are from Wikimedia Commons, under the licences named. All have been resized, some are cropped, and some are shown in black and white. <a href="${ISSUES}" target="_blank" rel="noopener">Ask us to credit or remove a picture</a>. Films play from YouTube and belong to their makers; nothing is copied here but a small still.</p><ol class="table table--src">${gallery.map(k => { const c = credits[k], p = look(k); return `<li class="hairline"><a class="link" href="${esc(c.source)}" target="_blank" rel="noopener">${esc(p[0])}</a> <span class="mist">${esc(c.artist)} · ${c.group ? esc(day(c.date)) : c.licenseUrl ? `<a class="link" href="${esc(c.licenseUrl)}" target="_blank" rel="noopener">${esc(c.license)}</a>` : esc(c.license)}</span></li>`; }).join('')}</ol></section>`;

rmSync(out, { recursive: true, force: true }); mkdirSync(out, { recursive: true });
cpSync(new URL('./public/', import.meta.url), out, { recursive: true });
if (MUSTOPHA) {
  cpSync(new URL('mustopha.otf', hidden), new URL('fonts/mustopha.otf', out));
  cpSync(new URL('share.jpg', hidden), new URL('media/share.jpg', out));
  appendFileSync(new URL('css/site.css', out), readFileSync(new URL('./src/mustopha.css', import.meta.url)));
}
const pages = {
  index: page('index', SITE, `${LINE} The life and reign of Ibrahim Sulu-Gambari, eleventh Emir of Ilorin.`, index, { dark: false }),
  story: page('story', 'Story', 'The life of Ibrahim Sulu-Gambari in seven chapters, from 1940 to today.', story),
  reign: page('reign', 'The reign', 'The reign of Ibrahim Sulu-Gambari year by year, from his coronation in 1995 to today, and what he has achieved.', reignPage),
  visits: page('visits', 'Visits', 'Presidents, governors and guests who met the Emir of Ilorin, and the places he opened.', visits),
  emirate: page('emirate', 'The Emirate', 'The history of the Ilorin Emirate, its districts, Emirs, scholars and associations.', emirate),
  tour: page('tour', 'Palace tour', 'Walk round the Emir’s palace and Ilorin Central Mosque in 3D, with a photograph at every stop.', tour),
  chiefs: page('chiefs', 'Chiefs and titles', 'The Ilorin Emirate Council, the four Baloguns and their lines, and the titles given in this reign.', chiefs),
  offices: page('offices', 'Offices and honours', 'The offices held by Ibrahim Sulu-Gambari in law, learning and the palace.', offices),
  media: page('media', 'Films and pictures', 'Films and pictures of the Emir of Ilorin, his chiefs, his city and the Durbar.', media),
  voices: page('voices', 'Voices', 'Tributes to the Emir of Ilorin, and his own public messages.', voices),
  questions: page('questions', 'Questions', 'Questions and sourced answers about the Emir of Ilorin.', questions),
  sources: page('sources', 'Sources', 'Sources and photo credits for this website.', sources),
};
for (const [list, entries] of Object.entries(FILM_BESIDE)) for (const title of Object.keys(entries)) if (!placed.has('film' + list + title)) throw new Error(`No ${list} entry called "${title}" for its film`);
for (const [list, entries] of Object.entries(BESIDE)) for (const title of Object.keys(entries)) if (!placed.has(list + title)) throw new Error(`No ${list} entry called "${title}" for its picture`);
for (const [f, html] of Object.entries(pages)) writeFileSync(new URL(`${f}.html`, out), html);
console.log(`Built ${Object.keys(pages).length} pages into dist/ with ${MUSTOPHA ? 'Mustopha' : 'Oswald'} headlines`);
