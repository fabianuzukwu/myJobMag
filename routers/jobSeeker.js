// job seeker router

const router = require('express').Router
const {
    SignUp,
    Login,
    verifyEmail,
    forgotPassword,
    resendOTP,
    resendPassword
} = require('../controllers/jobSeeker.js')

const {
     SignUp,
    Login,
    verifyEmail,
    forgotPassword,
    resendOTP,
    resendPassword,
    validate
} = require('../middleware/jobSeekerValidator.js')


post('signup', validate(SignUp), SignUp)
post('login', validate(Login), Login)
post('verify-email', validate(verifyEmail), verifyEmail)
post('forgot-password', validate(forgotPassword), forgotPassword)
post('resend-otp', validate(resendOTP), resendOTP)
post('resend-password', validate(resendPassword), resendPassword)

module.exports = router