const { Job } = require('../models');
const otpGenerator = require('otp-generator');
const bcrypt = require('bcrypt');
const sendEmail = require('../utils/email'); 

exports.createJob = async (req, res) => {
    try{
        
    } catch (error){
        res.status(500).json({
            error: error.message
        })
    }
};

exports.getOneJob = async (req, res) => {
  try {
    const job = await Job.findByPk(req.params.id);
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }
    return res.status(200).json({ data: job });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

exports.getAllJobs = async (req, res) => {
  try {
    const job = await Job.findAll();
    return res.status(200).json({ data: job });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

exports.createJob = async (req, res) => {
    try{

    } catch (error){
        res.status(500).json({
            error: error.message
        })
    }
};

exports.createJob = async (req, res) => {
    try{

    } catch (error){
        res.status(500).json({
            error: error.message
        })
    }
};

exports.createJob = async (req, res) => {
    try{

    } catch (error){
        res.status(500).json({
            error: error.message
        })
    }
};