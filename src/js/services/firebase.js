/* Firebase service: sign-in (Authentication) and saved records (Firestore). Loaded as an ES module. */
import {initializeApp} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import {getAuth,onAuthStateChanged,signInWithEmailAndPassword,createUserWithEmailAndPassword,sendEmailVerification,sendPasswordResetEmail,updateProfile,signOut} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import {initializeFirestore,doc,getDoc,setDoc,deleteDoc,collection,getDocs,writeBatch,serverTimestamp} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
const app=initializeApp(window.FIREBASE_CONFIG),auth=getAuth(app),db=initializeFirestore(app,{experimentalAutoDetectLongPolling:true}),norm=e=>String(e||"").trim().toLowerCase(),enc=new TextEncoder();
const FB={
  onUser:cb=>onAuthStateChanged(auth,cb),
  signIn:(e,p)=>signInWithEmailAndPassword(auth,norm(e),p),
  async signUp(e,p,name){const c=await createUserWithEmailAndPassword(auth,norm(e),p);if(name)await updateProfile(c.user,{displayName:name});await sendEmailVerification(c.user);return c.user},
  resend:()=>sendEmailVerification(auth.currentUser),
  async recheck(){await auth.currentUser.reload();await auth.currentUser.getIdToken(true);return auth.currentUser},
  reset:e=>sendPasswordResetEmail(auth,norm(e)),
  signOut:()=>signOut(auth),
  async getMember(e){const s=await getDoc(doc(db,"members",norm(e)));return s.exists()?s.data():null},
  async listMembers(){return (await getDocs(collection(db,"members"))).docs.map(d=>({email:d.id,...d.data()}))},
  setMember:(e,role)=>setDoc(doc(db,"members",norm(e)),{role,updated:serverTimestamp(),by:auth.currentUser.email}),
  delMember:e=>deleteDoc(doc(db,"members",norm(e))),
  async loadDataset(id){const m=await getDoc(doc(db,"datasets",id));if(!m.exists())return null;const n=m.data().chunks||0,parts=await Promise.all(Array.from({length:n},(_,i)=>getDoc(doc(db,"datasets",id,"chunks",String(i)))));let rows=[];parts.forEach(s=>{if(s.exists())rows=rows.concat(JSON.parse(s.data().json))});return rows},
  async saveDataset(id,rows){const chunks=[];let cur=[],size=0;for(const r of rows){const j=JSON.stringify(r),b=enc.encode(j).length;if(size+b>700000&&cur.length){chunks.push(cur);cur=[];size=0}cur.push(r);size+=b+1}chunks.push(cur);
    const old=await getDoc(doc(db,"datasets",id)),oldN=old.exists()?(old.data().chunks||0):0,batch=writeBatch(db);
    chunks.forEach((c,i)=>batch.set(doc(db,"datasets",id,"chunks",String(i)),{json:JSON.stringify(c)}));
    batch.set(doc(db,"datasets",id),{chunks:chunks.length,count:rows.length,updated:serverTimestamp(),by:auth.currentUser.email});
    for(let i=chunks.length;i<oldN;i++)batch.delete(doc(db,"datasets",id,"chunks",String(i)));await batch.commit()}
};
window.__fbok=true;window.__fbres(FB);
