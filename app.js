const $ = s => document.querySelector(s)
const menu = $('#menu')
function toggle(open){
  $('nav').classList.toggle('open',open)
  menu.setAttribute('aria-expanded',open)
  menu.textContent=open?'×':'☰'
}
menu.onclick=()=>toggle(!$('nav').classList.contains('open'))
$('header').addEventListener('click',e=>{if(e.target!==menu)toggle(false)})
const sections=[...document.querySelectorAll('section')]
const links=document.querySelectorAll('nav a')
let lastSection
function highlight(){
  const current=window.innerHeight+scrollY>=document.documentElement.scrollHeight-2?sections.at(-1):sections.filter(s=>s.getBoundingClientRect().top<=120).at(-1)
  if(lastSection===current)return
  lastSection=current
  links.forEach(a=>a.classList.toggle('active',a.hash==='#'+current?.id))
}

highlight()
const slides=[['clinica','Recreación del gabinete dental'],['detalle','Instrumental dental'],['sonrisa','Sonrisa ilustrativa generada con IA']]
let index=0
const motion = matchMedia('(prefers-reduced-motion: no-preference)')
const surface=$('#enlarge')
const strip=document.createElement('span')
strip.className='strip'
const photos=slides.map(([file,alt],i)=>{
  const photo=i?new Image():$('#photo')
  if(i){
    photo.fetchPriority='low'
    photo.sizes=strip.firstChild.sizes
    photo.srcset=`${file}-480.webp 480w, ${file}-840.webp 840w, ${file}-1170.webp 1170w, ${file}.webp 1536w`
    photo.src=file+'.webp'
  }
  photo.alt=alt
  photo.draggable=false
  strip.append(photo)
  return photo
})
surface.append(strip)
let slideAnimation,drag,ignoreTap=false
function positionSlides(){
  strip.style.transform=''
  photos.forEach((photo,i)=>{
    const offset=(i-index+slides.length)%slides.length
    photo.style.left=(offset===slides.length-1?-1:offset)*100+'%'
    photo.setAttribute('aria-hidden',i!==index)
    $('#dots').children[i].setAttribute('aria-pressed',i===index)
    $('#dots').children[i].classList.toggle('selected',i===index)
  })
}
function show(i,dx=0){
  if(slideAnimation || drag)return
  const delta=(i-index+slides.length)%slides.length
  const step=delta===slides.length-1?-1:delta
  function finish(){
    index=(index+step+slides.length)%slides.length
    positionSlides()
    slideAnimation=null
  }
  if(!motion.matches || (!step && !dx))return finish()
  slideAnimation=strip.animate([
    {transform:`translate3d(${dx}px,0,0)`},
    {transform:`translate3d(${-step*100}%,0,0)`}
  ],{duration:dx?260:380,easing:'cubic-bezier(.22,.74,.24,1)'})
  slideAnimation.onfinish=finish
}
slides.forEach(([,alt],i)=>{
  const b=document.createElement('button')
  b.ariaLabel=alt
  b.onclick=()=>show(i)
  $('#dots').append(b)
})
$('#prev').onclick=()=>show(index-1)
$('#next').onclick=()=>show(index+1)
show(0)
const tooth='M24 9C10 2 3 12 9 25C12 32 12 43 17 43C21 43 20 29 24 29S27 43 31 43C36 43 36 32 39 25C45 12 38 2 24 9L29 11'
const services=[
 ['Limpieza dental','45','Una sesión de higiene profesional para retirar sarro y manchas superficiales.'],
 ['Ortodoncia','1.500','Comparamos brackets y alineadores transparentes y estudiamos cómo encajan tus dientes.'],
 ['Implantes dentales','950','Estudiamos cómo reponer una pieza perdida y te detallamos por separado el implante y la corona.'],
 ['Estética dental','180','Hablamos del tono y la forma que buscas y valoramos opciones como el blanqueamiento.'],
 ['Empastes','55','Reconstrucción de la parte dañada de un diente con composite de un tono similar al esmalte.'],
 ['Endodoncia','150','Valoramos el interior del diente y te explicamos el tratamiento de los conductos.'],
 ['Revisión dental','30','Revisamos dientes y encías y resolvemos tus dudas sobre higiene y cuidados.'],
 ['Férula de descarga','190','Evaluamos tu mordida y tomamos medidas para preparar una férula personalizada.'],
]

