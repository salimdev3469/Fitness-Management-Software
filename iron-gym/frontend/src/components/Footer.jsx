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
                padding: "3em 2em 1em",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
            }}
        >
            {/* Üst Kısım */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
                viewport={{ once: true }}
                style={{
                    display: "flex",
                    flexWrap: "wrap",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    width: "100%",
                    maxWidth: "1100px",
                    marginBottom: "2em",
                    gap: "2em",
                }}
            >
                {/* Sol - Logo + açıklama */}
                <div
                    style={{
                        flex: 1,
                        minWidth: "250px",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "flex-start",
                    }}
                >
                    <a href="#">
                        <img
                            src={logo}
                            alt="LOGO"
                            style={{
                                width: "19em",
                                height: "auto",
                                objectFit: "contain",
                                marginBottom: "1rem",
                            }}
                        />
                    </a>
                    <p style={{ color: "#bbb", maxWidth: "300px", fontSize: "0.95rem" }}>
                        Empower your fitness journey with AI-driven training and nutrition tools.
                    </p>
                </div>

                {/* Orta - Menü linkleri */}
                <div
                    style={{
                        flex: 1,
                        minWidth: "200px",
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
                                fontSize: "1.5rem",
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

                {/* Sağ - Sosyal medya ikonları */}
                <div
                    style={{
                        flex: 1,
                        minWidth: "200px",
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        gap: "1.2rem",
                    }}
                >
                    {[
                        { icon: <FaInstagram />, color: "#E1306C" },
                        { icon: <FaFacebookF />, color: "#1877F2" },
                        { icon: <FaTwitter />, color: "#1DA1F2" },
                        { icon: <FaLinkedinIn />, color: "#0077B5" },
                    ].map((social, i) => (
                        <motion.a
                            key={i}
                            href="#"
                            whileHover={{ scale: 1.2 }}
                            style={{
                                fontSize: "1.4rem",
                                color: social.color,
                                transition: "0.3s ease",
                            }}
                        >
                            {social.icon}
                        </motion.a>
                    ))}
                </div>
            </motion.div>

            {/* Alt Kısım */}
            <div
                style={{
                    borderTop: "1px solid rgba(255, 255, 255, 0.1)",
                    width: "100%",
                    maxWidth: "1100px",
                    textAlign: "center",
                    paddingTop: "1em",
                    color: "#777",
                    fontSize: "0.9rem",
                }}
            >
                © {new Date().getFullYear()} Iron Squad. All rights reserved.
            </div>
        </footer>
    );
};

export default Footer;
