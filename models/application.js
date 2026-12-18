'use strict';
const { Model } = require( 'sequelize' );
module.exports = ( sequelize, DataTypes ) => {
  class Application extends Model {
    static associate ( models ) {
      Application.belongsTo( models.Job, { foreignKey: 'jobId', as: 'job' } );
    }
  }
  Application.init( {
    id: {
      type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true
    },
    jobId: {
      type: DataTypes.UUID, allowNull: false
    },
    fullName: {
      type: DataTypes.STRING, allowNull: false
    },
    email: {
      type: DataTypes.STRING, allowNull: false
    },
    phoneNumber: {
      type: DataTypes.STRING
    },
    yearsOfExperience: {
      type: DataTypes.INTEGER,
    },
    coverLetter: {
      type: DataTypes.TEXT
    },
    CV: {
      type: DataTypes.JSON
    },
    status: {
      type: DataTypes.ENUM( 'pending', 'reviewed', 'shortlisted', 'rejected', 'hired' ),
      allowNull: false,
      defaultValue: 'pending'
    }
  }, {
    sequelize,
    modelName: 'Application',
    tableName: 'Applications',
    timestamps: true,
    indexes: [ { unique: true, fields: [ 'jobId', 'email' ] } ]
  } );
  return Application;
};
