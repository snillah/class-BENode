export function notFound (req , res , _next){
    res.status(404).json({
        error :true,code :404,message:"Not found"
    })
}