require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const bodyParser = require('body-parser');
const admin = require("firebase-admin");
const { sendTrainerEmail } = require("./mailer.js");
const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT);

admin.initializeApp({
    credential: admin.credential.cert(serviceAccount)
});

const app = express();

app.use(cors());
app.use(helmet());
app.use(bodyParser.json());

// ROUTES
const authRoutes = require("./routes/auth");
app.use("/api/auth", authRoutes);

app.post("/send-trainer-mail", async (req, res) => {
    try {
        const { email, password } = req.body;
        await sendTrainerEmail(email, password);

        res.json({ success: true });
    } catch (err) {
        console.error("MAIL ERROR:", err);
        res.status(500).json({ error: err.message });
    }
});


app.get("/", (req, res) => {
    res.send("Backend çalışıyor!");
});

app.listen(3000, () => {
    console.log("Backend 3000 portunda çalışıyor");
});
