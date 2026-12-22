// Split client-facing intake from conversion metadata. Only the first form alerts staff.
function intakePackets(data, dictionary, ref) {
  const get = key => String(data.get(key) || '').trim()
  const lang = get('lang') === 'es' ? 'es' : 'en'
  const answers = (field) => {
    const value = get(field)
    const index = dictionary[lang][field].indexOf(value)
    return dictionary.en[field][index] || value
  }
  const issues = [...new Set(data.getAll('issue').map(key =>
    Object.hasOwn(dictionary.en.issues,key) ? dictionary.en.issues[key] : 'Other'))]
  const digits = get('phone').replace(/\D/g,'').replace(/^1(?=\d{10}$)/,'')
  const phone = digits.replace(/^(\d{3})(\d{3})(\d{4})$/,'($1) $2-$3')
  const source = get('utm_source').toLowerCase()
  const channel = get('fbclid') || /^(facebook|instagram|fb|ig|meta)$/.test(source) ? 'Facebook / Instagram'
    : get('gclid') || get('gbraid') || get('wbraid') || source==='google' ? 'Google'
    : get('msclkid') || /^(bing|microsoft)$/.test(source) ? 'Microsoft' : 'HabitabilityLaw.com'
  const lead = new URLSearchParams({
    'form-name':'case-review', 'bot-field':get('bot-field'),
    name:get('name'), phone, lang:lang==='es'?'Spanish':'English', zip:get('zip'),
    issue:issues.join(' / '), duration:answers('duration'), notice:answers('notice'),
    residence:answers('residence'), occupants:get('occupants'), email:get('email'),
    sms_consent:get('sms_consent')==='yes'?'Yes':'No', source:channel, reference:ref
  })
  const ad = new URLSearchParams({'form-name':'ad-attribution','bot-field':get('bot-field'),reference:ref,page:get('page'),lead_score:get('lead_score')})
  for(const field of ['utm_source','utm_medium','utm_campaign','utm_term','utm_content','gclid','gbraid','wbraid','msclkid','fbclid']) {
    if(get(field)) ad.set(field,get(field))
  }
  if(get('hl_opt')==='yes') {
    for(const field of ['hl_opt','hl_id','hl_ua','hl_fbp','hl_fbc']) if(get(field))ad.set(field,get(field))
  }
  return {lead,ad}
}
function sendIntake(form,dictionary) {
  const ref = form.dataset.reference ||= 'HL-'+Array.from(crypto.getRandomValues(new Uint8Array(6)),v=>v.toString(16).padStart(2,'0')).join('').toUpperCase()
  const {lead,ad} = intakePackets(new FormData(form),dictionary,ref)
  const post = (packet, keepalive) => fetch('/', {
    method:'POST',keepalive,headers:{'Content-Type':'application/x-www-form-urlencoded'},body:packet.toString()
  })
  return post(lead,false).then(response=>{
    // Never retry the actual lead because of a secondary analytics failure.
    if(response.ok && !lead.get('bot-field') && (ad.has('hl_opt') || [...ad.keys()].some(k=>/^(utm_|gclid|gbraid|wbraid|msclkid|fbclid)/.test(k)))) {
      post(ad,true).catch(()=>{})
    }
    return response
  })
}
