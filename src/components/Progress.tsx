import {accessIndexSafely} from "@skedwards88/word_logic";

export function Progress({
  progress,
  colors,
}: {
  progress: number[];
  colors: string[];
}): React.JSX.Element {
  const totalNumSquares = progress.reduce(
    (currentTotal, currentEntry) => currentTotal + currentEntry,
    0,
  );

  let style;
  if (progress.length > 1) {
    const gradientStrings = [];
    let previousPoint = 0;
    for (const [index, progressEntry] of progress.entries()) {
      const delta = (progressEntry / totalNumSquares) * 100;
      const point = previousPoint + delta;
      previousPoint = point;
      gradientStrings.push(
        `${accessIndexSafely(colors, index)}, ${String(point)}%`,
      );
    }
    gradientStrings.push(colors[progress.length - 1]);
    style = `linear-gradient(0.25turn, ${gradientStrings.join(",")})`;
  } else {
    style = `linear-gradient(0.25turn, ${accessIndexSafely(colors, 0)}, ${accessIndexSafely(colors, 0)})`;
  }

  return (
    <div
      id="progress"
      style={{
        background: style,
      }}
    />
  );
}
