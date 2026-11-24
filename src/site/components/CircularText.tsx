// @ts-nocheck -- original site code, kept exactly as provided (written for looser TS settings)
import React from 'react';

interface CircularTextProps {
  text?: string;
  size?: number;
}

export default function CircularText({
  text = "WE MAKE THINGS HAPPEN * WE MAKE THINGS HAPPEN * ",
  size = 120
}: CircularTextProps) {
  const radius = 38;
  const pathId = "circularPath";

  return (
    <div
      className="relative flex items-center justify-center animate-[spin_18s_linear_infinite] select-none"
      style={{ width: size, height: size }}
    >
      <svg
        viewBox="0 0 100 100"
        className="w-full h-full text-zinc-900 font-sans text-[7px] tracking-[0.16em] uppercase font-normal"
      >
        <defs>
          <path
            id={pathId}
            d={`M 50, 50 m -${radius}, 0 a ${radius},${radius} 0 1,1 ${radius * 2},0 a ${radius},${radius} 0 1,1 -${radius * 2},0`}
          />
        </defs>
        {/* Thin outline ring behind text */}
        <circle 
          cx="50" 
          cy="50" 
          r={radius} 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="0.6" 
          className="opacity-40" 
        />
        <text fill="currentColor">
          <textPath href={`#${pathId}`} startOffset="0%">
            {text}
          </textPath>
        </text>
      </svg>
    </div>
  );
}

