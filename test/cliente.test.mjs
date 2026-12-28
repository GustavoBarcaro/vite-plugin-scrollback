// Gestos do cliente.js num DOM falso, com uma arvore minima no formato das fibras do React.
import test from 'node:test';import assert from 'node:assert/strict';import {JSDOM} from 'jsdom';
const espera=ms=>new Promise(r=>setTimeout(r,ms));let n=0;
async function tela(versoes){const {window}=new JSDOM('<body><div id="root"><p id="a">a</p><p id="b">b</p></div></body>');const d=window.document;
 const fibras={};const raiz={tag:3};let ant=null;for(const k of['a','b']){const el=d.getElementById(k),tipo=Object.assign(()=>{},{__rb:`src/${k}.tsx#${k.toUpperCase()}x`,__rbk:-1}),f={tag:0,type:tipo,return:raiz},h={tag:5,type:'p',stateNode:el,return:f,memoizedProps:{children:k}};f.child=h;el.__reactFiber$t=h;el.getBoundingClientRect=()=>({left:0,top:50,right:100,bottom:90});if(ant)ant.sibling=f;else raiz.child=f;ant=f;fibras[tipo.__rb]=tipo}
 d.getElementById('root').__reactContainer$t={stateNode:{current:raiz}};
 const T={d,chamadas:[],falha:{}};globalThis.window=window;globalThis.document=d;globalThis.addEventListener=window.addEventListener.bind(window);
 globalThis.fetch=async u=>{const x=new URL(u,'http://x'),p=x.pathname.split('/').pop(),id=x.searchParams.get('id'),k=x.searchParams.get('k');if(p==='foto')return{ok:true,json:async()=>({})};T.chamadas.push([p,id,k].filter(z=>z!=null).join(' '));const f=T.falha[p];if(f==='rede')throw new TypeError('Failed to fetch');if(f)return{ok:false,status:f,json:async()=>({erro:'motivo'})};if(p==='ir')fibras[id].__rbk=+k;return{ok:true,status:200,json:async()=>p==='lista'?versoes:{}}};
 await import('../cliente.js?'+ ++n);const et=d.body.lastElementChild;
 T.rola=async(k,x=10,dy=-1)=>{d.getElementById(k).dispatchEvent(new window.WheelEvent('wheel',{altKey:true,deltaY:dy,clientX:x,clientY:60,bubbles:true,cancelable:true}));await espera(250)};
 T.clica=async k=>{d.getElementById(k).dispatchEvent(new window.MouseEvent('click',{altKey:true,bubbles:true,cancelable:true}));await espera(100)};
 T.rotulo=()=>et.style.display==='none'?'':et.firstChild.textContent;return T}
const v=(h=new Date())=>({h:h.toISOString(),faltam:[],variantes:[],tirei:[]});

test('servidor fora do ar nao trava o gesto',async()=>{const T=await tela([v()]);T.falha.lista='rede';await T.rola('a').catch(()=>{});assert.match(T.rotulo(),/não consegui/);T.falha={};await T.rola('a');assert.match(T.rotulo(),/1 de 1/)});
test('erro na analise nao vira "sem versoes antigas"',async()=>{const T=await tela([v()]);T.falha.lista=500;await T.rola('a');assert.match(T.rotulo(),/não consegui.*motivo/)});
test('sem historico continua dizendo sem versoes',async()=>{const T=await tela([]);await T.rola('a');assert.match(T.rotulo(),/sem versões antigas/)});
test('mover o mouse e rolar troca de componente e devolve o anterior',async()=>{const T=await tela([v()]);await T.rola('a');await T.rola('b',200);assert.ok(T.chamadas.includes('ir src/a.tsx#Ax -1'));assert.match(T.rotulo(),/^Bx.*1 de 1/)});
test('mouse parado continua no mesmo, mesmo que a tela mude embaixo dele',async()=>{const T=await tela([v(),v()]);await T.rola('a');await T.rola('b');assert.match(T.rotulo(),/^Ax.*2 de 2/)});
test('etiqueta mostra o dia so quando nao e hoje',async()=>{const T=await tela([v(),v(new Date(Date.now()-864e5*2))]);await T.rola('a');assert.doesNotMatch(T.rotulo(),/\d\/\d/);await T.rola('a');assert.match(T.rotulo(),/\d\d\/\d\d/)});
test('gravacao recusada aparece na etiqueta',async()=>{const T=await tela([v()]);await T.rola('a');T.falha.gravar=409;await T.clica('a');assert.match(T.rotulo(),/não gravei.*mudou/)});
test('gravacao que falhou pode ser tentada de novo',async()=>{const T=await tela([v()]);await T.rola('a');T.falha.gravar=500;await T.clica('a');assert.match(T.rotulo(),/não gravei.*motivo/);T.falha={};await T.clica('a');assert.equal(T.chamadas.filter(c=>c.startsWith('gravar')).length,2);assert.equal(T.rotulo(),'')});
test('arquivo mudou: solta e a proxima rolagem busca lista nova',async()=>{const T=await tela([v()]);T.falha.ir=409;await T.rola('a');assert.match(T.rotulo(),/mudou/);T.falha={};await T.rola('a');assert.equal(T.chamadas.filter(c=>c.startsWith('lista')).length,2);assert.match(T.rotulo(),/1 de 1/)});
