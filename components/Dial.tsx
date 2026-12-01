/** The week as a watch dial: 168 hours, the first hour of Monday in gold. */
const R = Math.PI * 2;
const pt = (r: number, a: number) =>
  `${(500 + r * Math.sin(a)).toFixed(1)} ${(500 - r * Math.cos(a)).toFixed(1)}`;
const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

export function Dial({ className = "" }: { className?: string }) {
  const off = 0; // Monday begins at twelve o'clock
  const at = (h: number) => off + (h / 168) * R;
  const ticks = { day: "", six: "", hour: "" };
  for (let h = 1; h < 168; h++) {
    const k = h % 24 === 0 ? "day" : h % 6 === 0 ? "six" : "hour";
    const inner = k === "day" ? 384 : k === "six" ? 416 : 430;
    ticks[k] += `M${pt(458, at(h))}L${pt(inner, at(h))}`;
  }

  return (
    <svg
      viewBox="0 0 1000 1000"
      className={`dial ${className}`}
      role="img"
      aria-label="A dial of the 168 hours in a week, with the first hour of Monday in gold"
    >
      <defs>
        <radialGradient id="dial-face">
          <stop offset="0" stopColor="#221d14" />
          <stop offset=".7" stopColor="#12100c" />
          <stop offset="1" stopColor="#0a0908" />
        </radialGradient>
      </defs>
          <circle cx="500" cy="500" r="470" fill="url(#dial-face)" />
          <g fill="none" stroke="#4a4335" strokeWidth=".8">
            <circle cx="500" cy="500" r="470" />
            <circle cx="500" cy="500" r="404" />
            <circle cx="500" cy="500" r="262" />
          </g>
      <g>
        <path d={ticks.hour} stroke="#6b6352" strokeWidth=".9" />
        <path d={ticks.six} stroke="#9b917d" strokeWidth="1" />
        <path d={ticks.day} stroke="#ddd4c1" strokeWidth="1.3" />
      </g>
      {DAYS.map((d, i) => {
          const [x, y] = pt(330, at(i * 24 + 12)).split(" ");
          return (
            <text key={d} x={x} y={Number(y) + 8} textAnchor="middle" className={i ? "dial-day" : "dial-day dial-mon"}>
              {d}
            </text>
          );
        })}
      <g className="dial-hand">
        <path d={`M${pt(462, off)}L${pt(346, off)}`} stroke="#e4cb84" strokeWidth="5" />
      </g>
    </svg>
  );
}
