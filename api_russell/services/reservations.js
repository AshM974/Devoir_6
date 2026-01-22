const mongoose = require("mongoose");
const Reservation = require("../models/reservations");

/**
 * GET / Lister les réservations pour un catway 
 */
exports.getAllForCatway = async (req, res) => {
  try {
    const catwayNumber = Number(req.params.id);
    const reservations = await Reservation.find({ catwayNumber });
    return res.status(200).json(reservations);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

/**
 * GET / Lister une réservation par id pour un catway 
 */
exports.getOneForCatway = async (req, res) => {
  try {
    const catwayNumber = Number(req.params.id);
    const { idReservation } = req.params;

    if (!mongoose.Types.ObjectId.isValid(idReservation)) {
      return res.status(400).json({ message: "Invalid reservation id" });
    }

    const reservation = await Reservation.findOne({
      _id: idReservation,
      catwayNumber,
    });

    if (!reservation) {
      return res.status(404).json("reservation_not_found");
    }

    return res.status(200).json(reservation);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

/**
 * POST / Ajouter une réservation pour un catway
 */
exports.addForCatway = async (req, res) => {
  try {
    const catwayNumber = Number(req.params.id);
    const { clientName, boatName, startDate, endDate } = req.body;

    if (!clientName || !boatName || !startDate || !endDate) {
      return res.status(400).json({ message: "Champs requis manquants" });
    }

    const created = await Reservation.create({
      catwayNumber,
      clientName,
      boatName,
      startDate,
      endDate,
    });

    return res.status(201).json(created);
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};


//PUT / Modifier une réservation pour un catway
exports.updateForCatway = async (req, res) => {
  try {
    const catwayNumber = Number(req.params.id);
    const { idReservation, clientName, boatName, startDate, endDate } = req.body;

    if (!idReservation) {
      return res.status(400).json({ message: "idReservation requis" });
    }

    const update = {};
    if (clientName) update.clientName = clientName;
    if (boatName) update.boatName = boatName;
    if (startDate) update.startDate = startDate;
    if (endDate) update.endDate = endDate;

    const updated = await Reservation.findOneAndUpdate(
      { _id: idReservation, catwayNumber },
      { $set: update },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json("reservation_not_found");
    }

    return res.status(200).json(updated);
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

/**
 * DELETE / supprimer une réservation pour un catway
 */
exports.deleteForCatway = async (req, res) => {
  try {
    const catwayNumber = Number(req.params.id);
    const { idReservation } = req.params;

    const deleted = await Reservation.findOneAndDelete({
      _id: idReservation,
      catwayNumber,
    });

    if (!deleted) {
      return res.status(404).json("reservation_not_found");
    }

    return res.status(200).json("reservation_deleted");
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};
