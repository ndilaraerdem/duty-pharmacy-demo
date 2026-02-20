import {
    Card,
    CardContent,
    Typography,
    Stack, Button,
} from "@mui/material";
import type { Pharmacy } from '../types/pharmacy.ts';

interface Props {
    pharmacies: Pharmacy[];
}

export default function PharmacyList({
                                         pharmacies,
                                     }: Props) {
    if (!pharmacies.length) return null;

    return (
        <Stack spacing={2} mt={4}>
            {pharmacies.map((pharmacy) => (
                <Card key={pharmacy.id}>
                    <CardContent>
                        <Typography variant="h6">
                            {pharmacy.name}
                        </Typography>

                        <Typography>
                            📍 {pharmacy.address}
                        </Typography>

                        <Typography>
                            📞 {pharmacy.phone}
                        </Typography>

                        <Button
                            variant="outlined"
                            sx={{ mt: 2 }}
                            fullWidth
                            onClick={() =>
                                window.open(
                                    `https://www.google.com/maps/dir/?api=1&destination=${pharmacy.latitude},${pharmacy.longitude}`,
                                    "_blank"
                                )
                            }
                        >
                            Yol Tarifi Al
                        </Button>

                    </CardContent>
                </Card>
            ))}
        </Stack>
    );
}
