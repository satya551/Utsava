import { DataTypes } from "sequelize";
import sequelize from "../dbConfig/dbconfig.js";

const Review = sequelize.define('reviews',{
    id:{
        type:DataTypes.INTEGER,
        primaryKey:true,
        autoIncrement:true
    },
    Review:{
        type:DataTypes.ENUM('1','2','3','4','5')
    },
    comment:{
        type:DataTypes.TEXT
    }
});
export default Review;