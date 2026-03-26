import MileStone from "../Model/milestone.model.js";

export const addMileStone = async (request,response,next)=>{
    try{
        const {bookingId} = request.params;
        const {title,status,dueTime}   = request.body;
        if(!title || !status || !dueTime)
            return response.status(403).json({message:"required feild is empty"});
        const milestone = await MileStone.create({title,status,dueTime,bookingId});
        return response.status(201).json({message:"milestone added successfully"});
    }
    catch(err){
        console.log(err);
        return response.status(501).json({error:"Internal Server Error"});
    }
     
}
export const updateMileStone = async(request,response,next)=>{
    try{
        const {id}= request.param;
        const {title,status,dueTime}= request.body;
        if(!title || !status || !dueTime)
            return response.status(403).json({message:"Required Fields are missing"});
        const milestone = await MileStone.findByPk(id);
        await milestone.update({title,status,dueTime});
        return response.status(201).json({message:"milesStone Updated"});
    }
    catch(err){
        console.log(err);
        return response.status(501).json({message:"Internal Server Error"});
    }
}
export const getAllMileStone = async (request,response,next)=>{
    try{
        const {bookingId} = request.params;
        const mileStones = await MileStone.findAll({where:{bookingId},raw:true});
        if(!mileStones)
            return response.status(404).json({message:'There is no milestone yet'})
        return response.status(201).json({mileStones});
    }
    catch(err){
        console.log(err);
        return response.status(501).json({message:"Internal Server Error"});
    }
}