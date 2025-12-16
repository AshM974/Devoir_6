const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const bcrypt = require('bcrypt');

const Catways = new Schema({
    catwayNumber: {
        type: Number,
        require : true,
    },
    catwayType: {
        type: String,
        require: true,
        enum: ['short', 'long'],
    },
    catwayState: {
        type: String,
        require: true,
    },
});


module.exports = mongoose.model('Catways', Catways);
