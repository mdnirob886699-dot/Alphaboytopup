import {initializeApp} from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js';
import {getAuth,GoogleAuthProvider,signInWithPopup,signOut,onAuthStateChanged} from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js';
import {getFirestore,doc,setDoc,updateDoc,collection,query,where,onSnapshot,serverTimestamp} from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js';

const fb=initializeApp({apiKey:"AIzaSyAFhJdH3TjEtZS3OuLkzwr35IdIsvtXvQ8",authDomain:"alfha-boy-topup.firebaseapp.com",projectId:"alfha-boy-topup",storageBucket:"alfha-boy-topup.firebasestorage.app",messagingSenderId:"982316506360",appId:"1:982316506360:web:3e23ab56be23e98ed2ef0d"});
const auth=getAuth(fb),db=getFirestore(fb),ADMIN='mdnirob886699@gmail.com';
const clean=o=>Object.fromEntries(Object.entries(o).map(([k,v])=>[k,k=='t'?v:k=='price'?Number(v)||0:String(v).replace(/[<>"'&`]/g,'')]));
const photo=(u,n)=>u.photoURL?`<img src="${E(u.photoURL)}" referrerpolicy="no-referrer" alt="প্রোফাইল" style="width:${n}px;height:${n}px;border-radius:50%;display:block;margin:auto">`:'👤';
const header=()=>{const a=document.querySelector('header a[href="#login"]');a.innerHTML=user?photo(user,40):'Login';a.style.background=user?'none':'';a.style.padding=user?'0':''};
let user=null,admin=false,stop=null,last=null;
const KEYS=['set','packs','cats','col','prizes','art'];
const conf=()=>JSON.stringify(Object.fromEntries(KEYS.map(k=>[k,S[k]])));
const refresh=()=>{if(document.activeElement?.tagName!='INPUT')redraw()};
S.orders=[];S.adds=[];S.bal=0;S.wins=[];

// ওয়ালেট আর স্পিন সার্ভার ছাড়া নিরাপদ না, তাই বন্ধ
document.head.insertAdjacentHTML('beforeend','<style>a[href="#spin"],nav .plus,#bal,[data-pay=Wallet]{display:none!important}</style>');

const panel0=panel;
V.admin=()=>admin?panel0():'<h2>শুধু মালিকের জন্য</h2><p>অ্যাডমিন Gmail দিয়ে Login করো।</p>';
V.login=()=>user?`<div class="box" style="text-align:center">${photo(user,80)}<b>${E(user.displayName||'')}</b><br>${E(user.email)}</div>${admin?'<a class="btn wide tg" href="#admin">অ্যাডমিন প্যানেল</a>':''}<button class="btn wide" data-do="logout">লগআউট</button>`:'<h2>লগইন</h2><button class="btn wide" data-do="glogin">Google (Gmail) দিয়ে লগইন</button><p id="gm"></p>';

// সাইটের দাম, নম্বর, ছবি: সবাই পড়বে, শুধু অ্যাডমিন লিখবে
onSnapshot(doc(db,'site','config'),s=>{if(s.exists()){Object.assign(S,JSON.parse(s.data().json));last=conf();paint();refresh()}else last=''},()=>{});
setInterval(()=>{if(!admin||last===null)return;const now=conf();if(now!==last){last=now;setDoc(doc(db,'site','config'),{json:now}).catch(()=>{last='';alert('সেভ হয়নি। ছবি ছোট দাও বা Rules দেখো।')})}},2000);

onAuthStateChanged(auth,u=>{user=u;admin=!!u&&u.email==ADMIN&&u.emailVerified;stop?.();S.orders=[];
 if(u){const c=collection(db,'orders');stop=onSnapshot(admin?c:query(c,where('user','==',u.uid)),s=>{S.orders=s.docs.map(d=>clean(d.data())).sort((a,b)=>(b.t?.seconds??9e9)-(a.t?.seconds??9e9));refresh()},()=>alert('অর্ডার লোড হয়নি। Firestore Rules Publish করা আছে কি না দেখো।'))}
 header();
 redraw()});

document.addEventListener('click',async e=>{const b=e.target.closest('[data-do]');if(!b)return;const a=b.dataset.do;
 if(!['glogin','logout','order'].includes(a))return;e.stopPropagation();
 if(a=='logout')return signOut(auth);
 if(a=='glogin')document.getElementById('gm').textContent='Google খুলছে…';
 if(a=='glogin')return signInWithPopup(auth,new GoogleAuthProvider()).catch(x=>{document.getElementById('gm').textContent='লগইন হয়নি। কারণ: '+x.code});
 if(!user){location.hash='login';return}
 const uid=$('uid').value.trim(),trx=$('trx').value.trim().toUpperCase(),p=S.packs[sel],out=b.nextElementSibling;
 if(!p||!/^\d{6,15}$/.test(uid)||!/^[A-Z0-9]{6,20}$/.test(trx)){out.textContent='প্যাকেজ, সঠিক UID আর Transaction ID দাও।';return}
 b.disabled=true;
 try{await setDoc(doc(db,'orders',trx),{id:'ABT-'+Date.now().toString(36).toUpperCase(),uid,trx,pay:$('pay').value,email:user.email,name:p.c+' · '+p.n,price:p.p,st:'Pending',user:user.uid,t:serverTimestamp()});location.hash='orders'}
 catch{b.disabled=false;out.textContent='অর্ডার হয়নি। এই Transaction ID আগে ব্যবহার হয়ে থাকতে পারে।'}
},true);

document.addEventListener('change',e=>{const i=e.target.dataset.st;if(i===undefined||!admin)return;e.stopPropagation();
 updateDoc(doc(db,'orders',S.orders[i].trx),{st:e.target.value}).catch(()=>alert('স্ট্যাটাস বদলায়নি'))},true);
redraw();
