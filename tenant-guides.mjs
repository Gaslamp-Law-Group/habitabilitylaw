import {GUIDES as FIRST} from './tenant-guides-first.mjs'
import {MORE_GUIDES} from './tenant-guides-data.mjs'
import {LAST_GUIDES} from './tenant-guides-data-2.mjs'
import {FINAL_GUIDES} from './tenant-guides-data-3.mjs'

const GUIDES = [...FIRST, ...MORE_GUIDES, ...LAST_GUIDES, ...FINAL_GUIDES]

const HUB = {
  key: 'tenantguides',
  en: 'tenant-guides',
  es: 'guias-para-inquilinos',
  title: ['California Tenant Fear Guides', 'Guías de temores de inquilinos'],
  desc: [
    'California tenant guides that answer eviction, rent, mold, pest, cost, and privacy fears in plain language. Free confidential review. Hablamos español.',
      'Guías para inquilinos de California sobre desalojo, renta, moho, plagas, costo y privacidad. Revisión gratis y confidencial. Hablamos español hoy.'
  ],
  h1: ['California tenant guides for the fears that keep people quiet', 'Guías para inquilinos de California sobre los miedos que hacen callar'],
  lead: [
    'These guides answer the questions tenants ask before they call: eviction, rent increases, city inspections, mold tests, cost, and whether a case is “too small.” Each page opens with a direct answer. This is general information, not legal advice.',
    'Estas guías responden las preguntas que los inquilinos hacen antes de llamar: desalojo, aumentos de renta, inspecciones, pruebas de moho, costo y si un caso es “demasiado pequeño.” Cada página abre con una respuesta directa. Esto es información general, no asesoría legal.'
  ]
}

const JOURNEY = {
  key: 'journey',
  en: 'slumlord-tenant-journey',
  es: 'viaje-emocional-inquilino',
  title: ['Slumlord Tenant Emotional Journey', 'Viaje emocional del inquilino'],
  desc: [
      'Six-stage map of what California tenants feel in a neglected building, from move-in hope to documented action. Free confidential review. Hablamos español.',
      'Mapa de seis etapas de lo que sienten inquilinos en California en un edificio descuidado, de la esperanza al llegar a documentar. Revisión gratis.'
  ],
  h1: ['The emotional journey of a tenant living in a slumlord building', 'El viaje emocional de un inquilino que vive en un edificio de casero abusivo'],
  lead: [
    'This page follows a common emotional path, not a required legal path. You may recognize some stages and skip others. California law puts the repair duty on the landlord for serious habitability problems. You can ask for a free, confidential review at any stage.',
    'Esta página sigue un camino emocional común, no un camino legal obligatorio. Puede reconocer algunas etapas y saltarse otras. La ley de California pone el deber de reparar en el casero cuando hay problemas graves de habitabilidad. Puede pedir una revisión gratis y confidencial en cualquier etapa.'
  ]
}

