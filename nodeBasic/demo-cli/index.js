// what will this program do?

// Reads two values from the command line: --name and --city

// write the data to a data/ folder

//  node .index.js  --name Mohan --city saravanan
import {readFile,readdir,mkdir,writeFile} from "node:fs/promises"
function parseArgs(argv){
    let args = {};
    for(let i =0 ;i<args;i++){
        const a =  args[i];
        if(a === "--name"){
            args.name =args[++i]
        }else{
            args.city =args[++i]
        }
    }
}


/*
the main function will handle reading/writing files
*/



async function main(){
    const {name,city} = parseArgs(process.argv)
    try{

        // validation 
        if(name !== "string" || name.trim() === ""){
            throw new Error ("Name is Invalid ")
        }
        
        if(name !== "string" || name.trim() === ""){
            throw new Error ("Name is Invalid ")
        }
    }catch(err){
        console.error("command usage ")
    }
    const dataDir = join(process.cwd(),"data");
    // recursive
    await mkdir(dataDir,{recursive:true})

    const jsonFile  = join(dataDir,"Students.json")
    let list = [];

    try{
        const txt =await readFile(jsonFile,"utf-8");
        const parsed = JSON.parse(txt);
        if(Array.isArray(parsed)){
            list = null;// need to change
        }else{
            throw new Error("students.json must contain an Array");
        }
    }catch(err){
        console.error("Error Reading file")
    }

    const student = {name,city,createdAt:new Date()}
    list.push(student);

    const json = JSON.stringify(list,null,2);
    await writeFile(jsonFile,json,"utf-8");

    console.log(`Added ${name} in city ${city}`);

}
