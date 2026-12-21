// Only the two review pages can use this script. No Meta code runs in the intake form.
(function(){
 const form=document.getElementById('quiz'), opt=document.getElementById('measure')
 const pixel='__HL_DATASET__'
 const url=new URL(location.href)
 const alternate=new URL(document.getElementById('translate').href)
 for (const [k,v] of url.searchParams) if (/^(utm_(source|medium|campaign|term|content)|fbclid)$/.test(k)) alternate.searchParams.set(k,v.slice(0,500))
 document.getElementById('translate').href=alternate.href
 const enabled=/^[0-9]{8,22}$/.test(pixel) && location.origin==='https://habitabilitylaw.com' && !navigator.globalPrivacyControl && !form.dataset.preview && !!window.crypto?.randomUUID
 if(enabled) opt.closest('label').hidden=false
 let state=null
 form.addEventListener('formdata',function(e){
   const data=e.formData
   state=null
   if(!enabled || !opt.checked || navigator.globalPrivacyControl) return
   const id=crypto.randomUUID()
   const cid=url.searchParams.get('fbclid')||data.get('fbclid')
   const cookie=k=>document.cookie.split('; ').find(v=>v.startsWith(k+'='))?.slice(k.length+1)
   const fbp=cookie('_fbp')||'fb.1.'+Date.now()+'.'+crypto.getRandomValues(new Uint32Array(1))[0]
   const fbc=cid && /^[A-Za-z0-9_-]{5,500}$/.test(cid)?'fb.1.'+Date.now()+'.'+cid:cookie('_fbc')
   data.set('hl_opt','yes')
   data.set('hl_id',id)
   data.set('hl_ua',navigator.userAgent.slice(0,500))
   if(/^fb\.\d\.\d{13}\.\d{1,22}$/.test(fbp))data.set('hl_fbp',fbp)
   if(/^fb\.\d\.\d{13}\.[A-Za-z0-9_-]{5,500}$/.test(fbc))data.set('hl_fbc',fbc)
   state={id,fbp:data.get('hl_fbp'),fbc:data.get('hl_fbc')}
 })
 window.addEventListener('hl:complete',function(){
   if(!state || !opt.checked || navigator.globalPrivacyControl)return
   const {id,fbp,fbc}=state
   state=null
   // Remove the intake fields and personalized greeting before loading any third-party script.
   form.querySelector('.q-body').remove()
   form.querySelectorAll('input').forEach(input=>input.remove())
   form.querySelector('.q-done h3').textContent=document.documentElement.lang==='es'?'Solicitud recibida':'Request received'
   history.replaceState(null,'',location.pathname)
   if(fbp)document.cookie='_fbp='+fbp+'; Path=/; Secure; SameSite=Lax; Max-Age=7776000'
   if(fbc)document.cookie='_fbc='+fbc+'; Path=/; Secure; SameSite=Lax; Max-Age=7776000'
   const q=window.fbq=function(){q.callMethod?q.callMethod.apply(q,arguments):q.queue.push(arguments)}
   window._fbq=q;q.push=q;q.loaded=true;q.version='2.0';q.queue=[]
   q('set','autoConfig',false,pixel)
   q('init',pixel)
   q('trackSingle',pixel,'Lead',{}, {eventID:id})
   const s=document.createElement('script')
   s.async=true;s.src='https://connect.facebook.net/en_US/fbevents.js'
   document.head.appendChild(s)
 })
})()
