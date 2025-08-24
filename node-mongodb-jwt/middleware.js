import jwt from 'jsonwebtoken'

export const isAuthentication = async (req,res,next) =>{

    let token;
    if(req.header){
        try{
            token = req.header["x-auth-token"];
            const decode = jwt.verify(token,process.env.SECRET_KEY)
            console.log(decode);
            next();
        }catch(err){
            return res.status(400).json({error:"Invalid authenticate"})
        }
    }
    if(!token){
        return res.status(404).json({error:"Access Denied"})
    }
};

function Authorization (req,res,next) {
    let auth = false;
    
    if(+req.params.id === 1){
        return res.status(400).json({error: "Unauthorized user"})
    }
    auth =true
    next()
}

export const Middleware = {
    Authorization,
    isAuthentication
}  