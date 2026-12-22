// Little gold sparks that twinkle and drift up inside a hero. Decorative only.
// Each entry: left %, top %, size px, delay s.
const dots = [
  [6, 24, 6, 0], [14, 68, 4, 1.2], [24, 12, 5, 2.1], [33, 82, 7, 0.6], [41, 34, 4, 1.8], [52, 90, 5, 0.3],
  [58, 16, 6, 2.6], [66, 58, 4, 1.1], [74, 26, 3, 2.9], [81, 78, 5, 0.9], [90, 20, 6, 1.7], [95, 54, 4, 2.3],
];

export default function Sparkles({ parallax = false }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 overflow-hidden ${parallax ? "px-scroll" : ""}`} style={parallax ? { "--px-to": "190px" } : undefined}>
      {dots.map(([l, t, s, d]) => (
        <span key={`${l}-${t}`} className="sparkle" style={{ left: `${l}%`, top: `${t}%`, width: s, height: s, "--d": `${d}s` }} />
      ))}
    </div>
  );
}
