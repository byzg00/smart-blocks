import React, { useCallback, useEffect, useState } from 'react';

export interface BlockMetrics {
    lines: number;
    isVirtualTwoLines: boolean;
    isLastLineOverlapsIndicator: boolean;
    lineHeight: number;
}

interface Options {
    enabled: boolean;
    deps?: unknown[];
}

/**
 * Хук измеряет:
 * - число строк в textRef
 * - пересечение последней линии с индикатором (indicatorRef)
 * - виртуальную 2-ю строку (кейс когда 1 строка "подталкивается" индикатором)
 */
export function useBlockMetrics(
    containerRef: React.RefObject<HTMLElement | null>,
    textRef: React.RefObject<HTMLElement | null>,
    indicatorRef: React.RefObject<HTMLElement | null>,
    { enabled, deps = [] }: Options,
): BlockMetrics {
    const [metrics, setMetrics] = useState<BlockMetrics>({
        lines: 1,
        isVirtualTwoLines: false,
        isLastLineOverlapsIndicator: false,
        lineHeight: 0,
    });

    const measure = useCallback(() => {
        if (!enabled || !containerRef?.current || !textRef?.current) return;

        const containerEl = containerRef?.current;
        const textEl = textRef?.current;
        if (!containerEl || !textEl) {
            return;
        }

        const computed = getComputedStyle(textEl);
        let lineHeight = parseFloat(computed.lineHeight);

        // если line-height == "normal" — измерим экспериментально
        if (!Number.isFinite(lineHeight) || lineHeight <= 0) {
            const testSpan = document.createElement('span');
            testSpan.textContent = 'Ay'; // пару символов, чтобы охватить высоту

            Object.assign(testSpan.style, {
                position: 'absolute',
                visibility: 'hidden',
                whiteSpace: 'nowrap',
            } as Partial<CSSStyleDeclaration>);
            document.body.appendChild(testSpan);
            lineHeight = testSpan.offsetHeight || 16; // fallback
            document.body.removeChild(testSpan);
        }

        const height = textEl.clientHeight || 0;
        const lines = lineHeight > 0 ? Math.max(1, Math.round(height / lineHeight)) : 1;

        let isLastLineOverlapsIndicator = false;
        let isVirtualTwoLines = false;

        if (indicatorRef?.current) {
            try {
                const range = document.createRange();
                range.selectNodeContents(textEl);
                const rects = Array.from(range.getClientRects());
                if (rects.length > 0) {
                    const lastRect = rects[rects.length - 1];
                    const containerRect = containerEl.getBoundingClientRect();
                    const indicatorWidth = indicatorRef.current.getBoundingClientRect().width;
                    const gap = 20;

                    // вычисляем правую границу последней линии относительно контейнера
                    const lastLineRight = lastRect.right - containerRect.left;

                    // если последняя линия + индикатор не умещаются по ширине контейнера - overlap
                    if (lastLineRight + indicatorWidth + gap > containerRect.width) {
                        isLastLineOverlapsIndicator = true;
                        if (lines === 1) {
                            isVirtualTwoLines = true;
                        }
                    }
                }
            } catch (e) {
                console.log(e);
                // оставляем флаги false
            }
        }

        setMetrics({
            lines,
            isVirtualTwoLines,
            isLastLineOverlapsIndicator,
            lineHeight,
        });
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [enabled, containerRef, textRef, indicatorRef, ...(deps ?? [])]);

    useEffect(() => {
        measure();
        window.addEventListener('resize', measure);
        return () => window.removeEventListener('resize', measure);
    }, [measure]);

    return metrics;
}
