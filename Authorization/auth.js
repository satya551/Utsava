import jwt from 'jsonwebtoken';
import dotenv from 'dotenv'
dotenv.config();
const auth = (request, response, next) => {
    try {
        if (request.headers.authorization) {
            const token = request.headers.authorization.split(" ")[1];
            const status = jwt.verify(token, process.env.SECRET_KEY);
            if (status)
                console.log("authorization successfully");
                next()
            return response.status(409).json({ Error: "unauthorized access" });
        }
        else {
            throw new Error();
        }
    }
    catch(err){
        console.log(err);
        return response.status(401).json({error:"Unauthorized access"});
    }
}

export default auth;