import * as React from 'react';
import Card from '@mui/joy/Card';
import CardCover from '@mui/joy/CardCover';
import CardContent from '@mui/joy/CardContent';
import Typography from '@mui/joy/Typography';
import LocationOnRoundedIcon from '@mui/icons-material/LocationOnRounded';

const CardNode = ({ direction, videoSrc, text }) => {
    // 1. Define the Card component as a variable to avoid repetition.
    const cardComponent = (
        <Card sx={{
            minHeight: { xs: 250, sm: 300, md: 380 },
            width: { xs: '100%', sm: '90%', md: 520 },
        }}>
            <CardCover>
                <video src={videoSrc}></video>
            </CardCover>
            {/* You can add CardContent back here if needed */}
        </Card>
    );

    // 2. Define the span element as a variable.
    const spanComponent = <span>{text}</span>;

    return (
        <div className="node">
            {/* 3. Use a ternary operator to conditionally render the order. */}
            {direction === 'left' ? (
                <>
                    {spanComponent}
                    {cardComponent}
                </>
            ) : (
                <>
                    {cardComponent}
                    {spanComponent}
                </>
            )}
        </div>
    );
}

export default CardNode;