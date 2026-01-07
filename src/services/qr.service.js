const QRcode = require('qrcode');
exports.generateQRBuffer = async (text, size = 300) => {
    return QRcode.toBuffer(text, { width: size, errorCorrectionLevel: 'H' });


}
exports.generateQRBase64 = async (text, size = 300) => {
    return QRcode.toDataURL(text, { errorCorrectionLevel: "H" });
}