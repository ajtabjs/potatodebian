const schema=key=>({type:"object",properties:{[key]:{type:"string"}},required:[key],additionalProperties:false})
export const rpc={id:"opencode-compaction",methods:{shake:{input:schema("sessionID"),output:schema("message")}},events:{}}
