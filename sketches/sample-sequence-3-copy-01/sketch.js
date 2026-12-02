import { createEngine } from "countdown-engine"
import { Spring } from "countdown-utils"

const { renderer, input, math, run, finish, } = createEngine()
const { ctx, canvas } = renderer


run(drawLights)

const segments = []

function createSegment(positionX, positionY, width, height, color, links) {

  const segment = {
    x: positionX,
    y: positionY,
    width: width,
    height: height,
    color: color,
    links: links,
    isOn: false
  }

  segments.push(segment)
  return segment

}


createSegment(1200, 400,  400, 100, "yellow", [3, 5])     // 0
createSegment(1200, 825,  400, 100, "yellow", [3, 5])     // 1
createSegment(1200, 1250, 400, 100, "yellow", [4, 6])     // 2
createSegment(1600, 500,  100, 325, "yellow", [0, 1])     // 3
createSegment(1600, 925,  100, 325, "yellow", [1, 2])     // 4

createSegment(1100, 500,  100, 325, "grey", [1])          // 5
createSegment(1100, 925,  100, 325, "grey", [2])          // 6
createSegment(1700, 1250, 100, 100, "grey", [])           // 7


// mouse click event listener
canvas.addEventListener("click", () => {
  const mouseX = input.getX()
  const mouseY = input.getY()

  for (const segment of segments) {
    const isHovered =
      mouseX > segment.x && mouseX < segment.x + segment.width &&
      mouseY > segment.y && mouseY < segment.y + segment.height

    if (isHovered) {
      segment.isOn = !segment.isOn

      for (const i of segment.links) {
        segments[i].isOn = !segments[i].isOn
      }
  

     if (segment === segments[7]) {
        for (const other of segments) {
          other.isOn = segment.isOn
        }
      }
    }
  
  }
})


//Draw function
function drawLights() {

  //background
  ctx.fillStyle = "rgb(0, 0, 0)"
  ctx.fillRect(0, 0, canvas.width, canvas.height)
  
  for (const segment of segments) {

    ctx.beginPath();
    ctx.roundRect(segment.x, segment.y, segment.width, segment.height, [80]);
  
    
    if (segment.isOn) {
      ctx.fillStyle = segment.color;
      ctx.shadowBlur = 50;
      ctx.shadowColor = segment.color;
      ctx.fillStyle = segment.color;
      ctx.fill();
    }
    else{
    ctx.strokeStyle = "grey"
    ctx.shadowBlur = 0;
      ctx.stroke();
    }

   }
}


