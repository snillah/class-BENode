import {createHash,randomBytes} from "node:crypto";

// https://nodejs.org/api/crypto.html

// https://miro.medium.com/v2/1*PkHLh296lpvyEyJ2KPxdSw.png

const nonce = randomBytes(8).toString("utf-8");
// const nonce = randomBytes(8).toString("hex");
const hash = createHash("sha256").digest("hex")
console.log(nonce);
console.log(hash);