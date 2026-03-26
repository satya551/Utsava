import User from "../Model/User.model.js"
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import dotenv from 'dotenv'
dotenv.config();
export const signUp = async (request, response, next) => {
    try {
        let { email, password, name, phone, role } = request.body;
        if(!email || !password || !name || !phone || !role)
            return response.status(400).json({message:"please fill required details"});
        const dbUser = await User.findOne({ where: { email }, raw: true });
        if (dbUser)
            return response.status(409).json({ message: "already used this email" });
        const saltkey = await bcrypt.genSalt(10);
        password = await bcrypt.hash(password, saltkey);
        const user = await User.create({ name, email, password, phone, role });
        return response.status(201).json({ message: "Account created successfully" })
    }
    catch (err) {
        console.log(err)
        return response.status(505).json({ message: "Internal Server Error" });
    }
};
const generateToken = (dbUser) => {
    const payload = { email: dbUser.email, role: dbUser.role,id:dbUser.id };
    const token = jwt.sign(payload, process.env.SECRET_KEY, { expiresIn: "30m" });
    return token;
}
export const signIn = async (request, response, next) => {
    const { email, password } = request.body;
    if(!email || !password)
            return response.status(400).json({message:"please fill required details"});
    const dbUser = await User.findOne({ where: { email }, raw: true });
    if (!dbUser)
        return response.status(404).json({ Error: "Invalid Email" });
    const status = await bcrypt.compare(password, dbUser.password);
    return status ? response.status(201).json(generateToken(dbUser)) : response.status(401).json({ Error: "your password is incorrect" });
}
export const deleteAccount = async (request, response, next) => {
    try {
        const { email, password } = request.body;
        if(!email || !password)
            return response.status(400).json({message:"please fill required details"});
        const dbUser = await User.findOne({ where: { email },raw:true });
        if (!dbUser)
            return response.status(404).json({ message: "account not found using this email" });
        const status = await bcrypt.compare(password, dbUser.password);
        if (!status)
            return response.status(403).json({ message: "your password is incorrect" });
        const deletedUser = await User.destroy({ where: { email } });
        return response.status(201).json({ message: "account deleted succefully" });
    }
    catch(err){
        console.log(err);
        return response.status(501).json({error:"Internal server error"})
    } 
}

// only admin can access
export const getAllUser = async (request,response,next)=>{
    try{
         const allUsers = await User.findAll({raw:true});
         if(!allUsers)
            return response.status(404).json({message:"No !! User exist"});
        return response.status(201).json(allUsers);
    }
    catch(err){
        console.log(err);
        return response.status(501).json({error:"Internal server Error"});
    }
}

//admin and perticular user can access
export const getUserById = async (request,response,next)=>{
    try{
        const {id} = request.user.id;
        const user  = await User.findByPk(id);
        if(!user)
            return response.status(404).json({message:"Request Response not Found "});
        return response.status(201).json(user);
    }
    catch(err){
        console.log(err);
        return response.status(501).json({message:"Internal Server Error"});
    }
}