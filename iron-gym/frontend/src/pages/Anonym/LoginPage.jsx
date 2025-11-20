import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FaGoogle } from "react-icons/fa";
import { Link, useNavigate, useLocation } from "react-router-dom";
import logo from "../../assets/logo.png";
import { auth, db } from "../../../firebase";
import { signInWithEmailAndPassword, GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { doc, getDoc, updateDoc, arrayUnion } from "firebase/firestore";

const LoginPage = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

    const navigate = useNavigate();
    const location = useLocation();

    // QR parametreleri
    const params = new URLSearchParams(location.search);
    const qrType = params.get("type");
    const qrToken = params.get("token");
    const CHECKIN_TOKEN = "CHECKIN123";
    const CHECKOUT_TOKEN = "CHECKOUT123";
    const isValidQR = (qrType === "check-in" && qrToken === CHECKIN_TOKEN) ||
        (qrType === "check-out" && qrToken === CHECKOUT_TOKEN);

    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth < 768);
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    useEffect(() => {
        if (qrType && !isValidQR) {
            alert("Invalid QR code. You cannot check-in/out without scanning the QR.");
        }
    }, [qrType, isValidQR]);

    const handleQRSession = async (userId) => {
        if (!qrType) return;
        const userRef = doc(db, "users", userId);
        if (qrType === "check-in") {
            await updateDoc(userRef, { sessions: arrayUnion({ checkIn: new Date(), checkOut: null }) });
        } else if (qrType === "check-out") {
            const userSnap = await getDoc(userRef);
            const userData = userSnap.data();
            const sessions = userData.sessions || [];
            if (sessions.length === 0) return alert("No check-in found for check-out.");
            const lastSession = sessions[sessions.length - 1];
            if (lastSession.checkOut) return alert("Already checked out.");
            lastSession.checkOut = new Date();
            await updateDoc(userRef, { sessions });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        try {
            const userCredential = await signInWithEmailAndPassword(auth, email, password);
            const user = userCredential.user;
            const token = await user.getIdToken();

            const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/auth/login`, {
                method: "POST",
                headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
                body: JSON.stringify({ email, password })
            });
            const data = await res.json();
            if (data.error) return setError(data.error);
            if (data.user) {
                localStorage.setItem("currentUser", JSON.stringify(data.user));
                if (qrType && isValidQR) await handleQRSession(data.user.uid);
                switch (data.user.role) {
                    case "client": navigate("/client"); break;
                    case "pt": navigate("/pt"); break;
                    case "admin": navigate("/admin"); break;
                    default: navigate("/"); break;
                }
            } else setError("User data not found");
        } catch (err) {
            setError(err.message);
        }
    };

    const handleGoogleSignIn = async () => {
        const provider = new GoogleAuthProvider();
        try {
            await signInWithPopup(auth, provider);
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div
            id="login-page"
            style={{
                display: "flex",
                flexDirection: isMobile ? "column" : "row",
                height: "100vh",
                backgroundColor: "#0a0a0a",
                color: "#fff",
                overflow: "hidden",
                position: "relative"
            }}
        >
            <Link to="/" style={{ position: "absolute", top: "20px", zIndex: 10 }}>
                <img src={logo} alt="Logo" style={{ height: "5em", cursor: "pointer" }} />
            </Link>

            {/* Arka plan animasyonları */}
            {[...Array(5)].map((_, i) => (
                <motion.div
                    key={i}
                    style={{ position: "absolute", top: `${i * 20}%`, left: "-20%", width: "200%", height: "1px", background: "rgba(255,255,255,0.05)", zIndex: 0 }}
                    animate={{ x: ["-100%", "100%"] }}
                    transition={{ duration: 12 + i * 2, repeat: Infinity, ease: "linear" }}
                />
            ))}
            {[...Array(5)].map((_, i) => (
                <motion.div
                    key={i + 10}
                    style={{ position: "absolute", left: `${i * 20}%`, top: "-20%", width: "1px", height: "200%", background: "rgba(255,255,255,0.03)", zIndex: 0 }}
                    animate={{ y: ["-100%", "100%"] }}
                    transition={{ duration: 15 + i * 2, repeat: Infinity, ease: "linear" }}
                />
            ))}

            {/* Sol taraf */}
            <motion.div
                style={{
                    flex: 1,
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    fontSize: isMobile ? "3rem" : "6rem",
                    fontWeight: "900",
                    textTransform: "uppercase",
                    letterSpacing: "-2px",
                    color: "#f5f5f5",
                    padding: "2rem",
                    textAlign: "center",
                    zIndex: 2
                }}
                initial={{ opacity: 0, x: -100 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
            >
                Train<br />Hard<br />Stay<br />Strong
            </motion.div>

            {/* Sağ taraf */}
            <motion.div
                style={{
                    flex: 1,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    alignItems: "center",
                    backgroundColor: "#111",
                    borderLeft: isMobile ? "none" : "1px solid #333",
                    padding: "3rem",
                    width: "100%",
                    zIndex: 2
                }}
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
            >
                <motion.h2
                    style={{
                        fontSize: isMobile ? "1.8rem" : "2rem",
                        marginBottom: "2rem",
                        fontWeight: "600",
                        letterSpacing: "1px",
                        textAlign: "center"
                    }}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                >
                    Welcome Back
                </motion.h2>

                {error && <p style={{ color: "red" }}>{error}</p>}

                <motion.form
                    onSubmit={handleSubmit}
                    style={{
                        width: "100%",
                        maxWidth: "400px",
                        display: "flex",
                        flexDirection: "column",
                        gap: "1.5rem"
                    }}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                >
                    <input
                        type="email"
                        placeholder="Email"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        style={{
                            padding: "1rem",
                            backgroundColor: "#1a1a1a",
                            border: "1px solid #444",
                            borderRadius: "8px",
                            color: "#fff",
                            fontSize: "1rem"
                        }}
                    />
                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                        style={{
                            padding: "1rem",
                            backgroundColor: "#1a1a1a",
                            border: "1px solid #444",
                            borderRadius: "8px",
                            color: "#fff",
                            fontSize: "1rem"
                        }}
                    />
                    <button
                        type="submit"
                        style={{
                            padding: "1rem",
                            backgroundColor: "#fff",
                            color: "#000",
                            border: "none",
                            borderRadius: "8px",
                            fontWeight: "700",
                            fontSize: "1rem",
                            cursor: "pointer",
                            transition: "0.3s"
                        }}
                        onMouseOver={e => e.target.style.opacity = 0.8}
                        onMouseOut={e => e.target.style.opacity = 1}
                    >
                        Log In
                    </button>

                    <button
                        type="button"
                        onClick={handleGoogleSignIn}
                        style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            gap: "0.8rem",
                            padding: "1rem",
                            backgroundColor: "#1a1a1a",
                            border: "1px solid #444",
                            borderRadius: "8px",
                            color: "#fff",
                            fontWeight: "600",
                            cursor: "pointer",
                            transition: "0.3s"
                        }}
                        onMouseOver={e => e.target.style.backgroundColor = "#222"}
                        onMouseOut={e => e.target.style.backgroundColor = "#1a1a1a"}
                    >
                        <FaGoogle /> Sign in with Google
                    </button>

                    <Link to="/register" style={{ textDecoration: "none", color: "white", textAlign: "center" }}>
                        Don't you have an account?
                    </Link>
                </motion.form>

                <p style={{ marginTop: "3rem", fontSize: "0.85rem", color: "#777", textAlign: "center" }}>
                    © 2025 IronGym. All rights reserved.
                </p>
            </motion.div>
        </div>
    );
};

export default LoginPage;
