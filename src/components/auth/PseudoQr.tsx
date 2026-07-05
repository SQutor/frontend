function hashAt(seed: string, i: number) {
  let h = 0
  for (let k = 0; k < seed.length; k++) h = (h * 31 + seed.charCodeAt(k) + i * 7) >>> 0
  return h
}

function isFinderCell(x: number, y: number, size: number) {
  return [
    [0, 0],
    [size - 3, 0],
    [0, size - 3],
  ].some(([cx, cy]) => x >= cx && x < cx + 3 && y >= cy && y < cy + 3)
}

export default function PseudoQr({ seed }: { seed: string }) {
  const size = 11
  const cells: boolean[] = []
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      cells.push(isFinderCell(x, y, size) || hashAt(seed, y * size + x) % 3 !== 0)
    }
  }
  return (
    <div
      className="grid gap-[2px] rounded-lg bg-white p-3"
      style={{ gridTemplateColumns: `repeat(${size}, 1fr)`, width: 176, height: 176 }}
    >
      {cells.map((on, i) => (
        <div key={i} className={on ? 'bg-ink-950' : 'bg-white'} />
      ))}
    </div>
  )
}
