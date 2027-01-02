import {rpc} from "./rpc.js"
export default {
  id:rpc.id,
  setup(ctx){
    return ctx.ui.slot({append:"app",render:()=>{
      ctx.keymap.layer(()=>({mode:"global",commands:[{
        id:"compaction.shake",title:"Shake context Â· toggle deeper trimming",palette:true,slash:{name:"shake"},
        async run(){
          const route=ctx.ui.router.current()
          const toast=ctx.ui.toast
          if(route.type!=="session")return toast.show({message:"Open a session first.",variant:"info"})
          try{
            const options=ctx.location?{location:{directory:ctx.location.directory}}:undefined
            const result=await ctx.client.rpc(rpc).shake({sessionID:route.sessionID},options)
            toast.show({message:result.message,variant:"success",duration:6000})
          }catch{toast.show({message:"Could not change shake mode. Check the OpenCode service.",variant:"error"})}
        }
      }]}))
      return null
    }})
  }
}
