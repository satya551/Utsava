import { DataTypes } from "sequelize";
import sequelize from "../dbConfig/dbconfig.js";

const Vender = sequelize.define('venders',{
    id:{
        type:DataTypes.INTEGER,
        primaryKey:true,
        autoIncrement:true
    },
    name:{
        type:DataTypes.STRING,
        allowNull:false,
    },
    email:{
        type:DataTypes.STRING,
        unique:true,
        allowNull:false
    },
    role:{
        type:DataTypes.ENUM("user","vender"),
        defaultValue:"vender"
    },
    password:{
        type:DataTypes.STRING,
        allowNull:false
    },
    phone:{
        type:DataTypes.STRING,
        allowNull:false,
        unique:true
    },
    location:{
        type:DataTypes.STRING,
        allowNull:false
    },
    isVerified:{
        type:DataTypes.BOOLEAN,
        allowNull:false,
        defaultValue:false
    },
    rating:{
        type:DataTypes.INTEGER,
        validate:{
            min:1,
            max:5
        },
        defaultValue:1
    }
});
export default Vender;