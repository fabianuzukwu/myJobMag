'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Employer extends Model {
    static associate(models) {
      
  Employer.hasMany(models.Job, { foreignKey: 'employerId', as: 'jobs' });
}
    
  }
  Employer.init({
    id: {
      allowNull: false,
      primaryKey: true,
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4
    },
    companyName: {
      type: DataTypes.STRING,
      allowNull: false
    },
    fullName: {
      type: DataTypes.STRING,
      allowNull: false
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false
    },
    isEmailVerified: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false
    },
    otpCode: {
      type: DataTypes.STRING
    },
    otpExpiresAt: {
      type: DataTypes.DATE
    },
    registrationStep: {
      type: DataTypes.ENUM('account_created', 'email_verified', 'cac_submitted'),
      allowNull: false,
      defaultValue: 'account_created'
    },
    cacNumber: {
      type: DataTypes.STRING,
      unique: true
    },
    cacCertificate: {
      type: DataTypes.JSON
    },
    verificationStatus: {
      type: DataTypes.ENUM('not_submitted', 'pending', 'approved', 'rejected'),
      allowNull: false,
      defaultValue: 'not_submitted'
    },
    verifiedAt: {
      type: DataTypes.DATE
    },
    accountStatus: {
      type: DataTypes.ENUM('active', 'suspended'),
      allowNull: false,
      defaultValue: 'active'
    },
    createdAt: {
      allowNull: false,
      type: DataTypes.DATE
    },
    updatedAt: {
      allowNull: false,
      type: DataTypes.DATE
    }
  }, {
    sequelize,
    modelName: 'Employer',
    tableName: 'Employers',
    timestamps: true
  });
  return Employer;
};