// Les deux hexagones du motif répété, dans le repère du SVG de .hex-layer.
const hexPaths = {
  a: "M28 1 55 17v32L28 65 1 49V17Z",
  b: "M84 50 111 66v32L84 114 57 98V66Z",
};

// delay + durée visible doit rester sous 15 s (voir hex-glow dans globals.css).
const glowingCells: {
  col: number;
  row: number;
  hex: keyof typeof hexPaths;
  delay: number;
}[] = [
  { col: 1, row: 1, hex: "a", delay: 0 },
  { col: 3, row: 3, hex: "b", delay: 1.2 },
  { col: 0, row: 4, hex: "b", delay: 2.4 },
  { col: 2, row: 0, hex: "b", delay: 3.6 },
  { col: 3, row: 5, hex: "a", delay: 4.8 },
  { col: 1, row: 2, hex: "b", delay: 6 },
  { col: 4, row: 2, hex: "a", delay: 7.2 },
  { col: 2, row: 4, hex: "a", delay: 8.4 },
  { col: 0, row: 2, hex: "b", delay: 9.6 },
  { col: 3, row: 1, hex: "b", delay: 10.8 },
];

export default function HexLayer({ glow = false }: { glow?: boolean }) {
  return (
    <div aria-hidden="true" className="hex-layer">
      {glow &&
        glowingCells.map(({ col, row, hex, delay }) => (
          <svg
            key={`${col}-${row}-${hex}`}
            width="100"
            height="88"
            viewBox="0 0 112 98"
            className="hex-glow"
            style={{
              left: col * 100,
              top: row * 88,
              animationDelay: `${delay}s`,
            }}
          >
            <path d={hexPaths[hex]} />
          </svg>
        ))}
    </div>
  );
}
