const express=require('express');
const dotenv=require('dotenv');
const connectDB=require('./config/db');
const UserController=require('./controllers/user_controller');


//load the environment variables
dotenv.config();

//connect to database
connectDB();


const app=express();

//middlewares
app.use(express.json())


const port=8000;


//Routes

app.use('/api/users',UserController)



app.get('/display',(req,res)=>{
    res.send("welcome to node js and react class")
})


app.get('/csc',(req,res)=>{
    res.send("welcome to csc")
})

app.listen(port,()=>{
    console.log(`Server is running on port ${port}`);
})