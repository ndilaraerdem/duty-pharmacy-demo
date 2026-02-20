import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
    palette: {
        primary: {
            main: "#D32F2F", // eczane kırmızısı
            light: "#FF6659",
            dark: "#9A0007",
            contrastText: "#ffffff",
        },

        secondary: {
            main: "#616161",
        },

        background: {
            default: "#FAFAFA",
            paper: "#ffffff",
        },

        error: {
            main: "#B71C1C",
        },
    },

    typography: {
        fontFamily: `"Inter", "Roboto", sans-serif`,
        h5: { fontWeight: 600 },
        button: {
            textTransform: "none",
            fontWeight: 600,
        },
    },

    shape: {
        borderRadius: 14,
    },

    components: {
        MuiButton: {
            styleOverrides: {
                root: {
                    padding: "10px 18px",
                },
            },
        },

        MuiCard: {
            styleOverrides: {
                root: {
                    boxShadow: "0 6px 16px rgba(0,0,0,0.06)",
                },
            },
        },
    },
});
