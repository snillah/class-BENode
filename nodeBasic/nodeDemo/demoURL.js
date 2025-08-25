import {URL} from 'node:url';

// https://nodejs.org/api/url.html

const url = new URL("");
console.log(url.hostname);
console.log(url.searchParams);
console.log(url.searchParams.get("gid"));
console.log(url.protocol);
