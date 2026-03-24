import { DataTypes } from "sequelize";
import sequelize from "../dbConfig/dbconfig.js";

const Service = sequelize.define('services',{
    id:{
        type:DataTypes.INTEGER,
        primaryKey:true,
        autoIncrement:true
    },
    eventType:{
        type:DataTypes.STRING,
        allowNull:false
    },
    price:{
        type:DataTypes.FLOAT,
        allowNull:false,
        
    }
})