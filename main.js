//-----------------------------1----------------------------------
// const path = require("node:path");
// const fs = require("node:fs");
// const filePath = path.resolve('./data.txt');
// const readStream=fs.createReadStream(filePath);
// readStream.on('data',(chunk)=>{
//      console.log({chunk});
// })

//-----------------------------2----------------------------------

// const path = require("node:path");
// const fs = require("node:fs");
// const filePath = path.resolve('./data.txt');
// const destPath=path.resolve('./dest.txt');
// const readStream=fs.createReadStream(filePath);
// const writerStream=fs.createWriteStream(destPath);
// readStream.on('data',(chunk)=>{
//      console.log({chunk});
//      writerStream.write(chunk);
// })


//-----------------------------3----------------------------------


// const path = require("node:path");
// const fs = require("node:fs");
// const{createGzip}=require("node:zlib");
// const filePath = path.resolve('./data.txt');
// const destPath=path.resolve('./dest.txt.gzp');
// const readStream=fs.createReadStream(filePath);
// const gzip=createGzip();

// const writerStream=fs.createWriteStream(destPath);
// readStream.on('data',(chunk)=>{
//      console.log({chunk});
//      writerStream.write(chunk);
// })
// readStream.pipe(gzip).pipe(writerStream);



//-----------------------------part 2----------------------------------
//-----------------------------1----------------------------------

// const http=require('node:http');
// let port=3000;
// let user=[
//     {email:"fhcgfgdgnd",password:"777"}];
// function stream(){
//     return Server.listen(port,'localhost',511,()=>{
//         console.log(`Server running at ${port}`);
//     })
// }
// const Server=http.createServer((req,res)=>{
//     console.log({req});
//     const {url,method}=req;
//     console.log({url,method});
//     if(method==="GET" && url==="/"){
//         res.writeHead(200,{'Content-Type':'text/html'});
//         res.write('<h1>Home Page</h1>');
//         res.end();

//     }else if(method==="POST"&& url==="/signup"){
//         let data='';
//         req.on('data',(chunk)=>{

//             console.log({chunk});
//             data+=chunk;
//         })
//         req.on('end',()=>{
//             console.log({data:JSON.parse(data)});
//             const {email,password}=JSON.parse(data);
//             console.log({email,password});
//             const checkUsersExist=user.find(users=>{
//                 return users.email===email;
//             })
//             if(checkUsersExist){
//                      res.writeHead(409,{'Content-Type':'application/json'});
//         res.write(JSON.stringify({message:"User already exists"}));
//         res.end();
//             }
//             else{
//                 user.push({email,password});
//              res.writeHead(201,{'Content-Type':'application/json'});
//         res.write(JSON.stringify({message:"Done"}));
//         res.end();
//         }
//     })
// }
// })
// stream();
// Server.on("error",(error)=>{
//     console.log({error});
//     if(error.code==="EADDRINUSE"){
//         ++port;
//         stream();
//     }
//     else{
//         Server.close();
//     }
//     Server.on("close",()=>{
//         console.log("Server closed");
//     })
// })

//-----------------------------2----------------------------------
// const http = require('node:http');
// let port = 3000;

// let user = [
//     { id: 1, email: "fhcgfgdgnd", password: "777", name: "Mohamed", age: 25 }
// ];

// function stream() {
//     return Server.listen(port, 'localhost', 511, () => {
//         console.log(`Server running at ${port}`);
//     });
// }

// const Server = http.createServer((req, res) => {
//     const { url, method } = req;

//     console.log({ url, method });

    
//     if (method === "GET" && url === "/") {
//         res.writeHead(200, { 'Content-Type': 'text/html' });
//         res.write('<h1>Home Page</h1>');
//         res.end();

//     } else if (method === "POST" && url === "/signup") {
//         let postData = '';
//         req.on('data', (chunk) => {
//             postData += chunk;
//         });
//         req.on('end', () => {
//             const { email, password } = JSON.parse(postData);
//             const checkUsersExist = user.find(u => u.email === email);
//             if (checkUsersExist) {
//                 res.writeHead(409, { 'Content-Type': 'application/json' });
//                 res.write(JSON.stringify({ message: "User already exists" }));
//                 res.end();
//             } else {
//                 const newId = user.length ? user[user.length - 1].id + 1 : 1;
//                 user.push({ id: newId, email, password });
//                 res.writeHead(201, { 'Content-Type': 'application/json' });
//                 res.write(JSON.stringify({ message: "Done" }));
//                 res.end();
//             }
//         });