const sparkle = '<path d="M0 -8Q1 -1 7 0Q1 1 0 8Q-1 1 -7 0Q-1 -1 0 -8Z"/>'
const glint = '<g transform="translate(36 10)"><g class="glint">'+sparkle+'</g></g>'
const lips = 'M2 23Q12 18 17 16Q21 15 24 18Q27 15 31 16Q36 18 46 23Q24 55 2 23ZM2 23Q24 25 46 23M8 24Q24 36 40 24'
const smile = 'M1 15Q12 15 17 15Q21 15 24 17Q27 15 31 15Q36 15 47 15Q24 65 1 15ZM1 15Q24 29 47 15M4 17Q24 48 44 17'
const shapes = [
  `<path class="enamel" d="${tooth}"/>${glint}
   <g transform="translate(6 28)"><g class="twinkle">${sparkle}</g></g>
   <g transform="translate(44 34)"><g class="twinkle late">${sparkle}</g></g>`,
  [10,24,38].map((x,i)=>`<g transform="translate(${x} 24)">
    <g class="brace" style="--dy:${[-5,5,-3][i]}px;--angle:${[-13,9,14][i]}deg">
    <path d="M-7 -11Q0 -16 7 -11V11Q0 15 -7 11Z"/>
    <rect x="-3" y="-3" width="6" height="6" rx="1"/></g></g>`).join('')+
    '<path d="M1 24H47"><animate attributeName="d" begin="indefinite" dur="1s" keyTimes="0;.22;.85;1" values="M1 24L10 24L24 24L38 24L47 24;M1 18L10 19L24 29L38 21L47 20;M1 24L10 24L24 24L38 24L47 24;M1 24L10 24L24 24L38 24L47 24"/></path>',
  `<path class="crown" d="M12 19Q4 1 24 6Q44 1 36 19Z"/>
   <g class="bolt"><path d="M17 19L21 42H27L31 19"/>
   <path class="threads" d="M15 25L33 22M16 31L32 28M18 37L30 34"/></g>`,
  `<path d="${lips}"><animate attributeName="d" begin="indefinite" dur="1.5s" keyTimes="0;.3;.75;1" values="${lips};${smile};${smile};${lips}"/></path>${glint}`,
  `<path d="${tooth}"/><path class="filling" d="M17 15Q24 19 31 15L28 22Q24 25 20 22Z"/>`,
  `<path d="${tooth}"/><path class="trace" pathLength="1" d="M16 17Q24 24 32 17M24 21V29"/>`,
  `<path d="${tooth}"/><path class="trace" pathLength="1" d="M16 18L22 23L32 14"/>`,
  '<path class="guard" d="M5 10Q24 2 43 10V24C43 49 5 49 5 24ZM12 14V24C12 39 36 39 36 24V14Q24 10 12 14Z"/><path class="moon" d="M27 16A6 6 0 1 0 30 25Q22 25 27 16Z"/>'
]
function icon(i){
  return `<svg class="treatment" aria-hidden="true" viewBox="0 0 48 48">${shapes[i]}</svg>`
}
function playIcon(svg){
  if(!motion.matches)return
  svg.classList.remove('play')
  svg.getBoundingClientRect()
  svg.classList.add('play')
  svg.querySelector('animate')?.beginElement()
}
const previewTimers = new WeakMap()
const previews = 'IntersectionObserver' in window && new IntersectionObserver(entries=>{
  for(const entry of entries){
    const icon = entry.target
    // Rearmar solo al salir para evitar repeticiones por pequeños desplazamientos.
    if(entry.intersectionRatio <= .05){
      clearTimeout(previewTimers.get(icon))
      previewTimers.delete(icon)
    }else if(entry.intersectionRatio >= .8 && !previewTimers.has(icon)){
      const delay = icon.getBoundingClientRect().left > innerWidth / 2 ? 220 : 100
      previewTimers.set(icon,setTimeout(()=>{
        if(icon.isConnected)playIcon(icon)
      },delay))
    }
  }
},{threshold:[.05,.8],rootMargin:'-72px 0px 0px 0px'})
function previewIcons(){
  if(previews)previews.disconnect()
  document.querySelectorAll('#cards button').forEach(button=>{
    const svg=button.querySelector('.treatment')
    button.onpointerenter=e=>{if(e.pointerType!=='touch')playIcon(svg)}
    button.onfocus=()=>{if(button.matches(':focus-visible'))playIcon(svg)}
    if(previews && matchMedia('(hover:none)').matches)previews.observe(svg)
  })
}
let expanded=false
function render(){
  $('#cards').innerHTML=services.slice(0,expanded?8:4).map(([name,price],i)=>`<button>${icon(i)}<h3>${name}</h3><span>Desde ${price} €</span><svg><use href="#arr"/></svg></button>`).join('')
  document.querySelectorAll('#cards button').forEach((b,i)=>b.onclick=()=>{
    const [name,price,description]=services[i]
    modal(name,`${icon(i)}<p>${description}</p><p>Desde ${price} € · Precio provisional</p><button class="book">Pedir cita</button>`)
    playIcon($('#content .treatment'))
    $('#content button').onclick=()=>book(i+1)
  })
  previewIcons()
  if(expanded && motion.matches) {
    Array.from($('#cards').children).slice(4).forEach((el,i)=>el.animate(
      [{opacity:0,translate:'0 22px'},{opacity:1,translate:'0 0'}],
      {duration:420,delay:i*55,fill:'backwards',easing:'ease-out'}))
  }
  $('#all').firstChild.textContent=expanded?'Ver menos':'Ver todos los tratamientos'
  $('#all').setAttribute('aria-expanded',expanded)
}
$('#all').onclick=()=>{expanded=!expanded;render()}
render()
const dialog=$('dialog')
function modal(title,html){
  $('#title').textContent=title
  $('#content').innerHTML=html
  if(!dialog.open)dialog.showModal()
  else if(motion.matches) $('#content').animate([{opacity:0,translate:'0 12px'},{opacity:1,translate:'0 0'}],280)
  dialog.scrollTop=0
  if(dialog.open) $('#close').focus({preventScroll:true})
}
$('#close').onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog && !dialog.matches(':hover'))dialog.close()}
const madridClock=new Intl.DateTimeFormat('es-ES',{
  timeZone:'Europe/Madrid',year:'numeric',month:'numeric',day:'numeric',
  hour:'numeric',minute:'numeric',hourCycle:'h23'
})
function nowMadrid(){
  const parts=Object.fromEntries(madridClock.formatToParts(new Date()).map(x=>[x.type,Number(x.value)]))
  return {date:new Date(parts.year,parts.month-1,parts.day),minutes:parts.hour*60+parts.minute}
}
function hours(date){
  const day=date.getDay()
  if(day===0 || day===6)return []
  return day===5?[[570,840]]:[[570,840],[900,1140]]
}
function clockLabel(t){
  return Math.floor(t/60)+':'+String(t%60).padStart(2,'0')
}
function updateStatus(){
  const {date,minutes}=nowMadrid()
  const period=hours(date).find(([start,end])=>minutes>=start && minutes<end)
  const status=$('#status')
  status.classList.toggle('open',!!period)
  status.textContent=period?'Abierto ahora · Hasta las '+clockLabel(period[1]):'Cerrado ahora'
}
updateStatus()
setInterval(updateStatus,15000)
document.addEventListener('visibilitychange',updateStatus)
function slots(date,now=nowMadrid()){
  if(date<now.date)return []
  const list=[]
  for(const [start,end] of hours(date)){
    for(let t=start;t<end;t+=30){
      if(date>now.date || t>now.minutes)list.push(clockLabel(t))
    }
  }
  return list
}
function dateLabel(date){
  return date.toLocaleDateString('es-ES',{dateStyle:'long'})
}
function book(selected=0,preferred){
  const now=nowMadrid()
  const first=new Date(now.date)
  while(!slots(first,now).length)first.setDate(first.getDate()+1)
  let date=preferred && slots(preferred,now).length?preferred:first
  let month=new Date(date.getFullYear(),date.getMonth(),1)
  modal('Pedir cita',`<p>Elige una fecha y una hora de ejemplo. La agenda es simulada.</p>
    <label>Motivo<select id="service"><option>Primera visita</option>${services.map(([name])=>'<option>'+name+'</option>').join('')}</select></label>
    <div class="month"><button aria-label="Mes anterior">‹</button><strong aria-live="polite"></strong><button aria-label="Mes siguiente">›</button></div>
    <div class="calendar"></div><div id="times"></div>`)
  $('#service').selectedIndex=selected
  function draw(){
    const year=month.getFullYear(),m=month.getMonth()
    $('.month strong').textContent=month.toLocaleDateString('es-ES',{month:'long',year:'numeric'})
    $('.month button').disabled=month<=now.date
    const grid=$('.calendar')
    grid.innerHTML=[...'LMXJVSD'].map(d=>'<span>'+d+'</span>').join('')
    for(let i=1;i<=new Date(year,m+1,0).getDate();i++){
      const d=new Date(year,m,i)
      const b=document.createElement('button')
      b.textContent=i
      if(i===1)b.style.gridColumnStart=d.getDay()||7
      b.disabled=!slots(d,now).length
      b.setAttribute('aria-label',dateLabel(d))
      b.setAttribute('aria-pressed',+d===+date)
      b.onclick=()=>{
        date=d
        grid.querySelector('[aria-pressed=true]')?.setAttribute('aria-pressed','false')
        b.setAttribute('aria-pressed','true')
        showTimes()
        $('#times').scrollIntoView({block:'nearest'})
      }
      grid.append(b)
    }
    showTimes()
  }
  function showTimes(){
    const times=$('#times')
    if(date.getMonth()!==month.getMonth()||date.getFullYear()!==month.getFullYear()){
      times.textContent='Selecciona un día para ver las horas.'
      return
    }
    times.innerHTML='<strong>'+dateLabel(date)+'</strong><div class="slots"></div>'
    for(const time of slots(date)){
      const b=document.createElement('button')
      b.textContent=time
      b.onclick=()=>confirmSlot($('#service').selectedIndex,date,time)
      $('.slots').append(b)
    }
  }
  $('.month button').onclick=()=>{month.setMonth(month.getMonth()-1);draw()}
  $('.month button:last-child').onclick=()=>{month.setMonth(month.getMonth()+1);draw()}
  draw()
}
function confirmSlot(selected,date,time){
  const summary=(selected?services[selected-1][0]:'Primera visita')+' · '+dateLabel(date)+' · '+time
  modal('Tus datos',`<p>${summary}</p><button id="back">← Cambiar cita</button>
    <p>Solo datos de ejemplo. No se envían ni se guardan.</p>
    <form><label>Nombre<input value="Paciente de ejemplo" readonly></label>
    <label>Teléfono<input value="000 000 000" readonly></label>
    <button class="book">Simular solicitud</button></form>`)
  $('#back').onclick=()=>book(selected,date)
  $('form').onsubmit=e=>{
    e.preventDefault()
    if(!slots(date).includes(time))return book(selected)
    modal('Simulación completada',`<p>${summary}</p><p>No se ha reservado ninguna cita. Para pedir una cita real, llama a la clínica.</p><a class="book" href="tel:+34916406266">91 640 62 66</a>`)
  }
}
document.querySelectorAll('.book').forEach(b=>b.onclick=()=>book())

