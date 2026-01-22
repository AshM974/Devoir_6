const express = require("express");
const router = express.Router({ mergeParams: true });
const service = require("../services/reservations");


router.get("/", service.getAllForCatway); 
router.post("/", service.addForCatway);   
router.put("/", service.updateForCatway); 


router.get("/:idReservation", service.getOneForCatway);     
router.put("/:idReservation", service.updateForCatway);      
router.delete("/:idReservation", service.deleteForCatway);  

module.exports = router;
