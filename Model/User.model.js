import { DataTypes } from "sequelize";
import sequelize from "../dbConfig/dbconfig.js";


const User  = sequelize.define('users',{
    id:{
        type:DataTypes.INTEGER,
        primaryKey:true,
        autoIncrement:true
    },
    name:{
        type:DataTypes.STRING,
        allowNull:false
    },
    email:{
        type:DataTypes.STRING,
        unique:true,
        allowNull:false
    },
    role:{
        type:DataTypes.ENUM("user","vender"),
        defaultValue:"user"
    },
    password:{
        type:DataTypes.STRING,
        allowNull:false
    },
    phone:{
        type:DataTypes.STRING,
        allowNull:false,
        unique:true
    }
})

export default User;