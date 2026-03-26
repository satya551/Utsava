import { Router } from "express";
import { addService, deleteService, getAllService, getServiceById, updateService } from "../Controller/service.controller.js";
import auth from "../Authorization/auth.js";
import validVender from "../Authorization/vender.valid.js"

const router = Router();
router.post('/add',auth,validVender,addService)
router.put('/update/:id',auth,validVender,updateService);
router.delete('/delete/:id',auth,validVender,deleteService);
router.get('/getall',auth,getAllService);
router.get('/getservice/:id',auth,getServiceById);

export default router;