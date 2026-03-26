import { Router } from "express";
import { signIn, signUp ,deleteAccount, getVenderById, getAllVender} from "../Controller/Vender.controller.js";
import auth from '../Authorization/auth.js'
import validVender from '../Authorization/vender.valid.js'

const router = Router();

router.post('/sign-up',signUp);
router.post('/sign-in',signIn);
router.delete('/delete',auth,validVender,deleteAccount);
router.get('/getVender/:id',getVenderById);
router.get('/allVender',getAllVender)

export default router;