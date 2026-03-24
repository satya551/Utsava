import { Sequelize } from "sequelize";
import dotenv from 'dotenv'
dotenv.config();
const sequelize = new Sequelize('fetezyDB','root',process.env.DATABASE_PWD,{
    host:'localhost',
    dialect:"mysql"
});
sequelize.sync()
.then(()=>{
    console.log("database Connected...")
})
.catch((err)=>{
    console.log("Database Connection Failed...",err);
});
export default sequelize;