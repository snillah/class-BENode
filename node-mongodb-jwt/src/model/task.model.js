import mongoose, { Types } from "mongoose";

const taskSchema = new mongoose.Schema({
    createTime:{
        type:Date,
        required:true
    },
    text:{
        type:String,
        required:true
    },
    completed:{
        type:Boolean,
        required:true
    }
});

const  Task = mongoose.model('task',taskSchema);
export {Task};