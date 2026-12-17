const router = require('express').Router();
const upload = require('../middlewares/multer');
const { createEmployers, verifyEmployer, getAllEmployers, getOneEmployer, resendOTP, forgotPassword, submitCaC, changePassword, login } = require('../controllers/employer');
const { createEmployerValidation, sendOTP, verifyOTPValidation, loginValidation, forgotPasswordValidation, submitCaCValidation, changePasswordValidation, validate } = require('../middlewares/employerValidator')


router.post('/createEmployers', upload.single('cacCertificate'), validate(createEmployerValidation), createEmployers);
router.post('/verifyEmployer', validate(verifyOTPValidation), verifyEmployer);
router.post('/resendOTP', validate(sendOTP), resendOTP);
router.post('/login', validate(loginValidation), login);
router.post('/forgotPassword', validate(forgotPasswordValidation), forgotPassword);
router.post('/submitCaC', upload.single('cacCertificate'), validate(submitCaCValidation), submitCaC);
router.post('/changePassword', validate(changePasswordValidation), changePassword);
router.get('/getAllEmployers', getAllEmployers);
router.get('/getOneEmployer/:id', getOneEmployer);


module.exports = router;