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
    country:{
        type:DataTypes.STRING,
        allowNull:false
    },
    city:{
        type:DataTypes.STRING,
        allowNull:false
    },
    place:{
        type:DataTypes.STRING,
        allowNull:false
    },
    status:{
        type:DataTypes.ENUM(
            "pending",
            "confirmed",
            "completed",
            "cancelled"
        ),
        defaultValue:"pending"
    },

    priceAtBooking:{
        type:DataTypes.DECIMAL(10,2),
        allowNull:false
    },
    userId:{
        type:DataTypes.INTEGER,
        allowNull:false
    },
    serviceId:{
        type:DataTypes.INTEGER,
        allowNull:false
    }
});

export default Booking;