//     } else if (method === "PATCH" && url.startsWith("/user/")) {
//         const id = parseInt(url.split("/")[2]);
//         let patchData = '';

//         req.on('data', (chunk) => { patchData += chunk; });
//         req.on('end', () => {
//             if (patchData === '') {
//                 res.writeHead(400, { 'Content-Type': 'application/json' });
//                 res.write(JSON.stringify({ message: "No data provided" }));
//                 res.end();
//                 return;
//             }

//             const updateFields = JSON.parse(patchData);
//             const userIndex = user.findIndex(u => u.id === id);

//             if (userIndex === -1) {
//                 res.writeHead(404, { 'Content-Type': 'application/json' });
//                 res.write(JSON.stringify({ message: "User ID not found." }));
//                 res.end();
//             } else {
//                 user[userIndex] = { ...user[userIndex], ...updateFields };
//                 res.writeHead(200, { 'Content-Type': 'application/json' });
//                 res.write(JSON.stringify({ message: "User updated successfully." }));
//                 res.end();
//             }
//         });

    
//     } else {
//         res.writeHead(404, { 'Content-Type': 'application/json' });
//         res.write(JSON.stringify({ message: "Route not found." }));
//         res.end();
//     }
// });

// stream();

// Server.on("error", (error) => {
//     console.log({ error });
//     if (error.code === "EADDRINUSE") {
//         ++port;
//         stream();
//     } else {
//         Server.close();
//     }
// });

// Server.on("close", () => {
//     console.log("Server closed");
// });

//-----------------------------3----------------------------------

// const http = require('node:http');
// let port = 3000;

// let user = [
//     { id: 1, email: "fhcgfgdgnd", password: "777", name: "Mohamed", age: 25 },
//     { id: 2, email: "test@example.com", password: "123", name: "Ali", age: 30 }
// ];

// function stream() {
//     return Server.listen(port, 'localhost', 511, () => {
//         console.log(`Server running at ${port}`);
//     });
// }

// const Server = http.createServer((req, res) => {
//     const { url, method } = req;

//     
//     if (method === "GET" && url === "/") {
//         res.writeHead(200, { 'Content-Type': 'text/html' });
//         res.write('<h1>Home Page</h1>');
//         res.end();

//    
//     } else if (method === "GET" && url === "/users") {
//         res.writeHead(200, { 'Content-Type': 'application/json' });
//         res.write(JSON.stringify(user));
//         res.end();

//    
//     } else if (method === "POST" && url === "/signup") {
//         let postData = '';
//         req.on('data', chunk => { postData += chunk; });
//         req.on('end', () => {
//             const { email, password } = JSON.parse(postData);
//             const checkUsersExist = user.find(u => u.email === email);
//             if (checkUsersExist) {
//                 res.writeHead(409, { 'Content-Type': 'application/json' });
//                 res.write(JSON.stringify({ message: "User already exists" }));
//                 res.end();
//             } else {
//                 const newId = user.length ? user[user.length - 1].id + 1 : 1;
//                 user.push({ id: newId, email, password });
//                 res.writeHead(201, { 'Content-Type': 'application/json' });
//                 res.write(JSON.stringify({ message: "Done" }));
//                 res.end();
//             }
//         });

//     
//     } else if (method === "PATCH" && url.startsWith("/user/")) {
//         const id = parseInt(url.split("/")[2]);
//         let patchData = '';
//         req.on('data', chunk => { patchData += chunk; });
//         req.on('end', () => {
//             if (patchData === '') {
//                 res.writeHead(400, { 'Content-Type': 'application/json' });
//                 res.write(JSON.stringify({ message: "No data provided" }));
//                 res.end();
//                 return;
//             }

//             const updateFields = JSON.parse(patchData);
//             const userIndex = user.findIndex(u => u.id === id);
//             if (userIndex === -1) {
//                 res.writeHead(404, { 'Content-Type': 'application/json' });
//                 res.write(JSON.stringify({ message: "User ID not found." }));
//                 res.end();
//             } else {
//                 user[userIndex] = { ...user[userIndex], ...updateFields };
//                 res.writeHead(200, { 'Content-Type': 'application/json' });
//                 res.write(JSON.stringify({ message: "User updated successfully." }));
//                 res.end();
//             }
//         });

