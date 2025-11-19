import React from "react";
import bodyGuy from "../assets/halter.png";
import CreditCardForm from "./CreditCardForm";
import { motion } from "framer-motion";
import "../assets/css/main.css";

const ContactSection = () => {
    return (
        <div
            className="contact-section"
            style={{
                display: "flex",
                height: "100vh",
                width: "85%",
                padding: "2em",
                position: "relative",
                overflow: "visible", // taşmayı engelleme
            }}
        >
            {/* Sol sütun: Görsel */}
            <div
                className="trainer-side"
                style={{
                    flex: 1,
                    position: "relative",
                    overflow: "visible",
                    zIndex: 5,
                }}
            >
                <img
                    src={bodyGuy}
                    alt="trainer"
                    style={{
                        position: "absolute",
                        left: "-10%", // biraz sola kaydır
                        top: "-5%", // hafif yukarı al
                        width: "120%", // genişliği artır
                        height: "110%", // yüksekliği biraz büyüt
                        objectFit: "contain",
                        zIndex: 10,
                        transform: "scale(1.2)", // %20 büyüt
                        transformOrigin: "center left", // sola doğru genişlesin
                        pointerEvents: "none",
                        filter: "drop-shadow(0 0 40px rgba(0,0,0,0.6))", // derinlik efekti
                    }}
                />
            </div>

            {/* Sağ sütun: Slogan + Form */}
            <div
                className="form-col"
                style={{
                    flex: 1,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    alignItems: "center",
                    position: "relative",
                    zIndex: 2,
                }}
            >
                {/* Slogan */}
                <motion.h1
                    style={{
                        fontSize: "3.8rem",
                        fontWeight: "300",
                        color: "#fff",
                        textAlign: "center",
                        marginBottom: "1.5rem",
                        textShadow: "0 0 20px rgba(0,0,0,0.6)",
                    }}
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                >
                    Your Fitness Journey Starts Here
                </motion.h1>

                {/* Form */}
                <motion.div
                    style={{ width: "100%", maxWidth: "500px" }}
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    viewport={{ once: true }}
                >
                    <CreditCardForm />
                </motion.div>
            </div>
        </div>
    );
};

export default ContactSection;
