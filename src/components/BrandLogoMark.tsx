import React from 'react';

interface BrandLogoMarkProps {
  className?: string;
  variant?: 'light' | 'dark';
}

/**
 * Exclusive transparent architectural monogram emblem crafted for Leonardo Roncolato.
 * Combines the iconic Maringá Cathedral spire geometry with a crisp LR architectural frame.
 */
export const BrandLogoMark: React.FC<BrandLogoMarkProps> = ({
  className = 'w-9 h-9',
  variant = 'light',
}) => {
  const primary = variant === 'dark' ? '#FFFFFF' : '#0A1628';
  const accent = '#C49A52';
  const secondary = variant === 'dark' ? '#6B9CE8' : '#1F4E8C';

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Iconic Maringá Conical Cathedral Spire Silhouette */}
      <path
        d="M32 7L19 52M32 7L45 52"
        stroke={accent}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Architectural Cross Apex */}
      <path
        d="M32 4V11M29.5 6.5H34.5"
        stroke={accent}
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      {/* Stylized Skyscraper Flanking Columns (LR Modern Urban Frame) */}
      <path
        d="M12 52V28L20 22M52 52V28L44 22"
        stroke={primary}
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Minimalist L & R Architectural Axis inside Spire */}
      <path
        d="M27.5 34V46H34.5"
        stroke={primary}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M35.5 34L40 46"
        stroke={secondary}
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      {/* Horizon Foundation Line */}
      <path
        d="M8 52H56"
        stroke={primary}
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
};
