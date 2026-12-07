const fs = require('fs');
const path = require('path');
const express = require('express');

//for now we will get our data by reading from the provided JSON file
const file = 'stocks-complete.json';
const jsonPath = path.join(__dirname, 'data', file);
//read file contents synchronously
const jsonData = fs.readFileSync(jsonPath, 'utf8');
//convert string data into JSON object
const stocks = JSON.parse(jsonData);

//create an express app
const app = express();

//define API routes

//return all the stocks when a root request arrives
app.get('/', (request, response) => {response.json(stocks)});
//use express to listen to port
let port = 8080;
app.listen(port, () => {
    console.log("Server running at port = " + port);
});
//return only the requested stock
app.get('/stock/:symbol', (request, response) => {
    //change user supplied symbol to upper case
    const symbolToFind = request.params.symbol.toUpperCase();
    //search the array of objects for a match
    const matches = stocks.filter(obj => symbolToFind === obj.symbol);
    //return the matching stock
    response.json(matches);
});
//return all the stocks whose name contains the supplied text
app.get('/stock/name/:substring', (request, response) => {
    //change user supplied substring to lower case
    const substring = request.params.substring.toLowerCase();
    //search the array of objects for a match
    const matches = stocks.filter( (obj) => obj.name.toLowerCase().includes(substring));
    //return the matching stocks
    response.json(matches);
});

//middleware function
// the first parameter specifies the "virtual" path that the outsides world will use.
// the second parameter specifies the "actual" path on the server.

//handle requests for static resources
app.use('/static', express.static(path.join(__dirname,'public')));