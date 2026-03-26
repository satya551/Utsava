import express from 'express';
import bodyParser from 'body-parser';

import './Association/association.js'

import UserRouter from './Route/user.route.js'
import VenderRouter from './Route/vender.route.js'
import ServiceRouter from './Route/service.route.js'
import MileStoneRouter from './Route/milestone.route.js'
import BookingsRouter from './Route/bookings.route.js'
import Service from './Model/service.model.js';

Service.sync({alter:true});

const app = express();
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use('/users', UserRouter);
app.use('/venders', VenderRouter);
app.use('/service', ServiceRouter);
app.use('/milestone', MileStoneRouter);
app.use('/booking', BookingsRouter);

app.listen(3000, () => console.log("Server started.."));
