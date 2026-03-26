import { DataTypes } from "sequelize";
import sequelize from "../dbConfig/dbconfig.js";

const Review = sequelize.define('reviews',{
    id:{
        type:DataTypes.INTEGER,
        primaryKey:true,
        autoIncrement:true
    },
    userReviews:{
        type:DataTypes.ENUM('1','2','3','4','5'),
        defaultValue:"1"
    },
    comment:{
        type:DataTypes.TEXT
    },
    bookingId:{
        type:DataTypes.INTEGER,
        allowNull:false
    }
});
export default Review;