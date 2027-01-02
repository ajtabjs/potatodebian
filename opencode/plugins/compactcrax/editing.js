import {source,diagnostics} from "./diagnostics.js"
import {createHash} from "node:crypto"
const digest=text=>createHash("sha256").update(text).digest("hex")
const lines=s=>s.split(/\r?\n/)
const indent=s=>s.match(/^[ \t]*/)[0]
export function repair(text,input){
  const {oldString:old,newString:next,replaceAll}=input
  if(replaceAll||typeof old!=="string"||typeof next!=="string"||!old.trim()||text.includes(old)||old===next||old.length>32000)return
  const wanted=lines(old), actual=lines(text)
  if(wanted.some(l=>!l.trim())||wanted.length>150||/[\x60]|"""|'''/.test(old+next))return
  const matches=[]
  let budget=500000
  for(let i=0;i<=actual.length-wanted.length;i++){
    if(actual[i].trim()!==wanted[0].trim())continue
    if((budget-=old.length)<0)return
    if(wanted.every((l,j)=>l.trim()===actual[i+j].trim()))matches.push(i)
    if(matches.length>1)return
  }
  if(matches.length!==1)return
  const real=actual.slice(matches[0],matches[0]+wanted.length)
  const base=indent(wanted[0]), target=indent(real[0])
  if(!wanted.every((l,j)=>l.startsWith(base)&&indent(real[j])===target+indent(l).slice(base.length)))return
  if(!lines(next).every(l=>!l.trim()||l.startsWith(base)))return
  const eol=text.includes("\r\n")?"\r\n":"\n"
  const oldString=real.join(eol)
  const newString=lines(next).map(l=>l.trim()?target+l.slice(base.length):l).join(eol)
  if(!text.includes(oldString)||text.indexOf(oldString)!==text.lastIndexOf(oldString)||oldString===newString)return
  return {oldString,newString}
}
export async function installEditing(ctx){
  const root=ctx.location.directory
  const lsp=diagnostics(root)
  const seen=new Map()
  const key=(e,doc)=>JSON.stringify([e.sessionID,e.agent,doc.file])
  await ctx.tool.hook("execute.before",async e=>{
    if(e.tool!=="edit"||!e.input?.path||!seen.size)return
    const doc=await source(root,e.input.path).catch(()=>null)
    if(!doc||seen.get(key(e,doc))!==digest(doc.text))return
    const update=repair(doc.text,e.input)
    if(update)e.input={...e.input,...update}
  })
  await ctx.tool.hook("execute.after",async e=>{
    if(!["read","write","edit"].includes(e.tool)||!e.input?.path||e.status!=="completed")return
    const doc=await source(root,e.input.path).catch(()=>null)
    if(!doc)return
    seen.set(key(e,doc),digest(doc.text))
    if(seen.size>256)seen.delete(seen.keys().next().value)
    if(e.tool==="read")return
    const issues=await lsp.run(doc).catch(()=>[])
    if(!issues.length)return
    const text="\nLocal language server diagnostics for the saved file (line:column):\n"+issues.join("\n")
    const content=e.result.content
    e.result={...e.result,content:Array.isArray(content)?[...content,{type:"text",text}]:(content??"")+text}
  })
  return lsp
}
