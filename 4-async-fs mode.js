
const fs=require('fs');
const first=fs.readFile('./content/first.txt','utf8',(err,result)=>{
    if(err){
        console.log(err);
        return;
    }
    const one=result;
    const second=fs.readFile('./content/second.txt','utf8',(err,result)=>{
    if(err){
        console.log(err);
        return;
    }
    const second=result;
    const write=fs.writeFile('./content/result-async',`The result is ${one}`,(err,result)=>{
        if(err){
            console.log(err)
            return
        }
        console.log("running")
        console.log(result)
    });

})
});
