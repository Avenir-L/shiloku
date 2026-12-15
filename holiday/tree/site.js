(()=>{
const tree=document.querySelector('xmas-tree')
tree.dataset.theme='rose'
// Explicit selection from the public cloud album. Never fall back to other photos.
const cards=[
 ['vrchat-archive-05','雪山'],
 ['vrchat-20261123-02','双人合照'],
 ['vrchat-20261123-03','窗边'],
 ['vrchat-archive-02','金色逆光'],
 ['vrchat-archive-04','照片与花']
]
window.sitePhotos=Promise.allSettled(cards.map(async ([id,caption],added)=>{
 const response=await fetch('/gallery/images/'+id+'.webp',{priority:'low',signal:AbortSignal.timeout(10000)})
 if(!response.ok)throw Error('Photo unavailable')
 const blob=await response.blob()
 const check=await createImageBitmap(blob)
 check.close()
 return {id,caption,added,kind:'photo',blob}
})).then(results=>results.filter(r=>r.status==='fulfilled').map(r=>r.value))
const greeting=tree.querySelector('[data-greeting]')
greeting.textContent='愿你回家的路上，灯火正好，雪落得慢。'
greeting.hidden=false
const clock=tree.querySelector('[data-countdown]').parentElement
tree.append(clock)
clock.className='noel-clock'
clock.setAttribute('role','timer')
clock.setAttribute('aria-label','圣诞倒计时，北京时间')
clock.innerHTML=`<span class="eyebrow">Christmas Countdown</span>
<span class="dial">${['天','时','分','秒'].map(label=>'<span><b>00</b><small>'+label+'</small></span>').join('')}</span>
<span class="date"></span>`
const digits=clock.querySelectorAll('b')
const badge=tree.querySelector('.badge').lastChild
function update(){
 const now=Date.now()
 const local=new Date(now+8*3600000)
 const dec=local.getUTCMonth()===11
 const today=dec&&local.getUTCDate()===25
 const y=local.getUTCFullYear()+Number(dec&&local.getUTCDate()>25)
 const left=Math.max(0,Math.ceil((Date.UTC(y,11,24,16)-now)/1000))
 const values=[Math.floor(left/86400),Math.floor(left/3600)%24,Math.floor(left/60)%60,left%60]
 clock.classList.toggle('long',values[0]>99)
 digits.forEach((node,i)=>{
  const value=String(values[i]).padStart(2,'0')
  if(node.textContent!==value)node.textContent=value
 })
 if(clock.dataset.year!==String(y)||clock.classList.contains('today')!==today){
  clock.dataset.year=y
  badge.textContent=' Christmas '+y
  tree.dataset.credit=y+'.12.25'
  clock.classList.toggle('today',today)
  clock.querySelector('.eyebrow').textContent=today?'Merry Christmas':'Christmas Countdown'
  clock.querySelector('.date').textContent=today?'圣诞快乐':y+'  ·  12  ·  25th'
 }
}
let timer
function tick(){
 clearTimeout(timer)
 update()
 timer=setTimeout(tick,1010-Date.now()%1000)
}
tick()
document.addEventListener('visibilitychange',tick)
for(const name of ['dragenter','dragover','drop','paste']){
 window.addEventListener(name,e=>{e.preventDefault();e.stopImmediatePropagation()},true)
}
})()

