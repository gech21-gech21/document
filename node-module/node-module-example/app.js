// const os=require("os")
// // console.log(os)

// const fre=os.freemem();
// console.log("free memory",fre)


// const platform=os.platform();
// console.log(platform);
 

// const fs =require("fs")
// console.log(__filename)
// console.log(__dirname)
// fs.readFile("app.text" ,"utf8", (err,data)=>{
//        if (err)throw err;console.log(data)
// })

// const path=require("path")




// let pathe=path.parse(__filename)
// console.log(pathe)
// const http = require("http");

// const server = http.createServer(function(req , res) {
//     console.log("request received");
//     res.write("hello there");  

// });

// server.listen(1234, function() {
//     console.log("I am listening");
// });





// const server2 = http.createServer(function(req , res) {
//        console.log("request path >>>",req.url);
       
//        if(req.url==="/"){
//        res.write("<h1>this is home page</h1>"); 
//        res.end();
     

//        }
//        else if(req.url==="/about"){
//               res.write("<h1>this is about page</h1>")
//               res.end(); 
       
//        }
// else{
//        res.write("respons not fuond")
//        res.end(); 
// }
//    });
   
//    server2.listen(4001, function() {
//        console.log("I am listening");

//    });





const http = require('http');
const fs = require('fs');
const path = require('path');
const url=require("url")
console.log(url)
let parsedurl=url.parse(req.url,true)

console.log(parsedurl)







const server3 = http.createServer(function(req, res) {
    let reqpath = req.url;
    console.log(reqpath);

    let filePath;
    if (reqpath === "/") {
        filePath = path.join(__dirname, 'node-module-example', 'index.html');
    } else {
        filePath = path.join(__dirname, 'node-module-example', 'kebi.html');
    }

    console.log("requested file >>>", filePath);

    fs.readFile(filePath, (err, content) => {
        if (err) {
            console.error("Error reading file:", err);
            res.writeHead(404, { "Content-Type": "text/html" });
            res.end("File not found");
        } else {
            let contentType = 'text/html'; 
            if (filePath.endsWith('.css')) {
                contentType = 'text/css';
            } else if (filePath.endsWith('.js')) {
                contentType = 'text/javascript';
            }

            res.writeHead(200, { "Content-Type": contentType });
            res.end(content);
        }
    });
});

server3.listen(4111, function() {
    console.log("I am listening on port 4001");
});












