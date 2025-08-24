import { createTheme } from "@mui/material/styles";

const theme = createTheme({
    palette: {
        mode: "light",
        primary: {
            main: "#1976d2",
        },
        secondary: {
            main: "#9c27b0",
        },
        background: {
            default: "#f5f5f5",
            paper: "#ffffff",
        },

    },
    typography: {
        fontFamily: "'Inter', sans-serif",
        h1: { fontSize: "50px", fontWeight: 600 },
        h2: { fontSize: "32px", fontWeight: 600 },
        h3: { fontSize: "24px", fontWeight: 600 },
        body1: { fontSize: "18px" },
    },


});

export default theme;
