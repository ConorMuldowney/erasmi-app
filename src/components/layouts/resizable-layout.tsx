'use client';

import React, { useRef, useState, useCallback } from 'react';

type Direction = 'horizontal' | 'vertical';

interface ResizableLayoutProps {
  direction: Direction;
  sections: React.ReactNode[];
  minSizePercent?: number; // Minimum width/height % per section
}

/**
 * A flexible, resizable layout that arranges sections horizontally or vertically.
 *
 * @param direction - Layout direction: "horizontal" (side-by-side) or "vertical" (stacked)
 * @param sections - Array of React elements for each section
 * @param minSizePercent - Minimum size for any section in percentage (default 5%)
 */
export default function ResizableLayout({
  direction = 'horizontal',
  sections,
  minSizePercent = 5,
}: ResizableLayoutProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isHorizontal = direction === 'horizontal';
  const [sizes, setSizes] = useState<number[]>(
    Array(sections.length).fill(100 / sections.length)
  );

  const startDragging = useCallback(
    (index: number, startEvent: React.MouseEvent<HTMLDivElement>) => {
      startEvent.preventDefault();

      const startPos = isHorizontal ? startEvent.clientX : startEvent.clientY;
      const initialSizes = [...sizes];

      const onMouseMove = (moveEvent: MouseEvent) => {
        if (!containerRef.current) return;

        const containerSize = isHorizontal
          ? containerRef.current.offsetWidth
          : containerRef.current.offsetHeight;

        const currentPos = isHorizontal ? moveEvent.clientX : moveEvent.clientY;
        const deltaPx = currentPos - startPos;
        const deltaPercent = (deltaPx / containerSize) * 100;

        const firstSize = initialSizes[index] + deltaPercent;
        const secondSize = initialSizes[index + 1] - deltaPercent;

        if (firstSize < minSizePercent || secondSize < minSizePercent) return;

        const newSizes = [...initialSizes];
        newSizes[index] = firstSize;
        newSizes[index + 1] = secondSize;

        setSizes(newSizes);
      };

      const onMouseUp = () => {
        document.removeEventListener('mousemove', onMouseMove);
        document.removeEventListener('mouseup', onMouseUp);
      };

      document.addEventListener('mousemove', onMouseMove);
      document.addEventListener('mouseup', onMouseUp);
    },
    [sizes, isHorizontal, minSizePercent]
  );

  return (
    <div
      ref={containerRef}
      className={`flex ${isHorizontal ? 'flex-row' : 'flex-col'} w-full h-full`}
    >
      {sections.map((section, index) => (
        <React.Fragment key={index}>
          <div
            className="overflow-auto"
            style={{
              flexBasis: `${sizes[index]}%`,
              flexGrow: 0,
              flexShrink: 0,
            }}
          >
            {section}
          </div>
          {index < sections.length - 1 && (
            <div
              onMouseDown={(e) => startDragging(index, e)}
              className={`${
                isHorizontal
                  ? 'w-2 cursor-col-resize h-full flex items-center justify-center'
                  : 'h-2 cursor-row-resize w-full flex items-center justify-center'
              } shrink-0`}
              role="separator"
            >
              <div
                className={`${
                  isHorizontal ? 'w-1 h-10' : 'w-10 h-1'
                } rounded-full bg-neutral-300 hover:bg-neutral-400 transition-colors`}
              />
            </div>
          )}
        </React.Fragment>
      ))}
    </div>
  );
}
