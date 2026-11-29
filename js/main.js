/* ============================================================
   main.js — התנהגות האתר. בדרך כלל אין צורך לגעת כאן.
   כדי לשנות טקסט בעמוד, ערכו את js/content.js.
   ============================================================ */

/* ---------- מזריק את הטקסט מ-content.js לתוך העמוד ---------- */
(function(){
  const text = (id, val) => { const el = document.getElementById(id); if (el && val != null) el.textContent = val; };
  const html = (id, val) => { const el = document.getElementById(id); if (el && val != null) el.innerHTML = val; };

  text('brandName', CONTENT.brand);
  text('brandNameShort', CONTENT.brandShort || CONTENT.brand);
  text('navWork', CONTENT.nav.work);
  text('navStudio', CONTENT.nav.studio);
  text('navContact', CONTENT.nav.contact);

  text('heroEyebrow', CONTENT.hero.eyebrow);
  html('heroHeading', CONTENT.hero.headingHtml);
  html('heroLede', CONTENT.hero.ledeHtml);

  text('workHeading', CONTENT.work.heading);
  text('workSubtitle', CONTENT.work.subtitle);
  document.querySelectorAll('.row__open').forEach(el => el.textContent = CONTENT.work.openLabel);
  text('dtProject', CONTENT.work.fieldProject);
  text('dtType', CONTENT.work.fieldType);
  text('dtSheet', CONTENT.work.fieldSheet);

  text('studioHeading', CONTENT.studio.heading);
  text('studioP1', CONTENT.studio.paragraph1);
  text('studioP2', CONTENT.studio.paragraph2);
  CONTENT.studio.capabilities.forEach((c,i) => text('cap'+i, c));

  text('contactEyebrow', CONTENT.contact.eyebrow);
  html('contactHeading', CONTENT.contact.headingHtml);
  const email = document.getElementById('contactEmail');
  if (email) { email.href = 'mailto:' + CONTENT.contact.email; email.textContent = CONTENT.contact.email; }
  const phone = document.getElementById('contactPhone');
  if (phone) { phone.href = 'tel:' + CONTENT.contact.phone.replace(/\s/g, ''); phone.textContent = CONTENT.contact.phone; }
  text('footerLine', CONTENT.contact.footerLine);
  text('footerCopyright', CONTENT.contact.copyright);

  text('vOpen', CONTENT.viewer.openInNewTab);
  text('vClose', CONTENT.viewer.close);
  text('vNoteMsg', CONTENT.viewer.noInlinePdf);
  text('vNoteOpen', CONTENT.viewer.openSheet);
  const vDocTitle = document.getElementById('vDoc');
  if (vDocTitle) vDocTitle.title = CONTENT.viewer.iframeTitle;
})();

const svgWrap = d => `<svg class="swap" viewBox="0 0 400 300" fill="none" stroke="currentColor" aria-hidden="true">${d}</svg>`;

/* ---------- תצלומי הפרויקטים, עם השרטוט כגיבוי ----------
   אם קובץ התמונה חסר, נופלים חזרה לשרטוט הווקטורי מ-projects.js
   במקום להציג אייקון של תמונה שבורה.                        */
const PHOTOS = [
  'images/01-project.jpg',
  'images/02-project.jpg',
  'images/03-project.jpg',
  'images/04-project.jpg',
  'images/05-project.jpg'
];

const failed = img => img.complete && img.naturalWidth === 0;

document.querySelectorAll('.row__drawing img').forEach((img,i)=>{
  /* ההחלפה מנתקת את התמונה מההורה, ולכן שומרים הפניה מראש ומוודאים
     שהיא קורית פעם אחת בלבד — אחרת אירוע ה-error שכבר בתור נופל. */
  const box = img.parentElement;
  let swapped = false;
  const fallback = () => {
    if (swapped || !box) return;
    swapped = true;
    box.innerHTML = svgWrap(DRAWINGS[i]);
  };
  img.addEventListener('error', fallback);
  if (failed(img)) fallback();
});

