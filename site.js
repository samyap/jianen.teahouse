/* JIAN EN tea house: teas, languages, ordering and scroll effects (uses fx-kit.js). */
const { FX, $, $$ } = MZFX;
const WA = '60146551155';
const L3 = (en, ms, zh) => ({ en, ms, zh });
const TEAS = [
  { slug: 'da-hong-pao', zh: '武夷山岩茶大红袍', en: 'Da Hong Pao', origin: L3('Wuyi Mountain', 'Gunung Wuyi', '武夷山'), f: ['roast', 'gift', 'new'],
    tag: L3('The classic of Chinese tea: rich and sweet', 'Klasik teh Cina: pekat dan manis', '国茶经典，醇厚甘爽'),
    d: L3('The “soul” of rock tea: rich floral and charcoal aroma with a long, sweet aftertaste.', '“Jiwa” teh batu: aroma bunga dan arang yang kaya dengan rasa manis yang lama.', '岩茶之魂：花香与炭焙香浓郁，回甘悠长。'),
    notes: [L3('Floral', 'Bunga', '花香'), L3('Charcoal', 'Arang', '炭焙'), L3('Lingering', 'Tahan lama', '悠长')],
    for: L3('Rock tea beginners and business gifts', 'Pemula teh batu dan hadiah korporat', '岩茶入门与商务送礼') },
  { slug: 'rou-gui', zh: '武夷山岩茶肉桂', en: 'Rou Gui', origin: L3('Wuyi Mountain', 'Gunung Wuyi', '武夷山'), f: ['roast'],
    tag: L3('Bold, spicy, full of rock charm', 'Berani, pedas, penuh pesona batu', '霸气辛香，岩韵十足'),
    d: L3('Bold and spicy with a sharp cinnamon aroma and a slightly sweet finish.', 'Berani dan pedas dengan aroma kayu manis yang tajam dan sedikit manis di hujung.', '辛香霸气，桂皮香明显，尾韵微甜。'),
    notes: [L3('Cinnamon', 'Kayu manis', '桂皮香'), L3('Spicy', 'Pedas', '辛香'), L3('Bold', 'Berani', '浓烈')],
    for: L3('Seasoned drinkers who love strong rock charm', 'Peminum berpengalaman yang suka pesona batu yang kuat', '喜欢浓郁岩韵的老茶客') },
  { slug: 'shui-xian', zh: '武夷山岩茶水仙', en: 'Shui Xian', origin: L3('Wuyi Mountain', 'Gunung Wuyi', '武夷山'), f: ['roast', 'gift'],
    tag: L3('Old-bush depth, gentle orchid', 'Kedalaman pokok tua, orkid lembut', '老丛韵味，兰香幽雅'),
    d: L3('Soft and mellow with a thick, full body and a gentle orchid scent.', 'Lembut dan halus dengan rasa penuh serta aroma orkid yang lembut.', '柔顺醇厚，汤感饱满，兰香幽雅。'),
    notes: [L3('Mellow', 'Lembut', '醇和'), L3('Orchid', 'Orkid', '兰香'), L3('Full-bodied', 'Penuh', '饱满')],
    for: L3('Those who prefer a smooth, rich brew', 'Mereka yang suka teh lembut dan pekat', '喜欢顺滑醇厚口感的人') },
  { slug: 'tieguanyin', zh: '福建省铁观音', en: 'Tieguanyin', origin: L3('Anxi', 'Anxi', '安溪'), f: ['floral', 'new'],
    tag: L3('Still fragrant after seven brews', 'Masih wangi selepas tujuh bancuhan', '七泡有余香'),
    d: L3("From Anxi's core area: tight green leaves and a fresh orchid fragrance that lasts seven infusions.", 'Dari kawasan utama Anxi: daun hijau padat dan aroma orkid segar yang tahan tujuh bancuhan.', '安溪核心产区，颗粒紧结，兰香清新，七泡有余香。'),
    notes: [L3('Orchid', 'Orkid', '兰香'), L3('Fresh', 'Segar', '清新'), L3('Light', 'Ringan', '清爽')],
    for: L3('Everyday drinking and after a rich meal', 'Minuman harian dan selepas makan berat', '日常饮用与饭后解腻') },
  { slug: 'zhangping', zh: '福建省漳平水仙', en: 'Zhangping Shuixian', origin: L3('Zhangping', 'Zhangping', '漳平'), f: ['floral', 'gift', 'new'],
    tag: L3('Square-pressed oolong, bright orchid', 'Oolong ditekan segi empat, orkid cerah', '方饼乌龙，兰香高扬'),
    d: L3("Fujian's distinctive square-pressed oolong, with a high, blooming orchid aroma.", 'Oolong segi empat yang unik dari Fujian, dengan aroma orkid yang tinggi.', '福建独特的方饼乌龙，兰花香高扬。'),
    notes: [L3('Orchid', 'Orkid', '兰香'), L3('Floral', 'Bunga', '花香'), L3('Bright', 'Cerah', '明亮')],
    for: L3('Office drinkers and light-tea lovers', 'Peminum di pejabat dan peminat teh ringan', '办公室饮用与喜欢清淡茶的人') },
];
const FILTERS = [['all', L3('All', 'Semua', '全部')], ['floral', L3('Floral', 'Berbunga', '清香')], ['roast', L3('Rock tea', 'Teh batu', '岩茶')], ['gift', L3('Gift', 'Hadiah', '送礼')], ['new', L3('Beginner', 'Pemula', '入门')]];
const FOR = [L3('For myself', 'Untuk diri sendiri', '自己喝'), L3('As a gift', 'Sebagai hadiah', '送礼'), L3('For the office', 'Untuk pejabat', '办公室'), L3('First time trying', 'Kali pertama mencuba', '新手入门')];
const T = {
  ask: L3('Ask the price', 'Tanya harga', '询价'), suited: L3('Suited for: ', 'Sesuai untuk: ', '适合：'), rec: L3('Recommend me a tea', 'Cadangkan teh untuk saya', '还不确定，请推荐'),
  hello: L3("Hi, I'd like to know more about JIAN EN tea.", 'Hi, saya nak tahu lebih lanjut tentang teh JIAN EN.', '你好，我想了解建恩茶。'),
  price: L3("Hi, I'd like the price of ", 'Hi, saya nak tahu harga ', '你好，我想了解价格：'),
  pick: L3("Hi, I'm interested in: ", 'Hi, saya berminat dengan: ', '你好，我想了解：'), purpose: L3(' / for: ', ' / untuk: ', '｜用途：'),
};
const wa = t => 'https://wa.me/' + WA + '?text=' + encodeURIComponent(t);
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
let filter = 'all';

