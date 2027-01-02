// Read-only bridge for the public merchandise catalog on the isolated preview.
export async function onRequest(context) {
  const {request}=context;
  const headers={"Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store","X-Content-Type-Options":"nosniff"};
  const respond=(body,status)=>new Response(JSON.stringify(body),{status,headers});
  const url=new URL(request.url);
  if(url.hostname!=="direct-sales-cart-preview.all4himrecords-website.pages.dev")return respond({error:"Not found"},404);
  if(request.method!=="GET")return respond({error:"Method not allowed"},405);
  try {
    const upstream=await fetch("https://music.all4himrecords.com/api/merchandise",{method:"GET",headers:{Accept:"application/json"},redirect:"error",signal:AbortSignal.timeout(8000)});
    if(!upstream.ok)return respond({error:"Catalog unavailable"},502);
    const data=await upstream.json();
    if(!Array.isArray(data.products))return respond({error:"Invalid catalog"},502);
    const products=data.products.slice(0,200).filter(p=>p&&typeof p.id==="string"&&/^[a-f0-9-]{36}$/.test(p.id)&&typeof p.name==="string"&&Number.isSafeInteger(p.price_cents)&&p.price_cents>0&&p.price_cents<=10000000).map(p=>({id:p.id,name:p.name,category:typeof p.category==="string"?p.category:"",description:typeof p.description==="string"?p.description:"",price_cents:p.price_cents,sizes:typeof p.sizes==="string"?p.sizes:"",colors:typeof p.colors==="string"?p.colors:"",front:p.front===true,back:p.back===true}));
    return respond({products},200);
  } catch {return respond({error:"Catalog unavailable"},502);}
}
