const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Menu
const nav = $('#nav'), toggle = $('.bar__menu'), frames = $$('.nav__frames .photo');
const frame = i => frames.forEach((f, n) => f.classList.toggle('on', n === i));
function setMenu(open) {
  nav.hidden = !open;
  toggle.setAttribute('aria-expanded', open);
  $('[data-label]', toggle).textContent = open ? 'Close' : 'Menu';
  document.documentElement.style.overflow = open ? 'hidden' : '';
  for (const el of $$('main, footer, .ask')) el.inert = open;
  if (open) frame(0);
}
toggle.addEventListener('click', () => setMenu(nav.hidden));
addEventListener('keydown', e => { if (e.key === 'Escape' && !nav.hidden) { setMenu(false); toggle.focus(); } });
$$('ol a', nav).forEach((a, i) => ['pointerenter', 'focus'].forEach(t => a.addEventListener(t, () => frame(i))));

// Chapter strip: the panel under the pointer or focus opens
const eras = $$('.era');
eras.forEach(era => ['pointerenter', 'focusin'].forEach(t => era.addEventListener(t, e => {
  if (e.pointerType === 'touch') return;
  eras.forEach(x => x.toggleAttribute('data-active', x === era));
})));

// Reveal, and count the whole-number part of each figure up once
function count(el) {
  const text = el.textContent, end = parseInt(text, 10), rest = text.replace(/^\d+/, ''), t0 = performance.now();
  const step = t => {
    const p = Math.min((t - t0) / 1200, 1);
    el.textContent = p < 1 ? Math.round(end * (1 - (1 - p) ** 4)) + rest : text;
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
const seen = new IntersectionObserver(entries => entries.forEach(({ isIntersecting, target }) => {
  if (!isIntersecting) return;
  seen.unobserve(target);
  target.classList.add('in');
  const n = $('[data-count]', target);
  if (n && !calm) count(n);
}), { rootMargin: '0px 0px -8% 0px' });
$$('[data-reveal]').forEach(el => seen.observe(el));

// Photograph viewer
const box = $('.box');
$$('[data-photo]').forEach(fig => fig.addEventListener('click', () => {
  const d = fig.dataset;
  $('img', box).src = d.full;
  $('img', box).alt = $('img', fig).alt;
  for (const k of ['caption', 'desc', 'credit', 'license']) $(`[data-b=${k}]`, box).textContent = d[k];
  $('[data-b=source]', box).href = d.source;
  box.showModal();
}));
$('.box__close').addEventListener('click', () => box.close());

// Films: the poster becomes the player. One marked data-live starts silently when it comes into view.
function play(fig, silent) {
  const id = fig.dataset.film, frame = $('.film__frame', fig), player = document.createElement('iframe');
  player.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1${silent ? `&mute=1&loop=1&playlist=${id}` : ''}`;
  player.title = $('a', frame).getAttribute('aria-label').replace('Play the film: ', '');
  player.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
  player.referrerPolicy = 'strict-origin-when-cross-origin';
  // The still stays up until the player has loaded
  player.addEventListener('load', () => setTimeout(() => { player.classList.add('on'); $('a', frame)?.remove(); if (!silent) player.focus(); }, 900), { once: true });
  frame.append(player);
}
$$('.film__frame a').forEach(a => a.addEventListener('click', e => {
  if (e.metaKey || e.ctrlKey || e.shiftKey) return;
  e.preventDefault();
  if (!$('iframe', a.parentElement)) play(a.closest('.film'), false);
}));
if (!calm && !navigator.connection?.saveData) {
  const near = new IntersectionObserver(entries => entries.forEach(({ isIntersecting, target }) => {
    if (!isIntersecting) return;
    near.unobserve(target);
    if (!$('iframe', target)) play(target, true);
  }), { threshold: .5 });
  $$('[data-live]').forEach(f => near.observe(f));
}

// Picture filter
const filter = $('.filter');
if (filter) {
  filter.hidden = false;
  const buttons = $$('button', filter), shown = $('[data-count-shown]'), tiles = $$('.masonry > div');
  const show = group => {
    buttons.forEach(b => b.setAttribute('aria-pressed', b.dataset.show === group));
    tiles.forEach(t => { t.hidden = !!group && t.dataset.group !== group; });
    shown.textContent = `${tiles.filter(t => !t.hidden).length} pictures`;
  };
  filter.addEventListener('click', e => { if (e.target.matches('button')) show(e.target.dataset.show); });
  show('');
}

// A link to a closed panel opens it
const openTarget = () => { const t = document.getElementById(location.hash.slice(1)); if (t?.matches('details')) { t.open = true; t.scrollIntoView(); } };
addEventListener('hashchange', openTarget); openTarget();

// Question search
const words = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').match(/[a-z0-9]+/g) ?? [];
const STOP = new Set('a an and are at by did do does for from has have he his him how in is it of on or that the there this to was were what when where which who why with'.split(' '));

// How well does one question match what the visitor typed?
//   terms: the meaningful words typed, e.g. ['study', 'london']
//   item:  { question, answer, tags }, each an array of lowercase words
// Return a number: 0 hides the question, higher puts it nearer the top.
function scoreQuestion(terms, item) {
  // TODO(human): weigh the three fields. Until then, every match counts the same.
  const all = [...item.question, ...item.answer, ...item.tags];
  return terms.every(t => all.some(w => w.startsWith(t))) ? 1 : 0;
}

const find = $('.find');
if (find) {
  find.hidden = false;
  const list = $('.faq'), status = $('[data-status]');
  const items = $$('li', list).map((el, order) => ({
    el, order, question: words($('summary', el).textContent), answer: words($('.prose', el).textContent), tags: words(el.dataset.tags),
  }));
  find.addEventListener('submit', e => e.preventDefault());
  $('input', find).addEventListener('input', e => {
    const typed = words(e.target.value), strong = typed.filter(w => !STOP.has(w)), terms = strong.length ? strong : typed;
    const ranked = items.map(i => ({ ...i, score: terms.length ? scoreQuestion(terms, i) : 1 })).sort((a, b) => b.score - a.score || a.order - b.order);
    let shown = 0;
    for (const i of ranked) { i.el.hidden = !(i.score > 0); shown += !i.el.hidden; list.append(i.el); i.el.firstElementChild.open = false; }
    const first = ranked[0];
    if (terms.length && shown) first.el.firstElementChild.open = true;
    status.textContent = !terms.length ? '' : shown ? `${shown} ${shown === 1 ? 'answer' : 'answers'}` : 'Nothing on that yet. Try a single word, such as “court” or “father”.';
  });
}
