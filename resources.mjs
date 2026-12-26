import {site,issues,landers,copy} from './content.mjs'
import {sources} from './sources.mjs'
import {places} from './places.mjs'
import {guides} from './guides.mjs'
import {attachTenantGuides} from './tenant-guides.mjs'

export function resources(lang) {
 const es=lang==='es', t=(a,b)=>es?b:a, c=copy[lang]
 const paths={}, labels={}, pages=[], extra={}
 function add(key,en,sp,a,b){
   paths[key]=[en,sp];labels[key]=t(a,b)
 }
 for(const i of [...issues,...landers]){
   paths[i.key]=[i.slug.en,i.slug.es]
   labels[i.key]=c.issueNames[i.key]?.[0] || (i.key==='tenant'?t('Tenant lawyer','Abogado de inquilinos'):t('Code violations','Infracciones del código'))
 }
 add('bio','attorney/jonathan-rashtian','abogado/jonathan-rashtian','Jonathan Rashtian','Jonathan Rashtian')
 add('about','about','nosotros','About the firm','El bufete')
 add('results','case-results','resultados','Case results','Resultados')
 add('guide','california-implied-warranty-of-habitability','garantia-implicita-de-habitabilidad-california','California habitability guide','Guía de habitabilidad en California')
 for(const [id,en,sp] of [['roaches','roaches','cucarachas'],['rats','rats','ratas'],['mold','mold','moho']])
   add('sue'+id,'can-i-sue-my-landlord-for-'+en,'puedo-demandar-a-mi-casero-por-'+sp,'Can I sue my landlord for '+en+'?','¿Puedo demandar a mi casero por '+sp+'?')
 const slug=k=>paths[k][+es]
 const a=(url,label)=>`<a href="${url.replaceAll('&','&amp;')}">${label}</a>`
 const link=(k,label=labels[k])=>a(t('/','/es/')+slug(k),label)
 const ext=(k,l)=>a(sources[k],l)
 const law=(n,code='CIV')=>a('https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode='+code+'&sectionNum='+n+'.',code+' § '+n)
 const h=s=>'<h2>'+s+'</h2>',p=s=>'<p>'+s+'</p>'
 const list=keys=>'<div class="refs">'+keys.map(k=>link(k)).join('')+'</div>'
 const faq=rows=>'<div class="faq">'+h(c.faqTitle)+rows.map(([q,r])=>'<details><summary>'+q+'</summary><p>'+r+'</p></details>').join('')+'</div>'
 const section=html=>'<section class="sec sec-white"><div class="wrap read">'+html+'</div></section>'
 function page(key,title,lead,html,rows=[],area='California',heading=title,desc=lead){
   const portrait=key==='bio'?'<img src="/jonathan-rashtian.webp" alt="Jonathan M. Rashtian" width="640" height="907" style="height:auto">':''
   const body=`<section class="cover"><div class="wrap"><div><h1>${heading}</h1><p>${lead}</p><a class="btn dark" href="#quiz">${c.cta}</a></div>${portrait}</div></section>`+
     section(html+(rows.length?faq(rows):'')+h(t('Related resources','Recursos relacionados'))+list(['guide','tenant','citation','bio','results','about'].filter(x=>x!==key)))
   pages.push({slug:slug(key),altSlug:paths[key][+!es],title,desc,body,area,person:key==='bio',parent:slug(key).includes('los-angeles/')?true:null})
 }
 const all=issues.map(i=>i.key)
 const ctx={t,h,p,law,link,ext,add,labels,page,all,list,extra,faq,section}
 const cities=places(ctx)
 guides(ctx)
 const library=h(t('California tenant resources','Recursos para inquilinos de California'))+list(['guide','sueroaches','suerats','suemold','citation','tenant'])+
  h(t('Los Angeles habitability lawyers','Abogados de habitabilidad en Los Ángeles'))+
  p(t('If you rent in the City of Los Angeles and live with mold, pests, no heat or other habitability violations, start with our ','Si renta en la ciudad de Los Ángeles y vive con moho, plagas, falta de calefacción u otras violaciones de habitabilidad, empiece con nuestra ')+
    link('los-angeles',t('Los Angeles tenant habitability lawyer page','página de abogados de habitabilidad para inquilinos en Los Ángeles'))+
    t('. Gaslamp Law Group, PC offers a free case review. You pay no attorney fee unless we win.','. Gaslamp Law Group, PC ofrece una revisión gratuita. Usted no paga honorarios si no ganamos.'))+
  h(t('Find your city','Busque su ciudad'))+list(cities)
 const more=k=>section(extra[k]+h(t('Explore tenant rights','Derechos de los inquilinos'))+list([...all,'citation','tenant','guide','los-angeles','bio','results'].filter(i=>i!==k)))
 const attached=attachTenantGuides({lang,t,h,p,law,link,add,pages,faq,section,c}, library, more)
 return {pages,more:attached.more,library:'<section class="sec sec-white"><div class="wrap directory">'+attached.library+'</div></section>',links:['tenantguides','journey','guide','about','bio','results'].map(k=>link(k)).join('')}
}