const STAGES = [
  {
    title: ['Moving in with hope', 'Mudarse con esperanza'],
    body: [
      'You signed the lease, paid the deposit, and felt relief at finally having a home you could afford. The rooms were empty, the keys were new, and the plan was ordinary: unpack, start school or work, and make the place yours.',
      'Firmó el contrato, pagó el depósito y sintió alivio al tener por fin un hogar que podía pagar. Los cuartos estaban vacíos, las llaves eran nuevas y el plan era ordinario: desempacar, empezar la escuela o el trabajo, y hacer suyo el lugar.'
    ],
    links: ['safeclaim', 'cost', 'guide']
  },
  {
    title: ['First noticing the issues', 'Notar los primeros problemas'],
    body: [
      'Then came the first roach, the musty smell after rain, rat droppings, or heat and hot water that stopped working. Many tenants hope it is minor or temporary. They buy traps, open windows, and wait for the next paycheck before making a fuss.',
      'Luego llegó la primera cucaracha, el olor a humedad después de la lluvia, el excremento de rata, o la calefacción y el agua caliente que dejaron de funcionar. Muchos inquilinos esperan que sea menor o temporal. Compran trampas, abren ventanas y esperan el próximo cheque antes de armar un lío.'
    ],
    links: ['mold', 'roaches', 'rats', 'pests', 'moldtest']
  },
  {
    title: ['Speaking up — and getting ignored, brushed off, or gaslit', 'Hablar, y ser ignorado, despachado o manipulado'],
    body: [
      'Polite texts and repair requests meet silence, a coat of paint over black mold, a half-hearted spray, or blame: “keep your kitchen cleaner.” The tenant starts to doubt their own eyes. Documentation matters most at this stage, because memory fades and messages get deleted.',
      'Los mensajes corteses y las solicitudes de reparación encuentran silencio, una capa de pintura sobre moho negro, una fumigación a medias o culpa: “limpie mejor la cocina.” El inquilino empieza a dudar de sus propios ojos. La documentación importa más en esta etapa, porque la memoria se borra y los mensajes se eliminan.'
    ],
    links: ['ignores', 'paintedmold', 'pests', 'whathappens']
  },
  {
    title: ['The fear and shame spiral', 'La espiral de miedo y vergüenza'],
    body: [
      'Kids start coughing. Sleep gets thin. Guests stop being invited. Moving costs feel impossible. Tenants fear that calling the city will trigger a 30-day notice, a rent hike, or a red tag. Shame keeps the curtains closed. Those fears are common, and they are answerable.',
      'Los niños empiezan a toser. El sueño se adelgaza. Se deja de invitar visitas. Los costos de mudanza parecen imposibles. Los inquilinos temen que llamar a la ciudad provoque un aviso de 30 días, un aumento de renta o una clausura. La vergüenza mantiene las cortinas cerradas. Esos miedos son comunes, y tienen respuesta.'
    ],
    links: ['evictclaim', 'notice', 'rentraise', 'redtag', 'asthma']
  },
  {
    title: ['The turning point — realizing you have rights', 'El punto de cambio: entender que tiene derechos'],
    body: [
      'The turn comes when a tenant learns they are not alone, that California puts the legal duty on the landlord for serious conditions, and that speaking up is not a lawful reason to punish a tenant who is current on rent, within the limits of Civil Code § 1942.5. You do not have to move out or pay a lawyer up front to ask for help.',
      'El cambio llega cuando el inquilino aprende que no está solo, que California pone el deber legal en el casero ante condiciones graves, y que hablar no es un motivo lícito para castigar a un inquilino al corriente de la renta, dentro de los límites del Código Civil § 1942.5. No tiene que mudarse ni pagar un abogado por adelantado para pedir ayuda.'
    ],
    links: ['safeclaim', 'suestay', 'rentcontrol', 'retaliation', 'los-angeles']
  },
  {
    title: ['Taking safe, documented action', 'Tomar acción segura y documentada'],
    body: [
      'Calm next steps look ordinary: photos, a written request, a simple log, and a free confidential review. You can ask what happens on that call before you decide anything else. The goal is control of your home and health, not a fight for its own sake.',
      'Los siguientes pasos calmados se ven ordinarios: fotos, una solicitud escrita, un registro sencillo y una revisión gratis y confidencial. Puede preguntar qué ocurre en esa llamada antes de decidir cualquier otra cosa. La meta es recuperar el control de su hogar y su salud, no pelear por pelear.'
    ],
    links: ['whathappens', 'cost', 'medical', 'tenantguides']
  }
]

