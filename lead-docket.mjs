// Netlify's signed form event. Intake mail remains independent of CRM delivery.
const clean = (v,limit=150) => String(v||'').replace(/[<>]/g,'').replace(/\s+/g,' ').trim().slice(0,limit)

export default {
  async formSubmitted({data:d}){
    if(process.env.SITE_ID!=='421c4f29-8e77-49a2-a3ed-726f9c506ba7') return
    // Only case-review has this contact shape. The separate ad record must never create an opportunity.
    if(!d || !d.name || !d.phone || !d.issue || d['bot-field'] || d.hl_id || d.hl_ua) return
    if(d['form-name'] && d['form-name']!=='case-review')return
    const ref=/^HL-[A-F0-9]{12}$/.test(d.reference)?d.reference:'no-reference'
    const name=clean(d.name,100)
    const phone=String(d.phone).replace(/\D/g,'').replace(/^1(?=\d{10}$)/,'')
    if(!name || phone.length!==10)throw Error('Review intake email for '+ref+' — invalid contact')
    const [first,...last]=name.split(' ')
    const language=/^(es|spanish)$/i.test(clean(d.lang,20))?'Spanish':'English'
    const notes=[
      'HabitabilityLaw.com | '+language+' form | ZIP '+clean(d.zip,10),
      'Conditions: '+clean(d.issue,350),
      'Duration: '+clean(d.duration),
      'Landlord notified: '+clean(d.notice),
      'Still living there: '+clean(d.residence),
      'People in unit: '+clean(d.occupants,12),
      'SMS consent: '+(d.sms_consent==='Yes'?'Yes':'No — do not text'),
      'Source: '+(clean(d.source,80)||'HabitabilityLaw.com'),
      'Intake reference: '+ref
    ]
    // Keep synthetic checks in intake email only, outside automated client follow-up.
    if(/^HLTEST/i.test(name)||/\bDO NOT CONTACT\b/i.test(name))return
    const body=new URLSearchParams({First:first,Last:last.join(' '),Phone:phone,Language:language,AllowTexting:d.sms_consent==='Yes'?'Yes':'No',Summary:notes.join('\n')})
    const email=clean(d.email,254)
    if(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))body.set('Email',email)
    const target=process.env.HL_LEAD_DOCKET_URL
    if(!target)throw Error('Missing Lead Docket configuration')
    const url=new URL(target)
    if(url.origin!=='https://gaslamplaw.leaddocket.com'||!/^\/opportunities\/form\/\d+$/i.test(url.pathname)||!url.searchParams.get('apikey')||url.searchParams.has('preview'))throw Error('Invalid Lead Docket destination')
    // Avoid blind retries after an ambiguous response. Reconcile by reference against the intake email.
    let response, result
    try {
      response=await fetch(url,{method:'POST',redirect:'error',body,signal:AbortSignal.timeout(9000)})
      result=await response.json()
    }catch{throw Error('Lead Docket response unavailable for '+ref+' — check queue and intake email')}
    if(!response.ok||result?.success!==true||!(result.opportunityId||result.leadId))throw Error('Lead Docket did not confirm '+ref+' HTTP '+response.status)
    console.log('Lead Docket '+(result.leadId?'lead ':'opportunity ')+Number(result.leadId||result.opportunityId)+' confirmed for '+ref)
  }
}
