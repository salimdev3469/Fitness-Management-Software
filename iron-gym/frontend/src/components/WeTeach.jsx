import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import phone1 from "../assets/phone1.png";
import "../assets/css/main.css";

const WeTeach = () => {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start 85%", "end 40%"],
    });

    // span hafif yukarı kayar
    const spanY = useTransform(scrollYProgress, [0, 1], ["0%", "-50%"]);

    // p: siyah başlar, kaydırınca beyazlaşır
    const pColor = useTransform(
        scrollYProgress,
        [0, 0.5, 1],
        ["#000000", "#888888", "#ffffff"]
    );

    // p: aşağıdan yukarıya doğru gelir
    const pY = useTransform(scrollYProgress, [0, 1], ["60px", "0px"]);

    // p: hafif opaklık değişimiyle “beliriyor” hissi
    const pOpacity = useTransform(scrollYProgress, [0.2, 0.3, 1], [0.2, 0.8, 1]);

    return (
        <section id="we-teach" ref={ref}>
            <img src={phone1} alt="phone" />
            <div id="text-part">
                <motion.span
                    style={{
                        y: spanY,
                        display: "contents",
                        transition: "transform 0.4s ease-out",
                    }}
                >
                    Stay connected with your personal trainer using our custom software.
                </motion.span>

                <motion.p
                    style={{
                        color: pColor,
                        y: pY,
                        opacity: pOpacity,
                        transition: "all 0.4s ease-out",
                    }}
                >
                    Our software allows you to easily communicate with your trainer, track your
                    progress, and stay motivated on your fitness journey. Whether you're at home
                    or on the go, you can access your workout plans, nutrition advice, and
                    progress updates all in one place.
                </motion.p>
                <button><span>Try it now!</span></button>
            </div>
            <img src={phone1} alt="phone" />

        </section>
    );
};

export default WeTeach;
