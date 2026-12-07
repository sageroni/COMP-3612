const path = require("path");
const fs = require("fs");

// for now, we will get our data by reading the provided json file 
const file = 'stocks-complete.json'; 
const jsonPath = path.join(__dirname, '../data', file ); 
const jsonData = fs.readFileSync(jsonPath, 'utf8'); 
// convert string data into JSON object 
const stocks = JSON.parse(jsonData);

module.exports = {
    filename: file,
    data: stocks
};

//anything we add to the module.exports property will become public to users of this module.
//this uses the syntax from the original Node CommonJS module system.

//many modules provide access to multiple objects, and this example illustrates how we would allow this.