const I = MZFX.i18n({ key: 'teaLang', onRender: () => {
  const t = o => I.t(o);
  $('#ttrack').innerHTML = TEAS.map(x => `<article class="tea" data-f="${x.f.join(' ')}"><div class="im"><span class="org">${esc(t(x.origin))}</span><img src="assets/tea/${x.slug}.webp" alt="${x.en} oolong tea" width="1200" height="904"></div>
    <div class="bd"><h3>${x.zh}</h3><div class="en">${x.en}</div><div class="tag">「${esc(t(x.tag))}」</div><p>${esc(t(x.d))}</p>
    <div class="notes">${x.notes.map(n => `<span>${esc(t(n))}</span>`).join('')}</div><div class="for">${esc(t(T.suited) + t(x.for))}</div>
    <a class="go" href="${wa(t(T.price) + x.zh + ' (' + x.en + ')')}" target="_blank" rel="noopener">${esc(t(T.ask))}</a></div></article>`).join('');
  $('#filters').innerHTML = FILTERS.map(([k, v]) => `<button type="button" data-f="${k}" class="${k === filter ? 'on' : ''}">${esc(t(v))}</button>`).join('');
  applyFilter();
  $('#pTea').innerHTML = TEAS.map(x => `<option>${x.zh} ${x.en}</option>`).join('') + `<option>${esc(t(T.rec))}</option>`;
  $('#pFor').innerHTML = FOR.map(x => `<option>${esc(t(x))}</option>`).join('');
  $$('.wa-link').forEach(a => a.href = wa(t(T.hello)));
}, onChange: () => initFX() });

