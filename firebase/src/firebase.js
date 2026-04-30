import {db} from "./firebaseConfig";
import {collection, getDocs, addDoc, deleteDoc,doc,onSnapshot,query,where,updateDoc} from "firebase/firestore";
import { auth } from "./firebaseConfig";
import { createUserWithEmailAndPassword,signOut,signInWithEmailAndPassword,onAuthStateChanged } from "firebase/auth";



export async function getData(){
    //  initialize array
    let data = [];
    try{
        // test db
        if(!db)
            throw new Error("Data fetch error!!!");

        // getDocs
        let snapshot = await getDocs(collection(db,"recipes"));   //wait for data to be fetched before proceeding
        snapshot.forEach(doc => {
            data.push({
                id: doc.id,
                 ...doc.data()
            }
        )});
        return data;   
    }catch(error){
        console.log(error);
    }
}


export async function addData(recipe){
    try{
        if(!db)
            throw new Error("Data fetch error!!!");

        let ref = collection(db,"recipes");
        await addDoc(ref, recipe);
        
    }catch(error){
        console.log(error);
    }
}



export async function deleteData(id){
    try{
        if(!db)
            throw new Error("Data fetch error!!!");
            const ref = doc(db,"recipes", id);
        await deleteDoc(ref);
        throw new Error("Recipe deleted successfully!!!");
    }catch(error){
        console.log(error);
    }
}


export function onsnapshot(){
    if(!db)
        return console.log("Check the db");

    // reference
    let ref = collection(db,"recipes");

    // onSnapShot
    onSnapshot(ref,(snapshot)=>{
        let data=[];
        snapshot.docs.forEach((doc)=>{
            data.push({
                id: doc.id,
                ...doc.data()
            })
        } )
    console.log(data);
    })

}   

let q = query (collection(db,"recipes"), where("title","==","Jollof"));

const docRef = doc(db,"recipes","jSf69YbUFyrOqxcT7V93");

export function updateRecipe(){  
updateDoc(docRef, {
    title: "Wakye and beans"
})
}

export async function signUp(email,password){
    if (!auth) return console.log("Check the auth");

    try {
        await createUserWithEmailAndPassword(auth,email,password);
    } catch (error) {
        console.log(error);
    }   
}


export async function logOut(){
    if (!auth) return console.log("Check the auth");

    try {
        await signOut(auth);
    } catch (error) {
        console.log(error);
    }   
}


export async function signIn(email,password){
    if (!auth) return console.log("Check the auth");

    try {
        await signInWithEmailAndPassword(auth,email,password);
        
        throw new Error("User signed in Unsuccessful!!!");
    } catch (error) {
        console.log(error);
    }}


export function authState(){
    if (!auth) return console.log("Check the auth");

    onAuthStateChanged(auth,(user)=>{
        if(user){
            console.log("User is signed in",user);
        }else{
            console.log("User is signed out");
        }
    })}