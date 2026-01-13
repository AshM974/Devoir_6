const mongoose = require('mongoose');


const clientOptions = {
    dbName: 'api_russell',
};

exports.initClientDbConnection = async () => {
    const uri = process.env.MONGO_URI || process.env.URL_MONGO;

    if (!uri) {
        console.warn('MONGO URI not set. Skipping DB connection (process.env.MONGO_URI or process.env.URL_MONGO).');
        return;
    }

    try {
        await mongoose.connect(uri, clientOptions);
        console.log('Connected to MongoDB');
    } catch (error) {
        console.error('Failed to connect to MongoDB:', error.message || error);
    }
};