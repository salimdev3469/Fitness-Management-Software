// Supplement.jsx
import "../assets/css/main.css";
import * as React from "react";
import { motion } from "framer-motion"; // 👈 animasyon için eklendi
import AspectRatio from "@mui/joy/AspectRatio";
import Card from "@mui/joy/Card";
import CardContent from "@mui/joy/CardContent";
import CardOverflow from "@mui/joy/CardOverflow";
import Typography from "@mui/joy/Typography";
import whey from "../assets/whey.png";

const Supplement = ({ imgSrc, name }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 60, scale: 0.9 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            transition={{
                duration: 0.8,
                ease: [0.25, 0.1, 0.25, 1],
            }}
            viewport={{ once: true, amount: 0.3 }}
        >
            <Card
                sx={{
                    width: { xs: "85vw", sm: "300px", md: "350px", lg: "420px" },
                    maxWidth: "100%",
                    position: "relative",
                    background: "rgba(255, 255, 255, 0.05)",
                    backdropFilter: "blur(12px)",
                    WebkitBackdropFilter: "blur(12px)",
                    border: "1px solid rgba(255, 255, 255, 0.2)",
                    borderRadius: "20px",
                    overflow: "hidden",
                    boxShadow: "0 4px 20px rgba(0, 0, 0, 0.3)",
                    transition: "all 0.35s ease",
                    "&:hover": {
                        transform: "translateY(-8px) scale(1.02)",
                        boxShadow: "0 10px 35px rgba(0, 0, 0, 0.6)",
                    },
                    "&::before": {
                        content: '""',
                        position: "absolute",
                        inset: 0,
                        borderRadius: "inherit",
                        background: "transparent",
                        zIndex: -1,
                    },
                }}
            >
                <CardOverflow>
                    <div
                        style={{
                            width: "100%",
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            padding: "20px 0",
                        }}
                    >
                        <img
                            src={imgSrc || whey}
                            alt={name || "Supplement"}
                            style={{
                                width: "100%",
                                maxWidth: "260px",   // 👈 resim asla taşmaz
                                height: "auto",
                                objectFit: "contain",
                                display: "block",
                            }}
                        />
                    </div>
                </CardOverflow>


                <CardContent>
                    <Typography
                        level="title-lg"
                        sx={{
                            textAlign: "center",
                            mt: 1,
                            fontWeight: "800",
                            color: "white",
                            textTransform: "uppercase",
                            fontSize: "1.5rem",
                            letterSpacing: "0.05em",
                        }}
                    >
                        {name}
                    </Typography>
                </CardContent>
            </Card>
        </motion.div>
    );
};

export default Supplement;