function applyFilter() { $$('.tea').forEach(el => el.classList.toggle('dim', filter !== 'all' && !el.dataset.f.split(' ').includes(filter))); $$('#filters button').forEach(b => b.classList.toggle('on', b.dataset.f === filter)); }
$('#filters').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { filter = b.dataset.f; applyFilter(); } });
$('#picker').addEventListener('submit', e => { e.preventDefault(); window.open(wa(I.t(T.pick) + $('#pTea').value + I.t(T.purpose) + $('#pFor').value), '_blank', 'noopener'); });

let ctx = null, leaves2 = null;
function initFX() {
  if (ctx) ctx.revert();
  if (!FX) return;
  ctx = gsap.context(() => {
    const mm = gsap.matchMedia();
    // load: the title rises out of the mist
    gsap.from('#heroH .wi', { yPercent: 110, opacity: 0, filter: 'blur(8px)', duration: 1.6, ease: 'expo.out', stagger: I.lang === 'zh' ? .08 : .12, delay: .2 });
    gsap.from('.hero .over, .hero .sub', { opacity: 0, y: 14, duration: 1.2, stagger: .2, delay: .9 });
    gsap.from('#m1, #m2, #m3', { yPercent: 30, duration: 1.6, ease: 'expo.out', stagger: .12 });
    gsap.from('#picker', { y: 60, opacity: 0, duration: 1, ease: 'power3.out', delay: 1.1 });

    // hero pinned: fly through the mountains (each layer at its own speed), fog parts, then an ink drop opens
    const tl = gsap.timeline({ scrollTrigger: { trigger: '#hero', start: 'top top', end: '+=160%', scrub: .9, pin: true } });
    tl.to('#heroIn', { y: -160, opacity: 0, scale: .9, ease: 'power1.in', duration: .35 }, 0)
      .to('#picker', { y: 140, opacity: 0, duration: .25 }, 0)
      .to('#m1', { scale: 1.4, yPercent: 10, ease: 'none', duration: .7 }, 0)
      .to('#m2', { scale: 2.2, yPercent: 18, ease: 'none', duration: .7 }, 0)
      .to('#m3', { scale: 3.6, yPercent: 30, ease: 'none', duration: .7 }, 0)
      .to('#f1', { xPercent: -30, opacity: 0, duration: .5 }, .05).to('#f2', { xPercent: 30, opacity: 0, duration: .5 }, .05)
      .fromTo('#ink', { clipPath: 'circle(0% at 50% 60%)' }, { clipPath: 'circle(150% at 50% 60%)', ease: 'power2.inOut', duration: .45 }, .55)
      .from('#inkH .wi', { yPercent: 120, opacity: 0, stagger: .015, duration: .25 }, .78)
      .from('#ink p', { opacity: 0, duration: .15 }, .9);

    // origins: pop in one after another
    gsap.from('.origin', { y: 60, opacity: 0, duration: 1, stagger: .15, ease: 'power3.out', scrollTrigger: { trigger: '#origins3', start: 'top 80%' } });
    gsap.from('.origin .zhn', { scale: .6, opacity: 0, duration: .9, stagger: .15, ease: 'back.out(1.8)', scrollTrigger: { trigger: '#origins3', start: 'top 80%' } });

    // collection: sideways; photos drift; cards rise in
    const track = $('#ttrack'), hs = MZFX.horizontal('#cwrap', track);
    $$('.tea').forEach(c => {
      gsap.from(c, { y: 80, opacity: 0, rotate: 2, duration: .8, ease: 'power3.out', scrollTrigger: { trigger: c, containerAnimation: hs, start: 'left 95%', toggleActions: 'play none none reverse' } });
      gsap.fromTo(c.querySelector('.im img'), { xPercent: -8, scale: 1.18 }, { xPercent: 8, scale: 1.18, ease: 'none', scrollTrigger: { trigger: c, containerAnimation: hs, start: 'left right', end: 'right left', scrub: true } });
    });

    // proverb: each character fills with ink as you scroll (scrubbed kinetic type)
    gsap.to('#big span', { color: '#1c2226', stagger: .1, ease: 'none', scrollTrigger: { trigger: '#proverb', start: 'top 70%', end: 'bottom 60%', scrub: true } });
    gsap.from('#big em', { scale: 1.6, opacity: 0, filter: 'blur(6px)', stagger: .2, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: '#big', start: 'top 55%' } });

    // craft: the picture stays (sticky) and changes with the step in view
    const steps = $$('.cstep'), pics = $$('#cstage .pic');
    steps.forEach((s, i) => ScrollTrigger.create({ trigger: s, start: 'top 60%', end: 'bottom 60%', onToggle: self => self.isActive && pics.forEach((p, j) => p.classList.toggle('on', j === i)) }));
    $$('#cstage .pic img').forEach(img => gsap.fromTo(img, { scale: 1.15 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '#craft', start: 'top bottom', end: 'bottom top', scrub: true } }));
    gsap.from('.cstep', { x: 40, opacity: 0, stagger: .1, duration: .8, scrollTrigger: { trigger: '.cstep', start: 'top 85%' } });

    // benefits: warm tea rises from below and settles (liquid + morph)
    const tf = { p: 0 };
    const teaPath = p => { const top = 800 - 820 * p; let d = `M0 800V${top.toFixed(1)}`;
      for (let x = 0; x <= 1440; x += 40) { const y = top + 22 * (1 - p * .7) * Math.sin(x / 1440 * Math.PI * 5 + p * 9); d += `L${x} ${y.toFixed(1)}`; } return d + 'V800Z'; };
    $('#teaPath').setAttribute('d', teaPath(0));
    gsap.to(tf, { p: .62, ease: 'none', onUpdate: () => $('#teaPath').setAttribute('d', teaPath(tf.p)), scrollTrigger: { trigger: '#benefits', start: 'top 85%', end: 'bottom 70%', scrub: .6 } });
    gsap.from('#ben > div', { y: 70, opacity: 0, scale: .9, duration: .8, stagger: .12, ease: 'back.out(1.5)', scrollTrigger: { trigger: '#ben', start: 'top 80%' } });

    // visit: kinetic title, a gust of leaves
    MZFX.kinetic('#visitH', { trigger: '#visit', start: 'top 70%', stagger: I.lang === 'zh' ? .06 : .09 });
    ScrollTrigger.create({ trigger: '#visit', start: 'top 60%', once: true, onEnter: () => leaves2 && leaves2.burst(40) });
    MZFX.reveals();
    mm.add('(max-width: 980px)', () => { gsap.set('#cstage', { clearProps: 'all' }); });
  });
  ScrollTrigger.refresh();
}

I.render();
addEventListener('scroll', () => $('#hdr').classList.toggle('solid', !FX || scrollY > 40), { passive: true });
if (!FX) { $('#hdr').classList.add('solid'); }
MZFX.blob($('#blotPath'), { r: 70, amp: 14, speed: .008 });
MZFX.particles($('#steam'), { shape: 'steam', colors: ['rgba(255,255,255,.35)'], count: innerWidth < 640 ? 8 : 14, dir: 'up', size: [6, 12], speed: .5, repel: false });
MZFX.particles($('#leaves'), { shape: 'leaf', colors: ['#5d7a4a', '#7a9460', '#4a6340'], count: innerWidth < 640 ? 8 : 14, dir: 'down', size: [6, 10], speed: .6 });
leaves2 = MZFX.particles($('#leaves2'), { shape: 'leaf', colors: ['#5d7a4a', '#7a9460', '#c9a46a'], count: 6, dir: 'down', size: [6, 10], speed: .5, burstFrom: [.5, 1] });
$('#yr').textContent = new Date().getFullYear();
initFX();
addEventListener('load', () => FX && ScrollTrigger.refresh());
