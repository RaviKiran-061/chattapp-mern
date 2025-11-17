import express from 'express';
import { signupController, loginController, logoutController, updateProfileImageController, checkAuthController, deleteAccountController, updateNameController } from '../controllers/auth.controller.js';
import { authMiddleware } from '../middlewares/auth.middleware.js';


const router = express.Router();

router.post('/signup', signupController);
router.post('/login', loginController);
router.post('/logout', logoutController);

router.put("/update-profile", authMiddleware, updateProfileImageController);

router.delete('/delete-account', authMiddleware, deleteAccountController);

router.put('/update-name', authMiddleware, updateNameController)

// checking for authenticated user for every refresh page
router.get('/check', authMiddleware, checkAuthController);


export default router;