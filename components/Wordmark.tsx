// The Under wordmark: white pixel letters with a stepped red 3D extrusion and
// scanlines, under the yellow line. Drawn on a grid where one cell is one
// letter pixel, so it stays crisp at any size set in CSS.

const GLYPHS: Record<string, string[]> = {
  U: ["10001", "10001", "10001", "10001", "10001", "10001", "01110"],
  N: ["10001", "11001", "10101", "10011", "10001", "10001", "10001"],
  D: ["11110", "10001", "10001", "10001", "10001", "10001", "11110"],
  E: ["11111", "10000", "10000", "11110", "10000", "10000", "11111"],
  R: ["11110", "10001", "10001", "11110", "10100", "10010", "10001"],
};

const WORD = "UNDER";
const COLS = WORD.length * 6 - 1; // 5 columns a letter, 1 between letters
const TOP = 3; // letters start 3 cells under the top of the line
const STEP = 0.25; // depth of each extrusion step, in cells

// One path for all lit cells, merging runs within a row.
const LETTERS = (() => {
  let d = "";
  [...WORD].forEach((ch, li) => {
    GLYPHS[ch].forEach((row, y) => {
      for (let x = 0; x < row.length;) {
        if (row[x] !== "1") {
          x++;
          continue;
        }
        let end = x;
        while (row[end] === "1") end++;
        d += `M${li * 6 + x} ${y}h${end - x}v1h${x - end}z`;
        x = end;
      }
    });
  });
  return d;
})();

const EXTRUSION = ["#2a0000", "#580000", "#a80020", "#e40058"]; // back to front

export function Wordmark({ className }: { className?: string }) {
  const w = COLS + 4 * STEP + 0.5;
  const h = TOP + 7 + 4 * STEP;
  return (
    <svg
      className={className}
      viewBox={`0 0 ${w} ${h}`}
      role="img"
      aria-label="Under"
      shapeRendering="crispEdges"
    >
      <rect x={0.5} y={0.75} width={COLS} height={1} fill="#a85800" />
      <rect x={0} y={0} width={COLS} height={1} fill="#f8d800" />
      {EXTRUSION.map((c, i) => {
        const d = (4 - i) * STEP;
        return <path key={c} d={LETTERS} fill={c} transform={`translate(${d} ${TOP + d})`} />;
      })}
      <path d={LETTERS} fill="#fcfcfc" transform={`translate(0 ${TOP})`} />
      {Array.from({ length: 7 }, (_, k) => (
        <rect key={k} x={0} y={TOP + k + 0.72} width={COLS} height={0.14} fill="#1a1a2e" opacity={0.22} />
      ))}
    </svg>
  );
}
