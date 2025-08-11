import React from 'react';
import { CssBaseline, Container } from '@mui/material';

import { Playground } from './components/playground';

export function App() {
    return (
        <>
            <CssBaseline />
            <Container>
                <Playground />
            </Container>
        </>
    );
}
