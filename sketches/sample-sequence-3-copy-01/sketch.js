import { createEngine } from "countdown-engine"
import { Spring } from "countdown-utils"

const { renderer, input, math, run, finish, } = createEngine()
const { ctx, canvas } = renderer


run(drawLights)

const segments = []

function createSegment(positionX, positionY, width, height, color) {

  const segment = {
    x: positionX,
    y: positionY,
    width: width,
    height: height,
    color: color,
    isOn: false
  }

  segments.push(segment)
  return segment

}




createSegment(1200, 400, 400, 100, "yellow")
createSegment(1200, 825, 400, 100, "yellow")
createSegment(1200, 1250, 400, 100, "yellow")
createSegment(1600, 500, 100, 325, "yellow")
createSegment(1600, 925, 100, 325, "yellow")

createSegment(1100, 500, 100, 325, "grey")
createSegment(1100, 925, 100, 325, "grey")
createSegment(1700, 1250, 100, 100, "grey")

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

      if (segment === segments[7]) {
        for (const other of segments) {
        other.isOn = segment.isOn
        }
      }
    
      if (segment === segments[0]) {
        segments[5].isOn = !segments[5].isOn 
      }
      
      if (segment === segments[1]) {
        segments[3].isOn = !segments[3].isOn
        segments[5].isOn = !segments[5].isOn
      }
      if (segment === segments[2]) {
       
        segments[6].isOn = !segments[6].isOn
      }
       if (segment === segments[3]) {
        segments[0].isOn = !segments[0].isOn
        segments[1].isOn = !segments[1].isOn
      }
       if (segment === segments[4]) {
        segments[1].isOn = !segments[1].isOn
        segments[2].isOn = !segments[2].isOn
      }
      if (segment === segments[5]) {
        segments[1].isOn = !segments[1].isOn
      }
      if (segment === segments[6]) {
        segments[1].isOn = !segments[1].isOn
        segments[2].isOn = !segments[2].isOn
      }

    
      /*
      if (segments[7].isOn) {
        segments[0].isOn = true
        segments[1].isOn = true
        segments[2].isOn = true
        segments[3].isOn = true
        segments[4].isOn = true
        segments[5].isOn = true
        segments[6].isOn = true
    
      }

       if (!segments[7].isOn) {
        segments[0].isOn = false
        segments[1].isOn = false
        segments[2].isOn = false
        segments[3].isOn = false
        segments[4].isOn = false
        segments[5].isOn = false
        segments[6].isOn = false
    
      }
*/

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


