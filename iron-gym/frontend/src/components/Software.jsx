// Software.jsx
import phone1 from "../assets/phone1.png";
import "../assets/css/main.css";
import googleLogo from "../assets/google.png";
import * as React from "react";
import { motion } from "framer-motion";

const Software = ({ direction, last }) => {
    // <p> içeriğini listeye çevirelim
    const features = [
        "Manage your entire gym experience with the Iron Squad software, available on web and mobile.",
        "Scan your QR code for entry.",
        "Track your membership.",
        "Pull up your nutrition and workout plans anytime.",
        "Connect with your personal trainer.",
        "Let our AI customize your program on the fly.",
    ];

    const phoneFirst = (
        <div className="software-sec">
            <img src={phone1} alt="phone" />

            <div className="soft-text" >
                <span >
                    AI-Powered Gym Management System
                </span>

                <ul style={{ listStyleType: "disc", paddingLeft: "1.5rem", margin: 0 }}>
                    {features.map((item, index) => (
                        <motion.li
                            key={index}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{
                                duration: 0.6,
                                delay: index * 0.15, // madde başına küçük gecikme
                                ease: [0.25, 0.1, 0.25, 1],
                            }}
                            viewport={{ once: true, amount: 0.3 }}

                        >
                            {item}
                        </motion.li>
                    ))}
                </ul>
            </div>
        </div>
    );

    const textFirst = (
        <div className="software-sec">
            <div className="soft-text" >
                <span >
                    AI-Powered Gym Management System
                </span>

                <ul style={{ listStyleType: "disc", paddingLeft: "1.5rem", margin: 0 }}>
                    {features.map((item, index) => (
                        <motion.li
                            key={index}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{
                                duration: 0.6,
                                delay: index * 0.15, // madde başına küçük gecikme
                                ease: [0.25, 0.1, 0.25, 1],
                            }}
                            viewport={{ once: true, amount: 0.3 }}

                        >
                            {item}
                        </motion.li>
                    ))}
                </ul>
                {last && (<a href=""><img style={{ width: 300, marginTop: '1em' }} src={googleLogo} alt="google" /></a>)}
            </div>
            <img src={phone1} alt="phone" />
        </div>
    );


    return (
        <>

            {direction === 'right' ? (

                textFirst

            ) : (

                phoneFirst

            )}

        </>
    );
};

export default Software;
