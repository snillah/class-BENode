import express from "express";
import { addNewUser, generateJwtToken, getUser } from "../controllers/users.contorller.js";
import bcrypt from 'bcrypt';

const userRoute = express.Router();

userRoute.post('/login',async(req,res) => {
  try{
    let user = await getUser(req);
    if(!user){
      return res.status(400).json({error :"Invalid User"})
    } 
    // validate password
    const isPasswordVaild = await bcrypt.compare(req?.body?.password,user?.password)
    if(!isPasswordVaild){
      return res.status(400).json({error:"Invalid Credentials"})
    }
    // generate token
    const token = generateJwtToken(user._id)
    return res.status(201).json({status:"Login Successfully",access_token:token})
  }catch(err){
    console.log("Create user error", err);
    res.status(500).json({ error: "Internal server error" });
  }
})

userRoute.post("/signup", async (req, res) => {
  try {
    // find
    let user = await getUser(req);
    if (user) {
      return res.status(404).json({ error: "Data already there" });
    }
    // generate hasesd password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(req?.body?.password,salt)
    console.log("hashed",hashedPassword);
    
    // add user
    user = await addNewUser(req, hashedPassword);
    // if Direct Login 
    // generate token
    const token =generateJwtToken(user._id);
    return res
      .status(200)
      .json({ message: "Successfully Add", userInfo: user,access_token:token });
  } catch (err) {
    console.log("Create user error", err);
    res.status(500).json({ error: "Internal server error" });
  }
});

export const UserRouter = userRoute;