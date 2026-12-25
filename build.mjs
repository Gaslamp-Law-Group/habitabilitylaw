import {review,paths} from './review.mjs';
import {resources} from './resources.mjs';
// Zero-dependency static build. Usage: node build.mjs [--preview]
// --preview makes the quiz skip sending (for previews with no form backend).
import { copyFileSync, mkdirSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { site, issues, landers, copy } from './content.mjs';

const root = dirname(fileURLToPath(import.meta.url));
const preview = process.argv.includes('--preview');
const identity = readFileSync(join(root,'identity.css'),'utf8');
const css = readFileSync(join(root, 'src/styles.css'), 'utf8');
const dictionary=Object.fromEntries(['en','es'].map(lang=>{
  const {issues,duration,notice,residence}=copy[lang].quiz;
  return [lang,{issues,duration,notice,residence}];
}));
const quizSource=readFileSync(join(root,'src/quiz.js'),'utf8');
const submitStart=quizSource.indexOf("    fetch('/', {");
const submitEnd=quizSource.indexOf('.then(function (r)',submitStart);
if(submitStart<0 || submitEnd<0)throw Error('Unexpected quiz submission code');
const js=readFileSync(join(root,'intake.js'),'utf8')+'\n'+quizSource.slice(0,submitStart)+
  '    sendIntake(form,'+JSON.stringify(dictionary)+')'+quizSource.slice(submitEnd);
const out = join(root, 'dist');
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
for (const logo of ['logo-on-blue.svg', 'logo-on-white.svg']) {
  copyFileSync(join(root, 'src', logo), join(out, logo));
}

for (const asset of ['courtyard.webp','conditions.webp','hl-gold.webp','glg-red.webp']) copyFileSync(join(root,asset), join(out,asset));
if(process.env.NETLIFY==='true' && process.env.CONTEXT==='production'){
  const functions=join(root,'netlify','functions');
  mkdirSync(functions,{recursive:true});
  for(const handler of ['meta-submit.mjs','lead-docket.mjs']) copyFileSync(join(root,handler),join(functions,handler));
}
const pixel=process.env.HL_META_PIXEL_ID||'';
const tracker=readFileSync(join(root,'measurement.js'),'utf8').replace('__HL_DATASET__',/^\d{8,22}$/.test(pixel)?pixel:'');
const extraCSS=readFileSync(join(root,'review.css'),'utf8');
const fill = (s) => s.replaceAll('{phone}', site.phoneDisplay).replaceAll('{firm}', site.firm)
  .replaceAll('{attorney}', site.attorney).replaceAll('{address}', site.address);
const other = (lang) => (lang === 'en' ? 'es' : 'en');
// file path inside dist for a page
const file = (lang, slug) => (lang === 'es' ? 'es/' : '') + (slug || 'index') + '.html';
const rel = (_, lang, slug) => '/' + (lang==='es'?'es/':'') + slug;
const resource = {en:resources('en'), es:resources('es')};
copyFileSync(join(root,'jonathan-rashtian.webp'),join(out,'jonathan-rashtian.webp'));
const resourceCSS=readFileSync(join(root,'resources.css'),'utf8');
const canonical = (lang, slug) => site.domain + '/' + (lang === 'es' ? 'es/' : '') + (slug || '');

// Hidden lead fields filled from the landing URL: UTMs plus Google (gclid, gbraid, wbraid), Microsoft and Meta click IDs.
const TRACK_FIELDS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid', 'gbraid', 'wbraid', 'msclkid', 'fbclid'];
const gtmHead = site.gtmId ? `<script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${site.gtmId}');</script>` : '';
const gtmBody = site.gtmId ? `<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=${site.gtmId}" height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>` : '';

function tiles(name, labels, { type = 'radio', keys, scores, checked, cls = '' } = {}) {
  return `<div class="tiles ${cls}">` + labels.map((label, i) => {
    const v = keys ? keys[i] : label;
    const sc = scores ? ` data-score="${scores[i]}"` : '';
    const ck = checked === v ? ' checked' : '';
    return `<label class="tile"><input type="${type}" name="${name}" value="${v}" id="${name}-${i}"${sc}${ck}><span>${label}</span></label>`;
  }).join('') + '</div>';
}

// One canonical definition for Netlify, regardless of locale or how the quiz is displayed.
function intakeSchemas(){
  const fields=[
    ['name','Full name'],['phone','Call back','tel'],['lang','Form language'],['zip','Rental ZIP'],
    ['issue','Housing problems'],['duration','How long'],['notice','Landlord notified'],
    ['residence','Still living there'],['occupants','People in unit'],['email','Email','email'],
    ['sms_consent','SMS consent'],['source','Source'],['reference','Reference']
  ];
  const attribution=['reference','page','lead_score',...TRACK_FIELDS,'hl_opt','hl_id','hl_ua','hl_fbp','hl_fbc'];
  return `<form name="case-review" method="POST" data-netlify="true" netlify-honeypot="bot-field" hidden>
    ${fields.map(([name,label,type])=>`<label>${label}<input name="${name}" type="${type||'text'}"></label>`).join('')}
    <input name="bot-field">
  </form>
  <form name="ad-attribution" method="POST" data-netlify="true" netlify-honeypot="bot-field" hidden>
    ${attribution.map(name=>`<input name="${name}" type="hidden">`).join('')}
    <input name="bot-field">
  </form>`;
}

function quiz(lang, issueKey, pageName) {
  const q = copy[lang].quiz;
  const keys = Object.keys(q.issues);
  const step = ([legend, hint], body, need = '') =>
    `<fieldset class="q-step"${need ? ` data-need="${need}"` : ''}><legend tabindex="-1">${legend}</legend>${hint ? `<p class="q-hint">${hint}</p>` : ''}${body}</fieldset>`;
  const i18n = { count: q.count, pick: q.pick, errName: q.errName, errPhone: q.errPhone, errZip: q.errZip, errSend: fill(q.errSend), doneTitle: q.doneTitle };
  return `
<form class="quiz" id="quiz" method="POST" action="/" data-start="${issueKey ? 1 : 0}"${preview ? ' data-preview="1"' : ''} novalidate>
  <input type="hidden" name="form-name" value="case-review">
  <input type="hidden" name="lang" value="${lang}">
  <input type="hidden" name="page" value="${pageName}">
  ${['hl_opt','hl_id','hl_ua','hl_fbp','hl_fbc'].map(name=>`<input type="hidden" name="${name}" value="">`).join('')}
  <input type="hidden" name="lead_score" value="">
  ${TRACK_FIELDS.map((k) => `<input type="hidden" name="${k}" value="" data-track>`).join('')}
  <p class="hp"><label>Leave this empty <input name="bot-field" tabindex="-1" autocomplete="off"></label></p>
  <div class="q-body">
    <div class="q-head"><span class="q-count" aria-live="polite"></span><button type="button" class="q-back" hidden>${q.back}</button></div>
    <div class="q-track"><div class="q-bar"></div></div>
    ${step(q.q1, tiles('issue', keys.map((k) => q.issues[k]), { type: 'checkbox', keys, checked: issueKey }) + `<p class="q-err" role="alert"></p><button type="button" class="btn wide q-next">${q.next}</button>`, 'check')}
    ${step(q.q2, tiles('duration', q.duration, { scores: [0, 1, 2, 3] }))}
    ${step(q.q3, tiles('notice', q.notice, { scores: [2, 1, 0], cls: 'one' }))}
    ${step(q.q4, tiles('residence', q.residence, { scores: [2, 1, 0], cls: 'one' }))}
    ${step(q.q5, tiles('occupants', ['1', '2', '3', '4', '5+'], { scores: [0, 1, 2, 3, 3], cls: 'five' }))}
    ${step(q.q6, `
      <div class="field"><label for="f-name">${q.name}</label><input id="f-name" name="name" autocomplete="name" required></div>
      <div class="field-row">
        <div class="field"><label for="f-phone">${q.phone}</label><input id="f-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" required></div>
        <div class="field"><label for="f-zip">${q.zip}</label><input id="f-zip" name="zip" inputmode="numeric" autocomplete="postal-code" maxlength="5" required></div>
      </div>
      <div class="field"><label for="f-email">${q.email}</label><input id="f-email" name="email" type="email" autocomplete="email"></div>
      <p class="q-err" role="alert"></p>
      <label style="display:flex;gap:10px;align-items:flex-start;font-size:14px;line-height:1.45;margin:12px 0;text-align:left"><input type="checkbox" name="sms_consent" value="yes" style="flex:none;width:19px;height:19px;margin:1px 0"><span>${lang==='es'?'Opcional. Al marcar esta casilla, acepto recibir mensajes de texto automatizados de Gaslamp Law Group, PC sobre mi consulta y mis citas. La frecuencia varía. Pueden aplicarse tarifas de mensajes y datos. Responda STOP para cancelar o HELP para recibir ayuda.':'Optional. By checking this box, I agree to receive automated customer care texts from Gaslamp Law Group, PC about my inquiry and appointments. Message frequency varies. Message and data rates may apply. Reply STOP to opt out or HELP for help.'} <a style="text-decoration:underline" target="_blank" rel="noopener" href="${lang==='es'?'/es/privacidad':'/privacy'}">${lang==='es'?'Privacidad':'Privacy Policy'}</a> · <a style="text-decoration:underline" target="_blank" rel="noopener" href="${lang==='es'?'/es/privacidad#sms':'/privacy#sms'}">${lang==='es'?'Términos de SMS':'SMS Terms of Service'}</a></span></label>
      <button type="submit" class="btn wide">${q.submit}</button>
      <p class="consent">${q.consent}</p>`)}
  </div>
  <div class="q-done" hidden>
    <h3 tabindex="-1"></h3>
    <p>${fill(q.done1)}</p><p>${q.done2}</p>
    <ul class="plain" style="margin-top:.8rem">${copy[lang].record.map(([a]) => `<li>${a}</li>`).join('')}</ul>
    ${preview ? `<p class="preview-note">${q.preview}</p>` : ''}
  </div>
</form>
<script type="application/json" id="quiz-i18n">${JSON.stringify(i18n)}</script>`;
}

const navStyles = readFileSync(join(root, 'navigation.css'), 'utf8');

function navigation(lang, slug) {
  const c = copy[lang];
  const es = lang === 'es';
  const labels = {
    tenant: es ? 'Abogado de inquilinos' : 'Tenant lawyer',
    citation: es ? 'Violaciones de código' : 'Code violations',
  };
  const link = (path, name) => `<a href="${rel(lang, lang, path)}"${slug === path ? ' aria-current="page"' : ''}>${name}</a>`;
  const pageLink = it => link(it.slug[lang], labels[it.key] || c.issueNames[it.key][0]);
  const group = (title, links) => `<div><strong>${title}</strong>${links.join('')}</div>`;
  const groups = [
    group(es ? 'Moho y plagas' : 'Mold & pests', issues.slice(0, 4).map(pageLink)),
    group(es ? 'Vivienda y derechos' : 'Repairs & rights', [...issues.slice(4), ...landers.filter(it => it.key === 'citation')].map(pageLink)),
    group(es ? 'Recursos' : 'Resources', [
      link('', es ? 'Inicio' : 'Home'), pageLink(landers.find(it => it.key === 'tenant')),
      resource[lang].links, link(c.privacy.slug, c.footer.privacy)
    ])
  ].join('');
  const nav = label => `<nav class="site-links" aria-label="${label}">${groups}</nav>`;
  return {
    menu: `<details class="site-menu"><summary>${es ? 'Menú' : 'Menu'}</summary>${nav(es ? 'Principal' : 'Main')}</details>`,
    footer: nav(es ? 'Pie de página' : 'Footer')
  };
}

const urls = new Set();
function shell(lang, { slug, title, desc, body, altSlug, bar = true, lander = false, area='California', person=false, parent=null }) {
  const url = canonical(lang, slug);
  const alternate = canonical(other(lang), altSlug);
  urls.add(url);
  const firm = site.domain + '/#firm';
  const website = site.domain + '/#website';
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'LegalService', '@id': firm, name: site.firm, telephone: site.phoneTel,
        address: site.address, url:site.domain+'/', areaServed: area==='California'?area:[area,'California'] },
      { '@type': 'WebSite', '@id': website, name: 'Habitability Law', alternateName: 'HabitabilityLaw.com',
        url: site.domain + '/', publisher: { '@id': firm }, inLanguage: ['en', 'es'] },
      { '@type': 'WebPage', '@id': url + '#page', url, name: title, description: desc,
        inLanguage: lang, isPartOf: { '@id': website }, publisher: { '@id': firm } }
    ]
  };
  const c = copy[lang];
  const graph=schema['@graph'];
  const plain=s=>s.replace(/<[^>]*>/g,'').replaceAll('&amp;','&');
  if(person) graph.push({'@type':'Person','@id':site.domain+'/attorney/jonathan-rashtian#person',name:'Jonathan Matthew Rashtian',jobTitle:'Attorney',worksFor:{'@id':firm},image:site.domain+'/jonathan-rashtian.webp',sameAs:['https://apps.calbar.ca.gov/attorney/Licensee/Detail/346119']});
  if(slug){
    const crumbs=[[lang==='es'?'Inicio':'Home',canonical(lang,'')]];
    if(parent) crumbs.push(['Los Angeles',canonical(lang,'los-angeles')]);
    crumbs.push([plain(title),url]);
    graph.push({'@type':'BreadcrumbList',itemListElement:crumbs.map(([name,item],i)=>({'@type':'ListItem',position:i+1,name,item}))});
  }
  const questions=[...body.matchAll(/<details><summary>(.*?)<[/]summary><p>(.*?)<[/]p><[/]details>/g)].map(([,q,r])=>({'@type':'Question',name:plain(q),acceptedAnswer:{'@type':'Answer',text:plain(r)}}));
  if(questions.length)graph.push({'@type':'FAQPage',mainEntity:questions});
  const f = c.footer;
  const nav = navigation(lang, slug);
  const logo = (background) => `<img src="/logo-on-${background}.svg" width="1786" height="180" alt="HabitabilityLaw.com — ${c.brandSub}">`;
  return `<!DOCTYPE html>
<html lang="${c.htmlLang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
${desc ? `<meta name="description" content="${desc}">` : ''}
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="${lang}" href="${url}">
<link rel="alternate" hreflang="${other(lang)}" href="${alternate}">
<link rel="alternate" hreflang="x-default" href="${lang === 'en' ? url : alternate}">
<script type="application/ld+json">${JSON.stringify(schema).replaceAll('<', '\\u003c')}</script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,100..900&display=swap" rel="stylesheet">
<!-- TRACKING: set site.gtmId in content.mjs to load Google Tag Manager. The page pushes quiz_start, quiz_step, lead_submit and phone_click to dataLayer. -->
<script>window.dataLayer=window.dataLayer||[];window.dataLayer.push({page_lang:'${lang}',page_name:'${slug || 'home'}'});</script>
${gtmHead}
<style>${css}${resourceCSS}${nav ? navStyles : ''}${lander?'':identity}</style>
</head>
<body>
${gtmBody}
<header class="top"><div class="wrap">
  ${lander ? `<span class="brand">${logo('blue')}</span>` : `<a class="brand" href="${rel(lang, lang, '')}">${logo('blue')}</a>`}
  <div class="top-actions">
    ${lander?'':nav.menu}
    <a class="lang" href="${rel(lang, other(lang), altSlug)}" lang="${other(lang)}">${c.otherLang}</a>
    <a class="phone" href="tel:${site.phoneTel}" data-loc="header"><span>${c.callLabel}</span>${site.phoneDisplay}</a>
  </div>
</div></header>
<main>${body}</main>
${!slug && lang==="en"?intakeSchemas():""}
<footer><div class="wrap">
  <div class="footer-brand">${logo(lander?'white':'blue')}</div>
  ${nav?.footer || ''}
  <p class="firm">${f.ad} ${fill(f.who)}</p>
  <p>${f.fee}</p>
  <p>${f.legal}</p>
  ${nav ? '' : `<p><a href="${rel(lang, lang, c.privacy.slug)}">${f.privacy}</a></p>`}
</div></footer>
${bar ? `<div class="bar"><a class="btn ghost" href="tel:${site.phoneTel}" data-loc="bar">${c.callLabel}</a><a class="btn" href="#quiz">${c.cta}</a></div>` : ''}
${nav ? `<script>
const menu = document.querySelector('.site-menu');
document.addEventListener('click', event => {
  if (menu && !menu.contains(event.target)) menu.open = false;
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu?.open) {
    menu.open = false;
    menu.querySelector('summary').focus();
  }
});
menu?.addEventListener('focusout', event => {
  if (event.relatedTarget && menu && !menu.contains(event.relatedTarget)) menu.open = false;
});
</script>` : ''}
<script>${js}</script>
${bar && !lander ? `<script id="mobile-bar">
(() => {
  const form = document.querySelector('#quiz');
  const bar = document.querySelector('.bar');
  if (form && bar && 'IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      bar.classList.toggle('form-visible',entry.isIntersecting);
    }, {rootMargin:'0px 0px -76px 0px'}).observe(form);
  }
})();
</script>` : ''}</body>
</html>`;
}

