
import express from 'express'

import noteRouter from './routes/route.js'
import { notFound } from './middleware/error';

const app = express();
const PORT = 3000;

app.use(express.json());


app.get('health',(req,res)=>{
    return res.status(200).json({ok:true,uptime:new Date.now})
})

app.use("/notes",notesRouter)

// custom middleware
app.use(notFound);
app.use(errorHandler);

app.listen(PORT,()=>{console.log(`listing on port : ${PORT}`)})