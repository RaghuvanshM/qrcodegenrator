const qrService = require('../services/qr.service');

exports.generateQR = async (req, res, next) => {
    console.log("generateQR called");
    try {
        let { text, size } = req.body;
        if (!text) {
            return res.status(400).json({ status: "error", message: "Text is required to generate QR code" });
        }
        const qrBuffer = await qrService.generateQRBuffer(text, size);
        res.type('image/png');
        res.send(qrBuffer);

    } catch (error) {
        next(error)
    }
}
exports.generateQRBase64 = async (req, res, next) => {
    try {
        const { text } = req.body;
        if (!text) {
            return res.status(400).json({ status: "error", message: "Text is required to generate QR code" });
        }
        const qrBase64 = await qrService.generateQRBase64(text);
        res.json({ qrCode: qrBase64 });
    } catch (error) {
        next(error)
    }
}