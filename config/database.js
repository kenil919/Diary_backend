const mongoose = require('mongoose');

const connectDB = async () =>{
    try{
        if(!process.env.MONGODB_URL){
            throw new Error('MONGODB_URL is missing from .env');
        }
    
        await mongoose.connect(process.env.MONGODB_URL);

        console.log('MongoDB Connected Successfully!');
    } catch (error){
        console.log('MongoDB Connection Failed: ', error.message);
        process.exit(1);
    }
};

module.exports = connectDB;