/* ---------- הירו: הקווים נמשכים פנימה ---------- */
(function(){
  const shapes = document.querySelectorAll('.hero .draw path:not(.loop), .hero .draw circle:not(.loop)');
  shapes.forEach((s,i)=>{
    let len = 300;
    try { len = Math.ceil(s.getTotalLength()) || 300; } catch(e){}
    s.dataset.len = len;
    s.style.setProperty('--len', len);
    s.style.setProperty('--d', (0.15 + i*0.075) + 's');
  });

  /* לולאת האנימציה: קטע קו כחול שמסתובב לנצח סביב מעטפת הבניין */
  const pulse = document.querySelector('.plate .pulse-outline');
  if (pulse){
    let total = 600;
    try { total = Math.ceil(pulse.getTotalLength()) || 600; } catch(e){}
    const dash = Math.max(28, Math.round(total * 0.12));
    pulse.style.strokeDasharray = dash + ' ' + (total - dash);
    pulse.style.setProperty('--plen', total);
    pulse.style.setProperty('--pdur', Math.min(9, Math.max(4, total / 90)) + 's');
  }
})();

/* ---------- תיק הפרויקטים ---------- */
const pvDraw  = document.getElementById('pvDraw');
const tbName  = document.getElementById('tbName');
const tbType  = document.getElementById('tbType');
const tbSheet = document.getElementById('tbSheet');
const rows = [...document.querySelectorAll('.row')];
let current = -1;

function preview(i){
  if (i === current) return;
  current = i;

  const img = new Image();
  img.className = 'swap';
  img.alt = PROJECTS[i].name;
  img.addEventListener('error', ()=>{
    if (current === i) pvDraw.innerHTML = svgWrap(DRAWINGS[i]);
  });
  img.src = PHOTOS[i];
  pvDraw.replaceChildren(img);

  tbName.textContent  = PROJECTS[i].name;
  tbType.textContent  = PROJECTS[i].year;
  tbSheet.textContent = PROJECTS[i].sheet;
  rows.forEach((r,n)=> r.classList.toggle('is-active', n === i));
}
preview(0);

rows.forEach((row,i)=>{
  row.addEventListener('mouseenter', ()=> preview(i));
  row.addEventListener('focus',      ()=> preview(i));
  row.addEventListener('click',      ()=> openSheet(i));
});

/* ---------- תגי שנה וציון בכל שורת פרויקט ----------
   נבנים מתוך PROJECTS, כדי שיישאר מקור אמת אחד עם שאר נתוני הפרויקט.
   הציון נכתב ל-DOM כערך הסופי שלו; אנימציית הספירה רק מנפישה אותו,
   כך שגם אם היא לא תרוץ — המספר הנכון עדיין מוצג.                      */
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

const mkTag = (cls, key, val) => {
  const t = document.createElement('span');
  t.className = 'tag ' + cls;
  const k = document.createElement('span');
  k.className = 'tag__k';
  k.textContent = key;
  const v = document.createElement('span');
  v.className = 'tag__v num';
  v.textContent = val;
  t.append(k, v);
  return { tag: t, value: v };
};

rows.forEach((row, i) => {
  const p = PROJECTS[i];
  if (!p) return;
  const host = row.querySelector('.row__title')?.parentElement;
  if (!host) return;

  const tags = document.createElement('span');
  tags.className = 'tags';

  if (p.year) tags.appendChild(mkTag('tag--year', CONTENT.work.tagYear, p.year).tag);

  if (p.grade != null && p.grade !== ''){
    const { tag, value } = mkTag('tag--grade', CONTENT.work.tagGrade, p.grade);
    value.dataset.count = p.grade;      /* הערך הסופי כבר בתוך ה-DOM */
    tags.appendChild(tag);
  }

  if (tags.children.length) host.appendChild(tags);
});

/* ספירה מ-0 עד הציון. הטיימר בסוף הוא רשת ביטחון — הוא מוודא שהמספר
   הסופי מוצג גם אם ה-rAF נחנק, מושהה או נעצר באמצע.                  */
function countUp(el){
  const to = Number(el.dataset.count);
  if (!Number.isFinite(to) || reduceMotion) return;
  const ms = 900, start = performance.now();
  const tick = now => {
    const t = Math.min(1, (now - start) / ms);
    el.textContent = Math.round(to * (1 - Math.pow(1 - t, 3)));
    if (t < 1) requestAnimationFrame(tick);
  };
  el.textContent = '0';
  requestAnimationFrame(tick);
  setTimeout(()=>{ el.textContent = to; }, ms + 400);
}

