import React from "react";
import { motion } from "framer-motion";
import "../assets/css/main.css";

import trainer1 from "../assets/trainer.png";
import trainer2 from "../assets/musc.png";
import trainer3 from "../assets/halter.png";

const teamMembers = [
    {
        name: "Alex Johnson",
        role: "Head Trainer",
        img: trainer1,
    },
    {
        name: "Maria Lopez",
        role: "Nutrition Coach",
        img: trainer2,
    },
    {
        name: "James Lee",
        role: "Strength Specialist",
        img: trainer3,
    },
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
            }}
        >

            <div
                className="team-grid"
                style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
                    gap: "2.5rem",
                    width: "100%",
                    maxWidth: "1100px",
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
                            background:
                                "rgba(255,255,255,0.05)",
                            backdropFilter: "blur(10px)",
                            borderRadius: "20px",
                            padding: "1.5rem",
                            textAlign: "center",
                            boxShadow: "0 0 30px rgba(0,0,0,0.3)",
                            border: "1px solid rgba(255,255,255,0.1)",
                            transition: "transform 0.3s ease",
                        }}
                        whileHover={{ scale: 1.05 }}
                    >
                        <img
                            src={member.img}
                            alt={member.name}
                            style={{
                                width: "100%",
                                height: "280px",
                                objectFit: "cover",
                                borderRadius: "16px",
                                marginBottom: "1rem",
                                filter: "brightness(0.95)",
                            }}
                        />
                        <h3
                            style={{
                                color: "#fff",
                                fontSize: "2rem",
                                fontWeight: "600",
                                marginBottom: "0.4rem",
                            }}
                        >
                            {member.name}
                        </h3>
                        <p
                            style={{
                                color: "#aaa",
                                fontSize: "1rem",
                            }}
                        >
                            {member.role}
                        </p>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default OurTeamSection;
