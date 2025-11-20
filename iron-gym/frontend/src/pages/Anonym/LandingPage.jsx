import Navbar from "../../components/Navbar";
import Banner from "../../components/Banner";
import Customer from "../../components/Customer";
import BigText from "../../components/BigText";
import "../../assets/css/main.css";
import { motion } from "framer-motion";
import SlamText from "../../components/SlamText"; // Yeni component'i import ediyoruz
import CardNode from "../../components/CardNode";
import WeTeach from "../../components/WeTeach";
import Supplement from "../../components/Supplement";
import Pricing from "../../components/Pricing";
import Software from "../../components/Software";
import ContactSection from "../../components/ContactSection";
import OurTeamSection from "../../components/OurTeamSection";
import Footer from "../../components/Footer";

const containerVariants = {
    visible: {
        transition: {
            staggerChildren: 0.15,
        },
    },
    hidden: {},
};

const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.7,
            ease: "easeOut"
        }
    },
};

const plans = [
    {
        name: 'Beginner',
        price: 90,
        checks: ['Personal Trainer', 'Diet', 'Access to Software', 'API Integration', 'Cancel Anytime'],
        mostPopular: false,
    },
    {
        name: 'Pro',
        price: 150,
        checks: ['All in Beginner', '24/7 Support', 'Advanced Analytics', 'Group Sessions', 'Monthly Reports'],
        mostPopular: true, // Bu planda "MOST POPULAR" görünecek
    },
    {
        name: 'Enterprise',
        price: 250,
        checks: ['All in Pro', 'Dedicated Manager', 'Custom Features', 'On-site Training', 'Yearly Strategy'],
        mostPopular: false,
    },
    {
        name: 'PROFESSIONAL',
        price: 250,
        checks: ['All in Pro', 'Dedicated Manager', 'Custom Features', 'On-site Training', 'Yearly Strategy'],
        mostPopular: false,
    }
];

const LandingPage = () => {

    return (
        // Tüm sayfayı yeni SledgehammerEffect component'i ile sarıyoruz.
        // Bu sayede sayfa içeriği, balyoz efekti tamamlandıktan sonra titreyecektir.
        <>
            {/* Orijinal sayfa içeriğiniz burada yer alıyor */}
            <Navbar />
            <Banner />

            <motion.section
                id="customer-sec"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                style={{
                    position: "relative",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: "40px"
                }}
            >
                <motion.h2
                    variants={itemVariants}
                    style={{
                        fontSize: "4rem",
                        fontWeight: "200",
                        textAlign: "center",
                    }}
                >
                    What do we offer?
                </motion.h2>

                <BigText
                    text="WE CARE"
                    color="rgb(0 255 246);"
                    startScroll={0}
                    endScroll={1}
                />

                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
                        gap: "30px",
                        width: "100%",
                        boxSizing: "border-box",
                        zIndex: 2,
                        position: "relative",
                        justifyItems: "center", // kartları ortalar
                    }}
                >
                    <motion.div variants={itemVariants}>
                        <Customer />
                    </motion.div>
                    <motion.div variants={itemVariants}>
                        <Customer />
                    </motion.div>
                    <motion.div variants={itemVariants}>
                        <Customer />
                    </motion.div>
                </div>

            </motion.section>
            <SlamText>
                <BigText
                    text="WE BUILD"
                    color="#FFEB3B"
                    startScroll={1}
                    endScroll={-1.9}
                />

            </SlamText >
            <CardNode
                direction="left"
                videoSrc="https://www.pexels.com/download/video/4806567/"
                text="We build strong partnerships."
            />
            <CardNode
                direction="right"
                videoSrc="https://www.pexels.com/download/video/5319750/"
                text="We focus on real growth."
            />
            <CardNode
                direction="left"
                videoSrc="https://www.pexels.com/download/video/4812502/"
                text="We celebrate your success."
            />
            <BigText
                text="WE TEACH"
                color="#e91e63"
                startScroll={0.6}
                endScroll={2}
            />

            <WeTeach />
            <BigText
                text="WE SUPPORT"
                color="#006effff"
                startScroll={1}
                endScroll={0.1}
            />
            <span className="section-text">Choices of Trainer</span>
            <section id="supplement-sec">
                <Supplement name="BigBlueButton" imgSrc="https://png.pngtree.com/template/20240330/ourmid/pngtree-whey-protein-powder-jar-mockup-image_2014318.jpg" />
                <Supplement name="BigBlueButton" imgSrc="https://png.pngtree.com/template/20240330/ourmid/pngtree-whey-protein-powder-jar-mockup-image_2014318.jpg" />
                <Supplement name="BigBlueButton" imgSrc="https://png.pngtree.com/template/20240330/ourmid/pngtree-whey-protein-powder-jar-mockup-image_2014318.jpg" />
                <Supplement name="BigBlueButton" imgSrc="https://png.pngtree.com/template/20240330/ourmid/pngtree-whey-protein-powder-jar-mockup-image_2014318.jpg" />
                <Supplement name="BigBlueButton" imgSrc="https://png.pngtree.com/template/20240330/ourmid/pngtree-whey-protein-powder-jar-mockup-image_2014318.jpg" />
                <Supplement name="BigBlueButton" imgSrc="https://png.pngtree.com/template/20240330/ourmid/pngtree-whey-protein-powder-jar-mockup-image_2014318.jpg" />
                <Supplement name="BigBlueButton" imgSrc="https://png.pngtree.com/template/20240330/ourmid/pngtree-whey-protein-powder-jar-mockup-image_2014318.jpg" />
                <Supplement name="BigBlueButton" imgSrc="https://png.pngtree.com/template/20240330/ourmid/pngtree-whey-protein-powder-jar-mockup-image_2014318.jpg" />
            </section>

            <span className="section-text">Pricing</span>
            <section id="pricing">
                {plans.map(plan => (
                    <Pricing
                        key={plan.name}
                        name={plan.name}
                        price={plan.price}
                        checks={plan.checks}
                        mostPopular={plan.mostPopular}
                    />
                ))}
            </section>
            <span className="section-text">Software</span>
            <Software direction="left" />
            <Software direction="right" last="true" />
            <span className="section-text">Our Team</span>
            <OurTeamSection />
            <ContactSection />
            <Footer />
        </>
    );
};

export default LandingPage;
