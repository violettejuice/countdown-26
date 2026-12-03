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

function buildGrid() {
  circles.length = 0 // empty the array

  // how many columns / rows fit inside the margins
  const cols = Math.floor((canvas.width - MARGIN * 2) / SPACING) + 1
  const rows = Math.floor((canvas.height - MARGIN * 2) / SPACING) + 1

  // leftover space is split on both sides, so the grid is centered
  const offsetX = (canvas.width - (cols - 1) * SPACING) / 2
  const offsetY = (canvas.height - (rows - 1) * SPACING) / 2

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      circles.push({
        x: offsetX + col * SPACING,
        y: offsetY + row * SPACING,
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

function drawCircles() {
  // glow + color are set once, they apply to every circle drawn after
  ctx.shadowBlur = 10 * pixelRatio
  ctx.shadowColor = "white"
  ctx.fillStyle = "white"

  for (const c of circles) {
    ctx.beginPath()
    ctx.arc(c.x, c.y, RADIUS, 0, 2 * Math.PI)
    ctx.fill()
  }
}

function update(dt) {
 
  buildGrid()

  background("black")
  drawCircles()
}
