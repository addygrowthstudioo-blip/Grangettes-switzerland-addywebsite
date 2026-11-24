// @ts-nocheck -- original site code, kept exactly as provided (written for looser TS settings)
import React from 'react';

interface RollingTextProps {
  text: string;
  className?: string;
  duplicateClassName?: string;
  staggerMs?: number;
}

export const RollingText: React.FC<RollingTextProps> = ({
  text,
  className = '',
  duplicateClassName = '',
  staggerMs = 28,
}) => {
  const characters = text.split('');

  return (
    <span className="inline-flex items-center whitespace-pre overflow-hidden align-middle">
      {characters.map((char, index) => {
        const isSpace = char === ' ';
        return (
          <span
            key={index}
            className="relative inline-flex flex-col overflow-hidden h-[1.25em] leading-[1.25em] justify-start align-middle"
          >
            <span
              style={{ transitionDelay: `${index * staggerMs}ms` }}
              className={`block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full group-hover/btn:-translate-y-full select-none pointer-events-none ${className}`}
            >
              {isSpace ? '\u00A0' : char}
            </span>
            <span
              style={{ transitionDelay: `${index * staggerMs}ms` }}
              className={`block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full group-hover/btn:-translate-y-full select-none pointer-events-none ${duplicateClassName || className}`}
            >
              {isSpace ? '\u00A0' : char}
            </span>
          </span>
        );
      })}
    </span>
  );
};

export default RollingText;

