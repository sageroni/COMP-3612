import { readFile } from 'fs/promises';

const filename = process.env.DATAFILE || 'artists.json';
const jsonPath = new URL('../data/' + filename, import.meta.url);
const encoding = 'utf8';

let artists;

try {
    const jsonData = await readFile(jsonPath, encoding);
    artists = JSON.parse(jsonData);
} catch (err) {
    console.log('Error reading json file:', err);
}

export { artists };
