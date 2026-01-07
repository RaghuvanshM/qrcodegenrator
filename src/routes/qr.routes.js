const express = require("express");
const qrController = require("../controllers/qr.controller");
const router = express.Router();
router.post("/", qrController.generateQR);
router.post("/base64", qrController.generateQRBase64);
module.exports = router;