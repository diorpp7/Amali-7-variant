const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        await mongoose.connect('mongodb://localhost:27017/studentDB');
        console.log('Siz MongoDB-ga ulandingiz! ');
    } catch (error) {
        console.log('Ulanishda xato bo-ldi: ', error.message);
    }
};

module.exports = connectDB;