//     
//     } else if (method === "DELETE" && url.startsWith("/user/")) {
//         const id = parseInt(url.split("/")[2]);
//         const userIndex = user.findIndex(u => u.id === id);

//         if (userIndex === -1) {
//             res.writeHead(404, { 'Content-Type': 'application/json' });
//             res.write(JSON.stringify({ message: "User ID not found." }));
//             res.end();
//         } else {
//             user.splice(userIndex, 1);
//             res.writeHead(200, { 'Content-Type': 'application/json' });
//             res.write(JSON.stringify({ message: "User deleted successfully." }));
//             res.end();
//         }

//     
//     } else {
//         res.writeHead(404, { 'Content-Type': 'application/json' });
//         res.write(JSON.stringify({ message: "Route not found." }));
//         res.end();
//     }
// });

// stream();

// Server.on("error", error => {
//     console.log({ error });
//     if (error.code === "EADDRINUSE") {
//         ++port;
//         stream();
//     } else {
//         Server.close();
//     }
// });

// Server.on("close", () => {
//     console.log("Server closed");
// });





//-----------------------------4----------------------------------

// const http = require('node:http');
// const fs = require('node:fs');
// const path = require('node:path');
// let port = 3000;

// let user = [
//     { id: 1, email: "fhcgfgdgnd", password: "777", name: "Mohamed", age: 25 },
//     { id: 2, email: "test@example.com", password: "123", name: "Ali", age: 30 }
// ];

// const filePath = path.resolve('./users.json');

// function stream() {
//     return Server.listen(port, 'localhost', 511, () => {
//         console.log(`Server running at ${port}`);
//     });
// }

// const Server = http.createServer((req, res) => {
//     const { url, method } = req;

//     if (method === "GET" && url === "/") {
//         res.writeHead(200, { 'Content-Type': 'text/html' });
//         res.write('<h1>Home Page</h1>');
//         res.end();

//     } else if (method === "GET" && url === "/users") {
//         res.writeHead(200, { 'Content-Type': 'application/json' });
//         res.write(JSON.stringify(user));
//         res.end();

//     } else if (method === "GET" && url === "/user") {
//         fs.readFile(filePath, 'utf-8', (err, data) => {
//             if (err) {
//                 res.writeHead(500, { 'Content-Type': 'application/json' });
//                 res.write(JSON.stringify({ message: "Error reading file" }));
//                 res.end();
//             } else {
//                 const usersFromFile = JSON.parse(data || "[]");
//                 if (usersFromFile.length > 0) {
//                     res.writeHead(200, { 'Content-Type': 'application/json' });
//                     res.write(JSON.stringify({ message: "User found", users: usersFromFile }));
//                     res.end();
//                 } else {
//                     res.writeHead(404, { 'Content-Type': 'application/json' });
//                     res.write(JSON.stringify({ message: "No users found" }));
//                     res.end();
//                 }
//             }
//         });

//     } else if (method === "POST" && url === "/signup") {
//         let postData = '';
//         req.on('data', chunk => { postData += chunk; });
//         req.on('end', () => {
//             const { email, password } = JSON.parse(postData);
//             const checkUsersExist = user.find(u => u.email === email);
//             if (checkUsersExist) {
//                 res.writeHead(409, { 'Content-Type': 'application/json' });
//                 res.write(JSON.stringify({ message: "User already exists" }));
//                 res.end();
//             } else {
//                 const newId = user.length ? user[user.length - 1].id + 1 : 1;
//                 user.push({ id: newId, email, password });
//                 res.writeHead(201, { 'Content-Type': 'application/json' });
//                 res.write(JSON.stringify({ message: "Done" }));
//                 res.end();
//             }
//         });

