// Installed by build.mjs as a Netlify verified-submission handler, never as a public HTTP endpoint.
const routes=['free-case-review','es/evaluacion-gratuita']
export default {
 async formSubmitted({data:d}){
   if(!d || d.hl_opt!=='yes' || !routes.includes(d.page))return
   const token=process.env.HL_META_CAPI_TOKEN
   const pixel=process.env.HL_META_PIXEL_ID
   if(!token || pixel!=='1803088914090191' || process.env.SITE_ID!=='421c4f29-8e77-49a2-a3ed-726f9c506ba7')return
   if(!/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/.test(d.hl_id) || !/^Mozilla\/[^\r\n]{1,492}$/.test(d.hl_ua))return
   const user_data={client_user_agent:d.hl_ua}
   if(/^fb\.\d\.\d{13}\.\d{1,22}$/.test(d.hl_fbp))user_data.fbp=d.hl_fbp
   if(/^fb\.\d\.\d{13}\.[A-Za-z0-9_-]{5,500}$/.test(d.hl_fbc))user_data.fbc=d.hl_fbc
   if(!user_data.fbp && !user_data.fbc)return
   const body={data:[{event_name:'Lead',event_id:d.hl_id,event_time:Math.floor(Date.now()/1000),action_source:'website',event_source_url:'https://habitabilitylaw.com/'+d.page,user_data}]}
   if(process.env.HL_META_TEST_CODE)body.test_event_code=process.env.HL_META_TEST_CODE
   const res=await fetch('https://graph.facebook.com/v25.0/'+pixel+'/events',{
     method:'POST',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},body:JSON.stringify(body),signal:AbortSignal.timeout(8000)})
   const result=await res.json()
   if(!res.ok || result.events_received!==1)throw Error('Meta delivery failed HTTP '+res.status+' code '+Number(result.error?.code||0))
   console.log('One verified website Lead accepted by Meta')
 }
}
