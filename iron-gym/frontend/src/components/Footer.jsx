import React from "react";
import { motion } from "framer-motion";
import { FaInstagram, FaFacebookF, FaTwitter, FaLinkedinIn } from "react-icons/fa";
import logo from "../assets/logo.png";

const Footer = () => {
    return (
        <footer
            style={{
                width: "100%",
                background: "rgba(0, 0, 0, 0.6)",
                backdropFilter: "blur(10px)",
                borderTop: "1px solid rgba(255, 255, 255, 0.1)",
                color: "#fff",
                padding: "3em 1.5em 1.5em",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
            }}
        >
            {/* Üst Bölüm */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
                viewport={{ once: true }}
                style={{
                    display: "flex",
                    flexWrap: "wrap",
                    justifyContent: "center",
                    alignItems: "flex-start",
                    width: "100%",
                    maxWidth: "1100px",
                    marginBottom: "2em",
                    gap: "2.5em",
                    textAlign: "center",
                }}
            >
                {/* Sol - Logo ve açıklama */}
                <div
                    style={{
                        flex: 1,
                        minWidth: "220px",
                        maxWidth: "320px",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                    }}
                >
                    <img
                        src={logo}
                        alt="LOGO"
                        style={{
                            width: "14em",
                            maxWidth: "80%",
                            height: "auto",
                            marginBottom: "1rem",
                        }}
                    />
                    <p style={{ color: "#bbb", fontSize: "1rem" }}>
                        Empower your fitness journey with AI-driven training and nutrition tools.
                    </p>
                </div>

                {/* Orta - Menüler */}
                <div
                    style={{
                        flex: 1,
                        minWidth: "180px",
                        maxWidth: "250px",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: "0.6rem",
                    }}
                >
                    {["Home", "Features", "Pricing", "Contact"].map((item, i) => (
                        <a
                            key={i}
                            href={"#" + item.toLowerCase()}
                            style={{
                                color: "#ccc",
                                fontSize: "1.2rem",
                                textDecoration: "none",
                                transition: "0.3s ease",
                            }}
                            onMouseEnter={(e) => (e.target.style.color = "#fff")}
                            onMouseLeave={(e) => (e.target.style.color = "#ccc")}
                        >
                            {item}
                        </a>
                    ))}
                </div>

                {/* Sağ - Sosyal medya */}
                <div
                    style={{
                        flex: 1,
                        minWidth: "180px",
                        maxWidth: "250px",
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        gap: "1.2rem",
                    }}
                >
                    {[FaInstagram, FaFacebookF, FaTwitter, FaLinkedinIn].map((Icon, i) => (
                        <motion.a
                            key={i}
                            href="#"
                            whileHover={{ scale: 1.25 }}
                            style={{
                                fontSize: "1.6rem",
                                color: "#fff",
                                transition: "0.3s ease",
                            }}
                        >
                            <Icon />
                        </motion.a>
                    ))}
                </div>
            </motion.div>

            {/* Alt Bölüm */}
            <div
                style={{
                    borderTop: "1px solid rgba(255, 255, 255, 0.1)",
                    width: "100%",
                    maxWidth: "1100px",
                    textAlign: "center",
                    paddingTop: "1em",
                    color: "#777",
                    fontSize: "0.95rem",
                }}
            >
                © {new Date().getFullYear()} Iron Squad. All rights reserved.
            </div>
        </footer>
    );
};

export default Footer;
