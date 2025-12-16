const mongoose = require('mongoose');

// Mongoose v6+ doesn't accept options like `useNewUrlParser` or `useUnifiedTopology`.
// Keep only supported options (e.g. `dbName`).
const clientOptions = {
    dbName: 'api_russell',
};

exports.initClientDbConnection = async () => {
    // support both MONGO_URI and legacy URL_MONGO env var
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
        // Do not throw to avoid crashing the whole app when DB is unavailable during development.
    }
};