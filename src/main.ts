import './style.css'
import { cleanName, phrases, type Mode } from './languages.ts'
import { createScene } from './scene.ts'
import { icon, stars } from './ui.ts'
import { downloadRose, loadGift } from './gift.ts'

const el = <T extends HTMLElement=HTMLElement>(id:string) => document.getElementById(id) as T
const main = document.querySelector('main')!
const canvas = el<HTMLCanvasElement>('rose')
const time = el<HTMLInputElement>('time')
const settings = el<HTMLDialogElement>('custom')
const library = el<HTMLDialogElement>('library')
const filter = el<HTMLInputElement>('filter')
const name = el<HTMLInputElement>('name')
const form = el<HTMLFormElement>('settings')
const selectedMode = () => new FormData(form).get('mode') as Mode
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
const duration = Number(time.max)
let position = reduced ? duration : 0, playing = !reduced, orbit = false
let {recipient,mode} = loadGift(main.dataset.gift)
let entries = phrases(mode,recipient)
const number = new Intl.NumberFormat('es-VE')

document.querySelectorAll<HTMLElement>('[data-icon]').forEach(item => icon(item,item.dataset.icon!))
const sky = () => stars(el('stars'))
sky()
window.addEventListener('resize',sky)
const scene = (() => {
  try {return createScene(canvas,entries)}
  catch(error) {el('error').hidden=false; throw error}
})()
const {controls,camera} = scene

function updateHeading(){
  el('love').textContent = (mode==='adore' ? 'Te adoro' : 'Te amo') + (recipient ? ',' : '')
  el('recipient').textContent = recipient
  el('recipient').style.fontSize = Math.min(1.22,6.4/Math.max(1,Array.from(recipient).length) ** .87)+'em'
  el('count').textContent = String(new Set(entries.map(e=>e.language)).size)
  document.title = [el('love').textContent,recipient].join(' ').trim()
}
updateHeading()

function play(value: boolean){
  playing = value
  el('play').ariaLabel = value ? 'Pausar animación' : 'Reproducir animación'
  icon(el('play'),value?'pause':'play')
}
function toggle() {
  if(position >= duration) position=0
  play(!playing)
}
function setOrbit(value:boolean){
  orbit = value
  el('orbit').ariaPressed = String(value)
}
function reset(){
  setOrbit(false)
  controls.autoRotate=false
  controls.enableDamping=false
  controls.update()
  controls.reset()
  controls.enableDamping=true
}

