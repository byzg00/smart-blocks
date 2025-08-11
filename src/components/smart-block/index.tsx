import React, { useRef } from 'react';
import { Box, Typography } from '@mui/material';

import { useBlockMetrics } from '../../hooks/useBlockMetrics';
import { Indicator } from '../indicator';

import {imageSx, indicatorWrapperSx, textSx, wrapperSx} from './style';

export type SmartBlockProps = {
    mode: 'text-only' | 'image-left';
    text: string;
    indicatorValue: number;
    imageSrc?: string;
}

export const SmartBlock: React.FC<SmartBlockProps> = (props) => {
    const {
        mode,
        text,
        indicatorValue,
        imageSrc,
    } = props;
    const containerRef = useRef<HTMLDivElement>(null);
    const textRef = useRef<HTMLDivElement>(null);
    const indicatorRef = useRef<HTMLDivElement>(null);

    const { lines, isVirtualTwoLines, isLastLineOverlapsIndicator, lineHeight } = useBlockMetrics(
        containerRef,
        textRef,
        indicatorRef,
        {
            enabled: true,
            deps: [text, indicatorValue, mode],
        },
    );

    const activeIndicator = indicatorValue > 0 && indicatorValue <= 999;

    return (
        <Box
            ref={containerRef}
            sx={wrapperSx({ mode, lines, lineHeight, isVirtualTwoLines, isLastLineOverlapsIndicator })}
        >
            {mode === 'image-left' && imageSrc && (
                <Box
                    component="img"
                    src={imageSrc}
                    alt=""
                    sx={imageSx()}
                />
            )}
            <Box
                ref={textRef}
                sx={textSx()}
            >
                <Typography variant="body1">{text}</Typography>
            </Box>
            <Box
                ref={indicatorRef}
                sx={indicatorWrapperSx({ mode, lines, lineHeight, isVirtualTwoLines, isLastLineOverlapsIndicator })}
            >
                <Indicator value={indicatorValue} isActive={activeIndicator} />
            </Box>
        </Box>
    );
};
