const { Employer } = require('../models');
const otpGenerator = require('otp-generator');
const bcrypt = require('bcrypt');
const sendEmail = require('../utils/email'); 


exports.createEmployers = async (req, res) => {
  try {
    const { companyName, fullName, email, password, confirmPassword } = req.body;

    if (!companyName || !fullName || !email || !password || !confirmPassword) {
      return res.status(400).json({ error: 'All fields are required' });
    }
    if (password !== confirmPassword) {
      return res.status(400).json({ error: 'Passwords do not match' });
    }

    const existingEmployer = await Employer.findOne({ where: { email } });
    if (existingEmployer) {
      return res.status(409).json({ error: 'Email already exists' });
    }

    const otp = otpGenerator.generate(6, {
      digits: true,
      lowerCaseAlphabets: false,
      upperCaseAlphabets: ffalse,
      specialChars: false
    });
    const otpExpiresAt = new Date(Date.now() + 10 * 60 * 1000);
    const hashedPassword = await bcrypt.hash(password, 10);

    const employer = await Employer.create({
      companyName,
      fullName,
      email,
      password: hashedPassword,
      otpCode: otp,
      otpExpiresAt
    });

    await sendEmail({
      subject: 'Verify your account',
      htmlContent: `<p>Hello ${fullName}, your verification code is <b>${otp}</b>. It expires in 10 minutes.</p>`,
      name: fullName,
      email: employer.email,
    });

    return res.status(201).json({
      message: 'Account created. Check your email for the OTP.',
      data: { id: employer.id, email: employer.email }
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ error: error.message });
  }
};

exports.verifyEmployer = async (req, res) => {
  try {
    const { email, otp } = req.body;

    const employer = await Employer.findOne({ where: { email } });
    if (!employer) {
      return res.status(404).json({ message: 'Employer not found' });
    }
    if (employer.isEmailVerified) {
      return res.status(400).json({ message: 'Email already verified' });
    }
     if (otp !== employer.otpCode) {
            return res.status(400).json ({
                message: 'Invalid OTP.'
            }) 
    }
    if (employer.otpExpiresAt < new Date()) {
      return res.status(400).json({ message: 'OTP has expired. Request another one.' });
    }

    employer.isEmailVerified = true;
    employer.registrationStep = 'email_verified';
    employer.otpCode = null;
    employer.otpExpiresAt = null;
    await employer.save();

    return res.status(200).json({
      message: 'Email verified successfully',
      data: {
        id: employer.id,
        fullName: employer.fullName,
        companyName: employer.companyName,
        email: employer.email,
        registrationStep: employer.registrationStep
      }
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: error.message });
  }
};

exports.submitCaC = async (req, res) => {
  try {
    const { CaCNumber, CaCCertificate } = req.body;

    if (!companyName || !CaCNumber || !CaCCertificate) {
      return res.status(400).json({ message: 'All fields are required' });
    }
    if (!req.file) {
      return res.status(400).json({ message: 'CAC certificate is required' });
    }

    const employer = await Employer.findOne({ where: { email } });
    if (!employer) {
      return res.status(404).json({ message: 'Employer not found' });
    }
    if (!employer.isEmailVerified) {
      return res.status(403).json({ message: 'Please verify your email first' });
    }

    const savedCac = await Employer.findOne({ where: { cacNumber } });
    if (savedCac && savedCac.id !== employer.id) {
      return res.status(409).json({ message: 'This CAC number is already registered' });
    }

    employer.companyName = companyName;
    employer.cacNumber = cacNumber;
    employer.cacCertificate = {
      filename: req.file.filename,
      path: req.file.path,
      mimetype: req.file.mimetype
    };
    employer.registrationStep = 'cac_submitted';
    employer.verificationStatus = 'pending';
    await employer.save();

    return res.status(200).json({
      message: 'CAC details submitted. Your company is pending verification.',
      data: {
        id: employer.id,
        registrationStep: employer.registrationStep,
        verificationStatus: employer.verificationStatus
      }
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: error.message });
  }
};

exports.login = async (req, res) => {
    try{
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: 'Email and password are required' });
        }

        const employer = await Employer.findOne({ where: { email } });
        const correctPassword = await bcrypt.compare(password, employer.password);
        
        if (!employer || !correctPassword) {return res.status(401).json({
             message: 'Invalid email or password' 
            });
        }


        const token = jwt.sign(
            { id: employer.id, email: employer.email },
            process.env.JWT_SECRET,
            { expiresIn: '1h' }
        );

        return res.status(200).json({ message: 'Login successful', token, data: {
            id: employer.id,
            fullName: employer.fullName,
            email: employer.email,
            companyName: employer.companyName,
            registrationStep: employer.registrationStep
        }
        });
    }
    catch (error) {
        console.log(error);
        return res.status(500).json({ message: error.message });
    }
};


