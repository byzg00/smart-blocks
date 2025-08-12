import React, { useState } from 'react';
import { Box, TextField, Typography } from '@mui/material';

import { SmartBlock } from '../smart-block';

export const Playground: React.FC = () => {
    const [text, setText] = useState('Drinking water isn\'t just about quenching ');
    const [indicatorValue, setIndicatorValue] = useState(1);

    return (
        <Box sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
                Playground
            </Typography>
            <Box sx={{ display: 'flex', gap: 2, mb: 3 }}>
                <TextField
                    label="Текст"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    fullWidth
                />
                <TextField
                    label="Индикатор"
                    type="number"
                    value={indicatorValue}
                    onChange={(e) => setIndicatorValue(Number(e.target.value))}
                    sx={{ width: 120 }}
                />
            </Box>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <SmartBlock
                    mode="text-only"
                    text={text}
                    indicatorValue={indicatorValue}
                />
                <SmartBlock
                    mode="image-left"
                    text={text}
                    indicatorValue={indicatorValue}
                    imageSrc="https://via.placeholder.com/64"
                />
            </Box>
        </Box>
    );
};
