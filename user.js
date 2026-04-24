import { auth, db } from "./firebase.js";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { doc,getDoc,setDoc,updateDoc,increment,collection,getDocs,addDoc,onSnapshot } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

let user;

window.register = async ()=>{
const res = await createUserWithEmailAndPassword(auth,email.value,password.value);
await setDoc(doc(db,"users",res.user.uid),{balance:0});
}

window.login = async ()=>{
await signInWithEmailAndPassword(auth,email.value,password.value);
}

onAuthStateChanged(auth, async(u)=>{
if(u){
user=u;
dashboard.style.display="block";
load();
}
});

async function load(){
const snap = await getDoc(doc(db,"users",user.uid));
balance.innerText = snap.data().balance;

const prods = await getDocs(collection(db,"products"));
products.innerHTML="";
prods.forEach(p=>{
const d=p.data();
products.innerHTML += `<div class='card'>${d.name} 💰${d.price}<br><button onclick="buy('${p.id}',${d.price})">BUY</button></div>`;
});
}

window.useKey = async ()=>{
const ref = doc(db,"keys",key.value);
const snap = await getDoc(ref);
if(!snap.exists()) return alert("Invalid");
if(snap.data().used) return alert("Used");

await updateDoc(doc(db,"users",user.uid),{balance:increment(snap.data().value)});
await updateDoc(ref,{used:true});
alert("Success");
}

window.buy = async(id,price)=>{
const uRef = doc(db,"users",user.uid);
const pRef = doc(db,"products",id);

const u = await getDoc(uRef);
const p = await getDoc(pRef);

if(u.data().balance < price) return alert("No balance");
if(p.data().stock <= 0) return alert("Out");

await updateDoc(uRef,{balance:increment(-price)});
await updateDoc(pRef,{stock:increment(-1)});

await addDoc(collection(db,"history"),{
product:p.data().name,
date:new Date()
});

alert(`ACCOUNT:\n${p.data().user}\n${p.data().pass}`);
}