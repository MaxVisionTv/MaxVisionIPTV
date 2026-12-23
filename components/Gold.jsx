// A heading written in the admin: plain words, gold words, then plain words again.
export default function Gold({ value, className = "gold-text" }) {
  const { before, gold, after } = value;
  return (
    <>
      {before}
      {before && gold ? " " : ""}
      {gold && <span className={className}>{gold}</span>}
      {after && !/^[,.!?:;]/.test(after) ? " " : ""}
      {after}
    </>
  );
}
