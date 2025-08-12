import React from 'react';
import { CssBaseline, Container, ThemeProvider } from '@mui/material';
import { createTheme } from '@mui/material/styles';
import '@fontsource/urbanist'; // Defaults to weight 400
import '@fontsource/urbanist/400.css'; // Specify weight
import '@fontsource/urbanist/400-italic.css'; // Specify weight and style

import { Playground } from './components/playground';

const theme = createTheme({
    typography: {
        fontFamily: [
            'Urbanist',
        ].join(','),
    },
});

export function App() {
    return (
        <ThemeProvider theme={theme}>
            <CssBaseline />
            <Container>
                <Playground />
            </Container>
        </ThemeProvider>
    );
}
