const Joi = require('joi')

exports.SignUpValidator = Joi.object({
    fullName: Joi.string()
        .trim()
        .min(3)
        .max(30)
        .required()
        .messages({
            'any.required': 'Full name is required',
            'string.empty': 'Full name cannot be empty',
            'string.min': 'Full name must be at least 3 characters',
            'string.max': 'Full name must not exceed 30 characters'
        }),

    email: Joi.string()
        .trim()
        .email()
        .required()
        .messages({
            'any.required': 'Email is required',
            'string.empty': 'Email cannot be empty',
            'string.email': 'Please enter a valid email address'
        }),

    password: Joi.string()
        .min(6)
        .max(30)
        .required()
        .messages({
            'any.required': 'Password is required',
            'string.empty': 'Password cannot be empty',
            'string.min': 'Password must be at least 6 characters',
            'string.max': 'Password must not exceed 30 characters'
        }),

    confirmPassword: Joi.string()
        .valid(Joi.ref('password'))
        .required()
        .messages({
            'any.required': 'Confirm password is required',
            'string.empty': 'Confirm password cannot be empty',
            'any.only': 'Passwords do not match'
        })
})

exports.loginValidator = Joi.object({
    email: Joi.string()
        .trim()
        .email()
        .required()
        .messages({
            'any.required': 'Email is required',
            'string.empty': 'Email cannot be empty',
            'string.email': 'Please enter a valid email address'
        }),

    password: Joi.string()
        .required()
        .messages({
            'any.required': 'Password is required',
            'string.empty': 'Password cannot be empty'
        })
})

exports.verifyEmailValidator = Joi.object({
    email: Joi.string()
        .trim()
        .email()
        .required()
        .messages({
            'any.required': 'Email is required',
            'string.empty': 'Email cannot be empty',
            'string.email': 'Please enter a valid email address'
        }),

    OTP: Joi.string()
        .pattern(/^[0-9]{6}$/)
        .required()
        .messages({
            'any.required': 'OTP is required',
            'string.empty': 'OTP cannot be empty',
            'string.pattern.base': 'OTP must contain exactly 6 digits'
        })
})

exports.forgotPasswordValidator = Joi.object({
    email: Joi.string()
        .trim()
        .email()
        .required()
        .messages({
            'any.required': 'Email is required',
            'string.empty': 'Email cannot be empty',
            'string.email': 'Please enter a valid email address'
        })
})

exports.resendOTPValidator = Joi.object({
    email: Joi.string()
        .trim()
        .email()
        .required()
        .messages({
            'any.required': 'Email is required',
            'string.empty': 'Email cannot be empty',
            'string.email': 'Please enter a valid email address'
        })
})

exports.resetPasswordValidator = Joi.object({
    email: Joi.string()
        .trim()
        .email()
        .required()
        .messages({
            'any.required': 'Email is required',
            'string.empty': 'Email cannot be empty',
            'string.email': 'Please enter a valid email address'
        })
})

exports.validate = (schema) => {
    return (req, res, next) => {

        const { error } = schema.validate(req.body)

        if (error) {
            return res.status(400).json({
                message: error.details[0].message
            })
        }

        next()
    }
}