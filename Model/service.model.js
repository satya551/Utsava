import { DataTypes } from "sequelize";
import sequelize from "../dbConfig/dbconfig.js";
import e from "express";

const Service = sequelize.define('services', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    eventType: {
        type: DataTypes.STRING,
        allowNull: false
    },
    price: {
        type: DataTypes.FLOAT,
        allowNull: false,

    },
    facilities:{
        type:DataTypes.STRING,
        allowNull:false
    },
    venderId:{
        type:DataTypes.INTEGER,
        allowNull:false
    }
})
export default Service