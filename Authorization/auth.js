import jwt, { decode } from 'jsonwebtoken';
import dotenv from 'dotenv'
dotenv.config();
const auth = (request, response, next) => {
    try {
        if (!request.headers.authorization)
            return response.status(409).json({ Error: "unauthorized access" });

        const token = request.headers.authorization.split(" ")[1];
        const decoded = jwt.verify(token, process.env.SECRET_KEY);

        console.log("authorization successfully");
        request.user = decoded;
        console.log(decoded);
        next()

    }
    catch (err) {
        console.log(err);
        return response.status(401).json({ error: "Unauthorized access" });
    }
}

export default auth;