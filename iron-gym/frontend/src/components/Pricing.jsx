// Pricing.jsx
import '../assets/css/main.css';
import * as React from 'react';
import { motion } from 'framer-motion';
import Button from '@mui/joy/Button';
import Card from '@mui/joy/Card';
import CardActions from '@mui/joy/CardActions';
import Chip from '@mui/joy/Chip';
import Divider from '@mui/joy/Divider';
import List from '@mui/joy/List';
import ListItem from '@mui/joy/ListItem';
import ListItemDecorator from '@mui/joy/ListItemDecorator';
import Typography from '@mui/joy/Typography';
import Check from '@mui/icons-material/Check';
import KeyboardArrowRight from '@mui/icons-material/KeyboardArrowRight';

const Pricing = ({ name, price, checks = [], mostPopular }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 80, scale: 0.9 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            transition={{
                duration: 0.8,
                ease: [0.25, 0.1, 0.25, 1],
            }}
            viewport={{ once: true, amount: 0.3 }}
            style={{

                display: "flex",
                justifyContent: "center"
            }}
        >
            <Card
                size="lg"
                variant="solid"
                color="neutral"
                invertedColors
                sx={{
                    width: {
                        xs: "100%",   // mobil
                        sm: "90%",    // küçük tablet
                        md: "360px",  // normal ekran
                    },
                    height: {
                        xs: "auto",
                        md: 420,
                    },
                    bgcolor: 'rgba(20,20,20,0.6)',
                    backdropFilter: 'blur(12px)',
                    border: '1px solid',
                    borderColor: 'neutral.700',
                    display: 'flex',
                    flexDirection: 'column',
                    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                    '&:hover': {
                        transform: 'translateY(-6px) scale(1.02)',
                        boxShadow: '0 12px 30px rgba(0,0,0,0.4)',
                    },
                }}
            >
                <Typography level="h1" sx={{ display: 'flex', alignItems: 'center', gap: 1, fontSize: { xs: 'xl', md: '2xl' } }}>
                    {name}
                    {mostPopular && (
                        <Chip size="sm" variant="outlined" color="warning">
                            MOST POPULAR
                        </Chip>
                    )}
                </Typography>

                <Divider inset="none" />

                <List
                    size="lg"
                    sx={{
                        flexGrow: 1,
                        display: 'grid',
                        gap: 1,
                        gridTemplateColumns: {
                            xs: '1fr',      // mobilde TEK sütun
                            sm: '1fr 1fr',  // tablet ve üstü İKİ sütun
                        },
                    }}
                >
                    {checks.map((item) => (
                        <ListItem key={item} sx={{ fontSize: { xs: 'sm', md: 'md' } }}>
                            <ListItemDecorator>
                                <Check />
                            </ListItemDecorator>
                            {item}
                        </ListItem>
                    ))}
                </List>

                <Divider inset="none" />

                <CardActions>
                    <Typography level="title-lg" sx={{ mr: 'auto', fontSize: { xs: 'md', md: 'lg' } }}>
                        {price}€
                        <Typography textColor="text.tertiary" sx={{ fontSize: 'sm' }}>
                            / month
                        </Typography>
                    </Typography>
                    <Button size="md" endDecorator={<KeyboardArrowRight />}>
                        Start now
                    </Button>
                </CardActions>
            </Card>
        </motion.div>
    );
};

export default Pricing;
