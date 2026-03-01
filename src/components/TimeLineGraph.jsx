import { useRef, useEffect, useState } from 'react';
import styles from './TimeLineGraph.module.css';

const VIEW_WIDTH = 400;
const VIEW_HEIGHT = 160;
const PAD_LEFT = 40;
const PAD_BOTTOM = 24;
const PAD_TOP = 16;
const PAD_RIGHT = 20;
const GRAPH_WIDTH = VIEW_WIDTH - PAD_LEFT - PAD_RIGHT;
const GRAPH_HEIGHT = VIEW_HEIGHT - PAD_TOP - PAD_BOTTOM;

function roundYMax(maxVal) {
  const raw = maxVal + 5;
  if (raw <= 5) return 10;
  return Math.ceil(raw / 5) * 5;
}

export default function TimeLineGraph({ timings = [] }) {
  const pathRef = useRef(null);
  const [pathLength, setPathLength] = useState(0);
  const [ready, setReady] = useState(false);

  const safeTimings = Array.isArray(timings) && timings.length >= 5
    ? timings.slice(0, 5)
    : [0, 0, 0, 0, 0];

  const yMax = Math.max(roundYMax(Math.max(...safeTimings, 0)), 10);
  const numGridlines = 4;

  const xScale = (i) => PAD_LEFT + (GRAPH_WIDTH / 4) * i;
  const yScale = (seconds) => {
    const frac = seconds / yMax;
    return PAD_TOP + GRAPH_HEIGHT * (1 - frac);
  };

  const points = safeTimings.map((t, i) => [xScale(i), yScale(t)]);

  const linePathD = points.length
    ? `M ${points[0][0]},${points[0][1]} ${points.slice(1).map(([x, y]) => `L ${x},${y}`).join(' ')}`
    : '';

  const fillPathD = points.length
    ? `M ${points[0][0]},${points[0][1]} ${points.slice(1).map(([x, y]) => `L ${x},${y}`).join(' ')} L ${points[points.length - 1][0]},${PAD_TOP + GRAPH_HEIGHT} L ${points[0][0]},${PAD_TOP + GRAPH_HEIGHT} Z`
    : '';

  useEffect(() => {
    const timer = setTimeout(() => {
      if (pathRef.current) {
        const len = pathRef.current.getTotalLength();
        setPathLength(len);
        setReady(true);
      }
    }, 100);
    return () => clearTimeout(timer);
  }, [linePathD]);

  const gridlineYValues = [];
  for (let i = 0; i <= numGridlines; i++) {
    const val = (yMax / numGridlines) * i;
    gridlineYValues.push({ val, y: yScale(val) });
  }

  return (
    <div className={styles.wrap}>
      <svg
        viewBox={`0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}`}
        className={styles.svg}
        aria-label="Time per question line graph"
      >
        {/* Gridlines */}
        <g className={styles.gridlines}>
          {gridlineYValues.map(({ y }, i) => (
            <line
              key={i}
              x1={PAD_LEFT}
              y1={y}
              x2={VIEW_WIDTH - PAD_RIGHT}
              y2={y}
              className={styles.gridline}
            />
          ))}
        </g>

        {/* Fill under line */}
        {fillPathD && (
          <path
            d={fillPathD}
            fill="rgba(255,255,255,0.1)"
            className={styles.fillArea}
          />
        )}

        {/* Data line — animated via stroke-dashoffset */}
        {linePathD && (
          <path
            ref={pathRef}
            d={linePathD}
            fill="none"
            stroke="#ffffff"
            strokeWidth="2.5"
            className={`${styles.dataLine} ${ready ? styles.dataLineAnimated : ''}`}
            style={
              ready
                ? {
                    strokeDasharray: pathLength,
                    strokeDashoffset: pathLength,
                  }
                : {
                    strokeDasharray: 10000,
                    strokeDashoffset: 10000,
                  }
            }
          />
        )}

        {/* Data points — fade in with delay */}
        {points.map(([x, y], i) => (
          <circle
            key={i}
            cx={x}
            cy={y}
            r={5}
            fill="#ffffff"
            stroke="#1a6fa8"
            strokeWidth="2"
            className={styles.dataPoint}
            style={{ animationDelay: `${0.3 + i * 0.2}s` }}
          />
        ))}

        {/* X-axis labels */}
        {['Q1', 'Q2', 'Q3', 'Q4', 'Q5'].map((label, i) => (
          <text
            key={label}
            x={xScale(i)}
            y={VIEW_HEIGHT - 6}
            textAnchor="middle"
            className={styles.axisLabel}
          >
            {label}
          </text>
        ))}

        {/* Y-axis labels */}
        {gridlineYValues.map(({ val }, i) => (
          <text
            key={i}
            x={PAD_LEFT - 8}
            y={yScale(val) + 4}
            textAnchor="end"
            className={styles.axisLabel}
          >
            {Number.isInteger(val) ? val : val.toFixed(1)}
          </text>
        ))}
      </svg>
    </div>
  );
}
