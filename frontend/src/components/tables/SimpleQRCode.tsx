import { useMemo } from 'react';

interface SimpleQRCodeProps {
  value: string;
  size?: number;
  fgColor?: string;
  bgColor?: string;
}

// Simple deterministic QR-like pattern generator for display purposes
function generatePattern(value: string, gridSize: number): boolean[][] {
  // Create a deterministic hash from the value
  let hash = 0;
  for (let i = 0; i < value.length; i++) {
    hash = ((hash << 5) - hash + value.charCodeAt(i)) | 0;
  }

  const grid: boolean[][] = Array.from({ length: gridSize }, () =>
    Array(gridSize).fill(false)
  );

  // Fill with pseudo-random pattern based on hash
  for (let row = 0; row < gridSize; row++) {
    for (let col = 0; col < gridSize; col++) {
      const seed = hash ^ (row * 31 + col * 17) ^ (row * col * 7);
      grid[row][col] = ((seed * 1664525 + 1013904223) & 0x80000000) !== 0;
    }
  }

  // Add finder patterns (top-left, top-right, bottom-left)
  const addFinder = (startRow: number, startCol: number) => {
    for (let r = 0; r < 7; r++) {
      for (let c = 0; c < 7; c++) {
        const isOuter = r === 0 || r === 6 || c === 0 || c === 6;
        const isInner = r >= 2 && r <= 4 && c >= 2 && c <= 4;
        if (startRow + r < gridSize && startCol + c < gridSize) {
          grid[startRow + r][startCol + c] = isOuter || isInner;
        }
      }
    }
  };

  addFinder(0, 0);
  addFinder(0, gridSize - 7);
  addFinder(gridSize - 7, 0);

  return grid;
}

export function SimpleQRCode({
  value,
  size = 120,
  fgColor = '#1e293b',
  bgColor = '#ffffff',
}: SimpleQRCodeProps) {
  const gridSize = 21;
  const pattern = useMemo(() => generatePattern(value, gridSize), [value]);
  const cellSize = size / gridSize;

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      xmlns="http://www.w3.org/2000/svg"
      style={{ display: 'block' }}
    >
      <rect width={size} height={size} fill={bgColor} />
      {pattern.map((row, rowIdx) =>
        row.map((cell, colIdx) =>
          cell ? (
            <rect
              key={`${rowIdx}-${colIdx}`}
              x={colIdx * cellSize}
              y={rowIdx * cellSize}
              width={cellSize}
              height={cellSize}
              fill={fgColor}
            />
          ) : null
        )
      )}
    </svg>
  );
}
