const { Router } = require("express");
const postHuesped = require("../controllers/postHuesped.js");
const postReserva = require("../controllers/postReserva.js");
const postHabitacion = require("../controllers/postHabitacion.js");
const getHuespedByDocumento = require("../controllers/getHuespedByDocumento.js");

const router = Router();

router.post("/huesped", postHuesped);
router.post("/reserva", postReserva);
router.post("/habitacion", postHabitacion);
router.get("/huesped/:documento", getHuespedByDocumento);

module.exports = router;
