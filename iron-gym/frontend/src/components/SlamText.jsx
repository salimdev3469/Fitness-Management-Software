import React, { useEffect, useRef } from 'react';
import { motion, useAnimation, useInView } from 'framer-motion';
import dumbelImage from '../assets/dumbel.png';

const hammerImageUrl = dumbelImage;

const SlamText = ({ children }) => {
    const contentControls = useAnimation();
    const hammerControls = useAnimation();
    const ref = useRef(null);

    const isInView = useInView(ref, { once: true, threshold: 0.5 });

    useEffect(() => {
        const sequence = async () => {
            // Balyoz görünür ve çarpıyor
            await hammerControls.start({
                y: 0,
                opacity: 1,
                transition: { type: 'spring', stiffness: 120, damping: 8, mass: 1 },
            });

            // İçeriği daha güçlü sars
            await contentControls.start({
                rotate: [0, -2, 2, -4, 4, -1, 1, 0], // Daha büyük açılarla hızlı sarsıntı
                transition: { duration: 0.7, ease: 'easeInOut' },
            });
        };

        if (isInView) {
            sequence();
        }
    }, [isInView, contentControls, hammerControls]);

    return (
        <div ref={ref} style={{ position: 'relative' }}>
            <motion.img
                id='balyoz'
                src={hammerImageUrl}
                alt="Balyoz Animasyonu"
                style={{
                    position: 'absolute',
                    top: 0,
                    left: '60%',
                    width: '780px',
                    height: '780px',
                    zIndex: 999,
                    objectFit: 'contain',
                }}
                initial={{ y: -1000, opacity: 0 }}
                animate={hammerControls}
            />

            <motion.div animate={contentControls}>
                {children}
            </motion.div>
        </div>
    );
};

export default SlamText;
