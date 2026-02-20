import apiClient from './apiClient.ts';
import type { LocationResponse } from '../types/location.ts';


const BASE_URL = "https://api.turkiyeapi.dev/v1";

export const getCities = async () => {
    const res = await apiClient.get<LocationResponse>(`${BASE_URL}/provinces`);
    return res.data.data;
};

export const getDistricts = async (city: string) => {
    const res = await apiClient.get(
        `${BASE_URL}/provinces?name=${city}`
    );
    return res.data.data;
};
