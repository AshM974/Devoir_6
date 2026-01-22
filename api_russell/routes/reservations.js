const express = require('express');
const router = express.Router();
const service = require("../services/reservations");


router.get("/", service.getAllForCatway);
router.get("/:idReservation", service.getOneForCatway);

router.post("/", service.addForCatway);
router.put("/", service.updateForCatway);

router.delete("/:idReservation", service.deleteForCatway);



module.exports = router;