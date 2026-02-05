import readline from 'node:readline/promises';
import {stdin, stdout} from 'node:process';

const rl = readline.createInterface({input: stdin, output: stdout});

const modell = await rl.question("Add meg a kocsi modelt: ")
const brandd = await rl.question("Add meg a márkát: ")
const yearr = Number(await rl.question("Add meg a kocsi évét: "))

fetch('https://surveys-5jvt.onrender.com/api/cars/', {
  method: 'get',
  body: JSON.stringify({
    id: 10,
    model: modell,
    brand: brandd,
    year: yearr,
  }),
  headers: {
    'Content-type': 'application/json; charset=UTF-8',
  },
})
  .then((response) => response.json())
  .then((json) => console.log(json));


