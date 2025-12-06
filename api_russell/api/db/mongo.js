const mongoose = require('mongoose');

const clientOptions = {
    useNewUrlParser: true,
    dbName: 'api_russell',

};

exports.initClientDbConnection = async () => {
    try{
        await mongoose.connect(process.env.MONGO_URI, clientOptions);
        console.log('Connected');
    } catch(error) {
        console.log(error);
        throw error;
    }
}