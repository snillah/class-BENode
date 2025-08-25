import {EventEmitter} from "node:events";

// https://nodejs.org/download/release/v22.12.0/docs/api/events.html

const bus =  new EventEmitter();
bus.on("processed",(fileName)=>{
    console.log(`processing : ${fileName}`)
});

bus.emit("processed","notes.txt");