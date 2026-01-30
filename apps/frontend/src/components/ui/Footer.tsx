import { Box, Container } from "@mui/material";
import { Link } from "react-router";

export default function Footer() {
    return (
        <Container maxWidth={false} disableGutters sx={{ display: "flex", flexDirection: "column", justifyContent: "center", backgroundColor: "primary.main", color: "primary.contrastText" }}>
            <Box display="flex" flexDirection="row" width={{ xs: "90%", sm: "60%", md: "35%" }} flexWrap="wrap" padding={2} justifyContent="space-between" alignItems="center" margin="auto">
                <Link to="/about" style={{ color: "inherit", textDecoration: "none" }}>
                    About
                </Link>
                ·
                <Link to="/help" style={{ color: "inherit", textDecoration: "none" }}>
                    Help
                </Link>
                ·
                <Link to="/privacy" style={{ color: "inherit", textDecoration: "none" }}>
                    Privacy
                </Link>
                ·
                <Link to="/terms" style={{ color: "inherit", textDecoration: "none" }}>
                    Terms
                </Link>
                ·
                <Link to="/contact" style={{ color: "inherit", textDecoration: "none" }}>
                    Contact
                </Link>
            </Box>
            <Box display="flex" flexDirection="row" width={{ xs: "90%", sm: "60%", md: "50%" }} padding={2} justifyContent="center" alignItems="center" margin="auto">
                © 2026 Better Twitter. All rights reserved.
            </Box>
        </Container>
    );
}