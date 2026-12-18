import { initialize, transform } from '@astrojs/compiler'
import wasmURL from '@astrojs/compiler/astro.wasm?url'
import tailwind from '@tailwindcss/browser?raw'
import { transform as strip } from 'sucrase'

// Serialized into a sandboxed, opaque-origin document. Never execute lesson JS
// in the documentation window. No imports, parent DOM access or network APIs.
function boot(payload) {
  const send=(type,value='')=>parent.postMessage({type,value},'*')
  const fail=e=>send('error',String(e?.message||e))
  addEventListener('error',e=>fail(e.error||e.message))
  addEventListener('unhandledrejection',e=>fail(e.reason))
  try {
    const live=document.createElement('script')
    live.textContent=payload.tw
    document.head.append(live)
    const sheet=document.createElement('style')
    sheet.type='text/tailwindcss'
    sheet.textContent=payload.css
    document.head.append(sheet)
    const script=document.createElement('script')
    script.type='module'
    script.textContent=payload.js
    document.body.append(script)
  }catch(e){fail(e)}
}
const runtime = String.raw`
const raw = value => ({html:String(value)})
const escape = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
function text(value) {
  if (Array.isArray(value)) return value.map(text).join('')
  if (value == null || typeof value === 'boolean') return ''
  return value.html ?? escape(value)
}
function classes(value) {
  if (Array.isArray(value)) return value.map(classes).filter(Boolean).join(' ')
  if (value && typeof value==='object') return Object.keys(value).filter(k=>value[k]).join(' ')
  return value || ''
}
const $$render=(parts,...args)=>raw(parts.reduce((out,p,i)=>out+text(args[i-1])+p,''))
const $$addAttribute=(value,key)=>{
  if(key==='class:list'){key='class';value=classes(value)}
  if(value==null || value===false) return ''
  return raw(' '+key+(value===true?'':'="'+escape(value)+'"'))
}
const $$spreadAttributes=obj=>raw(Object.entries(obj).map(([k,v])=>text($$addAttribute(v,k))).join(''))
const $$createComponent=fn=>fn, $$createAstro=()=>({}), $$createMetadata=()=>({})
const $$renderHead=()=>'', $$maybeRenderHead=()=>'', $$renderScript=()=>'', $$unescapeHTML=raw
`
const finish = String.raw`
const paths = typeof getStaticPaths === 'function' ? await getStaticPaths() : []
const entry = paths.find(p=>p.params.slug===chosen) ?? paths[0]
const astroPage = {props:entry?.props||{},params:entry?.params||{},url:new URL('https://example.invalid/produk/'+(entry?.params.slug||'')+'/')}
const page = await lesson({createAstro:()=>astroPage},astroPage.props,{})
const doc = new DOMParser().parseFromString(text(page),'text/html')
document.body.className=doc.body.className
document.body.innerHTML=doc.body.innerHTML
if(paths.length) document.addEventListener('click',event=>{
  const a=event.target.closest('a')
  if(!a)return
  event.preventDefault()
  const slug=a.getAttribute('href').split('/').filter(Boolean).pop()
  parent.postMessage({type:'route',value:slug},'*')
})
document.addEventListener('submit',event=>{
  event.preventDefault()
  const value=new URLSearchParams(new FormData(event.target)).toString()
  parent.postMessage({type:'query',value},'*')
})
parent.postMessage({type:'done'},'*')
`
export async function preview(source, chosen, query) {
  await initialize({wasmURL})
  const result=await transform(source,{filename:'index.astro',sourcemap:false})
  const error=result.diagnostics.find(d=>d.severity===1)
  if(error) throw Error(error.text)
  const code=result.code.replace(/^import \{[\s\S]*?from "astro\/runtime\/server\/index.js";/,'')
    .replace(/^import "index\.astro\?astro&type=style.*$/gm,'')
    .replace(/export default (\$\$\w+);/,'const lesson = $1;')
  if(/^\s*import\s/m.test(code))throw Error('Editor hanya mendukung satu file. Hapus import eksternal atau gunakan proyek lokal.')
  const stripTS=s=>strip(s,{transforms:['typescript']}).code
  const scripts=result.scripts.map(s=>stripTS(s.code).replaceAll('location.search',JSON.stringify(query))).join('\n')
  const js=runtime+'\nconst chosen='+JSON.stringify(chosen)+';\n'+stripTS(code)+'\n'+finish+'\n{\n'+scripts+'\n}'
  const payload=JSON.stringify({js,tw:tailwind,css:result.css.join('\n')}).replaceAll('<','\\u003c')
  return '<!doctype html><meta http-equiv="Content-Security-Policy" content="default-src \'none\'; script-src \'unsafe-inline\'; style-src \'unsafe-inline\'; img-src data:; connect-src data:; base-uri \'none\'; form-action \'none\'"><body><script>('+boot.toString()+')('+payload+')</script>'
}