function conditionIcon(key) {
  const paths={
    mold:'M12 8a4 4 0 1 0 .01 0M12 2v6m0 8v6M2 12h6m8 0h6M5 5l4 4m6 6 4 4M5 19l4-4m6-6 4-4M11 2h2M2 11v2m9 9h2m9-11v2',
    roaches:'M9 6 5 2m10 4 4-4M8 10c0-7 8-7 8 0M7 10h10v6a5 5 0 0 1-10 0zM12 10v11M7 12 3 9m14 3 4-3M7 15H2m15 0h5M8 19l-4 3m12-3 4 3',
    bedbugs:'M3 19V5m18 14v-7a2 2 0 0 0-2-2h-8v5M3 15h18M7 9a2 2 0 1 0 .01 0',
    rats:'M4 17Q7 5 15 10c6 4 4 10 0 10H5q-4 0-1-3M9 12C6 7 14 4 14 10m5 6C25 7 17 9 21 4M7 16h.2',
    heat:'M10 14V5a2 2 0 0 1 4 0v9a4 4 0 1 1-4 0M12 11v7m5-12h3m-3 4h2',
    sewage:'M12 2S4.5 11 4.5 14.5a7.5 7.5 0 0 0 15 0C19.5 11 12 2 12 2ZM8 15q0 2 3 3',
    retaliation:'M12 2 3 6v5q0 6 9 11 9-5 9-11V6zM8 12l3 3 5-6',
    code:'M5 3h14v18H5zM9 8h6m-6 4h6m-6 4h3'
  };
  return `<svg aria-hidden="true" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"><path d="${paths[key]}"/></svg>`;
}

