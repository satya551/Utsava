import { Router } from "express";
import { addBooking, deleteBooking, getAllBookings, getBookingById, updateBooking } from "../Controller/bookings.controller.js";
import auth from "../Authorization/auth.js";
import validUser from "../Authorization/user.valid.js";

const router = Router();
router.post('/addbooking',auth,validUser,addBooking);
router.put('/updatebooking',auth,validUser,updateBooking)
router.delete('/deletebooking/:id',auth,validUser,deleteBooking);
router.get('/allbooking',auth,validUser,getAllBookings);
router.get('/getbooking/:id',auth,getBookingById);

export default router;