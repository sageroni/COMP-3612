/* Module for handling specific routes for stock data */
import { stocks } from './data-provider-es.mjs';

// error messages need to be returned in JSON format
const jsonMessage = (msg) => {
    return { message: msg };
};

// return all the stocks when a root request arrives
const handleAllStocks = (app) => {
    app.get('/', (req, resp) => {
        resp.json(stocks);
    });
};

// return just the requested stock
const handleSingleSymbol = (app) => {
    app.get('/stock/:symbol', (req, resp) => {
        const symbolToFind = req.params.symbol.toUpperCase();
        const matches = stocks.filter(obj => symbolToFind === obj.symbol);
        if (matches.length > 0) {
            resp.json(matches);
        } else {
            resp.json(jsonMessage(`Symbol ${symbolToFind} not found`));
        }
    });
};

// return all the stocks whose name contains the supplied text
const handleNameSearch = (app) => {
    app.get('/stock/name/:substring', (req, resp) => {
        const substring = req.params.substring.toLowerCase();
        const matches = stocks.filter(obj => obj.name.toLowerCase().includes(substring));
        if (matches.length > 0) {
            resp.json(matches);
        } else {
            resp.json(jsonMessage(`No symbol matches found for ${substring}`));
        }
    });
};

export {
    handleAllStocks,
    handleSingleSymbol,
    handleNameSearch
};