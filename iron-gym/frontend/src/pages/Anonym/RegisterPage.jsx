import React from "react";
import { motion } from "framer-motion";
import { FaGoogle } from "react-icons/fa";
import { Link } from "react-router-dom";
import logo from "../../assets/logo.png";

const RegisterPage = () => {
    return (
        <div
            style={{
                display: "flex",
                height: "100vh",
                backgroundColor: "#0a0a0a",
                color: "#fff",
                overflow: "hidden",
                position: "relative",
            }}
        >
            {/* 🔹 Logo sol üst köşe */}
            <Link to="/" style={{ position: "absolute", top: "20px", zIndex: 10 }}>
                <img src={logo} alt="Logo" style={{ height: "5em", cursor: "pointer" }} />
            </Link>

            {/* 🔹 Arka plan çizgisel animasyonlar */}
            {[...Array(5)].map((_, i) => (
                <motion.div
                    key={i}
                    style={{
                        position: "absolute",
                        top: `${i * 20}%`,
                        left: "-20%",
                        width: "200%",
                        height: "1px",
                        background: "rgba(255,255,255,0.05)",
                        zIndex: 0,
                    }}
                    animate={{ x: ["-100%", "100%"] }}
                    transition={{
                        duration: 12 + i * 2,
                        repeat: Infinity,
                        ease: "linear",
                    }}
                />
            ))}

            {[...Array(5)].map((_, i) => (
                <motion.div
                    key={i + 10}
                    style={{
                        position: "absolute",
                        left: `${i * 20}%`,
                        top: "-20%",
                        width: "1px",
                        height: "200%",
                        background: "rgba(255,255,255,0.03)",
                        zIndex: 0,
                    }}
                    animate={{ y: ["-100%", "100%"] }}
                    transition={{
                        duration: 15 + i * 2,
                        repeat: Infinity,
                        ease: "linear",
                    }}
                />
            ))}

            {/* Sol taraf: Büyük yazı */}
            <motion.div
                style={{
                    flex: 1,
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    fontSize: "5.5rem",
                    fontWeight: "900",
                    textTransform: "uppercase",
                    letterSpacing: "-2px",
                    color: "#f5f5f5",
                    padding: "2rem",
                    zIndex: 2,
                }}
                initial={{ opacity: 0, x: -100 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
            >
                Join<br />The<br />Iron<br />Squad
            </motion.div>

            {/* Sağ taraf: Register form */}
            <motion.div
                style={{
                    flex: 1,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    alignItems: "center",
                    backgroundColor: "#111",
                    borderLeft: "1px solid #333",
                    padding: "3rem",
                    zIndex: 2,
                }}
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
            >
                <motion.h2
                    style={{
                        fontSize: "2rem",
                        marginBottom: "2rem",
                        fontWeight: "600",
                        letterSpacing: "1px",
                    }}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                >
                    Create Your Account
                </motion.h2>

                <motion.form
                    style={{
                        width: "100%",
                        maxWidth: "400px",
                        display: "flex",
                        flexDirection: "column",
                        gap: "1.5rem",
                    }}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                >
                    <input
                        type="text"
                        placeholder="First Name"
                        style={{
                            padding: "1rem",
                            backgroundColor: "#1a1a1a",
                            border: "1px solid #444",
                            borderRadius: "8px",
                            color: "#fff",
                            fontSize: "1rem",
                        }}
                    />
                    <input
                        type="text"
                        placeholder="Last Name"
                        style={{
                            padding: "1rem",
                            backgroundColor: "#1a1a1a",
                            border: "1px solid #444",
                            borderRadius: "8px",
                            color: "#fff",
                            fontSize: "1rem",
                        }}
                    />
                    <input
                        type="email"
                        placeholder="Email"
                        style={{
                            padding: "1rem",
                            backgroundColor: "#1a1a1a",
                            border: "1px solid #444",
                            borderRadius: "8px",
                            color: "#fff",
                            fontSize: "1rem",
                        }}
                    />
                    <input
                        type="password"
                        placeholder="Password"
                        style={{
                            padding: "1rem",
                            backgroundColor: "#1a1a1a",
                            border: "1px solid #444",
                            borderRadius: "8px",
                            color: "#fff",
                            fontSize: "1rem",
                        }}
                    />
                    <input
                        type="password"
                        placeholder="Confirm Password"
                        style={{
                            padding: "1rem",
                            backgroundColor: "#1a1a1a",
                            border: "1px solid #444",
                            borderRadius: "8px",
                            color: "#fff",
                            fontSize: "1rem",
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
                            transition: "0.3s",
                        }}
                        onMouseOver={(e) => (e.target.style.opacity = 0.8)}
                        onMouseOut={(e) => (e.target.style.opacity = 1)}
                    >
                        Register
                    </button>

                    <button
                        type="button"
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
                            transition: "0.3s",
                        }}
                        onMouseOver={(e) => (e.target.style.backgroundColor = "#222")}
                        onMouseOut={(e) => (e.target.style.backgroundColor = "#1a1a1a")}
                    >
                        <FaGoogle /> Sign up with Google
                    </button>
                    <Link to="/login" style={{ textDecoration: "none", color: "white", marginTop: "1rem" }}>
                        Do you already have an account?
                    </Link>
                </motion.form>

                <p style={{ marginTop: "3rem", fontSize: "0.85rem", color: "#777" }}>
                    © 2025 IronGym. All rights reserved.
                </p>
            </motion.div>
        </div>
    );
};

export default RegisterPage;
