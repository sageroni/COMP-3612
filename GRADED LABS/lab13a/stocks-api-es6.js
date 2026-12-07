import path from 'path';
import { fileURLToPath } from 'url';
import express from 'express';
import * as router from './scripts/stock-router-es.mjs';

// ES modules don't have __dirname, so rebuild it
const __dirname = path.dirname(fileURLToPath(import.meta.url));

// create an express app
const app = express();

// handle requests for static resources
app.use('/static', express.static(path.join(__dirname, 'public')));

// set up route handling
router.handleAllStocks(app);
router.handleSingleSymbol(app);
router.handleNameSearch(app);

// use express to listen to port
let port = 8080;
app.listen(port, () => {
    console.log("Server running at port = " + port);
});