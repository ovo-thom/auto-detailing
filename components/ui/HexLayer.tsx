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
  // Animation propre à cet hexagone, si elle diffère du reste de l'effet.
  className?: string;
};

// Chaque effet s'éteint quand le motif reboucle (toutes les 30 s, voir
// hex-drift dans globals.css), sinon les hexagones allumés feraient un saut.

// Accueil : au hasard, quelques hexagones à la fois (cycle de 15 s).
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

// Contact : un hexagone s'allume doucement, puis l'anneau de ses six voisins
// s'éclaire en contour seulement (cycle de 10 s). Placé à gauche du motif
// pour rester visible sur téléphone.
const beatCells: Cell[] = [
  { col: 0, row: 1, hex: "b", delay: 0, peak: 0.8, className: "hex-beat" },
  ...(
    [
      [0, 0, "b"],
      [0, 1, "a"],
      [1, 1, "a"],
      [0, 2, "a"],
      [1, 2, "a"],
      [0, 2, "b"],
    ] as const
  ).map(([col, row, hex]) => ({
    col,
    row,
    hex,
    delay: 0,
    peak: 0.7,
    className: "hex-ring",
  })),
];

const effects = {
  none: [] as Cell[],
  glow: glowingCells,
  trickle: trickleCells.map((cell) => ({ ...cell, className: "hex-trickle" })),
  beat: beatCells,
  // Réalisations : un reflet glisse sur les contours (voir .hex-reflect).
  reflect: [] as Cell[],
};

export type HexEffect = keyof typeof effects;

export default function HexLayer({ effect = "none" }: { effect?: HexEffect }) {
  return (
    <div aria-hidden="true" className="hex-layer">
      {effect === "reflect" && <div className="hex-reflect" />}
      {effects[effect].map(({ col, row, hex, delay, peak, className }) => (
        <svg
          key={`${col}-${row}-${hex}`}
          width="100"
          height="88"
          viewBox="0 0 112 98"
          className={`hex-glow ${className ?? ""}`}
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
