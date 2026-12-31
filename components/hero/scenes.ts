/**
 * What the pieces of the W do in each story.
 *
 * There are five pieces: the four strokes of the logo and its dot. Every story
 * only says where each piece stands, how big it is and what it shows; the
 * stage moves the pieces from one story to the next.
 *
 * Sizes are in the units of the logo artwork (640 across), measured from the
 * middle of the W. The stage scales them to the space the page gives it.
 */

export type RGB = [number, number, number]
export type Ramp = [RGB, RGB, RGB]

const rgb = (h: string): RGB => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255) as RGB
/** colours from the foot of a piece to its top */
const ramp = (a: string, b: string, c: string): Ramp => [rgb(a), rgb(b), rgb(c)]

/* ── the files ─────────────────────────────────────────────────────────── */

export type Kind = 'wide' | 'slim'
type Box = [x: number, y: number, w: number, h: number]
type Pic = 'gate' | 'shade' | 'ops' | 'kidi' | 'invitation' | 'programme' | 'erp' | 'parents' | 'crm'

/**
 * Two versions of the same two files: one small film that holds the four clips
 * side by side, and one sheet that holds every picture. `scripts/hero` makes
 * them, and explains how to swap a clip.
 */
export const FILES: Record<Kind, { film: [number, number]; clips: Box[]; sheet: [number, number]; pics: Record<Pic, Box> }> = {
  wide: {
    film: [1920, 1088],
    clips: [[0, 0, 608, 1080], [608, 0, 432, 636], [1040, 0, 432, 636], [1472, 0, 432, 636], [608, 640, 1296, 336]],
    sheet: [1948, 2222],
    pics: {
      gate: [8, 8, 758, 1096], shade: [8, 1900, 200, 290], ops: [782, 8, 1144, 788], kidi: [782, 812, 980, 709],
      invitation: [8, 1120, 372, 765], programme: [396, 1120, 330, 679], erp: [782, 1537, 324, 674],
      parents: [1122, 1537, 324, 674], crm: [1462, 1537, 470, 598],
    },
  },
  slim: {
    film: [1136, 960],
    clips: [[0, 0, 368, 656], [368, 0, 256, 376], [624, 0, 256, 376], [880, 0, 256, 376], [0, 656, 1136, 294]],
    sheet: [1091, 1244],
    pics: {
      gate: [4, 4, 424, 614], shade: [4, 1064, 112, 162], ops: [438, 4, 641, 441], kidi: [438, 455, 549, 397],
      invitation: [4, 627, 208, 428], programme: [222, 627, 185, 380], erp: [438, 861, 181, 377],
      parents: [628, 861, 181, 377], crm: [819, 861, 263, 335],
    },
  },
}
/**
 * This clip is made for the first stroke and leans along with it. It is stored
 * lying on its side, rows and columns swapped, to use the free space of the film.
 */
export const LYING = 4
/** the gate's shadow is drawn a little larger than the gate, because it is soft */
export const SHADE_FIT = 1.386

/* ── what a piece can show ─────────────────────────────────────────────── */

export type Face =
  | { k: 'plain'; g: Ramp }
  | { k: 'film'; clip: number; zoom: number; x: number; y: number; wash: number; g: Ramp }
  | { k: 'pic'; name: Pic; g: Ramp }

/* ── how a piece stands ────────────────────────────────────────────────── */

export type Slab = {
  x: number; y: number; z: number
  /** nod, turn and tilt, in radians */
  rx: number; ry: number; rz: number
  w: number; h: number
  /** corner radius, depth, and how round the edge is */
  r: number; d: number; b: number
  /** 1 keeps the picture upright while the piece leans, 0 lets it lean along */
  up: number
  /** width of the frame around a screen */
  frame: number
  /** strength of the glass edge, the reflection and the shine */
  edge: number; sheen: number; gloss: number
  /** the soft shadow: strength, softness, and where it falls */
  sa: number; sb: number; sx: number; sy: number
  /** 1 moves the piece one whole screen to the right (or up), so it waits out of sight on any screen */
  ox: number; oy: number
  rim: Ramp
}
export type Part = { slab: Slab; face: Face; spin?: number }
export type Gate = { x: number; y: number; z: number; ry: number; h: number }
export type Scene = {
  /** the space this story fills while it sways, and where the middle of that space is */
  box: [w: number, h: number, x: number, y: number]
  yaw: number; pitch: number
  parts: [Part, Part, Part, Part, Part]
  gate?: Gate
}

const GLASS = { up: 1, frame: 0, edge: 1, sheen: 1, gloss: 1, d: 49, b: 4.5, sa: 0.34, sb: 26, sx: 14, sy: -24, ox: 0, oy: 0 }