exports.resendOTP = async (req, res) => { 
    try{
        const { email } = req.body;

        if(!email) {
            return res.status(400).json({ message: 'Email is required' });
        }

        const employer = await Employer.findOne({ where: { email } });
        if(!employer) {
            return res.status(404).json({ message: 'Account not found' });
        }

    }
    catch (error) {
        console.log(error);
        return res.status(500).json({ message: error.message });
    }
};


exports.forgotPassword = async (req, res) => {
    try{
        const { email } = req.body;

        if(!email) {
            return res.status(400).json({
                message: 'Email is required'
            });
        }

        const employer = await Employer.findOne({ where: { email } });
        if(!employer) {
            return res.status(404).json({ message: 'Account not found' });
        }

        const otp = otpGenerator.generate(6, {
        digits: true,
        lowerCaseAlphabets: false,
        upperCaseAlphabets: false,
        specialChars: false
    }); 
    
    const otpExpiresAt = new Date(Date.now() + 10 * 60 * 1000);
    employer.otpCode = otp;
    employer.otpExpiresAt = otpExpiresAt;
    await employer.save();

    await sendEmail({ 
        subject: 'Password Reset Request',
        htmlContent: `<p>Hello ${employer.fullName}, your password reset code is <b>${otp}</b>. It expires in 10 minutes.</p>`,
        name: employer.fullName,
        email: employer.email
    });
    res.status(200).json({ message: 'Password reset OTP sent to your email' });
    }
    catch (error){
        return res.status(500).json({ message: error.message });
    }
};

exports.resetPassword = async (req, res) => {
    try{
        const { email, otp, newPassword, confirmNewPassword } = req.body;
        const { id } = req.params;
         if (!email || !otp || !newPassword || !confirmNewPassword) {
            return res.status(400).json({ message: 'All fields are required' });
        }

        if(newPassword !== confirmNewPassword) {
            return res.status(400).json({ message: 'Passwords do not match' });
        }

        const employer = await Employer.findOne({ where: { email } });
        if(!employer) {
            return res.status(404).json({ message: 'Account not found' });
        }

        if(otp !== employer.otpCode) {
            return res.status(400).json({ message: 'Invalid OTP' });
        }

        if (employer.otpExpiresAt < new Date()) {
            return res.status(400).json({ message: 'OTP has expired. Request another one.' });
        }

        const saltedRounds = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(newPassword, saltedRounds);
        employer.password = hashedPassword;
        employer.otpCode = null;
        employer.otpExpiresAt = null;
        await employer.save();

        return res.status(200).json({ message: 'Password reset successfully' });

    } catch (error){
        return res.status(500).json({
            message: error.message
        })
    }

}

exports.changePassword = async (req, res) => {
  try{
    const { id } = req.employer;
    const { oldPassword, newPassword, confirmNewPassword} = req.body;

    if (newPassword !== confirmNewPassword){
      return res.status(400).json({
        message: 'New passwords do not match'
      });
    }

    const employer = await Employer.findByPk(id);
    if (!employer) {
      return res.status(404).json({
        message: 'Account not found',
      });
    }

     const correctPassword = await bcrypt.compare(oldPassword, employer.password);
     if(!correctPassword) {
      return res.status(400).json({
        message: "Old Password is Incorrect"
      })
     }

     const isSamePassword = await bcrypt.compare(newPassword, employer.password);
     if(!isSamePassword) {
      return res.status(400).json({
        message: "New Password must be different from your old password"
      })
     }

    const saltedRounds = await bcrypt.genSalt(10);
     employer.password = await bcrypt.hash(newPassword, saltedRounds);
     await employer.save();

     res.status(200).json({
      message: "Password changed successfully"
     });
  } catch (error) {
    res.status(500).json({
      message: error.message
    })
  }
};
exports.getAllEmployers = async (req, res) => {
  try {
    const employers = await Employer.findAll({
      attributes: { exclude: ['password', 'otpCode', 'otpExpiresAt'] }
    });
    return res.status(200).json({ data: employers });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

exports.getOneEmployer = async (req, res) => {
  try {
    const employer = await Employer.findByPk(req.params.id, {
      attributes: { exclude: ['password', 'otpCode', 'otpExpiresAt'] }
    });
    if (!employer) {
      return res.status(404).json({ message: 'Employer not found' });
    }
    return res.status(200).json({ data: employer });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

