import { db } from "./firebase.js";
import { doc,setDoc,collection,addDoc } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

window.generateKey = async ()=>{
const key = Math.random().toString(36).substring(2,10);
await setDoc(doc(db,"keys",key),{value:parseInt(keyValue.value),used:false});
alert("KEY:"+key);
}

window.addStock = async ()=>{
await addDoc(collection(db,"products"),{
name:name.value,
price:parseInt(price.value),
stock:parseInt(stock.value),
user:user.value,
pass:pass.value
});
alert("Added");
}