import User from "../Model/User.model.js"
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import dotenv from 'dotenv'
dotenv.config();
export const signUp = async (request, response, next) => {
    try {
        let { email, password, name, phone } = request.body;
        const dbUser = await User.findOne({ where: { email },raw:true });
        if (dbUser)
            return response.status(409).json({ message: "already used this email" });
        const saltkey = await bcrypt.genSalt(10);
        password = await bcrypt.hash(password, saltkey);
        const user = await User.create({ name, email, password, phone });
        return response.status(201).json({ message: "Account created successfully" })
    }
    catch (err) {
        console.log(err)
        return response.status(505).json({ message: "Internal Server Error" });
    }
};
const generateToken = (dbUser)=>{
    const payload = {email:dbUser.email,password:dbUser.password};
    const token = jwt.sign(payload,process.env.SECRET_KEY,{expiresIn:"30m"});
    return token;
}
export const signIn = async (request, response, next) => {
    const { email, password } = request.body;
    const dbUser = await User.findOne({ where: { email } ,raw:true });
    if (!dbUser)
        return response.status(404).json({Error:"Invalid Email"});
    const status = await bcrypt.compare(password,dbUser.password);
    return status? response.status(201).json(generateToken(dbUser)):response.status(401).json({Error:"your password is incorrect"});
}