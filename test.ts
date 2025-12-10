import { setTimeout as delay } from 'node:timers/promises';
import {readFile} from 'node:fs/promises';


const readTestFile = delay(1000).then(() => readFile('hello.json').then((result: Buffer) => JSON.stringify(result)));

async function fWC(delayTime: number, readTestFile: Promise<string>) {
    const timeOutTask = delay(delayTime).then(() => 'Timeout done!');
    await Promise.race([timeOutTask, readTestFile]).then(result => {
        console.log(result); 
      });
}

fWC(2000, readTestFile);

