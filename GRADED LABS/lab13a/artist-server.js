import path from 'path';
import { fileURLToPath } from 'url';
import express from 'express';
import * as router from './scripts/artist-router.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();

app.use('/static', express.static(path.join(__dirname, 'public')));

// Set up all four required routes
router.handleAllArtists(app);
router.handleSingleArtist(app);
router.handleNationalitySearch(app);
router.handleNameSearch(app);

const port = 8080;
app.listen(port, () => {
    console.log("Server running at port = " + port);
});