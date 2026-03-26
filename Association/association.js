import Booking from "../Model/booking.model.js";
import Message from "../Model/message.model.js";
import MileStone from "../Model/milestone.model.js";
import Payment from "../Model/payment.model.js";
import Review from "../Model/Review.model.js";
import Service from "../Model/service.model.js";
import User from "../Model/User.model.js";
import Vender from "../Model/vender.model.js";

Vender.hasMany(Service);
Service.belongsTo(Vender);

User.hasMany(Booking);
Booking.belongsTo(User);

// Vender.hasMany(Booking);
// Booking.belongsTo(Vender);

Service.hasMany(Booking);
Booking.belongsTo(Service);

Booking.hasOne(Payment);
Payment.belongsTo(Booking);

Booking.hasOne(Review);
Review.belongsTo(Booking);

Booking.hasMany(MileStone);
MileStone.belongsTo(Booking);

User.hasMany(Message);
Message.belongsTo(User);

Vender.hasMany(Message);
Message.belongsTo(Vender);