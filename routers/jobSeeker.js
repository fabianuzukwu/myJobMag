// job seeker router

const router = require('express').Router()
const {SignUp,Login,verifyEmail,forgotPassword,resendOTP,resetPassword } = require('../controllers/jobSeeker.js')

const { SignUpValidator, loginValidator, verifyEmailValidator, forgotPasswordValidator, resendOTPValidator, resetPasswordValidator, validate } = require( '../middlewares/jobSeekerValidator.js' );


router.post('/signup', validate(SignUpValidator), SignUp)
router.post('/login', validate(loginValidator), Login)
router.post('/verify-email', validate(verifyEmailValidator), verifyEmail)
router.post('/forgot-password', validate(forgotPasswordValidator), forgotPassword)
router.post('/resend-otp', validate(resendOTPValidator), resendOTP)
router.post('/reset-password', validate(resetPasswordValidator), resetPassword)

module.exports = router