function firmSections(lang){
  const es=lang==='es', t=(en,sp)=>es?sp:en;
  return `<section class="sec results"><div class="wrap">
    <h2>${t('Case results','Resultados de casos')}</h2>
    <div class="amounts">
      <p><b>$1,250,000</b>${t('Toxic mold · Multiple tenants','Moho tóxico · Varios inquilinos')}</p>
      <p><b>$725,000</b>${t('Rat infestation','Infestación de ratas')}</p>
      <p><b>$500,000</b>${t('Cockroach bites','Picaduras de cucarachas')}</p>
    </div>
    <small>${t('Prior results do not guarantee a similar outcome.','Los resultados anteriores no garantizan un resultado similar.')}</small>
    <a href="${t('/case-results','/es/resultados')}">${t('View all case results','Ver todos los resultados')} →</a>
  </div></section>
  <section class="profile"><div class="wrap">
    <img src="/jonathan-rashtian.webp" alt="Jonathan M. Rashtian" loading="lazy" width="640" height="907">
    <article><p class="eyebrow">${t('Meet your tenant rights attorney','Conozca al abogado')}</p>
    <h2>Jonathan M. Rashtian, Esq.</h2>
    <p>${t('Founder &amp; Managing Attorney','Fundador y abogado director')}<br>Gaslamp Law Group, PC</p>
    <p>${t('Tell us what happened in your home and how your landlord responded. Jonathan and his team can review your photos, repair requests and inspection reports with you.','Cuéntenos qué pasó en su vivienda y cómo respondió su arrendador. Jonathan y su equipo pueden revisar con usted sus fotos, solicitudes de reparación e informes de inspección.')}</p>
    <a href="${t('/attorney/jonathan-rashtian','/es/abogado/jonathan-rashtian')}">${t('More about Jonathan','Más sobre Jonathan')} →</a></article>
  </div></section>`;
}

