// --- Root Response ---
export interface LocationResponse {
    status: string;
    data: Province[];
}

// --- Province (İl) ---
export interface Province {
    id: number;
    name: string;
    population: number;
    area: number;
    altitude: number;
    areaCode: number[];
    isCoastal: boolean;
    isMetropolitan: boolean;
    nuts: Nuts;
    coordinates: Coordinates;
    maps: Maps;
    region: Region;
    districts: District[];
}

// --- District (İlçe) ---
export interface District {
    id: number;
    name: string;
    population: number;
    area: number;
}

// --- Nuts ---
export interface Nuts {
    nuts1: {
        code: string;
        name: {
            en: string;
            tr: string;
        };
    };
    nuts2: {
        code: string;
        name: string;
    };
    nuts3: string;
}

// --- Coordinates ---
export interface Coordinates {
    latitude: number;
    longitude: number;
}

// --- Maps ---
export interface Maps {
    googleMaps: string;
    openStreetMap: string;
}

// --- Region ---
export interface Region {
    en: string;
    tr: string;
}
export interface UserLocation {
    latitude: number;
    longitude: number;
}