export function attachTenantGuides(ctx, library, more) {
  const {lang, t, h, p, law, link, add, pages, faq, section, c} = ctx
  const es = lang === 'es'
  const L = pair => pair[+es]
  add(HUB.key, HUB.en, HUB.es, 'Tenant guides', 'Guías para inquilinos')
  add(JOURNEY.key, JOURNEY.en, JOURNEY.es, 'Tenant emotional journey', 'Viaje emocional del inquilino')
  for (const g of GUIDES) add(g.key, g.en, g.es, L(g.h1).replace(/\?$/, ''), L(g.h1).replace(/\?$/, ''))

  const trust = `<ul class="trust">${c.proof.map(x => `<li>${x}</li>`).join('')}</ul>`
  const answerBox = text => `<div class="answer"><strong>${t('Direct answer', 'Respuesta directa')}</strong><p>${text}</p></div>`
  const related = keys => h(t('Related guides and pages', 'Guías y páginas relacionadas')) +
    `<div class="refs">${keys.map(k => link(k)).join('')}</div>`
  const push = (meta, body, parent = null) => {
    pages.push({
      slug: t(meta.en, meta.es),
      altSlug: t(meta.es, meta.en),
      title: L(meta.title),
      desc: L(meta.desc),
      body,
      area: 'California',
      article: meta.key !== HUB.key,
      hub: parent,
      heading: L(meta.h1)
    })
  }

  const hubCards = GUIDES.map(g =>
    `<a href="${t('/', '/es/')}${t(g.en, g.es)}"><strong>${L(g.h1)}</strong><span>${L(g.empathy).split('. ')[0]}.</span></a>`
  ).join('')
  push(HUB, `<section class="cover"><div class="wrap"><div><h1>${L(HUB.h1)}</h1><p>${L(HUB.lead)}</p>${trust}<p style="margin-top:1.2rem"><a class="btn dark" href="#quiz">${c.cta}</a></p></div></div></section>` +
    section(
      `<div class="hub-callout"><h2>${t('Start with the emotional journey', 'Empiece con el viaje emocional')}</h2><p>${t('If you are not sure which fear is loudest, walk the six-stage map first.', 'Si no sabe qué miedo pesa más, recorra primero el mapa de seis etapas.')} ${link(JOURNEY.key)}</p></div>` +
      h(t('Fifteen plain-language guides', 'Quince guías en lenguaje claro')) +
      `<div class="guide-grid">${hubCards}</div>` +
      h(t('Core rights pages', 'Páginas centrales de derechos')) +
      `<div class="refs">${['retaliation', 'mold', 'roaches', 'rats', 'bedbugs', 'los-angeles', 'guide'].map(k => link(k)).join('')}</div>` +
      faq([
        [t('Are these guides legal advice?', '¿Estas guías son asesoría legal?'), t('No. They are general information. A free review can discuss your facts. Sending a form does not create an attorney-client relationship.', 'No. Son información general. Una revisión gratis puede hablar de sus hechos. Enviar un formulario no crea una relación de abogado y cliente.')],
        [t('Do I have to read every guide?', '¿Tengo que leer todas las guías?'), t('No. Start with the question that matches your fear, or start with the journey map.', 'No. Empiece con la pregunta que coincide con su miedo, o empiece con el mapa del viaje.')]
      ])
    ), null)

  const stageHtml = STAGES.map(stage =>
    `<li><div><h2>${L(stage.title)}</h2><p>${L(stage.body)}</p><div class="refs stage-links">${stage.links.map(k => link(k)).join('')}</div></div></li>`
  ).join('')
  push(JOURNEY, `<section class="cover"><div class="wrap"><div><h1>${L(JOURNEY.h1)}</h1><p>${L(JOURNEY.lead)}</p>${trust}<p style="margin-top:1.2rem"><a class="btn dark" href="#quiz">${c.cta}</a></p></div></div></section>` +
    `<section class="sec"><div class="wrap"><h2>${t('Six stages tenants describe', 'Seis etapas que describen los inquilinos')}</h2><ol class="journey">${stageHtml}</ol>` +
    `<div class="journey-cta"><h2>${t('You can stop carrying this alone', 'Puede dejar de cargar esto solo')}</h2><p>${t('A free, confidential review can start with the rental address and a short timeline. $0 unless we win. All of California. Hablamos español.', 'Una revisión gratis y confidencial puede empezar con la dirección de la vivienda y una cronología breve. $0 si no ganamos. Todo California. Hablamos español.')}</p><div class="row"><a class="btn dark" href="#quiz">${c.cta}</a></div></div></div></section>` +
    section(
      h(t('Laws that sit under the fear', 'Leyes que están debajo del miedo')) +
      p(law('1941.1') + t(' lists basic tenantability standards. ', ' enumera normas básicas de habitabilidad. ') + law('17920.3', 'HSC') + t(' lists substandard conditions, including dampness, visible mold, and rodent or vermin infestation. ', ' enumera condiciones deficientes, incluida humedad, moho visible e infestación de roedores o plagas. ') + law('1942.5') + t(' is California’s anti-retaliation statute, including a 180-day rule for tenants current on rent, with statutory exceptions and limits, and it treats immigration threats as retaliatory conduct.', ' es la ley de California contra represalias, incluida una regla de 180 días para inquilinos al corriente de la renta, con excepciones y límites legales, y trata las amenazas migratorias como conducta de represalia.')) +
      related([HUB.key, 'safeclaim', 'evictclaim', 'retaliation', 'los-angeles']) +
      faq([
        [t('Is this journey the same for every tenant?', '¿Este viaje es igual para todos los inquilinos?'), t('No. It is a map of common feelings, not a diagnosis or a required sequence.', 'No. Es un mapa de sentimientos comunes, no un diagnóstico ni una secuencia obligatoria.')],
        [t('Can I ask for help at stage two?', '¿Puedo pedir ayuda en la etapa dos?'), t('Yes. You do not have to wait until the fear spiral to request a free review.', 'Sí. No tiene que esperar a la espiral de miedo para pedir una revisión gratis.')]
      ])
    ), HUB.key)

  for (const g of GUIDES) {
    const docs = `<ol>${g.docs.map(d => `<li>${L(d)}</li>`).join('')}</ol>`
    const sections = g.sections.map(([enH, esH, pair]) => h(t(enH, esH)) + p(L(pair))).join('')
    const html = answerBox(L(g.answer)) + p(L(g.empathy)) + sections +
      h(t('Practical documentation steps', 'Pasos prácticos de documentación')) + docs +
      h(t('California standards that usually matter', 'Normas de California que suelen importar')) +
      p(law('1941.1') + ' · ' + law('17920.3', 'HSC') + ' · ' + law('1942.5') + '. ' +
        t('Los Angeles tenants may also have protections under the Tenant Anti-Harassment Ordinance, LARSO, and the Just Cause Ordinance, depending on the unit.',
          'Los inquilinos de Los Ángeles también pueden tener protecciones bajo la Ordenanza contra el Acoso, LARSO y la Ordenanza de Causa Justa, según la unidad.') +
        ' ' + link('los-angeles') + ' · ' + link('retaliation') + ' · ' + link(JOURNEY.key)) +
      p(t('Free and confidential review. $0 unless we win. All of California, including Los Angeles and statewide. Hablamos español.',
        'Revisión gratis y confidencial. $0 si no ganamos. Todo California, incluido Los Ángeles y el resto del estado. Hablamos español.')) +
      related([...g.related, HUB.key, JOURNEY.key].filter((k, i, a) => a.indexOf(k) === i))
    push(g, `<section class="cover"><div class="wrap"><div><h1>${L(g.h1)}</h1><p>${t('A plain-language California tenant guide. The direct answer is below.', 'Una guía clara para inquilinos de California. La respuesta directa está abajo.')}</p>${trust}<p style="margin-top:1.2rem"><a class="btn dark" href="#quiz">${c.cta}</a></p></div></div></section>` +
      section(html + faq(g.faqs.map(([qe, qs, ae, as]) => [t(qe, qs), t(ae, as)]))), HUB.key)
  }

  const callout = `<div class="home-guides"><a class="feature" href="${t('/', '/es/')}${t(JOURNEY.en, JOURNEY.es)}"><strong>${t('The emotional journey of a tenant in a neglected building', 'El viaje emocional de un inquilino en un edificio descuidado')}</strong><span>${t('Six stages, from move-in hope to documented action, with links to the fear-answering guides.', 'Seis etapas, de la esperanza al llegar a la acción documentada, con enlaces a las guías que responden el miedo.')}</span></a><a class="feature" href="${t('/', '/es/')}${t(HUB.en, HUB.es)}" style="background:var(--ink)"><strong>${t('Tenant guides', 'Guías para inquilinos')}</strong><span>${t('Fifteen answers on eviction fear, rent, mold, pests, cost, and privacy.', 'Quince respuestas sobre miedo al desalojo, renta, moho, plagas, costo y privacidad.')}</span></a></div>`
  const extraMore = k => {
    const picks = {
      mold: ['paintedmold', 'moldtest', 'asthma', 'redtag'],
      roaches: ['pests', 'asthma', 'notice'],
      rats: ['pests', 'notice', 'whathappens'],
      bedbugs: ['pests', 'notice', 'suestay'],
      retaliation: ['evictclaim', 'notice', 'rentraise', 'safeclaim'],
      heat: ['ignores', 'whathappens', 'suestay'],
      sewage: ['ignores', 'whathappens', 'redtag']
    }[k] || ['safeclaim', 'cost', 'ignores']
    return h(t('If you are afraid to speak up', 'Si tiene miedo de hablar')) +
      p(t('These guides answer common fears in plain language. ', 'Estas guías responden miedos comunes en lenguaje claro. ') + link(JOURNEY.key) + ' · ' + link(HUB.key)) +
      `<div class="refs">${picks.map(key => link(key)).join('')}</div>`
  }
  return {
    library: h(t('Afraid to speak up?', '¿Tiene miedo de hablar?')) + callout + library,
    more: k => more(k).replace('</div></section>', extraMore(k) + '</div></section>')
  }
}
