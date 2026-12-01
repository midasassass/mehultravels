import { mkdir, access, writeFile } from 'node:fs/promises';
const photos = {hero:'1464822759023-fed622ff2c3b',rajasthan:'1599661046827-dacff0c0f09a',kerala:'1602216056096-3b40cc0c9944',taj:'1564507592333-c60657eea523',bali:'1537996194471-e657df975ab4',maldives:'1514282401047-d79a71a590e8',dubai:'1512453979798-5ea266f8880c',goa:'1512343879784-a960bf40e7f2',himalaya:'1626621341517-bbf3d9990a23',thailand:'1528181304800-259b08848526',singapore:'1525625293386-3f8f99389edd',varanasi:'1715163134002-c9399e6f74e0'};
await mkdir('public/images',{recursive:true});await mkdir('public/fonts',{recursive:true});
const entries = Object.entries(photos).map(([name,id])=>['public/images/'+name+'.jpg','https://images.unsplash.com/photo-'+id+'?auto=format&fit=crop&w='+(name==='hero'?2200:1100)+'&q=85']);
entries.push(['public/fonts/manrope.ttf','https://raw.githubusercontent.com/google/fonts/main/ofl/manrope/Manrope%5Bwght%5D.ttf'],['public/fonts/dm-serif-italic.ttf','https://raw.githubusercontent.com/google/fonts/main/ofl/dmserifdisplay/DMSerifDisplay-Italic.ttf'],['public/fonts/Manrope-LICENSE.txt','https://raw.githubusercontent.com/google/fonts/main/ofl/manrope/OFL.txt'],['public/fonts/DMSerifDisplay-LICENSE.txt','https://raw.githubusercontent.com/google/fonts/main/ofl/dmserifdisplay/OFL.txt']);
async function download([path,url]) {
 try { await access(path); return; } catch {}
 for(let attempt=0;attempt<3;attempt++){
  try { const res=await fetch(url,{signal:AbortSignal.timeout(60000)});if(!res.ok)throw new Error(path+': HTTP '+res.status);const bytes=new Uint8Array(await res.arrayBuffer());if(bytes.length<100)throw new Error('Empty asset: '+path);await writeFile(path,bytes);console.log('Prepared '+path);return; } catch(error){if(attempt===2)throw error;}
 }
}
for(let i=0;i<entries.length;i+=4)await Promise.all(entries.slice(i,i+4).map(download));
await writeFile('public/images/credits.json',JSON.stringify(Object.fromEntries(Object.entries(photos).map(([name,id])=>[name,'https://images.unsplash.com/photo-'+id])),null,2)+'\n');