el('play').onclick = toggle
function replay(){
  position=0
  play(true)
}
el('replay').onclick = replay
time.oninput = () => {position=Number(time.value); play(false)}
el('orbit').onclick = () => setOrbit(!orbit)
el('reset').onclick = reset
function zoom(factor:number) {
  setOrbit(false)
  dirty=true
  const before=camera.zoom
  camera.zoom=Math.min(controls.maxZoom,Math.max(controls.minZoom,before*factor))
  // Keep the head of the flower in view while using the +/- buttons.
  const amount = 1/Math.max(1,before)-1/Math.max(1,camera.zoom)
  camera.position.y+=amount
  controls.target.y+=amount
  camera.updateProjectionMatrix()
}
el('plus').onclick = () => zoom(1.55)
el('minus').onclick = () => zoom(1/1.55)
controls.addEventListener('start',()=>setOrbit(false))
canvas.ondblclick = reset
canvas.onkeydown = (event) => {
  const actions:Record<string,()=>void> = {
    ArrowUp:()=>controls.rotateUp(.15), ArrowDown:()=>controls.rotateUp(-.15),
    ArrowLeft:()=>controls.rotateLeft(.15), ArrowRight:()=>controls.rotateLeft(-.15),
    Home:reset, '+':()=>zoom(1.55), '-':()=>zoom(1/1.55), ' ':toggle,
  }
  if(Object.hasOwn(actions,event.key)) {event.preventDefault();actions[event.key]()}
}
el('hide').onclick = () => {
  const hidden=main.classList.toggle('clean')
  el('hide').ariaLabel = hidden ? 'Mostrar controles' : 'Ocultar controles'
  el('hide').title=el('hide').ariaLabel!
}
document.onkeydown=event=>{
  if(settings.open || library.open || event.ctrlKey || event.altKey || event.metaKey || event.repeat) return
  if(event.key.toLowerCase()==='r'){
    reset()
    replay()
  }
  if(event.key==='Escape' && main.classList.contains('clean')) el('hide').click()
}
if(!document.fullscreenEnabled) el('expand').style.display='none'
el('expand').onclick = () => document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen()
document.onfullscreenchange = () => {
  el('expand').ariaLabel=document.fullscreenElement ? 'Salir de pantalla completa' : 'Pantalla completa'
  icon(el('expand'),document.fullscreenElement?'shrink':'expand')
}
function examples(){
  const sample = phrases(selectedMode(),name.value)
  el('examples').textContent = [sample[0].message,sample.find(e=>e.language==='Inglés' && (selectedMode()!=='both'||e.kind==='adore'))!.message].join(' · ')
}
el('edit').onclick=()=>{
  el('notice').textContent=''
  name.value=recipient
  form.querySelector<HTMLInputElement>('[value="'+mode+'"]')!.checked=true
  examples()
  settings.showModal()
  name.select()
}
form.oninput=()=>{
  el('notice').textContent=''
  examples()
}
el('download').onclick=async ()=>{
  try {
    await downloadRose(cleanName(name.value),selectedMode())
    el('notice').textContent='Abre el archivo HTML en el navegador para ver la rosa.'
  } catch {
    el('notice').textContent='No se pudo preparar el archivo. Prueba de nuevo.'
  }
}
form.onsubmit=event=>{
  event.preventDefault()
  mode=selectedMode()
  recipient=cleanName(name.value)

  entries=phrases(mode,recipient)
  scene.setText(entries)
  dirty=true
  updateHeading()
  settings.close()
  reset()
  position=reduced ? duration : 0
  play(!reduced)
}
function showList(){
  const normalize=(s:string)=>s.normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase()
  const query=normalize(filter.value)
  const list=el('list')
  list.replaceChildren()
  for(const {language,message} of entries) {
    if(!normalize(language+' '+message).includes(query))continue
    const row=document.createElement('div')
    const lang=document.createElement('span')
    const text=document.createElement('b')
    lang.textContent=language
    text.textContent=message
    text.dir='auto'
    row.append(lang,text)
    list.append(row)
  }
  if(!list.childElementCount) list.textContent='No se encontraron frases.'
  list.scrollTop=0
}
el('languages').onclick=()=>{
  filter.value=''
  showList()
  library.showModal()
  filter.focus()
}
filter.oninput=showList
for(const dialog of [settings,library]){
  dialog.querySelector<HTMLButtonElement>('.close')!.onclick=()=>dialog.close()
  dialog.onclick=event=>{
    if(event.target===dialog && !dialog.matches(':hover'))dialog.close()
  }
}

play(playing)
let last=0
let rendered=-1, dirty=true
controls.addEventListener('change',()=>{dirty=true})
window.addEventListener('resize',()=>{dirty=true})
function animate(now:number) {
  const dt=last ? Math.min(.1,(now-last)/1000) : 0
  last=now
  if (playing) {
    position=Math.min(duration,position+dt*1000)
    if (position===duration) play(false)
  }
  if(rendered!==position || orbit || dirty) {
    dirty=false
    const p=position/duration
    scene.frame(p,orbit,dt)
    rendered=position
    time.value=String(position)
    time.style.setProperty('--p',p*100+'%')
    el('seconds').textContent='0:0'+Math.floor(position/1000)
    el('total').textContent=number.format(scene.visibleCount(p))
    main.classList.toggle('closeup',camera.zoom>1.001)
  }
  requestAnimationFrame(animate)
}
requestAnimationFrame(animate)
