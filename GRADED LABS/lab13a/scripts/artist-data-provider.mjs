// in an ES module, we have to use ES module syntax also
import { readFile } from 'fs/promises';

// these variables are local to the module
const filename = process.env.DATAFILE;
// ES modules don't have access to the __dirname global
const jsonPath = new URL('../data/' + filename, import.meta.url);
const encoding = 'utf8';

// this will be available to users of this module
let stocks;

// top-level await works in ES modules, so no async wrapper is needed
try {
    const jsonData = await readFile(jsonPath, encoding);
    stocks = JSON.parse(jsonData);
} catch {
    console.log('error reading json file');
}

// here we indicate which identifier will be public
export {
    stocks
};