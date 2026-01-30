import React from 'react';

import { Link as RouterLink } from 'react-router-dom';
import { Box, Link } from '@mui/material';

const NotFound = (): React.JSX.Element => {
    return (
        <Box style={{ textAlign: 'center', marginTop: '50px', display: 'flex', flexDirection: 'column', gap: '50px', alignItems: 'center' }}>
            <h1 className={"text-5xl"}>Howdy Partner! 🤠</h1>
            <h2 className={"text-3xl"}>The page you are looking for does not exist.</h2>
            <p>You should consider going to <Link component={RouterLink} to="/" color="secondary">the home page</Link></p>
        </Box>
    );
};

export default NotFound;
