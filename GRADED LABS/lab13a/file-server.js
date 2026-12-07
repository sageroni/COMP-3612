const http = require('http');
const fs = require("fs");

const server = http.createServer( (request, response) => {
    //local folder path in front of the filename
    const filename = "public/sample.html";
    // const filename = "public/sdfsdf.jpg"; will give the 500 Error - File not found.
    //read filename asynchronously
    fs.readFile(filename, (err, file) => {
        //remember this is a callback function; invoked only when file has been read in
        if (err) {
            response.writeHead(500, {"Content-Type": "text/html"});
            response.write(
                "<h1>500 Error - File not found</h1>\n");
        } else {
            response.writeHead(200, {"Content-Type": "text/html"});
            response.write(file);
        }
        response.end();
    })
});


let port = 8080;
server.listen(port);
console.log("Server running at port = " + port);

// to show the image
// const server = http.createServer( (request, response) => {
//     //local folder path in front of the filename
//     const filename = "public/venice.jpg";
//     // const filename = "public/sdfsdf.jpg"; will give the 500 Error - File not found.
//     //read filename asynchronously
//     fs.readFile(filename, (err, file) => {
//         //remember this is a callback function; invoked only when file has been read in
//         if (err) {
//             response.writeHead(500, {"Content-Type": "text/html"});
//             response.write(
//                 "<h1>500 Error - File not found</h1>\n");
//         } else {
//             response.writeHead(200, {"Content-Type": "image/jpeg"});
//             response.write(file);
//         }
//         response.end();
//     })
// });