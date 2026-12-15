import { Vector3 } from 'three'

const { PI, sin, cos, max, abs, floor, round, sqrt } = Math
const TAU = 2 * PI
const point = (x: number, y: number, z: number) => new Vector3(x, y, z)
const up = point(0, 1, 0)
const right = point(1, 0, 0)
const forward = point(0, 0, 1)
const mix = (a: number, b: number, t: number) => a + t * (b - a)
const head = (p: Vector3) => p.applyAxisAngle(right, .68).applyAxisAngle(forward, -.16).add(point(0, .20, 0))
export const TOTAL = 22186

export function randomSource(seed: number) {
  return () => ((seed = Math.imul(1664525, seed) + 1013904223 >>> 0) / 4294967296)
}

type Surface = {
  sample: (u: number, v: number, closed: boolean) => Vector3
  color: (u: number, v: number) => Vector3
  green: boolean
  order: number
}

function petal(index: number, layer: number): Surface {
  const angle = index * 2.399963 + 2.64
  const span = 3.95 - 1.91 * sqrt(layer)
  const radius = .095 + 2.04 * layer ** 1.18
  const height = 1.97 - .96 * layer ** 2.3 + .07 * sin(11 * index)
  const scallop = (u: number) => .058 * sin(7*u + angle) + .032 * cos(13*u + index) + .013 * sin(24*u + index)
  return {
    green: false, order: layer,
    sample(x, v, closed) {
      const u = x * 2 - 1
      const edge = abs(u)
      const wave = scallop(u) * (.10 + layer*.65)
      const roll = v ** 7
      const curl = .20 * layer * sin(PI * v) + roll * (.012 + .23 * layer)
      const a = angle + u * (span * .5 + .25 * (1 - v)) + .32 * v
      const rim = radius * (1 - .17 * u ** 2 - .20 * u ** 8) + u * (.07 + .13 * layer)
      const r = closed
        ? (.12 + layer * .86) * (.16 + .84 * sin(v * 2.75)) + .07 * v * u
        : (.04 + .96 * sin(1.4 * v)) * rim + curl * (1 - edge ** 3) + wave * v ** 4
      const y = closed
        ? v * (2.18 - .55 * edge ** 2 - layer * .15)
        : v * (height + .09 + .06 * sin(a * 3) - (.10 + .42 * layer) * edge ** 2.5 + .11 * u)
          + (.10 + layer * .17) * sin(PI * v) + roll * (wave - .085 - layer * .09)
      return head(point(r * sin(a), y, r * cos(a)))
    },
    color(x, v) {
      const edge = abs(2*x-1)
      const light = .76 + .16 * sin(index * 4 + 3*x) + .06 * sin(18*x+index)
      const glow = .09 + v ** 1.65 * light + .16 * edge ** 3
      const rim = v ** 12 + edge ** 22 * v * .50
      return point(1.09 * glow + .62 * rim, .166 * glow + .56 * rim + .085 * layer * v, .39 * glow + .50 * rim + .08 * layer * v)
    }
  }
}

function stemCenter(t: number) {
  return point(-.28*sin(t*4.5) - .36*t, -2.41 + 2.58*t, -.19*sin(t*PI))
}

function stem(): Surface {
  return {
    green: true, order: -.4,
    sample(v,u) {
      const r = .056 * (.56+.44*Math.min(1,10*v)) + v ** 14 * .09
      return stemCenter(v).add(point(sin(u*TAU) * r, 0, cos(u*TAU) * r))
    },
    color(v,u) { return point(.29,.95,.7).multiplyScalar((.72 + .43 * sin(TAU*u+1)) * (.54 + .46 * v ** .45)) }
  }
}