/* the logo, measured off the artwork: four round-ended strokes and a dot */
const JOINT = [[68.7, 193.6], [200.8, 466], [332.7, 259], [444, 467.8], [543, 286.4]].map(([x, y]) => [x - 321, 326 - y])
const RADIUS = [52.8, 48, 48, 45.7]
const INK: Ramp[] = [
  ramp('#0A6FA8', '#0797B4', '#04BFC4'),
  ramp('#0B63CF', '#3F7BE8', '#6A8FF2'),
  ramp('#4A14B8', '#3D39C9', '#1D5BE6'),
  ramp('#4B0FB4', '#6A2FCB', '#9355E0'),
]
/** the pale version of each stroke, for when it stands behind a story */
const PALE: Ramp[] = [
  ramp('#2AA3B8', '#74D0D8', '#CFF3F3'),
  ramp('#5B8DEB', '#9DBFF7', '#DCE9FF'),
  ramp('#6F63DD', '#A9A4F2', '#E2E3FF'),
  ramp('#9A6BE6', '#C6A8F5', '#EFE3FF'),
]
const LILAC = ramp('#C9C2E0', '#D6D0E8', '#E2DDF0')

const TILT = [0, 1, 2, 3].map((i) => {
  const [a, b] = [JOINT[i], JOINT[i + 1]]
  const [top, foot] = a[1] > b[1] ? [a, b] : [b, a]
  return Math.atan2(foot[0] - top[0], top[1] - foot[1])
})

const stroke = (i: number): Slab => {
  const [a, b] = [JOINT[i], JOINT[i + 1]]
  const r = RADIUS[i]
  return {
    ...GLASS,
    x: (a[0] + b[0]) / 2, y: (a[1] + b[1]) / 2, z: (i % 2 ? 46 : 0) + 20,
    rx: 0, ry: 0, rz: TILT[i],
    w: r * 2, h: Math.hypot(b[0] - a[0], b[1] - a[1]) + r * 2, r,
    rim: INK[i],
  }
}
/** the footage inside a piece: which clip, which part of it, how much brand colour lies over it, and whose colour */
const clip = (n: number, zoom: number, x: number, y: number, wash: number, i: number): Face => ({ k: 'film', clip: n, zoom, x, y, wash, g: INK[i] })
const pic = (name: Pic, i: number): Face => ({ k: 'pic', name, g: PALE[i] })
/** what the four strokes of the logo show: our giant screen at Reem Mall, the digital face, the vehicle on show and the panel */
const HOME_FACES: Face[] = [
  clip(LYING, 1, 0.5, 0.5, 0.12, 0),
  clip(1, 1.08, 0.47, 0.5, 0.34, 1),
  clip(2, 1.35, 0.63, 0.42, 0.12, 2),
  clip(3, 1.2, 0.583, 0.425, 0.3, 3),
]

const dot = (x: number, y: number, z: number, r: number, tone: Ramp = ramp('#5A1FC0', '#7030D4', '#8A4BEA')): Part => ({
  slab: {
    x, y, z, rx: 0, ry: 0, rz: 0, w: r * 2, h: r * 2, r, d: r * 2, b: r, up: 0, frame: 0, edge: 0, sheen: 0, gloss: 0.55,
    sa: 0.34, sb: r * 0.5, sx: r * 0.28, sy: -r * 0.5, ox: 0, oy: 0, rim: tone,
  },
  face: { k: 'plain', g: tone },
})

const gone = (p: Part, ox: number, oy: number): Part => ({ ...p, slab: { ...p.slab, ox, oy } })

/** stroke `i` grows and stands behind the story, in its own colour */
const behind = (i: number, x = 0, y = -24, long = 650): Part => ({
  slab: { ...GLASS, x, y, z: -300, rx: 0.05, ry: -0.26, rz: TILT[i], w: 176, h: long, r: 88, d: 82, b: 7.5, edge: 0.3, sheen: 0.7, sb: 38, sx: 20, sy: -34, rim: INK[i] },
  face: { k: 'plain', g: PALE[i] },
})

/** a phone or a tablet with a picture on it */
const screen = (name: Pic, i: number, w: number, h: number, r: number, at: { x: number; y: number; z: number; ry: number; rz?: number; rx?: number }, spin = 1, frame = 4): Part => ({
  slab: {
    rx: 0.03, rz: 0, ...at, w, h, r, d: 13, b: 3, up: 0, frame, edge: 0, sheen: 0.42, gloss: 0.8,
    sa: 0.4, sb: 22, sx: 10, sy: -18, ox: 0, oy: 0, rim: LILAC,
  },
  face: pic(name, i), spin,
})

/** a rounded window onto the footage */
const pane = (n: number, i: number, w: number, h: number, r: number, at: { x: number; y: number; z: number; ry: number; rz?: number }, view: [number, number, number, number], spin = 0): Part => ({
  slab: { ...GLASS, rx: 0.03, rz: 0, ...at, w, h, r, d: 34, b: 4.5, edge: 0.8, sheen: 0.8, rim: INK[i] },
  face: clip(n, ...view, i), spin,
})

