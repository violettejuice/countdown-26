import { createEngine } from "countdown-engine"
import { createSpringSettings, Spring } from "countdown-utils"

const { renderer, input, math, run, finish, pixelRatio } = createEngine()
const { ctx, canvas } = renderer
run(update)

// --- Grid settings (in screen pixels, multiplied by pixelRatio for sharp retina screens)
const SPACING = 30 * pixelRatio // distance between two circle centers
const MARGIN = 50 * pixelRatio  // empty border around the grid
const RADIUS = 5 * pixelRatio  // size of one LED


const circles = []

// remember the canvas size the grid was built for
let gridWidth = 0
let gridHeight = 0

// position of the first circle (top left), needed to find which circle the mouse is on
let offsetX = 0
let offsetY = 0

function buildGrid() {
  circles.length = 0 // empty the array

  // how many columns / rows fit inside the margins
  const cols = Math.floor((canvas.width - MARGIN * 2) / SPACING) + 1
  const rows = Math.floor((canvas.height - MARGIN * 2) / SPACING) + 1

  // leftover space is split on both sides, so the grid is centered
  offsetX = (canvas.width - (cols - 1) * SPACING) / 2
  offsetY = (canvas.height - (rows - 1) * SPACING) / 2

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      circles.push({
        x: offsetX + col * SPACING,
        y: offsetY + row * SPACING,
        col: col,   // grid coordinates, to know its neighbours
        row: row,
        on: false,  // becomes true the first time the mouse touches it
      })
    }
  }

  gridWidth = canvas.width
  gridHeight = canvas.height
}

function background(color) {
  ctx.fillStyle = color
  ctx.fillRect(0, 0, canvas.width, canvas.height)
}

// --- Intro fade timing (in seconds)
const FADE_DELAY = 1     // how long everything stays white
const FADE_DURATION = 1  // how long the fade takes
const LED_GREY = 80      // final grey of the LEDs (0 = black, 255 = white)

// --- Hover
const LED_HOVER_GREY = 170 // grey of the LEDs under the mouse
const HOVER_SIZE = 1       // 1 = the mouse circle + 1 around it = 3×3 square

let time = 0 // seconds since the sketch started

function grey(value) {
  return `rgb(${value}, ${value}, ${value})`
}

function updateHover(canHover) {
  // which grid cell is the mouse on? (nearest circle)
  const mouseCol = Math.round((input.getX() - offsetX) / SPACING)
  const mouseRow = Math.round((input.getY() - offsetY) / SPACING)

  for (const pos of circles) {
    // is this circle inside the square around the mouse?
    const isHovered =
      canHover &&
      Math.abs(pos.col - mouseCol) <= HOVER_SIZE &&
      Math.abs(pos.row - mouseRow) <= HOVER_SIZE

    // once touched, a LED is "on" for good
    if (isHovered) {
      pos.on = true
    }
  }
}

function drawCircles(baseGrey) {
  ctx.shadowBlur = 20

  for (const pos of circles) {
    // switched on LEDs are light grey right away, the others follow the fade
    const color = pos.on ? grey(LED_HOVER_GREY) : grey(baseGrey)

    ctx.fillStyle = color
    ctx.shadowColor = color
    ctx.beginPath()
    ctx.arc(pos.x, pos.y, RADIUS, 0, 2 * Math.PI)
    ctx.fill()
  }
}

function update(dt) {
  // the very first dt can be huge (time since page load), so cap it
  dt = Math.min(dt, 0.1)
  time += dt

  // only rebuild when the window size changes (not every frame),
  if (canvas.width !== gridWidth || canvas.height !== gridHeight) {
    buildGrid()
  }

  // fade = 0 before the delay, goes 0 → 1 during the fade, stays 1 after
  const fade = math.mapClamped(time, FADE_DELAY, FADE_DELAY + FADE_DURATION, 0, 1)

  const bg = math.lerp(255, 0, fade)        // white → black
  const led = math.lerp(255, LED_GREY, fade) // white → grey

  // hover only works once the fade is finished and the mouse has moved
  updateHover(fade === 1 && input.hasStarted())

  background(grey(bg))
  drawCircles(led)
}
