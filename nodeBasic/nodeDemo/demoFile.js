import { write } from 'node:fs';
import {readFile,writeFile,mkdir,readdir} from 'node:fs/promises' //https://nodejs.org/api/fs.html
import { dirname, join } from 'node:path' 

//https://nodejs.org/api/process.html - process
const dataDir = join(process.cwd(), "data");
// await mkdir(dataDir);
// console.log(dataDir);

const file = join(dataDir,"notes.txt");
await writeFile(file,"Hello world\n");
await writeFile(file,"Hello world again",{flag:"a"});

const text = await readFile(file, "utf-8"); //https://en.wikipedia.org/wiki/UTF-8
console.log(text);

// const