'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
   await queryInterface.createTable('Jobs', {
     id: { 
      type: Sequelize.UUID, 
      defaultValue: Sequelize.UUIDV4, 
      primaryKey: true 
    },
    employerId: { 
      type: Sequelize.UUID, 
      allowNull: false 
    },
    title: { 
        type: Sequelize.STRING, 
        allowNull: false 
    },
    description: { 
        type: Sequelize.TEXT, 
        allowNull: false },

    location: {
       type: Sequelize.STRING
    },
    jobType: {
      type: Sequelize.ENUM('full_time', 'part_time', 'contract', 'internship'),
      allowNull: false,
    },
    salary: {
     type: Sequelize.STRING
    },
     status: { 
        type: Sequelize.ENUM('open', 'closed'), 
        allowNull: false, 
    }
   });
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.dropTable('Jobs')
  }
};