/* ---------- מציג ה־PDF ---------- */

function openSheet(i){
  const p = PROJECTS[i];
  window.open(p.pdf, '_blank');
}

document.addEventListener('keydown', e => { if (e.key === 'Escape' && viewer.hasAttribute('open')) closeSheet(); });

/* ---------- גלילה: חשיפות, סימון הקישור הפעיל ופס ההתקדמות ---------- */
/* השורות והיכולות נחשפות בהדרגה, אחת אחרי השנייה.
   כל קבוצה סופרת מאפס, כך שהמדרגות מתחילות מחדש בכל מקטע. */
[document.querySelectorAll('.rows .row'), document.querySelectorAll('.caps li')]
  .forEach(group => group.forEach((el,i) => { el.dataset.stagger = i * 85; }));

/* התוכן עצמו מוסתר עד לחשיפה, ולכן אסור שהחשיפה תלויה בגורם יחיד.
   IntersectionObserver הוא המנגנון הראשי, וסריקת מיקומים בזמן גלילה
   היא רשת ביטחון — אם הראשון לא ירוץ, התוכן עדיין יופיע.            */
const pending = new Set(document.querySelectorAll('.reveal, .rows .row, .caps li'));

function reveal(el){
  if (!pending.has(el)) return;
  pending.delete(el);
  setTimeout(()=>{
    /* התגים נכנסים בזה אחר זה. ההשהיה מוסרת מיד בסיום, אחרת היא
       הייתה חלה גם על ה-hover והתג היה מגיב באיחור.                */
    el.querySelectorAll?.('.tag').forEach((t,i)=>{
      t.style.transitionDelay = (140 + i * 100) + 'ms';
      setTimeout(()=>{ t.style.transitionDelay = ''; }, 1200);
    });
    el.classList.add('in');
    /* הציון מתחיל לספור רק כשהשורה נחשפת, יחד עם כניסת התגים */
    el.querySelectorAll?.('.tag--grade .tag__v[data-count]').forEach(countUp);
  }, Number(el.dataset.stagger) || 0);
}
function revealVisible(){
  if (!pending.size) return;
  for (const el of [...pending]){
    const r = el.getBoundingClientRect();
    if (r.top < innerHeight * 0.9 && r.bottom > 0) reveal(el);
  }
}

if ('IntersectionObserver' in window){
  const io = new IntersectionObserver((es, obs) => {
    es.forEach(e => { if (e.isIntersecting){ reveal(e.target); obs.unobserve(e.target); } });
  }, { threshold:.25 });
  pending.forEach(el => io.observe(el));
}
addEventListener('load', revealVisible);

const progress = document.getElementById('progressBar');
const topbar   = document.querySelector('.topbar');
const marks = [
  { el: document.querySelector('.hero'),    nav:null                                 },
  { el: document.getElementById('work'),    nav:document.getElementById('navWork')   },
  { el: document.getElementById('studio'),  nav:document.getElementById('navStudio') },
  { el: document.getElementById('contact'), nav:document.getElementById('navContact')}
].filter(m => m.el);

let ticking = false;
function onScroll(){
  const max = Math.max(0, document.documentElement.scrollHeight - innerHeight);
  const y = scrollY + 150;
  let m = marks[0];
  marks.forEach(x => { if (x.el.offsetTop <= y) m = x; });
  /* החלק האחרון קצר מגובה המסך, ולכן לעולם לא מגיע לקו ה-150.
     כשמגיעים לתחתית העמוד הוא הנבחר הטבעי.                      */
  if (max > 0 && max - scrollY < 4) m = marks[marks.length - 1];

  marks.forEach(x => { if (x.nav) x.nav.classList.toggle('is-current', x === m); });

  if (topbar) topbar.classList.toggle('is-stuck', scrollY > 8);

  revealVisible();

  if (progress){
    const pct = max > 0 ? Math.min(100, Math.max(0, (scrollY / max) * 100)) : 0;
    progress.style.setProperty('--p', pct.toFixed(2) + '%');
  }

  ticking = false;
}
addEventListener('scroll', ()=>{
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(onScroll);
}, { passive:true });
addEventListener('resize', onScroll, { passive:true });
onScroll();
