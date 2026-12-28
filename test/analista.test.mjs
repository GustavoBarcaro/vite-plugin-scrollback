// Forca a corrida: o arquivo muda logo depois que o analisador o le, antes de ele guardar o resultado.
import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';import path from 'node:path';import {Worker} from 'node:worker_threads';import {once} from 'node:events';import {pathToFileURL} from 'node:url';
const cod=(t,extra='')=>`export function Alvo() { return <div><h1>${t}</h1></div> }\n${extra}`;
test('edicao no meio da analise nao fica com resultado velho guardado',async()=>{const dir=fs.mkdtempSync(path.join(import.meta.dirname,'.tmp-'));let w;try{
 fs.mkdirSync(path.join(dir,'src'));const raiz=dir.split(path.sep).join('/'),f=raiz+'/src/Alvo.tsx',atual=cod('dois'),novo=cod('dois','export const NOVO = 1\n');fs.writeFileSync(f,atual);
 const pre=path.join(dir,'pre.mjs');fs.writeFileSync(pre,`import fs from 'node:fs';const le=fs.readFileSync;let ja=false;fs.readFileSync=(a,...r)=>{const c=le(a,...r);if(!ja&&a===${JSON.stringify(f)}){ja=true;fs.writeFileSync(a,${JSON.stringify(novo)})}return c}`);
 w=new Worker(new URL('../analista.mjs',import.meta.url),{workerData:{raiz,saves:[[f,[{c:cod('um'),h:'2026-01-01'},{c:atual,h:'2026-01-02'}]]]},execArgv:['--import',pathToFileURL(pre).href]});
 const lista=async req=>{w.postMessage({id:'src/Alvo.tsx#Alvo',req});for(;;){const[m]=await once(w,'message');if(m.req===req){assert.equal(m.erro,undefined);return m.lista}}};
 const a=await lista(1);assert.equal(fs.readFileSync(f,'utf8'),novo);assert.doesNotMatch(a[0].code,/NOVO/);
 const b=await lista(2);assert.match(b[0].code,/NOVO/);assert.equal(a[0].atual,atual);assert.equal(b[0].atual,novo)
 }finally{await w?.terminate();fs.rmSync(dir,{recursive:true,force:true,maxRetries:5})}});
