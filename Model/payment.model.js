import { DataTypes } from "sequelize";
import sequelize from "../dbConfig/dbconfig.js";

const Payment = sequelize.define('payments',{
    id:{
        type:DataTypes.INTEGER,
        primaryKey:true,
        autoIncrement:true
    },
    amoumt:{
        type:DataTypes.DECIMAL,
        allowNull:false
    },
    status:{
        type:DataTypes.ENUM('pending','done'),
        allowNull:false
    },
    gatewayRef:{
        type:DataTypes.STRING,
        allowNull:false
    },
    bookingId:{
        type:DataTypes.INTEGER,
        allowNull:false
    }
});
export default Payment;