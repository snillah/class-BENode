import mongoose from "mongoose";

export function InitialDbConnection(){
    try{
        mongoose.connect(process.env.MONGO_URL)
        console.log("Database connected succefully");

    }catch(err){
        console.log(" Errorin database connection ", err);
         
    }   
}