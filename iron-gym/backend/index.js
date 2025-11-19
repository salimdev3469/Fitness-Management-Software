require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const bodyParser = require('body-parser');
const admin = require("firebase-admin");
const { sendTrainerEmail } = require("./mailer.js");

const serviceAccount = {
    type: process.env.FIREBASE_TYPE,
    project_id: process.env.FIREBASE_PROJECT_ID,
    private_key_id: process.env.FIREBASE_PRIVATE_KEY_ID,
    private_key: process.env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, '\n'),
    client_email: process.env.FIREBASE_CLIENT_EMAIL,
    client_id: process.env.FIREBASE_CLIENT_ID,
    auth_uri: process.env.FIREBASE_AUTH_URI,
    token_uri: process.env.FIREBASE_TOKEN_URI,
    auth_provider_x509_cert_url: process.env.FIREBASE_AUTH_PROVIDER_CERT_URL,
    client_x509_cert_url: process.env.FIREBASE_CLIENT_CERT_URL,
};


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
