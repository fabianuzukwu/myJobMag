require('dotenv').config()

const express = require('express')

const app = express()
const PORT = process.env.PORT
const sequelize = require('./config/database')
const cors = require('cors')
const morgan = require('morgan')
const employerRouter = require('./routers/employer');
const jobRouter = require('./routers/job')
const jobSeekerRouter = require('./routers/jobSeeker')


app.use(cors({
    origin: "*"
}))

app.use(express.json());
app.use(morgan('dev'))




app.use(jobSeekerRouter)
app.use(employerRouter);




const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log('Database connected successfully');
  } catch (error) {
    console.log('Unable to connect to database:', error.message);
  }
};

connectDB();





app.listen(PORT, () => {
    console.log(`Server is running on port:${PORT}`)
})