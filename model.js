export function assert(ok, message) {
  if (!ok) throw new RangeError(message)
}
const lines = (s) =>
  s
    .trim()
    .split(/\r?\n/)
    .map((x) => x.trim())
    .filter(Boolean)
function number(s, min = 0, max = 1e6) {
  const n = Number(s)
  assert(
    typeof s === 'string' &&
      s.trim() &&
      Number.isFinite(n) &&
      n >= min &&
      n <= max,
    'Expected a number between ' + min + ' and ' + max,
  )
  return n
}
function integer(s, min = 0, max = 1000000) {
  const value = number(s, min, max)
  assert(Number.isInteger(value), 'Expected a whole number')
  return value
}
function fields(s, n, sep = '|') {
  const a = s.split(sep).map((x) => x.trim())
  assert(
    a.length === n && a.every(Boolean),
    'Expected ' + n + ' fields separated by ' + sep,
  )
  return a
}
export function compute(input) {
  const [header, ...links] = lines(input)
  const [start, end] = fields(header || '', 2)
  const dist = new Map([[start, 0]]),
    parent = new Map(),
    edges = links.map((s) => {
      const [u, v, w] = fields(s, 3)
      return [u, v, integer(w)]
    })
  for (let pass = 0; pass < edges.length; pass++) {
    let changed = false
    for (const [u, v, w] of edges) {
      const next = (dist.get(u) ?? Infinity) + w
      if (next < (dist.get(v) ?? Infinity)) {
        dist.set(v, next)
        parent.set(v, u)
        changed = true
      }
    }
    if (!changed) break
  }
  assert(dist.has(end), 'No route to destination')
  const rows = []
  for (let v = end; v; v = parent.get(v)) rows.unshift([v, dist.get(v)])
  return {
    summary: 'Total cost · ' + dist.get(end),
    columns: ['Stop', 'Running cost'],
    rows,
  }
}
export const example =
  'Station | Park\nStation | Park | 12\nStation | Museum | 4\nMuseum | Park | 5'
