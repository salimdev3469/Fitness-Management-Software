import * as React from 'react';
import AspectRatio from '@mui/joy/AspectRatio';
import Card from '@mui/joy/Card';
import CardContent from '@mui/joy/CardContent';
import CardOverflow from '@mui/joy/CardOverflow';
import Divider from '@mui/joy/Divider';
import Typography from '@mui/joy/Typography';

const Customer = () => {
    return (
        <div
            style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
            }}
        >
            <Card
                variant="outlined"
                sx={{
                    width: 400, // kart genişliği
                    boxShadow: 'lg',
                    borderRadius: 'lg',
                    transition: 'transform 0.3s ease',
                    '&:hover': { transform: 'scale(1.05)' }, // hover büyüme efekti
                    textAlign: 'center',
                }}
            >
                <CardOverflow>
                    <AspectRatio ratio="2">
                        <img
                            src="https://www.georgetown.edu/wp-content/uploads/2022/02/Jkramerheadshot-scaled-e1645036825432-1050x1050-c-default.jpg"
                            alt="Yosemite"
                            loading="lazy"
                        />
                    </AspectRatio>
                </CardOverflow>

                <CardContent>
                    <Typography
                        level="h4"
                        fontWeight="bold"
                        sx={{ mb: 1, color: '#333' }}
                    >
                        Hannah McKay
                    </Typography>
                    <Typography level="body-lg" sx={{ color: '#555' }}>
                        It's amazing how much my strength and endurance have
                        improved since joining this gym. The trainers are
                        supportive, and the community is motivating. I feel more
                        confident and healthier than ever!
                    </Typography>
                </CardContent>

                <CardOverflow variant="soft" sx={{ bgcolor: 'background.level1' }}>
                    <Divider inset="context" />
                </CardOverflow>
            </Card>
        </div>
    );
};

export default Customer;
