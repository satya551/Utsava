const validVender = (request,response,next)=>{
    if(request.user.role !== "vender")
        return response.status(403).json({message:"vender access only"});
    next();
};
export default validVender