import Vender from "../Model/vender.model.js";
import bcrypt from "bcryptjs";
import jwt from 'jsonwebtoken'
import dotenv from 'dotenv'

export const signUp = async (request, response, next) => {
    try {
        let { name, email, password, phone, location } = request.body;
        const dbVender = await Vender.findOne({ where: { email },raw:true });
        if (dbVender)
            return response.status(409).json({ error: "email already used" });
        const saltkey = await bcrypt.genSalt(10);
        password = await bcrypt.hash(password, saltkey);
        const vender = await Vender.create({name,email,password,phone,location});   
        return response.status(201).json({ message: "Accounted Created" },vender);

    }
    catch (err) {
        console.log(err)
        return response.status(501).json({ error: "Internal Server Error" });
    }
}

const generateToken = (dbVender)=>{
    const payload = {email:dbVender.email,password:dbVender.password};
    const token = jwt.sign(payload,process.env.SECRET_KEY,{expiresIn:"30m"});
    return token;
}

export const signIn = async (request,response,next)=>{
    try{
        let {email ,password} = request.body
        const dbVender = await Vender.findOne({where:{email},raw:true});
        if(!dbVender)
            return response.status(404).json({error:"User not found"});
        const status = await bcrypt.compare(password,dbVender.password);
        return status?response.status(201).json(generateToken(dbVender)):response.status(401).json({error:"your password in Incorrect"});
    }
    catch(err){
        console.log(err);
        return response.status(500).json({error:"Internal Server Error"});
    }
}