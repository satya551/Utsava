const  validAdmin = (request,response,next)=>{
    if(request.user.role !=="admin")
        return response.status(403).json({message:"you have no access"});
    next();
}
export default validAdmin