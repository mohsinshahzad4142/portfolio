const nodes: Array<{ x: number; y: number; r: number }> = [
  { x: 90, y: 110, r: 4 },
  { x: 220, y: 170, r: 8 },
  { x: 340, y: 90, r: 3.5 },
  { x: 300, y: 300, r: 6 },
  { x: 450, y: 220, r: 4.5 },
  { x: 520, y: 100, r: 5 },
  { x: 640, y: 250, r: 9 },
  { x: 720, y: 130, r: 4.5 },
  { x: 830, y: 200, r: 6 },
  { x: 940, y: 110, r: 3.5 },
  { x: 1020, y: 260, r: 7 },
  { x: 130, y: 360, r: 3.5 },
  { x: 260, y: 440, r: 5.5 },
  { x: 400, y: 370, r: 8 },
  { x: 540, y: 350, r: 4.5 },
  { x: 670, y: 420, r: 6 },
  { x: 790, y: 330, r: 5.5 },
  { x: 910, y: 410, r: 8 },
  { x: 1050, y: 460, r: 4.5 },
  { x: 190, y: 550, r: 4.5 },
  { x: 360, y: 560, r: 6 },
  { x: 520, y: 520, r: 3.5 },
  { x: 700, y: 580, r: 5.5 },
  { x: 860, y: 540, r: 4.5 },
  { x: 990, y: 590, r: 6 },
  { x: 40, y: 460, r: 3 },
];

const edges: Array<[number, number]> = [
  [0, 1], [1, 2], [1, 3], [2, 4], [3, 4], [3, 11], [4, 5], [4, 6], [4, 14],
  [5, 7], [6, 7], [6, 14], [6, 15], [6, 16], [7, 8], [8, 9], [8, 10], [9, 10], [10, 17],
  [11, 12], [11, 25], [12, 13], [12, 19], [13, 14], [13, 20], [14, 15], [14, 16], [15, 16],
  [15, 21], [15, 22], [16, 17], [17, 18], [17, 23], [18, 24], [19, 20], [20, 21], [21, 22],
  [22, 23], [23, 24], [3, 13], [10, 18],
];

const fadeTopToBottom = "linear-gradient(to bottom, black 0%, black 58%, transparent 100%)";
const fadeRightToLeft = "linear-gradient(to left, black 30%, transparent 100%)";

export default function HeroBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: "linear-gradient(to right, rgb(148 163 184 / 0.055) 1px, transparent 1px)",
          backgroundSize: "clamp(64px, 8vw, 112px) 100%",
          maskImage: fadeTopToBottom,
          WebkitMaskImage: fadeTopToBottom,
        }}
      />
      <div
        className="absolute inset-y-0 right-0 w-[96%] opacity-50 sm:w-[82%] sm:opacity-100 lg:w-[74%]"
        style={{
          maskImage: fadeRightToLeft,
          WebkitMaskImage: fadeRightToLeft,
        }}
      >
        <svg
          viewBox="0 0 1100 640"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full text-home-accent"
          fill="none"
        >
          <g stroke="currentColor" strokeWidth="1" opacity="0.13">
            {edges.map(([from, to]) => {
              const a = nodes[from];
              const b = nodes[to];
              return <line key={`${from}-${to}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} />;
            })}
          </g>
          <g fill="currentColor">
            {nodes.map((node, index) => (
              <g key={index}>
                <circle cx={node.x} cy={node.y} r={node.r * 2.4} opacity="0.07" />
                <circle cx={node.x} cy={node.y} r={node.r * 0.55} opacity="0.5" />
              </g>
            ))}
          </g>
        </svg>
      </div>
    </div>
  );
}
