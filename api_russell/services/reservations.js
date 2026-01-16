const Reservation = require("../models/reservations");

// callback pour lister les différentes reservations
exports.getAll = async (req, res) => {
  const reservations = await Reservation.find().sort({ startDate: -1 });
  res.json(reservations);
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
exports.add = async (req, res) => {
  const { catwayNumber, clientName, boatName, startDate, endDate } = req.body;

  if (!catwayNumber || !clientName || !boatName || !startDate || !endDate) {
    return res.status(400).json({ message: "Champs requis manquants" });
  }

  const created = await Reservation.create({
    catwayNumber: Number(catwayNumber),
    clientName: clientName.trim(),
    boatName: boatName.trim(),
    startDate,
    endDate,
  });

  res.status(201).json(created);
};

// callback pour modifier une reservation
exports.update = async (req, res) => {
  try {
    const reservation = await Reservation.findOneAndUpdate(
      { catwayNumber: Number(req.params.id) },
      { $set: { catwayState: req.body.catwayState } },
      { new: true }
    );

    if (!reservation) return res.status(404).json("reservation_not_found");
    return res.status(200).json(reservation);
  } catch (error) {
    return res.status(500).json({ message: "Server error", error: error.message });
  }
};

// callback pour supprimer une reservation

exports.delete = async (req, res) => {
  try {
    await Reservation.findOneAndDelete({
      catwayNumber: Number(req.params.id),
    });
    return res.status(200).json("reservation_deleted");
  } catch (error) {
    return res.status(500).json({ message: "Server error", error: error.message });
  }
};



