const http=require('http');

const server=http.createServer((req,res)=>{
    if(req.url === "/"){
        res.end("welcome to the page")
    }
    if(req.url === "/about"){
        res.end("<h1>Oops check the server</h1>")
    }
})
server.listen(3000)