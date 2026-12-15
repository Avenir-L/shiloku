(()=>{
 const style=document.createElement('style')
 style.textContent=`
 #navigation-prototype .nav-prototype-link.noel-entry{
   display:flex;align-items:center;gap:4px;text-decoration:none;
   color:#ffdb92!important;text-shadow:0 1px 4px #55330c80;
 }
 #navigation-prototype .noel-entry:hover::after{transform:scaleX(1)}
 #navigation-prototype .noel-entry:focus-visible{outline:2px solid currentColor;outline-offset:3px}
 #navigation-prototype[data-section="about"] .nav-prototype-link.noel-entry{color:#78480c!important;text-shadow:none}
 @media(max-width:620px){
   #navigation-prototype .nav-prototype-link.noel-entry{color:#85520b!important;text-shadow:none}
   #navigation-prototype .nav-prototype-links{max-height:calc(100dvh - 100px);overflow:auto;overscroll-behavior:contain}
 }
 @media(min-width:621px) and (max-width:750px){
   #navigation-prototype .nav-prototype-links{gap:9px}
   #navigation-prototype .nav-presence{min-width:0;overflow:hidden}
 }`
 document.head.append(style)
 function mount(){
  const about=document.querySelector('#nav-prototype-links [data-section="about"]')
  if(!about)return false
  const link=document.createElement('a')
  link.className='nav-prototype-link noel-entry'
  link.href='/christmas/'
  link.innerHTML='<span aria-hidden="true">✧</span>圣诞'
  about.after(link)
  return true
 }
 if(!mount()){
  const watcher=new MutationObserver(()=>{if(mount())watcher.disconnect()})
  watcher.observe(document.body,{childList:true,subtree:true})
 }
})()
