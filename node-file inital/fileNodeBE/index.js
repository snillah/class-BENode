// os requirements
// const os = require('os');
// console.log("working good, this Os segrigation");

// console.log('os vesion',os.version());
// console.log('os total memory',os.totalmem());
// console.log('os free memory',os.freemem());
// console.log('os cpu',os.cpus());
// ===============================================
// process.argv
// console.log("argument", process.argv);
// ===============================================
const fs = require('fs')
// // read file
// fs.readFile("textfil.txt","utf-8",(err,data)=>{
//     if(err){
//         console.log("Error Occured",err);
//         return;
//     }
//     console.log("readfile",data);
// })

// // write file
//  const data = "Hi, I am writting a file"

//  fs.writeFile('./textfil.txt',data,(err) => {
//     if(err){
//         console.log("Error occured while writing",err);
//         return;
//     }
//     console.log("file written successfully");
//  })

//  //Update file
//  const appendData = '\n Adding New Line into the file- its appendFile'

//  fs.appendFile('./textfil.txt',appendData,(err) => {
//     if(err){
//         console.log("Error Occured while updating",err);
//         return;
//     }
//     console.log("file Updated successfully");
//  })

// //  delete file
//  fs.unlink('./file.txt',(err) => {
//     if(err){
//         console.log("error on delete",err);
//     }
//     console.log("Success fully deleted");
    
//  })

// const fs = require('fs')
console.log("argument",process.argv);
const [,,file] = process.argv;
const configValue = getConfig (file);
console.log("reaad file",configValue);

function getConfig (fileName){
    if(!fileName){
        console.log("No file name provided");
        return
    }
    fs.readFile(`${fileName}`,'utf-8',(err,data) => {
        if(err){
            console.log("error on read file ",err);
            return;
        }
        console.log(data.toString());
        
    })
}