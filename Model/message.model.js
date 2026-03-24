import { DataTypes } from "sequelize";
import sequelize from "../dbConfig/dbconfig.js";

const Message = sequelize.define('messages',{
    id:{
        type:DataTypes.INTEGER,
        primaryKey:true,
        autoIncrement:true
    },
    senderRole:{
        type:DataTypes.ENUM('user','vender'),
        allowNull:false
    },
    content:{
        type:DataTypes.TEXT,
        allowNull:false
    }
});
export default Message;