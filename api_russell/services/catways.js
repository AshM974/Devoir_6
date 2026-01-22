const Catway = require("../models/catways");


// GET / Lister les catways
exports.getAll = async (req, res) => {
  try {
    const catways = await Catway.find().sort({ catwayNumber: 1 });
    return res.status(200).json(catways);
  } catch (error) {
    return res.status(500).json({ message: "Server error", error: error.message });
  }
};

// GET /Lister les catways par id
exports.getById = async (req, res) => {
  try {
    const catway = await Catway.findOne({
      catwayNumber: Number(req.params.id),
    });

    if (!catway) return res.status(404).json("catway_not_found");
    return res.status(200).json(catway);
  } catch (error) {
    return res.status(500).json({ message: "Server error", error: error.message });
  }
};


// POST / Ajouter un catways
exports.add = async (req, res) => {
  try {
    const { catwayNumber, catwayType, catwayState } = req.body;

    if (catwayNumber === undefined || !catwayType || !catwayState) {
      return res.status(400).json({ message: "catwayNumber, catwayType, catwayState requis" });
    }

    const catway = new Catway({
      catwayNumber: Number(catwayNumber),
      catwayType: catwayType.trim(),
      catwayState: catwayState.trim(),
    });

    const created = await catway.save();
    return res.status(201).json(created);
  } catch (err) {
    return res.status(500).json({ message: "Server error", error: err.message });
  }
};

// PATCH /Modifier  un catway en fonction de l'id
exports.update = async (req, res) => {
  try {
    const catway = await Catway.findOneAndUpdate(
      { catwayNumber: Number(req.params.id) },
      { $set: { catwayState: req.body.catwayState } },
      { new: true }
    );

    if (!catway) return res.status(404).json("catway_not_found");
    return res.status(200).json(catway);
  } catch (error) {
    return res.status(500).json({ message: "Server error", error: error.message });
  }
};


// DELETE / Supprimer un catway 
exports.delete = async (req, res) => {
  try {
    await Catway.findOneAndDelete({
      catwayNumber: Number(req.params.id),
    });
    return res.status(200).json("catway_deleted");
  } catch (error) {
    return res.status(500).json({ message: "Server error", error: error.message });
  }
};

