import {openDB} from 'idb';
const db=()=>openDB('folio-books',1,{upgrade(d){d.createObjectStore('books',{keyPath:'id'})}});
export const listBooks=async()=> (await db()).getAll('books');
export const saveBook=async(b)=>(await db()).put('books',b);
export const deleteBook=async(id)=>(await db()).delete('books',id);
export function load(key,fallback){try{return JSON.parse(localStorage.getItem('folio:'+key))??fallback}catch{return fallback}}
export function store(key,value){localStorage.setItem('folio:'+key,JSON.stringify(value))}
export async function hash(buffer){return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',buffer)),x=>x.toString(16).padStart(2,'0')).join('')}
