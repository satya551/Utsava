import Vender from "../Model/vender.model.js";
import bcrypt from "bcryptjs";
import jwt from 'jsonwebtoken'
import dotenv from 'dotenv'
dotenv.config();

export const signUp = async (request, response, next) => {
    try {
        let { name, email, password, phone, location, role } = request.body;
        if(!email || !password || !name || !phone || !location || !role)
            return response.status(400).json({message:"please fill required details"});
        const dbVender = await Vender.findOne({ where: { email }, raw: true });
       
        if (dbVender)
            return response.status(409).json({ error: "email already used" });
        const saltkey = await bcrypt.genSalt(10);
        password = await bcrypt.hash(password, saltkey);
        const vender = await Vender.create({ name, email, password, phone, location, role });
        return response.status(201).json({ message: "Accounted Created", vender });

    }
    catch (err) {
        console.log(err)
        return response.status(501).json({ error: "Internal Server Error" });
    }
}

const generateToken = (dbVender) => {
    console.log(dbVender.id)
    const payload = { email: dbVender.email, role: dbVender.role ,id:dbVender.id};
    const token = jwt.sign(payload, process.env.SECRET_KEY, { expiresIn: "30m" });
    return token;
}

export const signIn = async (request, response, next) => {
    try {
        let { email, password } = request.body
        if(!email || !password)
            return response.status(400).json({message:"please fill required details"});
        const dbVender = await Vender.findOne({ where: { email }});
         console.log(dbVender.dataValues)
        if (!dbVender)
            return response.status(404).json({ error: "User not found" });
        const status = await bcrypt.compare(password, dbVender.password);
        return status ? response.status(201).json(generateToken(dbVender)) : response.status(401).json({ error: "your password in Incorrect" });
    }
    catch (err) {
        console.log(err);
        return response.status(500).json({ error: "Internal Server Error" });
    }
}

export const deleteAccount = async (request, response, next) => {
    try {
        const { email, password } = request.body;
        if(!email || !password)
            return response.status(400).json({message:"please fill required details"});
        const dbVender = await Vender.findOne({ where: { email } ,raw:true});
        if (!dbVender)
            return response.status(404).json({ message: "your email is incorrect" });
        const status = await bcrypt.compare(password, dbVender.password);
        if (status) {
            const deletedVendors = await Vender.destroy({ where: { email } });
            return response.status(201).json({ message: "Account deleted Successfully", deletedVendors });
        }
        else {
            return response.status(403).json({ error: "your password and email did not match" });
        }

    }
    catch (err) {
        console.log(err);
        return response.status(501).json({ error: "Internal server Error" });
    }
}

export const getAllVender = async (request,response,next)=>{
    try{
        const venders = await Vender.findAll({raw:true});
        if(!venders)
            return response.status(404).json({message:"no vender found"});
        return response.status(201).json(venders);
    }
    catch(err){
        console.log(err);
        return response.status(501).json({message:"Internal Server Error"});
    }
};
export const getVenderById = async (request,response,next)=>{
    try{
        const {id} = request.params;
        const vender = await Vender.findByPk(id);
        if(!vender)
            return response.status(404).json({message:"Request Responsen not found"});
        return response.status(201).json(vender)
    }
    catch(err){
        console.log(err);
        return response.status(501).json({message:"Internal Server Error"});
    }
}