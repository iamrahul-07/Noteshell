import express from 'express'
import dotenv from 'dotenv'
import { connectDb } from './config/connectDb.js';
import NoteRoutes from './routes/note.routes.js'
import cors from 'cors'



dotenv.config();
const app=express();
const port=process.env.PORT || 4000;
connectDb();


app.get('/', (req, res)=>{
    res.send("Hello World");
})

//controller/middleware
app.use(express.json());
app.use(cors());
app.use('/api/v1/note', NoteRoutes);

app.listen(port, ()=>{
    console.log("App is Running on : ",port);
})