function leaf(side: number, start: number, length: number, depth: number): Surface {
  const base = stemCenter(start)
  return {
    green: true, order: -.2,
    sample(v,x,closed) {
      const u = x * 2 - 1
      const s = .355 * sin(v*PI) ** 1.18 * (.97 + .035*cos(v * 26 * PI))
      const w = length * u * s
      const bend = .68 - v * .9
      const y = length * (.49*v + .126*sin(v*PI) - .056*sin(v*2*PI))
      const p = point(side * length * v, y + w * cos(bend) * .73 + .24 * abs(w), depth * v + w * sin(bend + .65))
      if (closed) p.applyAxisAngle(forward, side * .37)
      return p.add(base)
    },
    color(v,x) {
      const d = abs(2*x-1)
      const vein = max(0, cos((v - d * .23) * TAU * 8)) ** 10
      return point(.34,.96,.75).multiplyScalar(.25 + .68*(1-d) ** 25 + .52*d**6 + .23*vein + .16*sin(PI*v))
    }
  }
}

function sepal(index: number): Surface {
  const a = TAU * index / 6
  return {
    green: true, order: 0,
    sample(x,v,closed) {
      const r = .05 + (closed ? .6 : .78) * v
      return head(point((x-.5)*.31*sin(PI*v)**.7, .05*sin(PI*v) - .06*v + (closed ? .6*v : 0), r).applyAxisAngle(up, a))
    },
    color(x,v) { return point(.12,.46,.32).multiplyScalar(.65 + .35*v + .15*sin(PI*x)) }
  }
}

// Use the actual arc lengths of horizontal rows to allocate more text to
// wider sections. The last row absorbs rounding so every surface is complete.
function measure(surface: Surface) {
  const p = (x: number, y: number) => surface.sample(x, y, false)
  let width = 0, height = 0
  const steps = 24
  const rows = []
  for (let j=0; j<steps; j++) {
    let row = 0
    for (let i=0; i<steps; i++) {
      const a = p(i/steps,j/steps)
      row += a.distanceTo(p((i+1)/steps,j/steps))
      height += a.distanceTo(p(i/steps,(j+1)/steps)) / steps
    }
    width += row / steps
    rows.push(row)
  }
  return {surface, area: width * height, height, width, rows}
}

export function buildFlower() {
  const random = randomSource(238)
  const surfaces = [
    stem(), leaf(1,.19,1.89,.44), leaf(-1,.38,1.48,-.14),
    ...Array.from({length:6}, (_, i) => sepal(i)),
    ...Array.from({length:28}, (_, i) => petal(i, i/27))
  ].map(measure)
  const totalArea = surfaces.reduce((n, s) => n+s.area,0)
  const data: Record<string, number[]> = {
    openA: [], openB: [], openC: [], openD: [],
    budA: [], budB: [], budC: [], budD: [],
    tint: [], motion: [], scatter: []
  }
  let covered = 0, offset = 0
  for (const {surface,area,width,height,rows} of surfaces) {
    covered += area
    const count = round(TOTAL*covered/totalArea) - offset
    const lines = max(1, Math.min(count,round(sqrt(count * height / width * 4.5))))
    const weights = Array.from({length:lines}, (_,i) => rows[floor((i+.5)*rows.length/lines)])
    const weight = weights.reduce((a,b)=>a+b,0)
    let consumed = 0, placed = 0
    for (let j=0; j<lines; j++) {
      consumed += weights[j]
      const n = 1 + round(consumed/weight * (count-lines))-placed
      placed += n-1
      for (let i=0; i<n; i++) {
        const x = i/n, y = j/lines
        const dx = (i+1)/n, dy = (j+1)/lines
        for (const closed of [false,true]) {
          const prefix = closed ? 'bud' : 'open'
          data[prefix+'A'].push(...surface.sample(x,y,closed))
          data[prefix+'B'].push(...surface.sample(dx,y,closed))
          data[prefix+'C'].push(...surface.sample(x,dy,closed))
          data[prefix+'D'].push(...surface.sample(dx,dy,closed))
        }
        data.tint.push(...surface.color((x+dx)/2,(y+dy)/2))
        const a = random()*TAU, r = 1 + random()*6
        data.scatter.push(r*sin(a), (random()-.5)*8, r*cos(a))
        data.motion.push(.06 + random()*.36 + .14*surface.order, random(), surface.green ? -1 : surface.order)
      }
    }
    offset += count
  }
  return data
}
