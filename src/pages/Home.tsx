import { useEffect, useState } from "react";
import { Autocomplete, Box, Button, Card, CardContent, Container, TextField, Typography } from "@mui/material";
import type { District, Province, UserLocation } from '../types/location.ts';
import { getCities } from '../services/locationsService.ts';
import type { Pharmacy } from '../types/pharmacy.ts';
import { getMockPharmacies } from '../services/pharmacyService.ts';
import PharmacyList from '../components/pharmacyList.tsx';
import { calculateDistance } from '../utils/distance.ts';

function Home() {
    const [cities, setCities] = useState<Province[]>([]);
    const [selectedCity, setSelectedCity] =
        useState<Province | null>(null);
    const [selectedDistrict, setSelectedDistrict] =
        useState<District | null>(null);
    const [userLocation, setUserLocation] =
        useState<UserLocation | null>(null);

    const [locationError, setLocationError] =
        useState<string | null>(null);


    const [loading, setLoading] = useState(true);
    const [dutyPharmacies, setDutyPharmacies] = useState<Pharmacy[]>([]);

    useEffect(() => {
        const load = async () => {
            try {
                const data = await getCities();
                setCities(data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        load();
    }, []);

    const districts = selectedCity?.districts ?? [];

    const handleSearch = async () => {
        if (selectedCity && selectedDistrict) {
            setDutyPharmacies(await getMockPharmacies(selectedCity.name, selectedDistrict.name));
            const result = await getMockPharmacies(
                selectedCity.name,
                selectedDistrict.name
            );

        if (userLocation) {
            const sorted = result
                .map((pharmacy) => ({
                    ...pharmacy,
                    distance: calculateDistance(
                        userLocation.latitude,
                        userLocation.longitude,
                        pharmacy.latitude,
                        pharmacy.longitude
                    ),
                }))
                .sort((a, b) => a.distance - b.distance);

            setDutyPharmacies(sorted);
        } else {
            setDutyPharmacies(result);
        }
        }
    };

    const getUserLocation = () => {
        if (!navigator.geolocation) {
            setLocationError("Tarayıcınız konum desteklemiyor.");
            return;
        }

        navigator.geolocation.getCurrentPosition(
            (position) => {
                setUserLocation({
                    latitude: position.coords.latitude,
                    longitude: position.coords.longitude,
                });
                setLocationError(null);
            },
            (error) => {
                setLocationError("Konum alınamadı.");
                console.error(error);
                console.error(locationError);
            },
            {
                enableHighAccuracy: true,
                timeout: 10000,
            }
        );
    };

    useEffect(() => {
        getUserLocation();
    }, []);

    return (
        <Container maxWidth="sm">
            <Box
                sx={{
                    minHeight: "100vh",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                }}
            >
                <Card sx={{ width: "100%" }}>
                    <CardContent sx={{ textAlign: "center", p: 4 }}>
                        <Typography variant="h5">
                            Nöbetçi Eczane Bul
                        </Typography>

                        {/* Şehir */}
                        <Autocomplete
                            options={cities}
                            getOptionLabel={(option) => option.name}
                            value={selectedCity}
                            loading={loading}
                            onChange={(_, newValue) => {
                                setSelectedCity(newValue);
                                setSelectedDistrict(null);
                            }}
                            renderInput={(params) => (
                                <TextField
                                    {...params}
                                    label="İl seç"
                                    sx={{ mt: 3 }}
                                />
                            )}
                        />

                        {/* İlçe */}
                        <Autocomplete
                            options={districts}
                            getOptionLabel={(option) => option.name}
                            value={selectedDistrict}
                            disabled={!selectedCity}
                            onChange={(_, newValue) =>
                                setSelectedDistrict(newValue)
                            }
                            renderInput={(params) => (
                                <TextField
                                    {...params}
                                    label="İlçe seç"
                                    sx={{ mt: 2 }}
                                />
                            )}
                        />

                        <Button
                            variant="contained"
                            fullWidth
                            sx={{ mt: 3 }}
                            disabled={!selectedCity || !selectedDistrict}
                            onClick={handleSearch}
                        >
                            Eczane Ara
                        </Button>
                        <Typography
                            variant="caption"
                            color="text.secondary"
                            sx={{ mt: 1, display: "block" }}
                        >
                            ⚠️ Bu uygulama demo amaçlıdır. Gerçek eczane bilgisi içermez.
                        </Typography>

                        <PharmacyList pharmacies={dutyPharmacies}></PharmacyList>
                    </CardContent>
                </Card>
            </Box>
        </Container>
    );
}

export default Home;
