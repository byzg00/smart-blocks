export const boxSx = (params: {
    isNarrow: boolean,
    isActive?: boolean,
}) => {
    const { isNarrow, isActive } = params;
    const bg = isActive ? '#42a5f5' : '#e0e0e0';
    const color = isActive ? '#fff' : '#000';
    return ({
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        minWidth: isNarrow ? 24 : 40,
        height: 20,
        borderRadius: 10,
        backgroundColor: bg,
        color,
        fontSize: 12,
        px: 1,
        boxSizing: 'border-box',
    });
};
