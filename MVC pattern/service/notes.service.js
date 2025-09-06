import store from "../models/note.store.js"

export function listWithQuery(q,limit,offset){
    const all =  store.listAll();
    return all;
}