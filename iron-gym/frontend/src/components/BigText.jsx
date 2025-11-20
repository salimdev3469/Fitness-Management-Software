import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import "../assets/css/main.css";

/**
 * Scroll'a göre soldan sağa kayan büyük metin.
 * 
 * @param {string} text - Gösterilecek metin (örnek: "We Care").
 * @param {string} color - Metin rengi.
 * @param {string} bg - Arkaplan rengi (isteğe bağlı).
 */
const BigText = ({ text, color = "#e0e0e0", bg = "transparent" }) => {
    const ref = useRef(null);

    // sadece bu section’a özel scroll takibi
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"], // element görünmeye başladığında -> bittiğinde
    });

    // soldan sağa geçiş
    const x = useTransform(scrollYProgress, [0, 1], ["-30%", "30%"]);

    return (
        <section
            className="big-text-section"
            ref={ref}
            style={{
                position: "relative",
                width: "100%",
                height: "45vh",
                overflow: "hidden",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                background: bg,
                zIndex: 0, // diğer bileşenleri etkilemesin
            }}
        >
            <motion.h1
                style={{
                    x,
                    fontSize: "clamp(6rem, 18vw, 16rem)",
                    fontWeight: 900,
                    color,
                    margin: 0,
                    textTransform: "uppercase",
                    letterSpacing: "-0.04em",
                    whiteSpace: "nowrap",
                    opacity: 0.5,
                    position: "absolute",
                }}
            >
                {text}
            </motion.h1>
        </section>
    );
};

export default BigText;
