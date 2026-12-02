import {emptyState,validateScore,scoreKey} from './data.js';
import {firebaseConfig,EVENT_ID} from './config.js';
const KEY='sesi-virtudes-demo-v1';
export const isDemo=!firebaseConfig;
export let state=emptyState(),identity=null;
let notify=()=>{},connection=()=>{},cloud=null;
function localRead(){try{return JSON.parse(localStorage.getItem(KEY))||emptyState();}catch{return emptyState();}}
function localSave(){localStorage.setItem(KEY,JSON.stringify(state));notify();}
export async function init(onChange,onConnection){notify=onChange;connection=onConnection;
 if(isDemo){state=localRead();connection('DEMONSTRAÇÃO LOCAL • Dados apenas neste navegador. Os tablets ainda não estão conectados.',true);window.addEventListener('storage',e=>{if(e.key===KEY){state=localRead();notify();}});notify();return;}
 notify();
 const status={event:'Carregando evento…',scores:'Carregando notas…',extras:'Carregando arrecadações…',auth:null};
 const report=()=>{const message=navigator.onLine===false?'SEM INTERNET • Aguarde a conexão voltar e confira a confirmação de cada nota.':Object.values(status).find(Boolean);connection(message||'AO VIVO • Notas e placar sincronizados com o servidor',Boolean(message));};
 window.addEventListener('offline',report);window.addEventListener('online',report);
 const snapshotStatus=(key,s)=>{status[key]=s.metadata.fromCache?'Conectando ao servidor • mostrando dados em cache.':s.metadata.hasPendingWrites?'Enviando alterações • aguarde a confirmação do servidor.':null;};
 try{
 const [app,auth,db]=await Promise.all([import('https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js'),import('https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js'),import('https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js')]);
 const appInstance=app.initializeApp(firebaseConfig),firestore=db.getFirestore(appInstance),authentication=auth.getAuth(appInstance);
 cloud={db,auth,firestore,authentication};
 auth.onAuthStateChanged(authentication,async user=>{
   identity=null;status.auth=null;
   if(user){try{const snap=await db.getDoc(db.doc(firestore,'access',user.uid));
     if(authentication.currentUser?.uid!==user.uid)return;
     const d=snap.exists()?snap.data():null;
     if(d&&(d.role==='admin'||(d.role==='judge'&&['arbitro1','arbitro2','arbitro3'].includes(d.judge))))identity={...d,uid:user.uid};
     else status.auth='Conta sem perfil autorizado. Cadastre o UID '+user.uid+' na coleção access e entre novamente.';
   }catch(e){status.auth='Falha ao consultar permissão: '+e.code+'. Confira as regras Firestore.';}}
   report();notify();
 });
 const base=['events',EVENT_ID];
 db.onSnapshot(db.doc(firestore,...base),{includeMetadataChanges:true},s=>{
   snapshotStatus('event',s);
   if(s.exists()){const d=s.data();state.settings={...emptyState().settings,...d.settings};state.timer=d.timer||emptyState().timer;state.reveal=d.reveal||null;}
   else status.event='Primeiro acesso: a organização deve entrar e salvar as regras para iniciar a gincana.';
   report();notify();
 },e=>{status.event='Sem acesso ao evento: '+e.code+'. Ative o Firestore e publique firestore.rules.';report();notify();});
 for(const [collection,prop] of [['scores','scores'],['extras','extras']])db.onSnapshot(db.collection(firestore,...base,collection),{includeMetadataChanges:true},s=>{
   state[prop]=Object.fromEntries(s.docs.map(x=>[x.id,x.data()]));snapshotStatus(prop,s);report();notify();
 },e=>{status[prop]='Erro ao sincronizar '+prop+': '+e.code+'. Confira as regras Firestore.';report();});
 }catch(e){connection('Não foi possível conectar ao Firebase. Verifique a internet e recarregue a página. '+e.message,true);notify();}
}
export async function login(email,password){if(isDemo)throw Error('Escolha um perfil de demonstração.');if(!cloud)throw Error('Firebase ainda não está conectado. Aguarde ou recarregue a página.');await cloud.auth.signInWithEmailAndPassword(cloud.authentication,email,password);}
export function demoLogin(role,judge){if(!isDemo)return;identity={uid:'demo-'+(judge||role),role,judge,name:role==='admin'?'Organização (demo)':judge.replace('arbitro','Árbitro ')};notify();}
export async function logout(){identity=null;if(cloud)await cloud.auth.signOut(cloud.authentication);notify();}
function requireAdmin(){if(identity?.role!=='admin')throw Error('Acesso exclusivo da organização.');}
export async function saveScore(team,activity,value){if(identity?.role!=='judge')throw Error('Entre como árbitro para avaliar.');if(state.settings.closed)throw Error('A apuração está encerrada.');const judge=identity.judge;validateScore(team,activity,judge,value);const id=scoreKey(team,activity,judge),entry={team,activity,judge,value,uid:identity.uid,updatedAt:Date.now()};
 if(isDemo){state.scores[id]=entry;state.audit.unshift({...entry});localSave();return;}
 const {db,firestore}=cloud;const ref=db.doc(firestore,'events',EVENT_ID,'scores',id),audit=db.doc(db.collection(firestore,'events',EVENT_ID,'audit'));
 const batch=db.writeBatch(firestore);batch.set(ref,{...entry,updatedAt:db.serverTimestamp()});batch.set(audit,{...entry,updatedAt:db.serverTimestamp()});await batch.commit();
}
export async function patchEvent(field,value){requireAdmin();if(isDemo){state[field]=value;localSave();return;}const {db,firestore}=cloud;await db.setDoc(db.doc(firestore,'events',EVENT_ID),{[field]:value},{merge:true});}
export async function saveExtra(team,value,note){requireAdmin();if(!Number.isFinite(value)||value<0||value>1000000)throw Error('Informe um valor entre 0 e 1.000.000.');if(state.settings.closed)throw Error('A apuração está encerrada.');const entry={team,value:Math.round(value*100)/100,note:String(note).slice(0,300),updatedAt:Date.now(),uid:identity.uid};if(isDemo){state.extras[team]=entry;localSave();return;}const {db,firestore}=cloud;const batch=db.writeBatch(firestore);batch.set(db.doc(firestore,'events',EVENT_ID,'extras',team),{...entry,updatedAt:db.serverTimestamp()});batch.set(db.doc(db.collection(firestore,'events',EVENT_ID,'audit')),{...entry,kind:'extra',updatedAt:db.serverTimestamp()});await batch.commit();}
export async function getAudit(){requireAdmin();if(isDemo)return state.audit.slice(0,100);const {db,firestore}=cloud;const s=await db.getDocs(db.query(db.collection(firestore,'events',EVENT_ID,'audit'),db.orderBy('updatedAt','desc'),db.limit(100)));return s.docs.map(d=>d.data());}
