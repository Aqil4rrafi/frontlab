import a from './lessons.txt?raw'
import b from './routes.txt?raw'
export const groups=[], lessons=[]
for(const chapter of (a+b).trim().split(/^#(?=[A-Z])/m).filter(Boolean)){
 const [label,...pages]=chapter.trim().split(/^@(?=[A-Z]|getStaticPaths)/m)
 const [name,icon]=label.trim().split('|')
 const group={name,icon,items:[]}
 groups.push(group)
 for(const page of pages){
  const [header,...parts]=page.trim().split(/^:(?=[A-Z]|class dan)/m)
  const [title,desc,task]=header.trim().split('|')
  const slug=title.toLowerCase().replace(/[^a-z0-9]+/g,'-')
  const sections=parts.map(part=>{
    const [one,two]=part.trim().split('\n~\n')
    const [head,body,wrong,...bad]=one.split('\n')
    const [h,file]=head.split('|')
    const [why,...good]=two.split('\n')
    return {h,file,body,examples:[{why,code:good.join('\n')},{why:wrong,code:bad.join('\n')}]}
  })
  const lesson={title,desc,task,sections,slug,group:name,index:lessons.length,url:import.meta.env.BASE_URL+(lessons.length?slug+'/':'')}
  group.items.push(lesson)
  lessons.push(lesson)
 }
}

