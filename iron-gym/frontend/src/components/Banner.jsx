import { motion } from "framer-motion"; // EKLE
import "../assets/css/main.css";
import gymVideo from "../assets/video1.mp4";

// VARYANT TANIMLARI BURAYA GELECEK (yukarıdaki Adım 2'deki gibi)
const bannerVariants = {
    animate: {
        transition: {
            staggerChildren: 0.1,
        },
    },
};
const leftPaneVariants = {
    hidden: { opacity: 0, x: -100 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut" } },
};
const rightPaneVariants = {
    hidden: { opacity: 0, x: 100 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut" } },
};


const Banner = () => {
    return (
        // motion.section: Ana konteynere 'animate' props'u verin
        <motion.section
            id="banner"
            variants={bannerVariants}
            initial="hidden" // Başlangıç durumunu ayarlayın (aslında bannerVariants'te tanımlanmasa bile 'children' animasyonları için gerekli)
            animate="animate" // Sayfa yüklendiğinde animasyonu tetikle
        >
            {/* Sol Panel: soldan içeri kayarak gelsin */}
            <motion.div
                className="panes"
                id="leftpane"
                variants={leftPaneVariants}
                initial="hidden"
                animate="visible"
            >
                <span id="upside">Your extraordinary power from the gym is here.</span>
                <span id="downside">Join us and start your fitness journey today!</span>
            </motion.div>

            {/* Sağ Panel: sağdan içeri kayarak gelsin */}
            <motion.div
                className="panes"
                id="rightpane"
                variants={rightPaneVariants}
                initial="hidden"
                animate="visible"
            >
                <div className="video-overlay">
                    <video
                        src={gymVideo}
                        autoPlay
                        loop
                        muted
                        playsInline
                    />
                </div>
            </motion.div>
        </motion.section>
    );
};

export default Banner;