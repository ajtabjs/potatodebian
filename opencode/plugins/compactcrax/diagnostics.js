import {spawn} from "node:child_process"
import {fileURLToPath,pathToFileURL} from "node:url"
import {extname,relative,resolve,isAbsolute} from "node:path"
import {stat,realpath,readFile} from "node:fs/promises"
import {createMessageConnection,StreamMessageReader,StreamMessageWriter} from "./node_modules/vscode-jsonrpc/node.js"

const languages={".ts":"typescript",".tsx":"typescriptreact",".js":"javascript",".jsx":"javascriptreact",".mjs":"javascript",".cjs":"javascript",".mts":"typescript",".cts":"typescript",".py":"python",".pyi":"python"}
const local=p=>fileURLToPath(new URL("./node_modules/"+p,import.meta.url))
const inside=(root,file)=>{const p=relative(root,file);return p && !isAbsolute(p)&&!p.startsWith("..")&&!/(^|[\\/])(node_modules|\.git|\.venv|dist|build)([\\/]|$)/i.test(p)}
export async function source(root,path){
  if(typeof path!=="string"||!root||!languages[extname(path)]||path.startsWith("\\\\"))return
  const file=resolve(root,path)
  if(!inside(root,file))return
  const actual=await realpath(file)
  if(!inside(await realpath(root),actual))return
  const info=await stat(actual)
  if(!info.isFile()||info.size>524288)return
  return {file:actual,text:await readFile(actual,"utf8"),lang:languages[extname(file)]}
}
function server(root,python,close){
  const env={}
  for(const key of ["PATH","SystemRoot","HOME","USERPROFILE","TEMP","TMP","LOCALAPPDATA","APPDATA","WINDIR","PATHEXT","ComSpec"])if(process.env[key])env[key]=process.env[key]
  const child=spawn(process.platform==="win32"?resolve(process.env.ProgramFiles,"nodejs/node.exe"):"node",[local(python?"pyright/langserver.index.js":"typescript-language-server/lib/cli.mjs"),"--stdio"],{cwd:root,env,windowsHide:true,stdio:["pipe","pipe","ignore"]})
  const conn=createMessageConnection(new StreamMessageReader(child.stdout),new StreamMessageWriter(child.stdin))
  let dead=false,idle,waiting,version=0
  function stop(){
    if(dead)return
    dead=true
    clearTimeout(idle)
    waiting?.finish([])
    conn.dispose()
    child.kill()
    close()
  }
  child.on("error",stop)
  child.on("exit",stop)
  child.stdin.on("error",stop)
  conn.onRequest("workspace/configuration",({items})=>items.map(i=>i.section==="python.analysis"?{diagnosticMode:"openFilesOnly",typeCheckingMode:"basic"}:{}))
  conn.onRequest("client/registerCapability",()=>null)
  conn.onRequest("window/workDoneProgress/create",()=>null)
  conn.onNotification("textDocument/publishDiagnostics",({uri,diagnostics,version})=>{
    if(!waiting||fileURLToPath(waiting.uri).toLowerCase()!==fileURLToPath(uri).toLowerCase()||version!=null&&version!==waiting.version)return
    waiting.update(diagnostics)
  })
  conn.listen()
  const rootUri=pathToFileURL(root).href
  const ready=conn.sendRequest("initialize",{processId:process.pid,rootUri,workspaceFolders:[{uri:rootUri,name:"project"}],
    capabilities:{workspace:{configuration:true},textDocument:{publishDiagnostics:{versionSupport:true}}},
    initializationOptions:python?{}:{disableAutomaticTypingAcquisition:true,tsserver:{path:local("typescript/lib/tsserver.js")}}})
    .then(()=>{return conn.sendNotification("initialized",{})})
  ready.catch(stop)
  async function check({file,text,lang}){
    if(dead)return []
    clearTimeout(idle)
    const uri=pathToFileURL(file).href
    let timeout
    try{
      return await Promise.race([new Promise(done=>{timeout=setTimeout(()=>{done([]);stop()},5500)}),ready.then(()=>new Promise((done,fail)=>{
        let settle
        waiting={uri,version:++version,finish(items){clearTimeout(settle);done(items)},update(items){
          clearTimeout(settle)
          settle=setTimeout(()=>done(items),items.length?110:380)
        }}
        conn.sendNotification("textDocument/didOpen",{textDocument:{uri,languageId:lang,version,text}}).catch(fail)
      }))])
    }finally{
      clearTimeout(timeout)
      waiting?.finish([])
      waiting=null
      if(!dead){
        conn.sendNotification("textDocument/didClose",{textDocument:{uri}}).catch(stop)
        idle=setTimeout(stop,90000)
        idle.unref?.()
      }
    }
  }
  let queue=Promise.resolve()
  return {stop,run(doc){queue=queue.then(()=>check(doc)).catch(()=>[]);return queue}}
}
export function diagnostics(root){
  const pool=new Map()
  return {
    stop(){for(const s of pool.values())s.stop()},
    async run(doc){
      const py=doc.lang==="python"
      if(!pool.has(py))pool.set(py,server(root,py,()=>pool.delete(py)))
      const items=await pool.get(py).run(doc)
      return items.filter(d=>d.severity===1||d.severity===2).sort((a,b)=>a.severity-b.severity).slice(0,6).map(d=>{
        const p=d.range.start
        return (d.severity===1?"error":"warning")+" "+(p.line+1)+":"+(p.character+1)+" "+(d.code??"")+" "+d.message.replace(/\s+/g," ").slice(0,280)
      })
    }
  }
}


