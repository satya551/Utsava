import { DataTypes } from "sequelize";
import sequelize from "../dbConfig/dbconfig.js";

const Booking = sequelize.define('bookings',{
    id:{
        type:DataTypes.INTEGER,
        primaryKey:true,
        autoIncrement:true
    },
    eventDate:{
        type:DataTypes.DATE,
        allowNull:false
    },
    location:{
        type:DataTypes.GEOGRAPHY,
        allowNull:false
    },
    status:{
        type:DataTypes.TEXT,
        allowNull:false
    },
    priceAtBooking:{
        type:DataTypes.TEXT
    }
});

export default Booking;