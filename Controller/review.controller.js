import Booking from "../Model/booking.model.js";
import Review from "../Model/Review.model.js";

export const postReview = async (request, response, next) => {
    try {
        const userId = request.user.id;
        const { review, comment } = request.body;
        const { id } = request.params;
        const bookedService = await Booking.findOne({ where: { id, userId } })
        if(!bookedService)
            return response.status(404).json({message:"Requested Resource not found"});
        await Review.create({review,comment,bookingId:id})
        return response.status(201).json({message:"Review added"});
    }
    catch (err) {
        console.log(err);
        return response.status(501).json({ message: "Internal server Errror" });
    }
}
export const updateReview = async (request,response,next)=>{
    try{
        const {bookingId} = request.params;
        const {review,comment} = request.body;
        const bookingReview = await Review.findOne({where:{bookingId}});
        if(!bookingId)
            return response.status(404).json({message:"Requested Response not Found"});
        await bookingReview.update({review,comment,bookingId});
        return response.status(201).json({message:"Review updated"});
    }
    catch(err){
        console.log(err);
        return response.status(501).json({message:"Internal Server Error"});
    }
}