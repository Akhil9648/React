const express=require('express');
const cookieParser=require('cookie-parser');
const app=express();
app.use(cookieParser());
app.get('/',(req,res)=>{
    res.send("Welcome to the Cookie Parser")
});
app.get('/setcookie',(req,res)=>{
    res.cookie('username','akhil')
    res.send('Cookie has been set');
});
app.get('/getcookie',(req,res)=>{
    res.send(`Username Cookie:${req.cookies.username}`);
});
app.listen(3000,()=>{
    console.log('Server is running on http://localhost:3000');
});
// Inside local machine read all the keys stored in the local machine