const header = $('header')
function updateHeader(){
  header.classList.toggle('scrolled',scrollY>35)
}
let pending=false
window.addEventListener('scroll',()=>{
  if(pending)return
  pending=true
  requestAnimationFrame(()=>{
    highlight()
    updateHeader()
    pending=false
  })
},{passive:true})
updateHeader()

const viewer = $('#viewer')
const gallery = $('.gallery')
const home = gallery.parentElement
const photoSizes = $('#photo').sizes
$('#enlarge').onclick=e=>{
  if(e.detail && ignoreTap)return
  if(viewer.open) return viewer.close()
  photos.forEach(photo=>photo.sizes='min(94vw,125vh,1350px)')
  viewer.append(gallery)
  viewer.showModal()
  $('#enlarge').ariaLabel='Reducir fotografía'
}
$('.dismiss').onclick=()=>viewer.close()
viewer.onclose=()=>{
  photos.forEach(photo=>photo.sizes=photoSizes)
  home.append(gallery)
  $('#enlarge').ariaLabel='Ampliar fotografía'
  $('#enlarge').focus({preventScroll:true})
}
viewer.onclick=e=>{if(e.target===viewer)viewer.close()}
viewer.onkeydown=e=>{
  if(e.key==='ArrowRight')show(index+1)
  if(e.key==='ArrowLeft')show(index-1)
}
surface.onpointerdown=e=>{
  ignoreTap=false
  if(!e.isPrimary || e.button!==0 || slideAnimation)return
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,start:e.timeStamp,dx:0}
  surface.setPointerCapture(e.pointerId)
}
surface.onpointermove=e=>{
  if(drag?.id!==e.pointerId)return
  const dx=e.clientX-drag.x
  if(!ignoreTap && Math.abs(dx)<Math.max(6,Math.abs(e.clientY-drag.y)))return
  ignoreTap=true
  const width=surface.clientWidth
  drag.dx=Math.max(-width,Math.min(width,dx))
  strip.style.transform=`translate3d(${drag.dx}px,0,0)`
}
function releaseSlide(e){
  if(drag?.id!==e.pointerId)return
  const {dx,start}=drag
  drag=null
  if(!dx)return
  const flick=Math.abs(dx)>24 && Math.abs(dx)/(e.timeStamp-start)>.4
  const change=e.type==='pointerup' && (flick || Math.abs(dx)>surface.clientWidth*.2)
  show(change?index-Math.sign(dx):index,dx)
}
surface.onpointerup=surface.onpointercancel=surface.onlostpointercapture=releaseSlide

