import { useMemo } from 'react';
import type { WheelSlice } from '../config/lotteryConfig';

export interface ComputedSlice extends WheelSlice {
  startAngle: number;
  endAngle: number;
  midAngle: number;
  sweepAngle: number;
}

export function computeSlices(slices: WheelSlice[]): ComputedSlice[] {
  const totalWeight = slices.reduce((sum, s) => sum + s.visualWeight, 0);
  let cursor = 0;
  return slices.map((slice) => {
    const sweepAngle = (slice.visualWeight / totalWeight) * 360;
    const startAngle = cursor;
    const endAngle = cursor + sweepAngle;
    const midAngle = startAngle + sweepAngle / 2;
    cursor = endAngle;
    return {
      ...slice,
      startAngle,
      endAngle,
      midAngle,
      sweepAngle,
    };
  });
}

function polarToCartesian(cx: number, cy: number, r: number, angleDegFromTop: number) {
  const rad = ((angleDegFromTop - 90) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function describeSlicePath(
  cx: number,
  cy: number,
  r: number,
  startAngle: number,
  endAngle: number
): string {
  const start = polarToCartesian(cx, cy, r, startAngle);
  const end = polarToCartesian(cx, cy, r, endAngle);
  const largeArcFlag = endAngle - startAngle > 180 ? 1 : 0;
  return [
    `M ${cx} ${cy}`,
    `L ${start.x.toFixed(2)} ${start.y.toFixed(2)}`,
    `A ${r} ${r} 0 ${largeArcFlag} 1 ${end.x.toFixed(2)} ${end.y.toFixed(2)}`,
    'Z',
  ].join(' ');
}

interface LuckyWheelProps {
  slices: WheelSlice[];
  rotation: number;
  transitionDurationMs: number;
  transitionEasing?: string;
  centerEmoji?: string;
}

export function LuckyWheel({
  slices,
  rotation,
  transitionDurationMs,
  transitionEasing = 'cubic-bezier(0.12, 0.85, 0.18, 1)',
  centerEmoji = '福',
}: LuckyWheelProps) {
  const computed = useMemo(() => computeSlices(slices), [slices]);
  const cx = 200;
  const cy = 200;
  const radius = 192;

  return (
    <div className="wheel-wrapper">
      {/* Top stationary pointer */}
      <svg
        className="wheel-pointer"
        width="44"
        height="52"
        viewBox="0 0 44 52"
        aria-hidden="true"
      >
        <path
          d="M22 50 L6 16 C4 8 11 2 22 2 C33 2 40 8 38 16 Z"
          fill="#DC2626"
          stroke="#FDE047"
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <circle cx="22" cy="15" r="5" fill="#FEF08A" />
      </svg>

      <div className="wheel-outer-ring">
        <div className="wheel-svg-container">
          <svg
            viewBox="0 0 400 400"
            width="100%"
            height="100%"
            style={{
              transform: `rotate(${rotation}deg)`,
              transition:
                transitionDurationMs > 0
                  ? `transform ${transitionDurationMs}ms ${transitionEasing}`
                  : 'none',
            }}
          >
            {computed.map((slice) => {
              const pathD = describeSlicePath(
                cx,
                cy,
                radius,
                slice.startAngle,
                slice.endAngle
              );
              const isBigSlice = slice.sweepAngle > 90;
              const labelRadius = isBigSlice ? 118 : 130;
              const emojiRadius = isBigSlice ? 154 : 162;
              const labelPos = polarToCartesian(cx, cy, labelRadius, slice.midAngle);
              const emojiPos = polarToCartesian(cx, cy, emojiRadius, slice.midAngle);

              return (
                <g key={slice.id}>
                  <path
                    d={pathD}
                    fill={slice.color}
                    stroke="#FFFFFF"
                    strokeWidth="3"
                  />
                  {/* Emoji near outer edge */}
                  <text
                    x={emojiPos.x}
                    y={emojiPos.y}
                    textAnchor="middle"
                    dominantBaseline="central"
                    fontSize={isBigSlice ? '34' : '22'}
                    transform={`rotate(${slice.midAngle}, ${emojiPos.x}, ${emojiPos.y})`}
                  >
                    {slice.emoji}
                  </text>
                  {/* Prize text */}
                  <text
                    x={labelPos.x}
                    y={labelPos.y}
                    fill={slice.textColor}
                    textAnchor="middle"
                    dominantBaseline="central"
                    fontSize={isBigSlice ? '24' : '13.5'}
                    fontWeight="900"
                    transform={`rotate(${slice.midAngle}, ${labelPos.x}, ${labelPos.y})`}
                  >
                    {slice.shortLabel}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
        <div className="wheel-center-hub">{centerEmoji}</div>
      </div>
    </div>
  );
}
