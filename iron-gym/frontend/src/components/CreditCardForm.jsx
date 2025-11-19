import * as React from 'react';
import Card from '@mui/joy/Card';
import CardActions from '@mui/joy/CardActions';
import CardContent from '@mui/joy/CardContent';
import Checkbox from '@mui/joy/Checkbox';
import Divider from '@mui/joy/Divider';
import FormControl from '@mui/joy/FormControl';
import FormLabel from '@mui/joy/FormLabel';
import Input from '@mui/joy/Input';
import Typography from '@mui/joy/Typography';
import Button from '@mui/joy/Button';
import InfoOutlined from '@mui/icons-material/InfoOutlined';
import CreditCardIcon from '@mui/icons-material/CreditCard';

export default function CreditCardForm() {
    return (
        <Card
            variant="outlined"
            sx={{
                background: "rgba(255, 255, 255, 0.05)", // hafif transparan arka plan
                maxHeight: 'max-content',
                width: '100%', // 2 katına büyütüldü
                mx: 'auto',
                overflow: 'auto',
                resize: 'horizontal',
                color: '#fff', // tüm textler beyaz
            }}
        >
            <Typography level="title-lg" startDecorator={<InfoOutlined />} sx={{ color: '#fff' }}>
                Add new card
            </Typography>
            <Divider inset="none" sx={{ borderColor: '#fff' }} />
            <CardContent
                sx={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(80px, 1fr))',
                    gap: 1.5,
                }}
            >
                <FormControl sx={{ gridColumn: '1/-1' }}>
                    <FormLabel sx={{ color: '#fff' }}>Card number</FormLabel>
                    <Input endDecorator={<CreditCardIcon />} sx={{ color: '#fff' }} />
                </FormControl>
                <FormControl>
                    <FormLabel sx={{ color: '#fff' }}>Expiry date</FormLabel>
                    <Input endDecorator={<CreditCardIcon />} sx={{ color: '#fff' }} />
                </FormControl>
                <FormControl>
                    <FormLabel sx={{ color: '#fff' }}>CVC/CVV</FormLabel>
                    <Input endDecorator={<InfoOutlined />} sx={{ color: '#fff' }} />
                </FormControl>
                <FormControl sx={{ gridColumn: '1/-1' }}>
                    <FormLabel sx={{ color: '#fff' }}>Card holder name</FormLabel>
                    <Input placeholder="Enter cardholder's full name" sx={{ color: '#fff' }} />
                </FormControl>
                <Checkbox label="Save card" sx={{ gridColumn: '1/-1', my: 1, color: '#fff' }} />
                <CardActions sx={{ gridColumn: '1/-1' }}>
                    <Button variant="solid" color="primary">
                        Add card
                    </Button>
                </CardActions>
            </CardContent>
        </Card>
    );
}
