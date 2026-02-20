import { seededPharmacies } from "../data/mockPharmacies";
import type { Pharmacy } from '../types/pharmacy.ts';

let idCounter = 1000;

const generateRandomPhone = () => {
    return `0${Math.floor(
        200 + Math.random() * 800
    )} ${Math.floor(
        100 + Math.random() * 900
    )} ${Math.floor(
        10 + Math.random() * 90
    )} ${Math.floor(
        10 + Math.random() * 90
    )}`;
};

const generateAutoPharmacyName = () => {
    const randomIndex = Math.floor(Math.random() * 9);
    return seededPharmacies[randomIndex].name

}

const generateAutoPharmacies = (
    city: string,
    district: string
): Pharmacy[] => {
    const location = generateRandomLocation();

    return Array.from({ length: 3 }).map(() => ({
        id: idCounter++,
        name: `${district} ${generateAutoPharmacyName()}`,
        address: `${district} Merkez Mah. No:${Math.floor(
            Math.random() * 100
        )} ${city}`,
        phone: generateRandomPhone(),
        city,
        district,
        latitude: location.latitude,
        longitude: location.longitude
    }));
};

const generateRandomLocation = () => {
    return {
        latitude: 36 + Math.random() * 6,   // 36 - 42 arası
        longitude: 26 + Math.random() * 10, // 26 - 36 arası
    };
};

export const getMockPharmacies = async (
    city: string,
    district: string
): Promise<Pharmacy[]> => {
    return new Promise((resolve) => {
        setTimeout(() => {
            const seeded = seededPharmacies.filter(
                (p) =>
                    p.city === city &&
                    p.district === district
            );

            if (seeded.length > 0) {
                resolve(seeded);
            } else {
                resolve(
                    generateAutoPharmacies(city, district)
                );
            }
        }, 800);
    });
};
