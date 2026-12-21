import {copy,site} from './content.mjs'
export const paths={en:'free-case-review',es:'es/evaluacion-gratuita'}
export function review({lang,css,js,quiz,fill,extraCSS,tracker}){
 const c=copy[lang], f=c.footer, t=(a,b)=>lang==='es'?b:a, alt=t('es','en')
 const privacy=t('/privacy','/es/privacidad')
 const form=quiz(lang,null,paths[lang]).replace('<form ','<form data-label="'+t('California tenants · Free case review','California · Evaluación gratis')+'" ').replace('<button type="submit"',`<label class="opt" hidden><input type="checkbox" id="measure"><span>${t('Optional. Allow Meta to measure this submission using browser and ad identifiers. We never send your answers or contact details to Meta.','Opcional. Permito que Meta mida este envío mediante identificadores del navegador y del anuncio. El bufete no envía mis respuestas ni datos de contacto a Meta.')} <a href="${privacy}" target="_blank" rel="noreferrer">${f.privacy}</a></span></label><button type="submit"`)
 const outcomes=[
 ['$1,250,000','Multiple tenants injured by toxic mold','Varios inquilinos afectados por moho tóxico'],
 ['$1,000,000','Permanent spinal injury from an elevator defect','Lesión permanente de columna por un ascensor defectuoso'],
 ['$725,000','Rat infestation','Infestación de ratas'],
 ['$695,000','Burn injuries in an apartment fire','Quemaduras en un incendio en un apartamento'],
 ['$500,000','Settlement for cockroach bites','Acuerdo por picaduras de cucarachas']]
 return `<!doctype html>
<html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex,follow"><meta name="referrer" content="no-referrer">
<title>${t('Free California Tenant Case Review','Evaluación gratis para inquilinos de California')} | HabitabilityLaw.com</title>
<link rel="canonical" href="${site.domain}/${paths[lang]}">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,100..900&display=swap" rel="stylesheet">
<style>${css}${extraCSS}</style></head>
<body><header><div class="container"><img width="920" height="76" src="/hl-gold.webp" alt="HabitabilityLaw.com"><a id="translate" lang="${alt}" href="/${paths[alt]}">${t('Español','English')}</a></div></header>
<main><section class="container pitch"><div class="intro">
<div class="lockup"><img class="portrait" src="/jonathan-rashtian.webp" alt="Jonathan M. Rashtian"><img class="glg" src="/glg-red.webp" width="462" height="232" alt="GLG · Gaslamp Law Group"></div>
<h1>${t('Landlord ignoring <span>your repairs?</span>','¿Su casero ignora <span>sus reparaciones?</span>')}</h1>
<p class="benefit">${t('You may be entitled to compensation.','Podría tener derecho a una compensación.')}</p>
<img class="conditions" src="/conditions.webp" width="920" height="142" alt="${t('Mold, rats, roaches, bed bugs and water leaks','Moho, ratas, cucarachas, chinches y goteras')}">
<p class="fees">${t('Tenants have rights.','Tiene derechos.')} <strong>${t('No fee unless we win.','Solo cobramos si ganamos.')}</strong></p></div>
<div>${form}<p class="help">${t('Prefer to call?','¿Prefiere llamar?')} <a href="tel:${site.phoneTel}" data-loc="review">${site.phoneDisplay}</a></p></div></section>
<section class="results"><div class="container"><h2>${t('Past case results','Resultados anteriores')}</h2>
<p>${t('Prior results do not guarantee a similar outcome. Each case depends on its facts. These amounts are for the entire case and do not represent individual net payments.','Los resultados anteriores no garantizan un resultado similar. Cada caso depende de sus hechos. Las cifras corresponden al caso completo y no representan pagos netos individuales.')}</p>
<dl>${outcomes.map(([amount,en,es])=>'<div><dt>'+amount+'</dt><dd>'+t(en,es)+'</dd></div>').join('')}</dl>
<a class="btn" href="#quiz">${c.cta}</a></div></section></main>
<footer><div class="container"><p class="firm">${t('Attorney Advertising.','Publicidad de abogados.')} ${fill(f.who)}</p><p>${f.fee}</p><p>${f.legal}</p><a href="${privacy}">${f.privacy}</a></div></footer>
<script>${tracker}</script><script>${js}</script></body></html>`
}
