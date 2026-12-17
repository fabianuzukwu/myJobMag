'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Employers', {
      id: {
        allowNull: false,
        primaryKey: true,
        type: Sequelize.UUID,
      },
      companyName: {
        type: Sequelize.STRING,
        allowNull: false
      },
      fullName: {
        type: Sequelize.STRING,
        allowNull: false
      },
      email: {
        type: Sequelize.STRING,
        allowNull: false,
        unique: true
      },
      password: {
        type: Sequelize.STRING,
        allowNull: false
      },
      isEmailVerified: {
        type: Sequelize.BOOLEAN,
        allowNull: false,
      },
      otp: {
        type: Sequelize.STRING
      },
      otpExpiresAt: {
        type: Sequelize.DATE
      },
      registrationStep: {
        type: Sequelize.ENUM('account_created', 'email_verified', 'cac_submitted'),
        allowNull: false,
      },
      cacNumber: {
        type: Sequelize.STRING,
        unique: true
      },
      cacCertificate: {
        type: Sequelize.JSON
      },
      verificationStatus: {
        type: Sequelize.ENUM('not_submitted', 'pending', 'approved', 'rejected'),
        allowNull: false,
      },
      verifiedAt: {
        type: Sequelize.DATE
      },
      accountStatus: {
        type: Sequelize.ENUM('active', 'suspended'),
        allowNull: false,
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE
      }
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('Employers');
  }
};