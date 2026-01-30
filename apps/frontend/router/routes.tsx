
import { createBrowserRouter } from "react-router-dom";
import Home from '../src/pages/Home';
import Login from "../src/pages/Login";
import Profile from "../src/pages/Profile";
import NotFound from "../src/pages/NotFound";
import Nav from "../src/components/ui/Nav.tsx";
import { Outlet } from "react-router";
import Footer from "../src/components/ui/Footer.tsx";
import { Box } from "@mui/material";

const Layout = () => (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Nav />
        <Box component="main" sx={{ flexGrow: 1 }}>
            <Outlet />
        </Box>
        <Footer />
    </Box>
);

const Router = createBrowserRouter([
    {
        element: <Layout />,
        children: [
            {
                path: "/",
                element: <Home />,
            },
            {
                path: "/login",
                element: <Login />,
            },
            {
                path: "/profile",
                element: <Profile />,
            },
            {
                path: "/profile/:username",
                element: <Profile />,
            },
            {
                path: "*",
                element: <NotFound />,
            }
        ]
    }
]);



export default Router;

