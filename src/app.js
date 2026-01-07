const express = require("express");
const qrRoutes = require("./routes/qr.routes");
const errorMiddleware = require("./middlewares/error.middleware");
const app = express();
app.use(express.json());
app.get("/", (req, res) => {
    res.send("Welcome to the QR Code Generator API");
});
app.use("/api/qrCode", qrRoutes)
app.use(errorMiddleware);
module.exports = app;