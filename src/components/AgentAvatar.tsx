import React from 'react';

interface AgentAvatarProps {
  number: number;
  accentColor: string;
  size?: number;
  isRunning?: boolean;
}

export const AgentAvatar: React.FC<AgentAvatarProps> = ({
  number,
  accentColor,
  size = 34,
  isRunning = false,
}) => {
  const eyeVariant = number % 3;

  return (
    <div
      className="relative shrink-0 flex items-center justify-center rounded-xl overflow-hidden select-none"
      style={{
        width: size,
        height: size,
        backgroundColor: `${accentColor}1F`,
        border: `1px solid ${accentColor}4D`,
      }}
      aria-hidden="true"
    >
      <svg
        width={size * 0.72}
        height={size * 0.72}
        viewBox="0 0 28 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Antenna */}
        <line
          x1="14"
          y1="2.5"
          x2="14"
          y2="6.5"
          stroke={accentColor}
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="14" cy="2.5" r="1.8" fill={accentColor} />

        {/* Head chassis */}
        <rect
          x="4"
          y="6.5"
          width="20"
          height="16"
          rx="5"
          fill="#0F172A"
          stroke={accentColor}
          strokeWidth="1.6"
        />

        {/* Side ears */}
        <rect x="2" y="12" width="2" height="5" rx="1" fill={accentColor} />
        <rect x="24" y="12" width="2" height="5" rx="1" fill={accentColor} />

        {/* Eyes */}
        {eyeVariant === 0 && (
          <>
            <circle cx="10.5" cy="13.5" r="1.9" fill="#FFFFFF" />
            <circle cx="17.5" cy="13.5" r="1.9" fill="#FFFFFF" />
          </>
        )}
        {eyeVariant === 1 && (
          <>
            <rect x="8.5" y="12" width="4" height="2.8" rx="1.2" fill="#FFFFFF" />
            <rect x="15.5" y="12" width="4" height="2.8" rx="1.2" fill="#FFFFFF" />
          </>
        )}
        {eyeVariant === 2 && (
          <rect x="8.5" y="12.2" width="11" height="2.8" rx="1.4" fill={accentColor} />
        )}

        {/* Mouth line */}
        <path
          d={isRunning ? 'M10.5 18.5 Q14 20.5 17.5 18.5' : 'M11 18.5 H17'}
          stroke="#94A3B8"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
};
