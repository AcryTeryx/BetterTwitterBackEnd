import { StrictMode } from "react";
import ReactDOM from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import { StyledEngineProvider, createTheme, ThemeProvider } from '@mui/material/styles';
import GlobalStyles from '@mui/material/GlobalStyles';
import Router from '../router/routes.tsx';
import { TrpcProvider } from './providers/TrpcProvider';

import '../global.css'

const lLightTheme = createTheme({
    cssVariables: true,
    palette: {
        mode: 'light',
        primary: {
            main: '#7D1C4A',
        },
        secondary: {
            main: '#D17D98',
        },
        info: {
            main: '#60E2FFFC',
        },
        error: {
            main: '#56021f',
        },
        success: {
            main: '#d17d98',
        },
        background: {
            default: '#ffffff',
        }
    },
    typography: {
        fontFamily: 'Slabo 27px',
    },
    shape: {
        borderRadius: 15,
    },
    spacing: 8,
});

// const lDarkTheme = createTheme(
//     {
//         cssVariables: true,
//         palette: {
//             mode: 'dark',
//             primary: {
//                 main: '#7D1C4A',
//             },
//             secondary: {
//                 main: '#D17D98',
//             },
//             info: {
//                 main: 'rgba(96,226,255,0.99)',
//             },
//             error: {
//                 main: '#56021f',
//             },
//             success: {
//                 main: '#d17d98',
//             },
//         },
//         typography: {
//             fontFamily: 'Slabo 27px',
//         },
//         shape: {
//             borderRadius: 15,
//         },
//         spacing: 8,
//     }
// )

const lRootElement = document.getElementById("root");
if (!lRootElement) throw new Error("Failed to find the root element");

ReactDOM.createRoot(lRootElement).render(
    <StrictMode>
        <TrpcProvider>
            <StyledEngineProvider enableCssLayer>
                <ThemeProvider theme={lLightTheme}>
                    <GlobalStyles styles="@layer theme, base, mui, components, utilities;" />
                    <RouterProvider router={Router} />
                </ThemeProvider>
            </StyledEngineProvider>
        </TrpcProvider>
    </StrictMode>
);