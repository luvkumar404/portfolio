const server = [
  "     ;oooo:     ",
  "    ;ott%So:    ",
  "   ;oS%tttSo:   ",
  "  ;o%ttS%ttSo:  ",
  " ;oS%t%tS%ttSo: ",
  ";oooooooooooooo:",
  "oXX;;%t%ttt;;XXo",
  "oXX;;ttt%tt;;XXo",
  "oooooooooooooooo",
  "oXX;;%tt%tt;;XXo",
  "oXX;;tt%ttt;;XXo",
  "oooooooooooooooo",
  "oXX;;t%t%tt;;XXo",
  "oXX;;tttt%t;;XXo",
  ":oooooooooooooo;",
];

const signal = [
  "       XX       ",
  "      X%%X      ",
  " X    X%%X    X ",
  "XXX    XX    XXX",
  " X     oo     X ",
  "       oo       ",
  " XX    oo    XX ",
  "X%%XooooooooX%%X",
  "X%%XooooooooX%%X",
  " XX    oo    XX ",
  "       oo       ",
  " X     oo     X ",
  "XXX    XX    XXX",
  " X    X%%X    X ",
  "      X%%X      ",
  "       XX       ",
];

export function PixelArt({ motif = "server" }: { motif?: "server" | "signal" }) {
  return (
    <div className={`pixel-art pixel-${motif}`} aria-hidden="true">
      {(motif === "server" ? server : signal).map((row, y) =>
        Array.from(row.padEnd(16), (glyph, x) => (
          <span key={`${y}-${x}`} data-glyph={glyph === " " ? undefined : glyph}>
            {glyph === " " ? "" : glyph}
          </span>
        )),
      )}
    </div>
  );
}
