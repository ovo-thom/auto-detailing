// Les deux hexagones du motif répété, dans le repère du SVG de .hex-layer.
const hexPaths = {
  a: "M28 1 55 17v32L28 65 1 49V17Z",
  b: "M84 50 111 66v32L84 114 57 98V66Z",
};

type Hex = keyof typeof hexPaths;

type Cell = {
  col: number;
  row: number;
  hex: Hex;
  delay: number;
  // Intensité maximale (1 = pleinement allumé).
  peak?: number;
};

// Chaque effet s'éteint quand le motif reboucle (toutes les 30 s, voir
// hex-drift dans globals.css), sinon les hexagones allumés feraient un saut.

// Au hasard, quelques hexagones à la fois (cycle de 15 s).
const glowingCells: Cell[] = [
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

// Centre d'un hexagone, en pixels dans .hex-layer.
const center = (col: number, row: number, hex: Hex) => ({
  x: col * 100 + (hex === "a" ? 25 : 75),
  y: row * 88 + (hex === "a" ? 30 : 74),
});

// Tout le motif visible, pour les effets qui le parcourent entièrement.
const allCells = Array.from({ length: 6 * 9 }, (_, i) => ({
  col: i % 6,
  row: Math.floor(i / 6),
})).flatMap(({ col, row }) =>
  (["a", "b"] as const).map((hex) => ({ col, row, hex })),
);

// Réalisations : vague diagonale de gauche à droite (cycle de 10 s).
const sweepCells: Cell[] = allCells.map((cell) => {
  const { x, y } = center(cell.col, cell.row, cell.hex);

  return { ...cell, delay: (x + y * 0.5) / 400 };
});

// Contact : une onde part d'un hexagone et s'affaiblit en s'éloignant
// (cycle de 10 s).
const pulseOrigin = center(1, 2, "a");
const pulseCells: Cell[] = allCells.map((cell) => {
  const { x, y } = center(cell.col, cell.row, cell.hex);
  const distance = Math.hypot(x - pulseOrigin.x, y - pulseOrigin.y);

  return {
    ...cell,
    delay: distance / 320,
    peak: Math.max(0.2, 1 - distance / 700),
  };
});

// Prestations : une goutte de lumière qui ruisselle d'hexagone en hexagone,
// en zigzag vers le bas (deux gouttes par cycle de 10 s).
const dropPath: Omit<Cell, "delay">[] = [
  { col: 1, row: 0, hex: "a" },
  { col: 0, row: 0, hex: "b" },
  { col: 1, row: 1, hex: "a" },
  { col: 1, row: 1, hex: "b" },
  { col: 1, row: 2, hex: "a" },
  { col: 0, row: 2, hex: "b" },
  { col: 1, row: 3, hex: "a" },
  { col: 1, row: 3, hex: "b" },
  { col: 1, row: 4, hex: "a" },
  { col: 0, row: 4, hex: "b" },
  { col: 1, row: 5, hex: "a" },
  { col: 1, row: 5, hex: "b" },
];
const dropCells = (start: number, shiftCol: number, shiftRow: number) =>
  dropPath.map((cell, i) => ({
    ...cell,
    col: cell.col + shiftCol,
    row: cell.row + shiftRow,
    delay: start + i * 0.25,
    peak: 0.85,
  }));
const trickleCells: Cell[] = [...dropCells(0, 0, 0), ...dropCells(5, 2, 1)];

const effects = {
  none: { cells: [] as Cell[], className: "" },
  glow: { cells: glowingCells, className: "" },
  sweep: { cells: sweepCells, className: "hex-sweep" },
  pulse: { cells: pulseCells, className: "hex-pulse" },
  trickle: { cells: trickleCells, className: "hex-trickle" },
};

export type HexEffect = keyof typeof effects;

export default function HexLayer({ effect = "none" }: { effect?: HexEffect }) {
  const { cells, className } = effects[effect];

  return (
    <div aria-hidden="true" className="hex-layer">
      {cells.map(({ col, row, hex, delay, peak }) => (
        <svg
          key={`${col}-${row}-${hex}`}
          width="100"
          height="88"
          viewBox="0 0 112 98"
          className={`hex-glow ${className}`}
          style={
            {
              left: col * 100,
              top: row * 88,
              animationDelay: `${delay}s`,
              "--peak": peak ?? 1,
            } as React.CSSProperties
          }
        >
          <path d={hexPaths[hex]} />
        </svg>
      ))}
    </div>
  );
}
