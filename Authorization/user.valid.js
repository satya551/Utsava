const validUser = (request,response,next)=>{
    if(request.user.role !== "user"){
        return response.status(403).json({message:"you have no access"});
    }
    next();
}
export default validUser