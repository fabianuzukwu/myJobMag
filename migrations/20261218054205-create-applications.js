'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable('Applications', { 

   id: { 
    allowNull: false,
    type: Sequelize.UUID, 
    primaryKey: true 
    },
    jobId: { 
      type: Sequelize.UUID, 
      allowNull: false 
    },
    fullName: { 
      type: Sequelize.STRING, 
      allowNull: false 
    },
    email: { 
      type: Sequelize.STRING, allowNull: false 
    },
    phoneNumber: { 
      type: Sequelize.STRING
    },
    coverLetter: { 
      type: Sequelize.TEXT,
    },
    CV: { 
      type: Sequelize.JSON
    } ,
    status: {
      type: Sequelize.ENUM('pending', 'reviewed', 'shortlisted', 'rejected', 'hired'),
      allowNull: false
    }
    });
  },

  async down (queryInterface, Sequelize) {
   await queryInterface.dropTable('Applications')
  }
};
