const server=required("node:http");
const http = server.createServer((req,res)=>{
    console.log(req.url);
    if(req === "/home"){
        res.end("welcome to home page bro")
    }else if(req === "/about"){
        res.end("welcome to about us page bro")
    }else{
        res.end("sorry this page is not found")
    }
})

http.listen(3000 ,()=>{
console.log("welcon in 3000 port")
})