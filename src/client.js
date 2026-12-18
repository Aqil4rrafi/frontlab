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
const dialog=$('#searchDialog'),input=$('#searchDialog input'),results=$('#results'),data=JSON.parse($('#index').textContent)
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
 if(!copy)continue
 const initial=copy.innerHTML
 let reset
 copy.onclick=async()=>{
 const editor=sample.querySelector('textarea:not([hidden])')
 const pre=sample.querySelector('.example:not([hidden]) pre')
 try{await navigator.clipboard.writeText(editor?.value ?? pre.textContent);copy.textContent='Tersalin'}
 catch{if(editor)editor.select();else window.getSelection().selectAllChildren(pre);copy.textContent='Ctrl+C'}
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

const dictionary=$('#glossary')
$('#dictionary').onclick=()=>{
 body.classList.remove('open')
 dictionary.showModal()
 dictionary.querySelector('input').focus()
}
$('#closeDict').onclick=()=>dictionary.close()
for(const field of all('.guide-box input,#glossary input')){
 const group=field.closest('details,dialog')
 field.oninput=()=>{
  const term=field.value.trim().toLowerCase()
  const entries=[...group.querySelectorAll('.entry')]
  for(const row of entries)row.hidden=!row.textContent.toLowerCase().includes(term)
  group.querySelector('.empty').hidden=entries.some(row=>!row.hidden)
 }
}

const full=$('.full'),area=full.querySelector('textarea'),edit=$('#edit')
const frame=$('#local-preview'),original=full.querySelector('pre').textContent
const key='frontlab:draft:'+id
const statusBox=$('#status')
let timer,revision=0,chosen='buku',query='',saved=true
area.value=original
try{area.value=localStorage.getItem(key)??original}catch{saved=false}
function showStatus(text){
 statusBox.hidden=!text
 statusBox.textContent=text
}
function schedule(delay=420){
 clearTimeout(timer)
 const current=++revision
 showStatus('Memperbarui pratinjau…')
 timer=setTimeout(async()=>{
  try{
   const {preview}=await import('./playground')
   const html=await preview(area.value,chosen,query)
   if(current===revision)frame.srcdoc=html
  }catch(e){if(current===revision)showStatus('Periksa kode · '+e.message)}
 },delay)
}
function mode(on){
 full.classList.toggle('editing',on)
 edit.setAttribute('aria-pressed',String(on))
 edit.textContent=on?'Kembali ke contoh':'Edit kode'
 for(const el of [area,frame,$('#reset'),full.querySelector('.hint')])el.hidden=!on
 for(const el of full.querySelectorAll('.example,iframe:not(#local-preview),.result a'))el.hidden=on
 $('#draft').textContent=on?(saved?'Lokal di browser ini':'Hanya sesi ini'):area.value===original?'Contoh asli':'Draf tersedia'
 if(on){
  schedule(0)
  area.focus({preventScroll:true})
  full.scrollIntoView({block:'start'})
 }else{
  clearTimeout(timer)
  revision++
  frame.removeAttribute('srcdoc')
  showStatus('')
 }
}
edit.onclick=()=>mode(area.hidden)
area.oninput=()=>{
 try{localStorage.setItem(key,area.value);saved=true}catch{saved=false}
 $('#draft').textContent=saved?'Draf tersimpan lokal':'Hanya sesi ini'
 schedule()
}
area.onkeydown=e=>{
 if(e.key==='Tab'&&!e.shiftKey&&!e.altKey){
   e.preventDefault()
   area.setRangeText('  ',area.selectionStart,area.selectionEnd,'end')
   area.oninput()
 }
 if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)){e.preventDefault();schedule(0)}
}
$('#reset').onclick=()=>{
 if(area.value!==original&&!confirm('Hapus draf materi ini di browser ini dan pulihkan contoh asli?'))return
 try{localStorage.removeItem(key)}catch{}
 chosen='buku';query='';area.value=original
 $('#draft').textContent='Contoh asli'
 schedule(0)
}
addEventListener('message',e=>{
 if(frame.hidden||e.source!==frame.contentWindow||e.origin!=='null')return
 const {type,value}=e.data||{}
 if(type==='done')showStatus('')
 if(type==='error')showStatus('Periksa kode · '+String(value).slice(0,300))
 if(typeof value!=='string'||value.length>1024)return
 if(type==='route'){chosen=value;schedule(0)}
 if(type==='query'){query=value;schedule(0)}
})
if(area.value!==original){mode(false);edit.textContent='Buka draf'}
