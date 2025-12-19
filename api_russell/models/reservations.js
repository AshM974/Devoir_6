const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const bcrypt = require('bcrypt');

const Reservations = new Schema({
    catwayNumber: {
        type: Number,
        require : true,
        unique:[true, 'Le numéro de la réservations doit être unique']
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