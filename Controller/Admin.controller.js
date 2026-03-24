import Admin from "../Model/admin.model.js";
import bcrypt from "bcryptjs";
import dotenv from 'dotenv'
import jwt from 'jsonwebtoken'

export const signIn = async (request, response, next) => {
    try {
        const { email, password } = request.body;
        const DbAdmin = await Admin.findOne({where:{email},raw:true});
        if(!DbAdmin)
            return response.status(404).json({message:"user email is Invalid"});
        return (password==DbAdmin.password) ? response.status(201).json(generateToken(DbAdmin)):response.staus(409).json({error:"Unautorized access"})
    }
    catch(err){
        console.log(err);
        return response.status(501).json({error:"Internal Server Error"});
    }
}
const generateToken = (dbUAdmin)=>{
    const payload = {email:dbUAdmin.email,password:dbUAdmin.password};
    const token =   jwt.sign(payload,process.env.SECRET_KEY,{expiresIn:"60m"});
    return token;
}