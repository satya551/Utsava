import { and } from "sequelize";
import Booking from "../Model/booking.model.js";

export const deleteBooking = async (request, response, next) => {
    try {
        const userId = request.user.id;
        const { id } = request.params;
        const booking = await Booking.findByPk(id);
        if (!booking)
            return response.status(404).json({ message: "Booking not Found" });
        await booking.destroy();
        return response.status(201).json({ message: "Booking deleted Successfully" });  
    }
    catch (err) {
        console.log(err);
        return response.status(500).json({ error: "Internal server Error" });
    }
}

export const addBooking = async (request, response, next) => {
    try {
        console.log(request.user)
        const userId = request.user.id;
        const { eventDate, country, city, place, status, serviceId ,priceAtBooking} = request.body;
        if (!eventDate || !country || !city || !place || !status || !serviceId || !priceAtBooking)
            return response.status(400).json({ message: "insuffiecient data" });
        const booking = await Booking.create({ eventDate, country, city, place, status,priceAtBooking, userId, serviceId });
        return response.status(201).json({ message: "successful you booked" });
    }
    catch (err) {
        console.log(err);
        return response.status(500).json({ message: "Internal Server Error" });
    }
}
export const updateBooking = async (request, response, next) => {
    try {
        const userId = request.user.id;
        const { id } = request.params;
        const { eventDate, country, city, place, status, serviceId } = request.body;
        if (!eventDate || !country || !city || !place || !status || !serviceId)
            return response.status(400).json({ message: "insuffiecient data" });
        const booking = await Booking.findByPk(id);
        if (!booking)
            return response.status(404).json({ message: "booking did not found" });
        await booking.update({ eventDate, country, city, place, status, userId, serviceId });
        return response.status(201).json({ message: "booking updated" });
    }
    catch (err) {
        console.log(err);
        return response.status(500).json({ error: "Internal server Error" });
    }
}

//only Admin can access
export const getAllBookings = async (request, response, next) => {
    try {
        const userId = request.user.id;
        const bookings = await Booking.findAll({ where:{userId},raw: true });
        if (!bookings)
            return response.status(404).json({ message: "You do not have any booking" });
        return response.status(201).json({bookings})
    }
    catch (err) {
        console.log(err);
        return response.status(500).json({ error: "Internal Server Error" });
    }
}
export const getBookingById = async (request, response, next) => {
    try {
        const {id} = request.params;
        const userOrVender = request.user;
        if (userOrVender.role == "user") {
            const userId = request.user.id;
            const user = await Booking.findOne({where:{id ,userId}});
            if (!user)
                return response.status(404).json("Requested Resource not found");
            return response.status(201).json(user);
        }
        const venderId = request.user.id;
        const vender = await Booking.findOne({where:{id,venderId}});
        if (!vender)
            return response.status(404).json({ message: "Requested Resource not found" });
        return response.status(201).json(vender);
    }
    catch (err) {
        console.log(err);
        return response.status(501).json({ error: "Internal Server Error" });
    }
}