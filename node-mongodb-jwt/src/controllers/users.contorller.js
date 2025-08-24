import { User } from "../model/users.model.js";
import jwt from 'jsonwebtoken'

export async function getUser(req){
    return await User.findOne({email:req?.body?.email})
    
}

export async function addNewUser(req,hasedPassword){
    return await new User({
        ...req?.body,
        password:hasedPassword,
    }).save();
}

export function generateJwtToken(id){
    return jwt.sign({id},process.env.SECRET_KEY)
}

