const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const body=document.body, root=document.documentElement
const theme=()=>$('#theme i').className='ti ti-'+(root.dataset.theme==='dark'?'sun':'moon')
theme()
$('#theme').onclick=()=>{
 root.dataset.theme=root.dataset.theme==='dark'?'light':'dark'
 theme()
 try{localStorage.theme=root.dataset.theme}catch{}
}
$('#menu').onclick=()=>{body.classList.add('open');$('#search').focus()}
$('#shade').onclick=()=>body.classList.remove('open')
const dialog=$('dialog'),input=$('input'),results=$('#results'),data=JSON.parse($('#index').textContent)
function render(){
 const q=input.value.trim().toLowerCase()
 results.replaceChildren()
 for(const row of data.filter(r=>[r.title,r.sub,r.words].join(' ').toLowerCase().includes(q))){
  const a=document.createElement('a')
  a.href=row.href
  a.textContent=row.title+' / '+row.sub
  a.onclick=()=>dialog.close()
  results.append(a)
 }
 if(!results.childElementCount)results.textContent='Materi tidak ditemukan. Coba kata lain.'
}
function search(){body.classList.remove('open');dialog.showModal();input.value='';render();input.focus()}
$('#search').onclick=$('#find').onclick=search
input.oninput=render
$('#close').onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
document.addEventListener('keydown',e=>{
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();search()}
 if(e.key==='Escape')body.classList.remove('open')
 if(dialog.open){
 const links=all('#results a'),i=links.indexOf(document.activeElement)
 if(e.key==='Enter'&&document.activeElement===input)links[0]?.click()
 if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();(links[i+(e.key==='ArrowDown'?1:-1)]||input).focus()}
 }
})
for(const sample of all('.sample')){
 const tabs=[...sample.querySelectorAll('[aria-pressed]')]
 tabs.forEach((t,i)=>t.onclick=()=>tabs.forEach((b,j)=>{
 b.setAttribute('aria-pressed',String(i===j))
 sample.querySelectorAll('.example')[j].hidden=i!==j
 }))
 const copy=sample.querySelector('.copy')
 const initial=copy.innerHTML
 let reset
 copy.onclick=async()=>{
 const pre=sample.querySelector('.example:not([hidden]) pre')
 try{await navigator.clipboard.writeText(pre.textContent);copy.textContent='Tersalin'}
 catch{window.getSelection().selectAllChildren(pre);copy.textContent='Ctrl+C'}
 clearTimeout(reset)
 reset=setTimeout(()=>copy.innerHTML=initial,1800)
 }
}
let done=new Set()
try{done=new Set(JSON.parse(localStorage.frontlab||'[]'))}catch{}
const id=body.dataset.page
function progress(){
 $('#count').textContent=done.size+' / '+body.dataset.total
 $('progress').value=done.size
 $('#done span').textContent=done.has(id)?'Selesai · Batalkan':'Tandai selesai'
 all('nav a').forEach(a=>a.querySelector('i').hidden=!done.has(a.dataset.id))
}
progress()
$('#done').onclick=()=>{
 done.has(id)?done.delete(id):done.add(id)
 progress()
 try{localStorage.frontlab=JSON.stringify([...done])}catch{}
}
const active=$('nav [aria-current]')
if(active.offsetTop>$('nav').clientHeight-40)$('nav').scrollTop=active.offsetTop-150
const sections=all('main section'),links=all('.toc a:not(.ref)')
function highlight(){
 const i=scrollY+innerHeight>=root.scrollHeight-3?links.length-1:Math.max(0,sections.findLastIndex(s=>s.getBoundingClientRect().top<125))
 links.forEach((a,j)=>a.classList.toggle('current',i===j))
}
highlight()
addEventListener('scroll',highlight,{passive:true})
if($('#simulate'))$('#simulate').onclick=()=>{
 const btn=$('#simulate'),select=$('select'),out=$('.demo p'),i=select.selectedIndex
 btn.disabled=select.disabled=true
 out.textContent='Memuat katalog…'
 setTimeout(()=>{
 out.textContent=['2 produk · Buku, Pena','Belum ada produk.','Layanan belum tersedia. Coba lagi nanti.','Waktu tunggu habis. Periksa koneksi.'][i]
 btn.disabled=select.disabled=false
 btn.textContent=i>1?'Coba lagi':'Muat ulang'
 },i===3?2400:950)
}
if($('#toggleGrid'))$('#toggleGrid').onclick=e=>e.currentTarget.textContent=$('#blocks').classList.toggle('grid')?'Coba Flexbox':'Coba Grid'
