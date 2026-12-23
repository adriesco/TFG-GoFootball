// Césped con las líneas del campo, visto desde la grada.
export default function Campo({ className = "" }) {
  const franjas = Array.from({ length: 8 }, (_, i) => i * 200);
  return (
    <svg
      className={className}
      viewBox="0 0 1600 600"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="cesped" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0c3b22" />
          <stop offset="1" stopColor="#14532d" />
        </linearGradient>
      </defs>
      <rect width="1600" height="600" fill="url(#cesped)" />
      {franjas.map((x, i) =>
        i % 2 ? null : (
          <path
            key={x}
            d={`M${x + 60} 0H${x + 220}L${x + 160 + (x - 700) * 0.5} 600H${
              x - 40 + (x - 700) * 0.5
            }Z`}
            fill="#ffffff"
            opacity=".035"
          />
        )
      )}
      <g fill="none" stroke="#dcfce7" strokeWidth="5" opacity=".22">
        <path d="M-40 90H1640M800 90V600" />
        <ellipse cx="800" cy="350" rx="300" ry="130" />
        <path d="M-40 200H220L130 500H-40M1640 200H1380L1470 500H1640" />
      </g>
      <ellipse cx="800" cy="350" rx="10" ry="5" fill="#dcfce7" opacity=".3" />
    </svg>
  );
}
