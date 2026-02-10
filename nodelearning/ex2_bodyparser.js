const express=require('express')
const bodyparser=require('body-parser')
const app=express()
app.use(bodyparser.json());
app.get('/',(req,res)=>{
    res.send('Hello, Welcome to Body-Parser');
})
app.listen(3000,()=>{
    console.log("Server is running at http://localdost:3000");
});