//     } else if (method === "PATCH" && url.startsWith("/user/")) {
//         const id = parseInt(url.split("/")[2]);
//         let patchData = '';
//         req.on('data', chunk => { patchData += chunk; });
//         req.on('end', () => {
//             if (patchData === '') {
//                 res.writeHead(400, { 'Content-Type': 'application/json' });
//                 res.write(JSON.stringify({ message: "No data provided" }));
//                 res.end();
//                 return;
//             }
//             const updateFields = JSON.parse(patchData);
//             const userIndex = user.findIndex(u => u.id === id);
//             if (userIndex === -1) {
//                 res.writeHead(404, { 'Content-Type': 'application/json' });
//                 res.write(JSON.stringify({ message: "User ID not found." }));
//                 res.end();
//             } else {
//                 user[userIndex] = { ...user[userIndex], ...updateFields };
//                 res.writeHead(200, { 'Content-Type': 'application/json' });
//                 res.write(JSON.stringify({ message: "User updated successfully." }));
//                 res.end();
//             }
//         });

//     } else if (method === "DELETE" && url.startsWith("/user/")) {
//         const id = parseInt(url.split("/")[2]);
//         const userIndex = user.findIndex(u => u.id === id);
//         if (userIndex === -1) {
//             res.writeHead(404, { 'Content-Type': 'application/json' });
//             res.write(JSON.stringify({ message: "User ID not found." }));
//             res.end();
//         } else {
//             user.splice(userIndex, 1);
//             res.writeHead(200, { 'Content-Type': 'application/json' });
//             res.write(JSON.stringify({ message: "User deleted successfully." }));
//             res.end();
//         }

//     } else {
//         res.writeHead(404, { 'Content-Type': 'application/json' });
//         res.write(JSON.stringify({ message: "Route not found." }));
//         res.end();
//     }
// });

// stream();

// Server.on("error", error => {
//     console.log({ error });
//     if (error.code === "EADDRINUSE") {
//         ++port;
//         stream();
//     } else {
//         Server.close();
//     }
// });

// Server.on("close", () => {
//     console.log("Server closed");
// });




//-----------------------------5----------------------------------
// const http = require('node:http');
// const fs = require('node:fs');
// const path = require('node:path');
// let port = 3000;

// let user = [
//     { id: 1, email: "fhcgfgdgnd", password: "777", name: "Mohamed", age: 25 },
//     { id: 2, email: "test@example.com", password: "123", name: "Ali", age: 30 }
// ];

// const filePath = path.resolve('./users.json');

// function stream() {
//     return Server.listen(port, 'localhost', 511, () => {
//         console.log(`Server running at ${port}`);
//     });
// }

// const Server = http.createServer((req, res) => {
//     const { url, method } = req;

//     if (method === "GET" && url === "/") {
//         res.writeHead(200, { 'Content-Type': 'text/html' });
//         res.write('<h1>Home Page</h1>');
//         res.end();

//     } else if (method === "GET" && url === "/users") {
//         res.writeHead(200, { 'Content-Type': 'application/json' });
//         res.write(JSON.stringify(user));
//         res.end();

//     } else if (method === "GET" && url === "/user") {
//         fs.readFile(filePath, 'utf-8', (err, data) => {
//             if (err) {
//                 res.writeHead(500, { 'Content-Type': 'application/json' });
//                 res.write(JSON.stringify({ message: "Error reading file" }));
//                 res.end();
//             } else {
//                 const usersFromFile = JSON.parse(data || "[]");
//                 if (usersFromFile.length > 0) {
//                     res.writeHead(200, { 'Content-Type': 'application/json' });
//                     res.write(JSON.stringify({ message: "User found", users: usersFromFile }));
//                     res.end();
//                 } else {
//                     res.writeHead(404, { 'Content-Type': 'application/json' });
//                     res.write(JSON.stringify({ message: "No users found" }));
//                     res.end();
//                 }
//             }
//         });

//     } else if (method === "GET" && url.startsWith("/user/")) {
//         const id = parseInt(url.split("/")[2]);
//         const foundUser = user.find(u => u.id === id);
//         if (foundUser) {
//             res.writeHead(200, { 'Content-Type': 'application/json' });
//             res.write(JSON.stringify({ message: "User found", user: foundUser }));
//             res.end();
//         } else {
//             res.writeHead(404, { 'Content-Type': 'application/json' });
//             res.write(JSON.stringify({ message: "User ID not found." }));
//             res.end();
//         }

