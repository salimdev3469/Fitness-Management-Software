import React from "react";
import { motion } from "framer-motion";
import "../assets/css/main.css";

import trainer1 from "../assets/trainer.png";
import trainer2 from "../assets/musc.png";
import trainer3 from "../assets/halter.png";

const teamMembers = [
    { name: "Alex Johnson", role: "Head Trainer", img: trainer1 },
    { name: "Maria Lopez", role: "Nutrition Coach", img: trainer2 },
    { name: "James Lee", role: "Strength Specialist", img: trainer3 },
];

const OurTeamSection = () => {
    return (
        <section
            className="our-team-section"
            style={{
                width: "100%",
                display: "flex",
                marginTop: "2em",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                padding: "0 1rem",
            }}
        >
            <div
                className="team-grid"
                style={{
                    display: "grid",
                    gap: "2rem",
                    width: "100%",
                    maxWidth: "1100px",
                    /* IMPORTANT: center the grid itself + center items inside cells */
                    justifyContent: "center",   // centers the whole grid within the maxWidth
                    justifyItems: "center",     // centers each grid item within its cell
                    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 320px))",
                }}
            >
                {teamMembers.map((member, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3 }}
                        viewport={{ once: true }}
                        style={{
                            width: "100%",
                            maxWidth: "320px", // ensures the card isn't wider than the cell and stays centered
                            background: "rgba(255,255,255,0.05)",
                            backdropFilter: "blur(10px)",
                            borderRadius: "20px",
                            padding: "1rem",
                            textAlign: "center",
                            boxShadow: "0 0 30px rgba(0,0,0,0.3)",
                            border: "1px solid rgba(255,255,255,0.08)",
                            display: "flex",
                            flexDirection: "column",
                            transition: "transform 0.3s ease",
                        }}
                        whileHover={{ scale: 1.03 }}
                    >
                        <div style={{ width: "100%", borderRadius: 12, overflow: "hidden", marginBottom: 12 }}>
                            <img
                                src={member.img}
                                alt={member.name}
                                style={{
                                    width: "100%",
                                    height: "220px",
                                    objectFit: "cover",
                                    display: "block",
                                }}
                            />
                        </div>

                        <h3
                            style={{
                                color: "#fff",
                                fontSize: "1.3rem",
                                fontWeight: "600",
                                marginBottom: "0.25rem",
                            }}
                        >
                            {member.name}
                        </h3>
                        <p style={{ color: "#aaa", fontSize: "0.95rem", margin: 0 }}>{member.role}</p>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default OurTeamSection;
