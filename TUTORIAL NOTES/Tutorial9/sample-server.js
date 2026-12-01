const express = require('express');
const app = express();
// const data = [{id:1,name:"Portrait"},{id:1,name:"Landscape"}];

const data = require('./scripts/dataProvider.js')
const path = require('path');
app.use('/static', express.static(path.join(__dirname,'public')));


app.get('/', (req,resp) => { resp.json(data)});

let port = 8080;
app.listen(port , () => {
    console.log("Server running at port " + port);
});