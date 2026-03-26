import { Router } from "express";
import { addMileStone, getAllMileStone, updateMileStone } from "../Controller/milestone.controller.js";
import auth from "../Authorization/auth.js";
import validVender from "../Authorization/vender.valid.js";


const router = Router();

router.post('/addMileStone/:bookingId',auth,validVender,addMileStone)
router.put('/updateMileStone/:id',auth,validVender,updateMileStone);
router.get('/getallMileStone/:bookingId',auth,getAllMileStone);

export default router;