function sharedSections(lang, compact=false) {
  const c = copy[lang];
  const blocks=`
<section class="sec"><div class="wrap">
  <h2>${c.stepsTitle}</h2>
  <ol class="steps">${c.steps.map(([a, b]) => `<li><div><h3>${a}</h3><p>${b}</p></div></li>`).join('')}</ol>
</div></section>
<section class="stories"><div class="wrap"><h2>Gaslamp Law Group, PC</h2>
<a href="https://johnnyinjury.com/testimonials/">${lang==='es'?'Opiniones de clientes de lesiones personales (en inglés)':'Read reviews from our personal injury clients'} ↗</a></div></section>
<section class="sec faq"><div class="wrap split">
  <h2>${c.faqTitle}</h2>
  <div>${c.faq.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div>
</div></section>
<section class="sec sec-white"><div class="wrap split">
  <div><h2>${c.recoverTitle}</h2><p class="lede">${c.recoverLede}</p></div>
  <ul class="plain">${c.recover.map(([a, b]) => `<li><b>${a}</b>${b}</li>`).join('')}</ul>
</div></section>
<section class="sec sec-white"><div class="wrap split">
  <div><h2>${c.recordTitle}</h2><p class="lede">${c.recordLede}</p></div>
  <ul class="plain">${c.record.map(([a, b]) => `<li><b>${a}</b>${b}</li>`).join('')}</ul>
</div></section>
${resource[lang].library}
<section class="close"><div class="wrap">
  <h2>${c.closeTitle}</h2>
  <div class="row"><a class="btn dark" href="#quiz">${c.cta}</a><span class="tel">${c.orCall} <a href="tel:${site.phoneTel}" data-loc="close">${site.phoneDisplay}</a></span></div>
</div></section>`;
  return compact?blocks.slice(blocks.indexOf('<section class="close">')):blocks;
}

