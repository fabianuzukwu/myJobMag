'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Job extends Model {
    static associate(models) {
      Job.belongsTo(models.Employer, { foreignKey: 'employerId', as: 'employer' });
      Job.hasMany(models.Application, { foreignKey: 'jobId', as: 'applications' });
    }
  }
  Job.init({
    id: { 
      type: DataTypes.UUID, 
      defaultValue: DataTypes.UUIDV4, 
      primaryKey: true 
    },
    employerId: { 
      type: DataTypes.UUID, 
      allowNull: false 
    },
    title: { 
        type: DataTypes.STRING, 
        allowNull: false 
    },
    jobCategory: {
      type: DataTypes.STRING,
      allowNull: false
    },
    description: { 
        type: DataTypes.TEXT, 
        allowNull: false },

    location: {
       type: DataTypes.STRING
    },
    keyRequirements: {
      type: DataTypes.STRING,
      allowNull: false
    },
    workArrangement: {
      type: DataTypes.ENUM('full_time', 'part_time', 'contract', 'internship', 'hybrid'),
      allowNull: false,
     defaultValue: 'full_time'
    },
    salary: {
     type: DataTypes.STRING
    },
     status: { 
        type: DataTypes.ENUM('open', 'closed'), 
        allowNull: false, 
        defaultValue: 'open' 
    }
  }, { 
    sequelize, 
    modelName: 'Job', 
    tableName: 'Jobs', 
    timestamps: true 
});
  return Job;
};