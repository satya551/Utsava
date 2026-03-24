import { DataTypes } from "sequelize";
import sequelize from "../dbConfig/dbconfig.js";

const MileStone = sequelize.define('milestones',{
    id:{
        type:DataTypes.INTEGER,
        primaryKey:true,
        autoIncrement:true
    },
    status:{
        type:DataTypes.STRING
    }
})