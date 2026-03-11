import express from 'express';
import { login, registerUser } from '../controllers/authController.js';
import protect from '../middlewares/authMiddleware.js';

const authRouter = express.Router();

authRouter.post('/register', registerUser);
authRouter.post('/login', login);
authRouter.get('/me', protect, (req, res)=>{
    res.json(req.user)
})

export default authRouter;