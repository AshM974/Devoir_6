const mongosse = require('mongoose');
const Schema = mongosse.Schema;

const bcrypt = require('bcrypt');

const Reservations = new Schema({
    catwayNumber: {
        type: Number,
        require : true,
    },
    clinetName: {
        type: String,
        require: true,
    },
    boatName: {
        type: String,
        require: true,
    },
    startDate: {
        type: Date,
        require: true,
    },
    endDate: {
        type: Date,
        require: true,
    },
});

module.exports = mongoose.model('Reservations', Reservations);