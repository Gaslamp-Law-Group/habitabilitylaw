export function places({t,h,p,law,link,ext,add,page,all,list,faq}){
 const cities=[
 ['los-angeles','Los Angeles','la2','LAHD','Los Angeles','c6',
 'Use the Los Angeles Housing Department complaint form for unresolved rental hazards. Include your unit, the affected rooms and any common areas needing inspection.',
 'Use el formulario de quejas del Departamento de Vivienda de Los Ángeles. Incluya su unidad, cuartos afectados y espacios comunes que necesiten inspección.',
 'Do I need to wait for the next SCEP visit?','¿Debo esperar la próxima visita de SCEP?',
 'No. Report active hazards now. For bed bugs, include dates of professional inspections, treatment instructions and any notice about shared areas.',
 'No. Reporte los riesgos actuales. Para chinches, indique las fechas de inspección profesional, instrucciones de tratamiento y avisos sobre áreas comunes.','bedbugs','roaches'],
 ['san-jose','San José','sj2','San José Code Enforcement','Santa Clara','scc',
 'Open a Code Enforcement service request for your San José rental. Use the address search to find existing cases before reporting recurring leaks or missing heat.',
 'Abra una solicitud de cumplimiento de códigos en San José. Busque por dirección los casos existentes antes de informar de goteras recurrentes o falta de calefacción.',
 'What if only the common areas were inspected?','¿Y si solo inspeccionaron las áreas comunes?',
 'The Multiple Housing Inspection Program addresses apartment buildings. Specify the room and unit that still need access and ask whether the open case covers your interior.',
 'El programa de inspección de viviendas múltiples revisa edificios de apartamentos. Identifique su cuarto y unidad y pregunte si el caso abierto abarca el interior.','heat','mold'],
 ['oakland','Oakland','oak2','Oak311','Alameda','c1',
 'In Oakland, use Oak311 to report a property complaint. Place the map pin at the rental building and describe whether sewage or waste affects private or public property.',
 'En Oakland, reporte el inmueble en Oak311. Ubique el edificio en el mapa y explique si las aguas negras o los desperdicios afectan propiedad privada o pública.',
 'How do I distinguish a sewer backup from a street issue?','¿Cómo distingo un desbordamiento interior de un problema en la calle?',
 'List every backed-up fixture and any outdoor overflow separately. Keep the Oak311 request number and ask whether Code Enforcement opened a property case.',
 'Enumere cada desagüe obstruido y cualquier desbordamiento exterior por separado. Guarde el número de Oak311 y pregunte si se abrió un expediente sobre el inmueble.','sewage','rats'],
 ['hayward','Hayward','hay2','Hayward Residential Rental Inspection Program','Alameda','c1',
 'For unresolved violations inside a Hayward rental, request a rental unit inspection from Code Enforcement. Keep the date you first contacted the owner.',
 'Para infracciones sin resolver en Hayward, solicite una inspección de su unidad al departamento de códigos. Conserve la fecha del primer aviso al propietario.',
 'Can I ask whether a condition qualifies for inspection?','¿Puedo preguntar si corresponde una inspección?',
 'Call the Residential Rental Inspection Program at (510) 583-4175. Describe what happens when the heater runs or where moisture returns after rain.',
 'Llame al programa de inspección al (510) 583-4175. Describa qué sucede al encender la calefacción o dónde reaparece humedad tras la lluvia.','mold','heat'],
 ['berkeley','Berkeley','ber2','Berkeley Housing Code Enforcement','Alameda','c1',
 'Notify your Berkeley landlord of unsafe conditions. If repairs remain outstanding, use the city’s Tenant Request for Housing Inspection form to identify each hazard.',
 'Avise al propietario en Berkeley sobre el peligro. Si faltan reparaciones, use la solicitud municipal de inspección para inquilinos y detalle cada problema.',
 'Does annual safety paperwork replace a tenant request?','¿La documentación anual sustituye una solicitud del inquilino?',
 'The Rental Housing Safety Program has an annual checklist. If an item marked safe still fails, note the date and request inspection of that specific item.',
 'El programa de seguridad de alquileres utiliza una lista anual. Si algo marcado como seguro sigue fallando, indique la fecha y solicite que revisen ese punto.','heat','sewage'],
 ['san-diego','San Diego','sd','San Diego Building &amp; Land Use Enforcement','San Diego','sc3',
 'Use San Diego’s Request an Investigation option for unresolved building conditions within city limits. Give the street address and identify any affected rear unit.',
 'Dentro de San Diego, use la opción Request an Investigation para reportar condiciones del edificio. Dé la dirección e identifique cualquier unidad trasera afectada.',
 'How do I report a leak between two floors?','¿Cómo reporto una fuga entre pisos?',
 'Identify the ceiling below and the room above if known. Include when water appears and which unit the plumber entered so inspectors can plan access.',
 'Identifique el techo afectado y, si sabe, el cuarto de arriba. Indique cuándo sale agua y a qué unidad entró el plomero para coordinar el acceso.','sewage','mold'],
 ['san-francisco','San Francisco','sf4','SF311','San Francisco',null,
 'In San Francisco, contact 311 and ask for Housing Inspection Services at the Department of Building Inspection for an unresolved housing code complaint.',
 'En San Francisco, llame al 311 y pida Housing Inspection Services del Departamento de Inspección de Edificios para una queja de vivienda sin resolver.',
 'Where do I take a loss of housing services issue?','¿Dónde consulto una reducción de servicios de vivienda?',
 'Ask DBI about inspection of the defect. For a possible rent adjustment in a covered unit, ask the San Francisco Rent Board about a decrease in services petition. Keep both file numbers.',
 'Pregunte a DBI sobre la inspección. Para un posible ajuste de renta en una unidad cubierta, consulte al Rent Board de San Francisco sobre una petición por reducción de servicios. Guarde ambos números.','heat','retaliation'],
 ['long-beach','Long Beach','lb','Long Beach Code Enforcement','Los Angeles','c6',
 'Contact Long Beach Code Enforcement for rental housing violations inside Long Beach. The city runs its own inspection program separate from Los Angeles city inspections.',
 'Para infracciones en Long Beach contacte a la oficina municipal de códigos. La ciudad tiene su propio programa de inspección independiente del de Los Ángeles.',
 'What if a building-wide pest problem keeps returning?','¿Y si vuelven las plagas en todo el edificio?',
 'Ask about the Proactive Rental Housing Inspection Program and a complaint inspection for your unit. Map sightings near trash enclosures, utility openings and shared laundry rooms.',
 'Pregunte por el programa de inspección proactiva y por una inspección específica de su unidad. Ubique las plagas cerca de basureros, tuberías y lavanderías compartidas.','rats','roaches'],
 ['sacramento','Sacramento','sac','Sacramento Code Enforcement','Sacramento','c4',
 'For a City of Sacramento code complaint, call 311 inside city limits or (916) 264-5011 from outside. Request the case number for follow-up.',
 'Para quejas en la ciudad de Sacramento, marque 311 desde la ciudad o (916) 264-5011 desde fuera. Pida el número del caso para darle seguimiento.',
 'How can I check whether a prior case is closed?','¿Cómo sé si cerraron un caso anterior?',
 'Check the city’s Code Database and compare closure dates to your newest photos. Ask the Rental Housing Inspection Program how to document a repeated violation.',
 'Consulte la base municipal de códigos y compare las fechas de cierre con sus fotos recientes. Pregunte al programa de inspecciones cómo documentar una infracción recurrente.','heat','rats'],
 ['fresno','Fresno','fre','Fresno Rental Housing Division','Fresno','c5',
 'Report unsafe Fresno rental conditions to the city’s Rental Housing Division. Identify affected units and explain whether an earlier repair or inspection missed a hazard.',
 'Reporte las condiciones inseguras a la división municipal de viviendas de alquiler de Fresno. Identifique unidades afectadas y peligros pendientes tras arreglos o inspecciones.',
 'What if the owner completed a self-certification?','¿Y si el dueño presentó una autocertificación?',
 'Ask the Rental Housing Improvement Program how to report conditions that contradict a checklist. Match each unresolved item with the original repair request and a current photograph.',
 'Pregunte al programa de mejoras de alquileres cómo reportar problemas que contradicen la lista. Adjunte a cada punto la solicitud original y una foto actual.','sewage','roaches']]
 const areas=[
 ['koreatown','Koreatown','92.6','90004 (153), 90005 (95), 90020 (85)','roaches','bedbugs',
 'How do I document pests moving between apartments?','¿Cómo documento plagas que pasan entre apartamentos?',
 'In a building with several entrances, give the street number used on the lease and identify the stairwell. Keep a calendar of which units were treated and when roaches returned along a shared plumbing wall.',
 'Si hay varias entradas, use el número del contrato e identifique la escalera. Anote qué unidades recibieron tratamiento y cuándo volvieron las cucarachas junto a la pared que comparte tuberías.'],
 ['westlake','Westlake','94.9','90057 (158)','mold','sewage',
 'What if a damp bedroom was repainted?','¿Y si pintaron una habitación húmeda?',
 'ZIP 90057 also had 35 dampness-in-rooms violation entries in the sample. Photograph the same corner after each leak, and ask whether the inspection covered moisture behind the paint.',
 'El código 90057 también registró 35 infracciones de humedad en habitaciones en la muestra. Fotografíe la misma esquina después de cada fuga y pregunte si se revisó la humedad detrás de la pintura.'],
 ['hollywood','Hollywood','92.1','','bedbugs','roaches',
 'Can I report bed bugs in shared laundry areas?','¿Puedo reportar chinches en la lavandería común?',
 'Identify the floor, machine area and sighting date. Ask management for the pest findings for your unit. East Hollywood has a separate renter estimate of 92.9%, so use your actual address on the complaint.',
 'Indique piso, zona de máquinas y fecha. Solicite los resultados de plagas de su unidad. East Hollywood tiene una estimación separada de 92.9% de alquileres. Use su dirección exacta en la queja.'],
 ['downtown-la','Downtown LA','90.3','','heat','sewage',
 'How do I report a high-rise hot water outage?','¿Cómo reporto falta de agua caliente en una torre?',
 'List the floors affected, time of day and which taps stayed cold. Save building-wide boiler notices. Nearby Chinatown has a separate renter estimate of 95.6%.',
 'Enumere pisos afectados, horas y llaves sin agua caliente. Guarde avisos sobre la caldera del edificio. El estimado de alquileres de Chinatown es independiente y alcanza 95.6%.'],
 ['south-los-angeles','South Los Angeles','','90037 (148)','heat','mold',
 'What if the heater and a damp wall were cited together?','¿Y si señalaron juntos la calefacción y una pared húmeda?',
 'Track each item separately. In 90011 the sample includes 10,001 violation rows, 936 SCEP cases, 240 dampness entries and 141 heating entries. Several rows can describe one case. Historic South Central’s renter share is 80.9%.',
 'Siga cada punto por separado. En 90011 la muestra registra 10,001 filas, 936 casos SCEP, 240 entradas por humedad y 141 por calefacción. Varias filas pueden corresponder al mismo caso. Historic South Central tiene 80.9% de hogares inquilinos.'],
 ['pico-union','Pico-Union','91.1','90006 (127)','rats','sewage',
 'What if a rear unit shares trash and drainage access?','¿Y si una unidad trasera comparte basura y desagües?',
 'Mark the rear walkway, bins and drain on a simple sketch for the inspector. Record dates when waste accumulated and when management arranged trash removal or rodent exclusion.',
 'Dibuje el pasillo trasero, contenedores y desagüe para el inspector. Anote cuándo se acumuló basura y cuándo la administración coordinó la limpieza o selló entradas de roedores.'],
 ['north-hollywood','North Hollywood','78.9','91601 (87)','heat','mold',
 'Where can I bring inspection records in the Valley?','¿Dónde puedo llevar informes en el Valle?',
 'Check appointment availability at the LAHD North / Valley counter. Bring your case number, a list of dates without heat and photos of any ceiling leaks before and after repairs.',
 'Consulte citas en la oficina North / Valley de LAHD. Lleve número de caso, fechas sin calefacción y fotos de goteras antes y después de las reparaciones.']]

 const programs={
 'san-jose':['cSJ','Apartment Rent Ordinance','Ask about a service reduction petition if the apartment is covered. Identify which services the rent included before the interruption.','Pregunte por una petición por reducción de servicios si la unidad está cubierta. Identifique los servicios incluidos antes de la interrupción.'],
 oakland:['cOA','Rent Adjustment Program','For covered housing, retain evidence of reduced services for a rent petition separate from your Oak311 complaint.','Si su alquiler está cubierto, conserve pruebas de servicios reducidos para una petición de renta aparte de la queja en Oak311.'],
 hayward:['cHA','Residential Rent Stabilization and Tenant Protection Ordinance','Check which protections apply to the unit before comparing a new rent notice with your repair history.','Revise qué protecciones corresponden antes de comparar un aviso de aumento con las solicitudes de reparación.'],
 berkeley:['cBE','Berkeley Rent Board','For units covered by rent stabilization, ask about a rent decrease petition based on lost services or outstanding repairs.','Para unidades sujetas al control de renta, pregunte por una petición de reducción por servicios perdidos o reparaciones pendientes.'],
 'san-diego':['cSD','Residential Tenant Protections Ordinance','If the owner says you must move for a remodel, have the termination notice reviewed for local just-cause protections and exceptions.','Si le piden mudarse por remodelación, consulte si el aviso cumple con las protecciones locales de causa justa y sus excepciones.'],
 'san-francisco':['cSF','San Francisco Rent Board','When preparing a decrease in services petition, describe the service before the loss and the period it was unavailable.','Para una petición por reducción de servicios, describa el servicio original y el período sin acceso.'],
 sacramento:['cSA','Tenant Protection Program','Ask the city whether rent increase limits or termination rules cover your property. Have the original lease and any renewal available.','Pregunte si su propiedad está sujeta a límites de aumento o reglas de terminación. Tenga a mano el contrato y sus renovaciones.'],
 fresno:['cFR','Rental Housing Improvement Act','For a scheduled inspection, identify sanitation concerns and structural hazards separately so that each correction can be tracked.','Para la inspección, separe los problemas sanitarios y los riesgos estructurales para registrar cada corrección.'],
 'long-beach':['lb','Long Beach Municipal Code · 18.30','Ask whether the building is covered by the proactive program and request the referral history for an existing complaint.','Pregunte si el programa proactivo cubre su edificio y solicite el historial de quejas abiertas.']
 }
 const ids=cities.map(([id,name])=>{add(id,id,id,name,name);return id})
 const sub=areas.map(([id,name])=>{const path='los-angeles/'+id;add(id,path,path,name,name);return id})
 const local=h(t('Inspections and rent escrow in Los Angeles','Inspecciones y depósito de renta en Los Ángeles'))+
 p(ext('la','SCEP')+t(' is the city’s systematic inspection program for covered buildings. Use the ',' es el programa municipal de inspecciones periódicas para edificios cubiertos. Use el ')+ext('la2',t('LAHD complaint form','formulario de LAHD'))+t(' for a current hazard. Save the order to comply, its service date and any reinspection findings.',' para un peligro actual. Guarde la orden de cumplimiento, fecha de entrega y toda reinspección.'))+
 p(ext('reap','REAP')+t(' (LAMC § 162.00 et seq.) may provide rent reductions and an escrow option for accepted properties. Follow the official instructions for your unit. A complaint alone does not change where you pay.',' (LAMC § 162.00 y siguientes) puede ofrecer reducciones y depósito en una cuenta especial para inmuebles aceptados. Siga las instrucciones oficiales. La queja por sí sola no cambia dónde debe pagar.'))
 const proof=h(t('From inspection to case review','De la inspección a la consulta'))+p(t('Ask for a copy of any order served on the owner. Compare the listed repairs with dated photos and rent demands. A complaint number by itself does not establish the four requirements of ','Pida copia de la orden entregada al dueño. Compare las reparaciones con fotos fechadas y cobros de renta. El número de queja por sí solo no demuestra los cuatro requisitos de ')+link('citation','CIV § 1942.4')+'.')+
 p(t('Gaslamp Law Group, PC serves tenants from its Beverly Hills office. For a review, include a timeline and receipts for any hotel stays or damaged property.','Gaslamp Law Group, PC atiende a inquilinos desde su oficina de Beverly Hills. Para su consulta incluya una cronología y recibos de hotel o bienes dañados.'))
 const title=name=>t(name+' Tenant Lawyer | Unsafe Rental Housing','Abogado de inquilinos en '+name+' | Vivienda insegura')
 for(const [id,name,ref,agency,county,cref,en,es,q,r,a,b,i,j] of cities){
  const la=id==='los-angeles'
  const [source,program,english,spanish]=programs[id]||[]
  const ordinance=la?'':h(t('Local housing protections','Protecciones locales de vivienda'))+p(ext(source,program))+p(t(english,spanish))
  const route=cref?p(t('Outside city limits? For an unincorporated address, check with ','¿Fuera de los límites municipales? Para una dirección no incorporada, consulte con ')+ext(cref,t(county+' County','el condado de '+county))+t(' before choosing the filing route. A postal city alone can be misleading.',' antes de presentar la queja. La ciudad postal puede ser distinta de la jurisdicción.')):p(t('San Francisco is a consolidated city and county. Use the property address when asking 311 for a referral.','San Francisco es ciudad y condado consolidado. Dé la dirección de la propiedad al llamar al 311.'))
  page(id,title(name),t(en,es),h(t('How to report unsafe housing in ','Cómo reportar una vivienda insegura en ')+name)+p(ext(ref,agency))+
  (id==='san-jose'?p(ext('sj','Multiple Housing Inspection Program')):'')+route+ordinance+list([i,j])+
  (la?local+h(t('Los Angeles neighborhood guides','Guías por barrio de Los Ángeles'))+list(sub):'')+proof+list(all.filter(k=>k!==i&&k!==j)),[[t(q,r),t(a,b)]],name+', California',t(name+' tenant lawyer','Abogado de inquilinos en '+name))
 }
 for(const [id,name,share,zips,i,j,q,r,a,b] of areas){
  const addr=id==='north-hollywood'?'6400 Laurel Canyon Blvd., #610, North Hollywood':id==='south-los-angeles'?'8475 Vermont Ave., Los Angeles':'1910 Sunset Blvd., Suite 300, Los Angeles'
  const stats=(share?p(t('Renter households in ','Hogares que alquilan en ')+name+' · '+share+'%'):'')+
    (zips?p(t('Complaint cases by ZIP code','Casos de queja por código postal')+' · '+zips):'')+
    '<small>'+ext('acs','Civic Data Atlas · ACS 2020–2024')+' · '+ext('citydata','LAHD')+t(' · Local analysis of violation records, November 2025–July 2026. ZIPs overlap neighborhoods. Case counts are not findings about a specific building.',' · Análisis local de infracciones, noviembre de 2025 a julio de 2026. Los códigos postales cruzan barrios. Las cifras no prueban infracciones en un edificio concreto.')+'</small>'
  page(id,title(name),t('For an unsafe rental in '+name+', document the problem before the next LAHD visit. ','Para una vivienda insegura en '+name+', documente el problema antes de la próxima visita de LAHD. ')+t(q,r),
  h(t('Preparing your complaint in ','Cómo preparar su queja en ')+name)+p(t(a,b))+list([i,j])+local+
  p(ext('la3',t('LAHD appointments','Citas con LAHD'))+' · '+addr+' · (866) 557-7368')+h(t('Local housing data','Datos locales de vivienda'))+stats+proof+list(['los-angeles','retaliation']),
  [[t('Should I file with Los Angeles County for a rental in ','¿Debo presentar la queja al condado para una vivienda en ')+name+'?',t('For an address inside the City of Los Angeles, start with LAHD for covered rental properties. Confirm jurisdiction using the exact address.','Para una dirección dentro de la ciudad de Los Ángeles, empiece con LAHD para alquileres cubiertos. Confirme la jurisdicción con la dirección exacta.')]],name+', Los Angeles, California',t(name+' tenant lawyer','Abogado de inquilinos en '+name))
 }
 return ids
}
