import {test} from 'node:test';
import assert from 'node:assert/strict';
const memory=new Map();
globalThis.localStorage={getItem:k=>memory.get(k)||null,setItem:(k,v)=>memory.set(k,v)};
globalThis.window={addEventListener:()=>{}};
// Exercita o modo local sem substituir a configuração de produção.
const {readFile}=await import('node:fs/promises');
let source=await readFile(new URL('../store.js',import.meta.url),'utf8');
source=source.replace("from './data.js'",'from '+JSON.stringify(new URL('../data.js',import.meta.url).href));
source=source.replace("import {firebaseConfig,EVENT_ID} from './config.js';","const firebaseConfig=null,EVENT_ID='test';");
const store=await import('data:text/javascript;base64,'+Buffer.from(source).toString('base64'));
test('fluxo demo mantém notas independentes, corrige sem duplicar e bloqueia ao encerrar',async()=>{
 await store.init(()=>{},()=>{});
 store.demoLogin('judge','arbitro1');await store.saveScore('gentileza','p01',7);
 store.demoLogin('judge','arbitro2');await store.saveScore('gentileza','p01',9);
 assert.equal(Object.keys(store.state.scores).length,2);
 store.demoLogin('judge','arbitro1');await store.saveScore('gentileza','p01',10);
 assert.equal(store.state.scores.gentileza_p01_arbitro2.value,9);
 assert.equal(store.state.scores.gentileza_p01_arbitro1.value,10);
 await assert.rejects(()=>store.patchEvent('settings',{}));
 store.demoLogin('admin');await store.patchEvent('settings',{...store.state.settings,closed:true});
 store.demoLogin('judge','arbitro3');await assert.rejects(()=>store.saveScore('gentileza','p01',8));
 assert.equal(Object.keys(store.state.scores).length,2);
 store.demoLogin('admin');assert.equal((await store.getAudit()).length,3);
 assert.equal(JSON.parse(memory.values().next().value).scores.gentileza_p01_arbitro1.value,10);
});
