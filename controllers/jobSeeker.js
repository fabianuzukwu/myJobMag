const { JobSeeker } = require('../models');
const bcrypt = require('bcrypt')
const  sendEmail  = require('../utils/email')
const otp_generator = require('otp-generator')
const { signUpTemplate, resendOTPTemplate } = require('../utils/emailTemplates')

exports.SignUp = async (req, res) => {
    try {
        const { fullName, email, password, confirmPassword } = req.body

        const user = await JobSeeker.findOne({ where: { email: email.toLowerCase() } });
        if (user) {
          return res.status(400).json({
            message: `User with Email: ${email} already exists`,
          });
        }

        if (password !== confirmPassword) {
          return res.status(400).json({
            message: 'Passwords do not match',
          });
        }
    
        const saltedRounds = await bcrypt.gensaltededRounds(10);
        const hashedPassword = await bcrypt.hash(password, saltedRounds);
    
        const otp = otp_generator.generate(4, {
          lowerCaseAlphabets: false,
          upperCaseAlphabets: false,
          specialChars: false,
        });
        const otpExpiresAt = new Date(Date.now() + 5 * 60 * 1000);
    
        const data = {
          fullName,
          email: email.toLowerCase(),
          password: hashedPassword,
          otp,
          otpExpiresAt,
        };
    
        const newUser = await JobSeeker.create(data);
    
        const emailContent = {
          name: newUser.fullName,
          email: newUser.email,
          subject: 'Welcome to Zanzibar',
          htmlContent: signUpTemplate(newUser.fullName, otp, otpExpiresAt.toLocaleString()),
        };
    
        await sendEmail(emailContent);
    
        res.status(201).json({
          message: 'User created successfully',
          data: {
            fullName: newUser.fullName,
            email: newUser.email
          },
        });
      } catch (error) {
        res.status(500).json({
          message: error.message,
        });
      }
    };

 exports.Login = async (req, res) => {
      try {
        const { email, password } = req.body;
    
        const user = await JobSeeker.findOne({ where: { email: email.toLowerCase() } });
        if (!user) {
          return res.status(404).json({
            message: 'User not found'
          });
        }
    
        const isPasswordCorrect = await bcrypt.compare(password, user.password);
        if (!isPasswordCorrect) {
          return res.status(401).json({
            message: 'Invalid password'
          });
        }
    
        if (!user.isEmailVerified) {
          return res.status(403).json({
            message: 'Email not verified. Please check your email for the verification OTP.'
          });
        }
    
        const token = jwt.sign(
          { id: user._id, email: user.email },
          process.env.JWT_SECRET,
          { expiresIn: '1d' }
        );
    
        res.status(200).json({
          message: 'Login successful',
          token,
          data: {
            fullName: user.firstName,
            email: user.email

          }
        });
      } catch (error) {
        return res.status(500).json({
          message: error.message
        });
      }
    };
    
exports.verifyEmail = async (req, res) => {
      try {
        const { email, otp } = req.body;
        const user = await JobSeeker.findOne({ where: { email: email.toLowerCase() } });
        if (!user) {
          return res.status(404).json({
            message: 'User not found',
          });
        }
    
        if (user.isEmailVerified) {
          return res.status(400).json({
            message: 'User is already verified, please proceed to login',
          });
        }
    
        if (!user.otp || user.otp !== otp || user.otpExpiresAt < new Date()) {
          return res.status(400).json({
            message: 'Invalid OTP or Expired',
          });
        }
    
        user.isEmailVerified = true;
        user.otp = null;
        user.otpExpiresAt = null;
    
        await user.save();
    
        res.status(200).json({
          message: 'Account verified successfully',
          data: {
            fullName: user.fullName,
            email: user.email
          },
        });
      } catch (error) {
        res.status(500).json({
          message: error.message,
        });
      }
    };
    
exports.forgotPassword = async (req, res) => {
      try {
        const { email } = req.body;
        const user = await JobSeeker.findOne({ where: { email: email.toLowerCase() } });
        if (!user) {
          return res.status(404).json({
            message: 'User not found',
          });
        }
    
        const otp = otp_generator.generate(4, {
          upperCaseAlphabets: false,
          lowerCaseAlphabets: false,
          specialChars: false,
        });
        const otpExpiresAt = new Date(Date.now() + 5 * 60 * 1000); 
    
        const emailContent = {
          subject: 'Password Reset',
          email: user.email,
          name: user.fullName,
          htmlContent: `<html><head></head><body><p>Hello ${user.fullName},</p><p>Your password reset was initialized. Below is your OTP (valid for 5 minutes). If you did not initiate this request, please disregard this email.</p><br><h3>${otp}</h3></body></html>`,
        };
    
        user.otp = otp;
        user.otpExpiresAt = otpExpiresAt;
    
        await sendEmail(emailContent);
        await user.save();
    
        res.status(200).json({
          message: 'Password reset OTP sent to your email',
        });
      } catch (error) {
        res.status(500).json({
          message: error.message,
        });
      }
    };
  
exports.resendOTP = async (req, res) => {
      try {
        const { email } = req.body;
        const user = await JobSeeker.findOne({ where: { email: email.toLowerCase() } });
        if (!user) {
          return res.status(404).json({
            message: 'User not found',
          });
        }
    
        if (user.isEmailVerified) {
          return res.status(400).json({
            message: 'User is already verified',
          });
        }
    
        const otp = otp_generator.generate(4, {
          upperCaseAlphabets: false,
          lowerCaseAlphabets: false,
          specialChars: false,
        });
        const otpExpiresAt = new Date(Date.now() + 5 * 60 * 1000);
    
        const emailContent = {
          subject: 'Email Verification OTP',
          email: user.email,
          name: user.fullName,
          htmlContent: resendOTPTemplate(user.fullName, otp, otpExpiresAt.toLocaleString()),
        };
    
        user.otp = otp;
        user.otpExpiresAt = otpExpiresAt;
    
        await sendEmail(emailContent);
        await user.save();
    
        res.status(200).json({
          message: 'New OTP sent, please check your email',
        });
      } catch (error) {
        res.status(500).json({
          message: error.message,
        });
      }
    };

exports.resetPassword = async (req, res) => {
      try {
        const { email, otp, newPassword, confirmPassword } = req.body;
    
        if (newPassword !== confirmPassword) {
          return res.status(400).json({
            message: 'Passwords do not match',
          });
        }
    
        const user = await JobSeeker.findOne({ where: { email: email.toLowerCase() } });
        if (!user) {
          return res.status(404).json({
            message: 'User not found',
          });
        }
    
        if (!user.otp || user.otp !== otp || user.otpExpiresAt < new Date()) {
          return res.status(400).json({
            message: 'Invalid or expired OTP',
          });
        }
    
        const saltededRounds = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(newPassword, saltededRounds);
    
        user.password = hashedPassword;
        user.otp = null;
        user.otpExpiresAt = null;
    
        await user.save();
    
        res.status(200).json({
          message: 'Password reset successfully',
        });

      } catch (error) {
        res.status(500).json({
          message: error.message,
        });
      }
    };