/** a piece this story does not need waits above the picture, so it never crosses the words */
const away = (i: number, ox: number, oy: number, turn: number): Part => ({
  slab: { ...stroke(i), x: ox * 280, y: oy * 280, z: 260, ry: turn, rz: TILT[i] + turn * 0.4, ox, oy },
  face: HOME_FACES[i],
})

export const SCENES: Scene[] = [
  {
    // WeThink: the logo, with our own footage inside
    box: [634, 416, 9, -2], yaw: -0.33, pitch: 0.07,
    parts: [
      { slab: stroke(0), face: HOME_FACES[0] },
      { slab: stroke(1), face: HOME_FACES[1] },
      { slab: stroke(2), face: HOME_FACES[2] },
      { slab: stroke(3), face: HOME_FACES[3] },
      dot(583.7 - 321, 326 - 182.6, 20, 43.2),
    ],
  },
  {
    // Marhaba Thailand: the gate, the invitation and the live programme
    box: [620, 596, 19, -29], yaw: 0, pitch: 0,
    parts: [
      behind(0, -5, -27),
      screen('invitation', 1, 154, 317, 24, { x: -195, y: -53, z: 158, ry: 0.32, rz: 0.03 }),
      away(2, -0.3, 1, 2.2),
      screen('programme', 3, 136, 280, 21, { x: 203, y: -65, z: 142, ry: -0.38, rz: -0.03 }, -1),
      gone(dot(60, 60, 300, 36), 1, 0.6),
    ],
    gate: { x: 40, y: -10, z: 50, ry: -0.14, h: 457 },
  },
  {
    // AI Everything: three windows onto the day
    box: [643, 565, 17, -16], yaw: 0, pitch: 0,
    parts: [
      pane(0, 0, 258, 446, 52, { x: -14, y: -14, z: 84, ry: -0.12 }, [1, 0.5, 0.5, 0.05]),
      behind(1, 18, -20),
      pane(2, 2, 124, 332, 62, { x: 206, y: -62, z: 168, ry: -0.4, rz: -0.04 }, [1.22, 0.65, 0.585, 0.08]),
      pane(1, 3, 124, 332, 62, { x: -222, y: 34, z: 140, ry: 0.36, rz: 0.04 }, [1.14, 0.51, 0.48, 0.12], -1),
      dot(228, 178, 60, 27, ramp('#1D5BE6', '#4474E3', '#7FA5F5')),
    ],
  },
  {
    // Business systems: the dashboard, the pipeline and the approvals
    box: [666, 583, 21, -20], yaw: 0, pitch: 0,
    parts: [
      screen('ops', 2, 448, 309, 20, { x: 0, y: 44, z: 40, ry: -0.2, rx: 0.05 }, 1, 5),
      screen('crm', 1, 176, 224, 18, { x: -200, y: -112, z: 190, ry: 0.32, rz: 0.03 }, 1),
      behind(2, 10, -18),
      screen('erp', 3, 132, 275, 21, { x: 212, y: -76, z: 176, ry: -0.38, rz: -0.03 }, -1),
      dot(-256, 190, 70, 25, ramp('#3D1FB4', '#5A35D6', '#7F66EE')),
    ],
  },
  {
    // KidiVerse: what the child sees, and what the parent sees
    box: [611, 593, 51, -15], yaw: 0, pitch: 0,
    parts: [
      away(0, -0.2, 1, -2.2),
      screen('kidi', 1, 440, 318, 26, { x: -30, y: 22, z: 60, ry: 0.2, rx: 0.05 }, 1, 8),
      screen('parents', 2, 142, 295, 22, { x: 204, y: -64, z: 184, ry: -0.36, rz: -0.03 }, -1),
      behind(3, 6, -18),
      dot(-214, 206, 90, 30, ramp('#E0499B', '#F268B1', '#FF9BCB')),
    ],
  },
]

/** where each piece comes from in the opening, and how it is turned on the way */
export const ARRIVE: [number, number, number, number, number, number][] = [
  [0, 0, 0, 0, 0, 0],
  [-150, -520, 520, -0.5, -0.8, -0.2],
  [330, 470, 420, 0.5, 0.8, 0.15],
  [620, -330, 760, -0.4, -0.9, -0.25],
  [560, 420, 900, 0, 0, 0],
]

/** which way each piece drifts as the visitor scrolls on, so they pass at different depths */
export const DRIFT: [number, number, number, number][] = [
  [-170, 210, 330, 0.5],
  [-60, 170, 380, -0.35],
  [90, 280, 200, 0.4],
  [230, 190, 340, -0.5],
  [170, 340, 760, 0],
]
