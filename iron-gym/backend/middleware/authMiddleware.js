const admin = require("firebase-admin");

async function authMiddleware(req, res, next) {
    const token = req.headers.authorization?.split("Bearer ")[1];

    if (!token) {
        return res.status(401).json({ error: "Token bulunamadı" });
    }

    try {
        const decoded = await admin.auth().verifyIdToken(token);
        req.user = decoded;
        next();
    } catch (error) {
        return res.status(401).json({ error: "Geçersiz token" });
    }
}

module.exports = authMiddleware;