document.querySelectorAll('figcaption span').forEach(stars=>{
  stars.innerHTML=Array.from(stars.textContent,(star,i)=>
    `<i style="--lag:${i*80}ms">${star}</i>`).join('')
})

// Triple toque en el logotipo.
let taps=[]
$('.brand').addEventListener('click',()=>{
  const now=performance.now()
  taps=taps.filter(t=>now-t<1400)
  taps.push(now)
  if(taps.length<3 || !motion.matches)return
  taps=[]
  const origin=$('.brand img').getBoundingClientRect()
  for(let i=0;i<18;i++){
    const star=document.createElement('span')
    star.textContent=i%4?'✦':'✧'
    star.ariaHidden='true'
    star.style.cssText=`position:fixed;z-index:10;pointer-events:none;left:${origin.left+22}px;top:24px;color:${['#1257bd','#13bec5','#ffbd3c'][i%3]};font-size:${14+i%5*4}px`
    document.body.append(star)
    const x=Math.random()*Math.min(innerWidth*.8,440)-30
    const y=85+Math.random()*190
    star.animate([{transform:'scale(0)'},{transform:`translate(${x*.65}px,${y*.2-40}px) rotate(90deg)`,opacity:1,offset:.36},{transform:`translate(${x}px,${y}px) rotate(220deg) scale(.4)`,opacity:0}],{duration:900+Math.random()*550,easing:'ease-out'}).onfinish=()=>star.remove()
  }
})

document.addEventListener('pointerdown',e=>{
  if(menu.getAttribute('aria-expanded')==='true' && !header.contains(e.target))toggle(false)
})
document.addEventListener('keydown',e=>{
  if(e.key==='Escape' && $('nav').classList.contains('open')){
    toggle(false)
    menu.focus()
  }
})
// El mapa solo se conecta cuando el visitante se acerca a Contacto.
const mapFrame=$('#contacto iframe')
function loadMap(){mapFrame.src=mapFrame.dataset.src}
if('IntersectionObserver' in window){
  const mapObserver=new IntersectionObserver(([entry])=>{
    if(entry.isIntersecting){
      mapObserver.disconnect()
      loadMap()
    }
  },{rootMargin:'320px'})
  mapObserver.observe(mapFrame)
}else loadMap()
if('IntersectionObserver' in window){
  const call=$('.call')
  const callObserver=new IntersectionObserver(([entry])=>{
    call.style.visibility=entry.isIntersecting?'hidden':'visible'
  })
  callObserver.observe($('#contacto .actions'))
}
