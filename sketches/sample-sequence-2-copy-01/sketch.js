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
  if(doorPosY >= 0){
    const bounce = 0.4;
    doorSpeed = doorSpeed * -bounce;
  }
  if(doorPosY <= -canvas.height){
    const bounce = 0.2;
    doorSpeed = doorSpeed * -bounce;
  }
  /* CLAMP DOOR MAX HEIGHT? 
 if(done){
    doorPosY = math.clamp(doorPosY, +canvas.height,0);
   finish();
 }
*/

  console.log(doorSpeed)

  dragManager.update(input.getX(), input.getY(), input.isPressed())
  physics.update(deltaTime)





// background
  ctx.fillStyle = "rgb(33, 33, 35)";
  ctx.fillRect(0, 0, canvas.width, canvas.height)


// 2
  ctx.lineWidth = 50;

  ctx.beginPath();
  ctx.moveTo(800, 400);
  ctx.bezierCurveTo(800, 100, 2000, 100, 2000, 400);
  ctx.bezierCurveTo(2000, 700, 800, 700, 800, 1500);
  ctx.lineTo(2000, 1500);
  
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
  ctx.strokeStyle = "black"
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
  ctx.strokeStyle = "black"
  ctx.stroke();

  // debug visualization
  //physics.displayDebug(ctx)
}
