// Preview only; production has no membership binding.
const reply = (status, message) => new Response(JSON.stringify({ok:status===201,message}), {status,headers:{"Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store","X-Content-Type-Options":"nosniff"}});
export async function onRequest({request,env}) {
  const url = new URL(request.url);
  if (!url.hostname.endsWith(".all4himrecords-website.pages.dev") || !env.MISHPACHA_DB) return reply(404,"Not available.");
  if (request.method !== "POST") return reply(405,"Method not allowed.");
  if (request.headers.get("Origin") !== url.origin) return reply(403,"Invalid origin.");
  if (!(request.headers.get("Content-Type") || "").startsWith("application/json")) return reply(415,"JSON required.");
  try {
    const reader=request.body?.getReader();
    if (!reader) return reply(400,"Missing request.");
    let size=0, chunks=[];
    while(true){const {done,value}=await reader.read();if(done)break;size+=value.byteLength;if(size>8192){await reader.cancel();return reply(413,"Request too large.");}chunks.push(value);}
    const bytes=new Uint8Array(size);let offset=0;for(const chunk of chunks){bytes.set(chunk,offset);offset+=chunk.byteLength;}
    let data;try{data=JSON.parse(new TextDecoder().decode(bytes));}catch{return reply(400,"Invalid JSON.");}
    if(!data||typeof data!=="object")return reply(400,"Invalid request.");
    const field=k=>typeof data[k]==="string"?data[k].trim():"";
    const name=field("display_name"),email=field("email").toLowerCase(),intro=field("introduction"),project=field("project_url");
    if(!name||name.length>60||!intro||intro.length>500||email.length>160||!/^[^\s@]+@example\.invalid$/.test(email)||project.length>250)return reply(400,"Use fictional details and an @example.invalid email; check field lengths.");
    if(project){try{const p=new URL(project);if(!["http:","https:"].includes(p.protocol)||p.username||p.password)return reply(400,"Invalid project link.");}catch{return reply(400,"Invalid project link.");}}
    const result=await env.MISHPACHA_DB.prepare("INSERT INTO membership_requests (id,display_name,email,introduction,project_url,status) SELECT ?,?,?,?,?, 'pending' WHERE NOT EXISTS (SELECT 1 FROM membership_requests WHERE lower(email)=?)").bind(crypto.randomUUID(),name,email,intro,project,email).run();
    if(result.meta.changes!==1)return reply(409,"A test request already exists for this email.");
    return reply(201,"Test request saved. Your administrator can review it.");
  }catch(error){console.error("Preview membership submission failed",error);return reply(503,"Unable to save the test request.");}
}
