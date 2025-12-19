const Reservations = require('../data/reservations.json');

// callback pour lister les différentes reservations
exports.getAll = async (req, res, next) => {
    try {
        return res.status(200).json(Reservations);
    } catch (error) {
        return res.status(501).json(error);
    }
};

// callback pour recuperer une reservation via son id (on cherche par catwayNumber si possible)
exports.getById = async (req, res, next) => {
    const id = req.params.id;
    try {
        const idNum = Number(id);
        let reservation = Reservations.find(r => r.catwayNumber === idNum);
        if (!reservation) {
            
            const idx = Number(id);
            if (!isNaN(idx) && Reservations[idx]) reservation = Reservations[idx];
        }
        if (reservation) return res.status(200).json(reservation);
        return res.status(404).json('reservations_not_found');
    } catch (error) {
        return res.status(501).json(error);
    }
};

// callback pour ajouter une reservation
exports.add = async (req, res, next) => {
    return res.status(501).json({ message: 'Create not supported on static dataset' });
};
// callback pour modifier une reservation
exports.update = async (req, res, next) => {
    return res.status(501).json({ message: 'Update not supported on static dataset' });
};
// callback pour supprimer une reservation
exports.delete = async (req, res, next) => {
    return res.status(501).json({ message: 'Delete not supported on static dataset' });
};



