import express from "express";
import cors from "cors";
import { InitialDbConnection } from "./src/config/dbConn.js";
import { TaskRouter } from "./src/router/task.js";
import { UserRouter } from "./src/router/user.router.js";
import dotenv from 'dotenv'
import {isAuthentication} from "./middleware.js";
const app = express();

dotenv.config();

// app.use(express.json());
const port = process.env.PORT;


// Normal Get request
app.get('/',(req,res) => {
  res.send("The Server is running good")
})
// inbuild middleware
app.use(express.json());
app.use(cors());


// custom middleware
// function isAllowed(req, res, next) {
//   let authorized = false;
//   console.log("id", req.params.id);
//   if (req.params.id && req.params.id != 1) {
//     console.log("id true", req.params.id);
//     authorized = true;
//   }
//   if (req.query.role && req.query.role != "mentor") {
//     authorized = true;
//     console.log("status query/?role=mentor", authorized);
//   }
//   if (!authorized) {
//     // if(!authorized){
//     return res.json({ message: "Sorry this api is not authorized" });
//   } else {
//     next();
//   }
// }

// Database connection
InitialDbConnection()
// task router
app.use('/app/v1/task',isAuthentication,TaskRouter)
app.use('/app/v1/user',UserRouter)

// listen port :
app.listen(port, () => console.log(`Server started in localHost:${port}`));