function hero(lang, h1, sub, issueKey, pageName, kicker) {
  const c = copy[lang];
  return `
<section class="hero"><div class="wrap">
  <div>
    ${kicker ? `<p class="kicker">${kicker}</p>` : ''}
    <h1>${h1}</h1>
    <p class="hero-sub">${sub}</p>
    <ul class="proof">${(pageName==='home'?(lang==='es'?['Consulta gratuita','Solo cobramos si ganamos','Hablamos español']:['Free consultation','No fee unless we win','Hablamos español']):c.proof).map((p) => `<li>${p}</li>`).join('')}</ul>
  </div>
  ${quiz(lang, issueKey, pageName)}
</div></section>`;
}

function write(path, html) {
  const full = join(out, path);
  mkdirSync(dirname(full), { recursive: true });
  writeFileSync(full, html);
}

for (const lang of ['en', 'es']) {
  const c = copy[lang];

  const t=(en,sp)=>lang==='es'?sp:en;
  // homepage
  write(file(lang, ''), shell(lang, {
    slug: '', altSlug: '', title: c.home.title, desc: c.home.desc,
    body: hero(lang, t('Landlord ignoring your repairs?', '¿Su casero ignora sus pedidos de reparación?'),
      t('You may be entitled to compensation for unsafe living conditions.', 'Podría recibir una compensación por las condiciones inseguras de su vivienda.'),
      null, 'home', t('California tenant lawyers','Abogados de inquilinos en California')) + `
<section class="sec"><div class="wrap">
  <h2>${t('What’s happening in your home?', '¿Qué pasa en su vivienda?')}</h2>
  <ul class="issues" style="margin-top:1.75rem">${issues.map((it) => `<li><a href="${rel(lang, lang, it.slug[lang])}">${conditionIcon(it.key)}<strong>${c.issueNames[it.key][0]}</strong><span>${c.issueNames[it.key][1]}</span></a></li>`).join('')}
    <li><a href="${rel(lang,lang,landers.find(x=>x.key==='citation').slug[lang])}">${conditionIcon('code')}<strong>${t('Code violations','Infracciones del código')}</strong><span>${t('An inspector flagged unsafe conditions.','Un inspector detectó peligros.')}</span></a></li></ul>
</div></section>` + firmSections(lang) + sharedSections(lang),
  }));

  for (const entry of resource[lang].pages) {
    const intake=`<section class="sec"><div class="wrap intake"><h2>${c.closeTitle}</h2>${quiz(lang,null,entry.slug)}</div></section>`;
    write(file(lang,entry.slug), shell(lang,{...entry,body:entry.body+intake}));
  }
  // Keep the ad header focused, with organic links below the fold.
  for (const it of [...issues, ...landers]) {
    const p = c.pages[it.key];
    const preselect = issues.includes(it) ? it.key : null;
    write(file(lang, it.slug[lang]), shell(lang, {
      slug: it.slug[lang], altSlug: it.slug[other(lang)], title: p.title, desc: p.desc || p.sub, lander: true,
      body: hero(lang, p.h1, p.sub, preselect, it.key, p.kicker) + `
<section class="sec"><div class="wrap split">
  <h2>${c.signsTitle}</h2>
  <div><ul class="plain">${p.signs.map((s) => `<li>${s}</li>`).join('')}</ul><p class="law">${p.law}</p></div>
</div></section>
<section class="sec"><div class="wrap split">
  <h2>${p.guide[0]}</h2>
  <div>${p.guide.slice(1).map(text => `<p class="lede">${text}</p>`).join('')}</div>
</div></section>` + resource[lang].more(it.key) + sharedSections(lang,true),
    }));
  }

  const paidJS=js.replace("d.querySelector('h3').focus();","window.dispatchEvent(new Event('hl:complete')); d.querySelector('h3').focus();")
    .replace("if (focus) {","if (focus) { form.scrollIntoView({block:'start',behavior:'instant'});")
    .replace("setTimeout(function () { show(i + 1, true); }, 160);","var current=i; setTimeout(function () { if(current===i) show(current + 1,true); }, 160);")
    .replace("e.preventDefault();","e.preventDefault(); if(i!==steps.length-1 || form.querySelector('[type=submit]').disabled) return;")
  write(paths[lang]+'.html',review({lang,css,js:paidJS,quiz,fill,extraCSS,tracker}));
  // privacy
  const pv = c.privacy;
  write(file(lang, pv.slug), shell(lang, {
    slug: pv.slug, altSlug: copy[other(lang)].privacy.slug, bar: false,
    title: (lang === 'es' ? 'Política de privacidad' : 'Privacy Policy') + ' | Habitability Law',
    desc: lang === 'es' ? 'Conozca cómo Gaslamp Law Group utiliza los datos de su consulta, con quién los comparte y cómo solicitar su eliminación.' :
      'Read how Gaslamp Law Group uses information from tenant case reviews, who receives it and how to request deletion or opt out of texts.',
    body: `<div class="wrap doc"><h1>${pv.title}</h1>${lang==='en'?'<h2>Optional Meta measurement</h2><p>On our dedicated review pages, you may opt in before submitting. If you do, we use the Meta Pixel and Conversions API to report a completed request, the page address, time, random event ID, browser information and advertising identifiers. Meta may receive your IP address through the browser and associate the event with your account. Measurement cookies can last up to 90 days. Leave the box unchecked to decline. We honor Global Privacy Control for this feature. Your choice does not affect your review.</p>':'<h2>Medición opcional de Meta</h2><p>En las páginas de evaluación puede elegir la medición antes de enviar. Con su permiso usamos el píxel de Meta y la API de conversiones para informar el envío, la dirección de la página, hora, identificador aleatorio del evento, datos del navegador e identificadores publicitarios. Meta puede recibir su dirección IP del navegador y asociar el evento a su cuenta. Las cookies de medición pueden durar hasta 90 días. Deje la casilla sin marcar para rechazar. Respetamos Global Privacy Control para esta función. Su elección no afecta la evaluación.</p>'}<section id="sms" style="scroll-margin-top:110px"><h2>${lang==='es'?'Términos de SMS de Gaslamp Law Group, PC':'Gaslamp Law Group, PC SMS Terms of Service'}</h2><p>${lang==='es'?'Si decide recibir mensajes de texto, podremos enviarle mensajes automatizados sobre su consulta y sus citas. La frecuencia varía. Pueden aplicarse tarifas de mensajes y datos. Responda STOP para cancelar y recibir una confirmación o HELP para obtener ayuda. También puede escribir a intake@gaslamplaw.com. Los operadores no son responsables de mensajes retrasados o no entregados.':'If you opt in, we may send automated text messages about your inquiry, intake follow-ups and appointments. Message frequency varies. Message and data rates may apply. Reply STOP to cancel and receive confirmation, or HELP for assistance. You can also email intake@gaslamplaw.com. Carriers are not liable for delayed or undelivered messages.'}</p><p>${lang==='es'?'No compartimos información móvil con terceros ni afiliados para fines promocionales o de marketing. Solo compartimos los datos de autorización de SMS con los proveedores que procesan y entregan los mensajes.':'We do not share mobile information with third parties or affiliates for marketing or promotional purposes. We share SMS opt-in data and consent only with providers that process and deliver text messages.'}</p></section>${pv.body.map(([h, t]) => `<h2>${h}</h2><p>${fill(t)}</p>`).join('')}</div>`,
  }));
}
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[...urls].map(url => `  <url><loc>${url}</loc></url>`).join('\n')}
</urlset>
`);
write('robots.txt', `User-agent: *
Allow: /

Sitemap: ${site.domain}/sitemap.xml
`);
console.log('Built to dist/' + (preview ? ' (preview mode)' : ''));

