import type { SmartBlockProps } from './index';

const getVerticalPadding = (params: {
    mode: SmartBlockProps['mode'];
    lines: number;
    isVirtualTwoLines: boolean,
}) => {
    const { lines, isVirtualTwoLines, mode } = params;
    let verticalPadding;
    if (mode === 'text-only') {
        verticalPadding = lines === 1 && !isVirtualTwoLines ? 24 : 16;
    } else {
        verticalPadding = 16;
    }
    return verticalPadding;
};

const getIndicatorOffsetY = (params: {
    isLastLineOverlapsIndicator: boolean;
    lineHeight: number;
}) => {
    const { lineHeight, isLastLineOverlapsIndicator } = params;
    // позиция индикатора: baseline с последней строкой или на строку ниже
    return isLastLineOverlapsIndicator && lineHeight > 0 ? lineHeight : 0;
};

export const wrapperSx = (params: {
    mode: SmartBlockProps['mode'];
    lines: number;
    isLastLineOverlapsIndicator: boolean;
    lineHeight: number;
    isVirtualTwoLines: boolean;
}) => {
    const { mode, lines } = params;
    const verticalPadding = getVerticalPadding(params);

    let alignItems;
    if (mode === 'image-left') {
        alignItems = lines <= 2 ? 'center' : 'flex-start';
    } else {
        alignItems = 'stretch';
    }

    // const indicatorOffsetY = getIndicatorOffsetY(params);
    return {
        border: '1px solid #ccc',
        borderRadius: 2,
        display: 'flex',
        flexDirection: mode === 'image-left' ? 'row' : 'column',
        alignItems,
        py: `${verticalPadding}px`,
        px: '16px',
        // pb: `${verticalPadding + indicatorOffsetY}px`,
        position: 'relative',
        maxWidth: 345,
        backgroundColor: '#fff',
    };
};

export const imageSx = () => ({
    width: 64,
    height: 64,
    objectFit: 'cover',
    flexShrink: 0,
    mr: 2,
});

export const textSx = () => ({
    flex: 1,
    fontSize: 16,
    lineHeight: 1.4,
    wordBreak: 'break-word',
});

export const indicatorWrapperSx = (params: {
    mode: SmartBlockProps['mode'];
    lines: number;
    isLastLineOverlapsIndicator: boolean;
    lineHeight: number;
    isVirtualTwoLines: boolean;
}) => ({
    position: 'absolute',
    right: 8,
    bottom: getVerticalPadding(params),
    transform: `translateY(${getIndicatorOffsetY(params)}px)`,
});
