import { DataTypes } from "sequelize";
import sequelize from "../dbConfig/dbconfig.js";

const MileStone = sequelize.define('milestones',{
    id:{
        type:DataTypes.INTEGER,
        primaryKey:true,
        autoIncrement:true
    },
    title:{
      type:DataTypes.STRING,
      allowNull:false  
    },
    status:{
        type:DataTypes.ENUM("pending","Progressing","Completed","cancled"),
        allowNull:false,
        defaultValue:"pending"
    },
    dueTime:{
        type:DataTypes.DATE,
        allowNull:false
    },
    bookingId:{
        type:DataTypes.INTEGER,
        allowNull:false
    }
})
export default MileStone;