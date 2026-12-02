import { createEngine } from "countdown-engine"
import { VerletPhysics, DragManager } from "countdown-utils"

const { renderer, input, math, run, finish, } = createEngine()
const { ctx, canvas } = renderer


const physics = new VerletPhysics()
physics.gravityY = 4000

const dragManager = new DragManager()

let doorPosY = 0;
let doorSpeed = 0;

// CHAIN
const chain = physics.createChain({

  startPositionX: canvas.width / 2,
  startPositionY:-200 ,
  endPositionX: canvas.height,
  endPositionY: canvas.height / 10,
  elementCount: 16,
  linkOptions: {
    //mode: VerletMode.Pull,
    stiffness: 1
  },
  bodyOptions: {
    drag: 1,
    radius: 200
  }
})

chain.bodies[0].isFixed = true

for (const o of chain.bodies) {

  dragManager.createDragObject({
    target: o,
    onStartDrag: o => {
      o.isFixed = true
    },
    onStopDrag: o => {
      o.isFixed = false
    }
  })
}


run(update)


function update(deltaTime) {

  physics.bounds = {
    bottom: canvas.height
  }

  // Animation  
  let totalDistOfChain = 0;
  for(let i = 1; i < chain.bodies.length; i++) {
   
    const distOfSegment = math.dist(
      chain.bodies[i].positionX, 
      chain.bodies[i].positionY, 
      chain.bodies[i-1].positionX,
      chain.bodies[i-1].positionY);

      totalDistOfChain += distOfSegment
  }

  let targetDistanceOfChain = 0;
  for(let i = 0; i < chain.links.length; i++) {

    const link = chain.links[i];
    targetDistanceOfChain += link.distance;
  }
  const pullDistance = totalDistOfChain - targetDistanceOfChain;

  const pullAmount = math.invLerpClamped(30,100,pullDistance);
  const pullForce = 15;
  const fallForce = 10;
  doorSpeed += pullAmount * -pullForce;
  if(pullAmount < 0.01) {
    doorSpeed += fallForce;
  }

  doorSpeed *= 1; // friction
  doorPosY += doorSpeed*deltaTime;

  doorPosY = math.clamp(doorPosY, -canvas.height,0);
  // door bounce bottom
  if(doorPosY >= 0){ 
    const bounce = 0.4;
    doorSpeed = doorSpeed * -bounce;
  }
  // door bounce top
  if(doorPosY <= -canvas.height){
    const bounce = 0.2;
    doorSpeed = doorSpeed * -bounce;
  }

  console.log(doorSpeed)

  dragManager.update(input.getX(), input.getY(), input.isPressed())
  physics.update(deltaTime)





// background
  ctx.fillStyle = "black";
  ctx.fillRect(0, 0, canvas.width, canvas.height)


// 2
  ctx.lineWidth = 50;
  ctx.lineJoin = "round"

  ctx.moveTo(1205, 675)                                 // left tip of the 2
  ctx.bezierCurveTo(1205, 460, 1585, 460, 1585, 675)    // top curve of the 2
  ctx.bezierCurveTo(1585, 773, 1498, 790, 1400, 815)    // right side, down to the middle
  ctx.bezierCurveTo(1295, 843, 1205, 900, 1205, 1075)   // middle, down to bottom-left

  ctx.arcTo(1705, 1075, 1705, 1153, 18)   // bottom of the 2 → corner, turn down
  ctx.arcTo(1705, 1153, 1095, 1153, 18)   // bottom-right of frame, turn left
  ctx.arcTo(1095, 1153, 1095, 448, 18)    // bottom-left of frame, turn up
  ctx.arcTo(1095, 448, 1705, 448, 18)     // top-left of frame, turn right
  ctx.arcTo(1705, 448, 1705, 1018, 18)    // top-right of frame, turn down
  ctx.lineTo(1705, 1018)                  // end of the line, leaving the gap
  
  ctx.shadowBlur = 50;
  ctx.shadowColor = "cyan";
  ctx.strokeStyle = "cyan"
  ctx.stroke();
  

// door
  ctx.beginPath();
  ctx.rect(0, +doorPosY, canvas.width, canvas.height);
  ctx.shadowBlur = 0;
  ctx.fillStyle = "white"
  ctx.fill();


// rope
  ctx.lineWidth = 10
  ctx.strokeStyle = "grey"
  ctx.lineJoin = "round"
    
  ctx.beginPath()
  const firstBody = chain.bodies[0]
  ctx.moveTo(firstBody.positionX, firstBody.positionY)
  for (const body of chain.bodies) {
    ctx.lineTo(body.positionX, body.positionY)
  }
  const lastBody = chain.bodies[chain.bodies.length - 1]
  ctx.lineTo(lastBody.positionX, lastBody.positionY)
  ctx.shadowBlur = 0;
  ctx.stroke()
  
  // handle
  ctx.beginPath();
  ctx.arc(lastBody.positionX, lastBody.positionY+30, 30, 0, 2 * Math.PI);
  ctx.shadowBlur = 0;
  ctx.strokeStyle = "grey"
  ctx.stroke();

  // debug visualization
  //physics.displayDebug(ctx)
}
