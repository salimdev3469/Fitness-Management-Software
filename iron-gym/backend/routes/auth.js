const express = require("express");
const admin = require("firebase-admin");
const router = express.Router();

// Firestore referansı
const db = admin.firestore();

router.post("/login", async (req, res) => {
    console.log("Login endpoint çağrıldı", req.body);

    const { email } = req.body;

    try {
        const user = await admin.auth().getUserByEmail(email);
        const userDoc = await db.collection("users").doc(user.uid).get();

        if (!userDoc.exists) {
            return res.status(404).json({ error: "Kullanıcı Firestore'da bulunamadı" });
        }

        return res.json({ user: userDoc.data() });

    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
});


router.post("/register", async (req, res) => {
    const { email, password, name, role = "client" } = req.body;

    if (!email || !password || !name) {
        return res.status(400).json({ error: "Eksik bilgi" });
    }
    console.log("Register endpoint çağrıldı", req.body);

    try {
        // Firebase Auth oluştur
        const user = await admin.auth().createUser({
            email,
            password,
            displayName: name,
        });

        // Firestore profil kaydı
        await db.collection("users").doc(user.uid).set({
            uid: user.uid,
            name,
            email,
            role,
            joinedAt: new Date(),
            membershipDays: 30,
            workoutPlan: null,
            nutritionPlan: null
        });

        return res.json({ message: "Kayıt başarılı", uid: user.uid });
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
});

module.exports = router;
