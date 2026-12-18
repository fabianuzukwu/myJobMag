const Joi = require('joi');

exports.createEmployerValidation = Joi.object({
    CompanyName: Joi.string().trim().pattern(new RegExp("^[\\p{L}]+([\\s'\\-\\.][\\p{L}]+)*$", "u")).required()
    .messages({ "any.required": "Company Name is required",
            "string.empty": "Company Name cannot be empty",
            "string.pattern.base": "Company Name must contain only letters, spaces, hyphens, apostrophes, and periods"
        }),
    fullName: Joi.string().trim().pattern(new RegExp("^[\\p{L}]+([\\s'\\-\\.][\\p{L}]+)*$", "u")).required()
    .messages({
            "any.required": "Full Name is required",
            "string.empty": "Full Name cannot be empty",
            "string.pattern.base": "Full Name must contain only letters, spaces, hyphens, apostrophes, and periods"
        }),
         email: Joi.string().trim().email().required()
         .messages({
            "any.required": "Email is required",
            "string.empty": "Email cannot be empty",
            "string.email": "Email must be a valid email address"
        }),
        password: Joi.string().pattern(new RegExp('^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[@$!%*?&])[A-Za-z\\d@$!%*?&]{8,}$')).required()
        .messages({
            "any.required": "Password is required",
            "string.empty": "Password is not allowed to be empty",
            "string.pattern.base": "Password must contain at least a Lowercase, Uppercase,Digit and a Special Character and must be at least 8 Characters"
        }),
        confirmPassword: Joi.string().pattern(new RegExp('^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[@$!%*?&])[A-Za-z\\d@$!%*?&]{8,}$')).required()
        .messages({
            "any.required": "Confirm Password is required",
            "string.empty": "Confirm Password is not allowed to be empty",
            "string.pattern.base": "Confirm Password must contain at least a Lowercase, Uppercase,Digit and a Special Character and must be at least 8 Characters"}),

});

exports.sendOTP = Joi.object({
    email: Joi.string().trim().email().required()
         .messages({
            "any.required": "Email is required",
            "string.empty": "Email cannot be empty",
            "string.email": "Email must be a valid email address"
        }),
});

exports.verifyOTPValidation = Joi.object({
    email: Joi.string().trim().email().required()
         .messages({
            "any.required": "Email is required",
            "string.empty": "Email cannot be empty",
            "string.email": "Email must be a valid email address"
        }),

    otp: Joi.string().length(6).pattern(/^[0-9]+$/).required()
    .messages({
        "any.required": "OTP is required",
            "string.empty": "OTP is not allowed to be empty",
            "string.length": "OTP must contain exactly 6 digits",
            "string.pattern.base": "OTP must contain both number and letters"})
});

exports.submitCaCValidation = Joi.object({
    CaCNumber: Joi.string().trim().email().required()
         .messages({
            "any.required": " CaC Number is required",
            "string.empty": " CaC Number cannot be empty"
        }),

});

exports.loginValidation = Joi.object({
    email: Joi.string().trim().email().required()
         .messages({
            "any.required": "Email is required",
            "string.empty": "Email cannot be empty",
            "string.email": "Email must be a valid email address"
        }),
        password: Joi.string().pattern(new RegExp('^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[@$!%*?&])[A-Za-z\\d@$!%*?&]{8,}$')).required()
        .messages({
            "any.required": "Password is required",
            "string.empty": "Password is not allowed to be empty",
            "string.pattern.base": "Password must contain at least a Lowercase, Uppercase,Digit and a Special Character and must be at least 8 Characters"
        }),
});

exports.forgotPasswordValidation = Joi.object({
    email: Joi.string().trim().email().required()
         .messages({
            "any.required": "Email is required",
            "string.empty": "Email cannot be empty",
            "string.email": "Email must be a valid email address"
        }),
});

exports.resetPasswordvalidation = Joi.object({
   email: Joi.string().trim().email().required()
         .messages({
            "any.required": "Email is required",
            "string.empty": "Email cannot be empty",
            "string.email": "Email must be a valid email address"
        }),
        newPassword: Joi.string().pattern(new RegExp('^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[@$!%*?&])[A-Za-z\\d@$!%*?&]{8,}$')).required()
        .messages({
            "any.required": "New Password is required",
            "string.empty": "New Password is not allowed to be empty",
            "string.pattern.base": "New Password must contain at least a Lowercase, Uppercase,Digit and a Special Character and must be at least 8 Characters"
        }),
        confirmPassword: Joi.string().pattern(new RegExp('^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[@$!%*?&])[A-Za-z\\d@$!%*?&]{8,}$')).required()
        .messages({
            "any.required": "Confirm Password is required",
            "string.empty": "Confirm Password is not allowed to be empty",
            "string.pattern.base": "Confirm Password must contain at least a Lowercase, Uppercase,Digit and a Special Character and must be at least 8 Characters"}),

});

exports.changePasswordValidation = Joi.object({
        password: Joi.string().pattern(new RegExp('^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[@$!%*?&])[A-Za-z\\d@$!%*?&]{8,}$')).required()
        .messages({
            "any.required": "Password is required",
            "string.empty": "Password is not allowed to be empty",
            "string.pattern.base": "Password must contain at least a Lowercase, Uppercase,Digit and a Special Character and must be at least 8 Characters"
        }),
        confirmPassword: Joi.string().pattern(new RegExp('^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[@$!%*?&])[A-Za-z\\d@$!%*?&]{8,}$')).required()
        .messages({
            "any.required": "Confirm Password is required",
            "string.empty": "Confirm Password is not allowed to be empty",
            "string.pattern.base": "Confirm Password must contain at least a Lowercase, Uppercase,Digit and a Special Character and must be at least 8 Characters"}),
});



exports.validate = (schema) => {
    return(req, res, next)=> {
        const { error } = schema.validate(req.body);
        if(error) {
            return res.status(400).json({
                message: error.details[0].message
            });
        }
        next();
    };
};