//     } else if (method === "POST" && url === "/signup") {
//         let postData = '';
//         req.on('data', chunk => { postData += chunk; });
//         req.on('end', () => {
//             const { email, password } = JSON.parse(postData);
//             const checkUsersExist = user.find(u => u.email === email);
//             if (checkUsersExist) {
//                 res.writeHead(409, { 'Content-Type': 'application/json' });
//                 res.write(JSON.stringify({ message: "User already exists" }));
//                 res.end();
//             } else {
//                 const newId = user.length ? user[user.length - 1].id + 1 : 1;
//                 user.push({ id: newId, email, password });
//                 res.writeHead(201, { 'Content-Type': 'application/json' });
//                 res.write(JSON.stringify({ message: "Done" }));
//                 res.end();
//             }
//         });

//     } else if (method === "PATCH" && url.startsWith("/user/")) {
//         const id = parseInt(url.split("/")[2]);
//         let patchData = '';
//         req.on('data', chunk => { patchData += chunk; });
//         req.on('end', () => {
//             if (patchData === '') {
//                 res.writeHead(400, { 'Content-Type': 'application/json' });
//                 res.write(JSON.stringify({ message: "No data provided" }));
//                 res.end();
//                 return;
//             }
//             const updateFields = JSON.parse(patchData);
//             const userIndex = user.findIndex(u => u.id === id);
//             if (userIndex === -1) {
//                 res.writeHead(404, { 'Content-Type': 'application/json' });
//                 res.write(JSON.stringify({ message: "User ID not found." }));
//                 res.end();
//             } else {
//                 user[userIndex] = { ...user[userIndex], ...updateFields };
//                 res.writeHead(200, { 'Content-Type': 'application/json' });
//                 res.write(JSON.stringify({ message: "User updated successfully." }));
//                 res.end();
//             }
//         });

//     } else if (method === "DELETE" && url.startsWith("/user/")) {
//         const id = parseInt(url.split("/")[2]);
//         const userIndex = user.findIndex(u => u.id === id);
//         if (userIndex === -1) {
//             res.writeHead(404, { 'Content-Type': 'application/json' });
//             res.write(JSON.stringify({ message: "User ID not found." }));
//             res.end();
//         } else {
//             user.splice(userIndex, 1);
//             res.writeHead(200, { 'Content-Type': 'application/json' });
//             res.write(JSON.stringify({ message: "User deleted successfully." }));
//             res.end();
//         }

//     } else {
//         res.writeHead(404, { 'Content-Type': 'application/json' });
//         res.write(JSON.stringify({ message: "Route not found." }));
//         res.end();
//     }
// });

// stream();

// Server.on("error", error => {
//     console.log({ error });
//     if (error.code === "EADDRINUSE") {
//         ++port;
//         stream();
//     } else {
//         Server.close();
//     }
// });

// Server.on("close", () => {
//     console.log("Server closed");
// });

//-----------------------------part 3----------------------------------
//-----------------------------1----------------------------------
    //   The Event Loop in Node.js lets the code run on a single thread 
    //   while handling long tasks like files or network requests without 
    //   stopping the program.

//-----------------------------2----------------------------------
// Libuv is the library that manages the Event Loop and 
// runs asynchronous tasks in the background,
//  then calls the callback on the main thread when done.    
//-----------------------------3----------------------------------
// =>Node.js sends asynchronous tasks (like file reads or network requests) 
// to Libuv’s thread pool or the Event Loop.
// =>The main thread keeps running other code,
//  and when the task finishes, its callback is added
//   to the queue to be executed on the main thread.
//-----------------------------4----------------------------------
// =>The Call Stack is where JavaScript 
// keeps track of function calls being executed right now.
// =>The Event Queue (or Callback Queue)
//  holds finished asynchronous tasks waiting to run.
// =>The Event Loop constantly checks the Call Stack, and 
// if it’s empty, it takes tasks from the Event Queue and 
// pushes them to the Call Stack to execute.
//-----------------------------5----------------------------------
// =>The Thread Pool in Node.js is a set of background threads for
//  running asynchronous tasks like file I/O or DNS.
// => using UV_THREADPOOL_SIZE (default is 4).
//-----------------------------6----------------------------------
// =>Blocking code stops the main thread until it finishes 
// (like a long for loop or synchronous file read).
// =>Non-blocking code lets Node.js continue running other tasks while 
// waiting for operations like file I/O or network requests, 
// using callbacks, promises, or async/await.
//------------------------------------------------------------------