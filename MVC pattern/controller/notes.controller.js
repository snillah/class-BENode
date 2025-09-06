export function listNotes(req,res,next){
    try{
        const data = listNotewithQuery(res.query || {})
        res.status(200).json(data);

    }catch(err){
        next(err)
    }
}