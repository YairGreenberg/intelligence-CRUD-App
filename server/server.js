import express from 'express'
import cros from 'cors'
import sendData from "../script.js"



const app = express();
app.use(express.json())
app.use(cros())

app.post('/', (req,res)=>{
    console.log(req.body);

    res.json({messeg: "hello from server"})
    
})
app.listen(5000 , ()=>{
    console.log("server running on port 5000");
})
