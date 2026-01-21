const express = require("express");
const router = express.Router();
const service = require("../services/catways");

const catwaysReservationsRouter = require("./catwaysReservations");

router.get("/", service.getAll);
router.get("/:id", service.getById);
router.post("/", service.add);

router.put("/:id", service.update);
router.patch("/:id", service.update);

router.delete("/:id", service.delete);

router.use("/:id/reservations", catwaysReservationsRouter);

module.exports = router;
