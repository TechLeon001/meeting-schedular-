const mongoose = require('mongoose');

const dbConfig = {
    url: 'mongodb://localhost:27017/pamoja-meeting-scheduler',
};

const connectDB = async () => {
    try {
        await mongoose.connect(dbConfig.url, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        console.log('Database connected successfully');
    } catch (error) {
        console.error('Database connection failed:', error);
        process.exit(1);
    }
};

module.exports = {
    connectDB,
};