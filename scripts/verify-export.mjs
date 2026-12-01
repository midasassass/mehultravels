import { readFile, readdir, stat } from 'node:fs/promises';import path from 'node:path';
async function walk(dir){const result=[];for(const name of await readdir(dir)){const p=path.join(dir,name);if((await stat(p)).isDirectory())result.push(...await walk(p));else result.push(p);}return result;}
const files=await walk('out');const html=files.filter(f=>f.endsWith('.html'));let broken=[];
for(const file of html){const s=await readFile(file,'utf8');for(const match of s.matchAll(/(?:href|src)="([^"]+)"/g)){const url=match[1];if(!url.startsWith('/')||url.startsWith('//'))continue;const u=url.split(/[?#]/)[0];try{await stat(path.join('out',decodeURIComponent(u)));}catch{broken.push(file+': '+u);}}}
if(broken.length)throw new Error(broken.join('\n'));
for(const name of ['out/index.html','out/contact/index.html']){const s=await readFile(name,'utf8');for(const value of ['https://formspree.io/f/xzerlwjv','tel:+918383826737','mailto:mehultravelsindia@gmail.com'])if(!s.includes(value))throw new Error('Missing '+value+' in '+name);}
for(const slug of ['rajasthan','kerala','golden-triangle','himachal','goa','varanasi','bali','maldives','dubai','thailand','singapore'])await stat('out/tours/'+slug+'/index.html');
console.log('PASS: '+html.length+' HTML exports; local links, 11 itineraries, Formspree endpoint and contact details verified.');
