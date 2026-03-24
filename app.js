import express from 'express';
import bodyParser from 'body-parser';
import './dbConfig/dbconfig.js'

import UserRouter from './Route/user.route.js'
import VenderRouter from './Route/vender.route.js'
import auth from './Authorization/auth.js';

const app = express();
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({extended:true}));
app.use('/users',UserRouter);
app.use('/venders',VenderRouter);
app.post('/add',auth)

app.listen(3000,()=>{
    console.log("server started....");
})