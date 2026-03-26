import { Router } from "express";
import { deleteAccount, getAllUser, getUserById, signIn, signUp } from "../Controller/user.controller.js";
import auth from '../Authorization/auth.js'
import validVender from '../Authorization/vender.valid.js'
import validUser from '../Authorization/user.valid.js'
import validAdmin from '../Authorization/admin.valid.js'


const router = Router();

router.post('/sign-up',signUp)
router.post('/sign-in',signIn);
router.delete('/delete',deleteAccount);
router.get('/allUsers',auth,validAdmin,getAllUser);
router.get('/userAccount/:id',auth,validUser,getUserById);

export default router;