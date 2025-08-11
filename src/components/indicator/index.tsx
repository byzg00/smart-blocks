import React from 'react';
import { Box, Typography } from '@mui/material';

import { boxSx } from './style';

type IndicatorProps = {
    value: number;
    isActive?: boolean;
}

export const Indicator: React.FC<IndicatorProps> = ({ value, isActive }) => {
    if (value <= 0) return null;

    const isNarrow = value < 100; // примерно "узкий" и "широкий"

    return (
        <Box sx={boxSx({ isActive, isNarrow })}>
            <Typography variant="caption" sx={{ lineHeight: 1 }}>
                {value}
            </Typography>
        </Box>
    );
};
