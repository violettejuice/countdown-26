import { createEngine } from "countdown-engine"
import { Spring } from "countdown-utils"

const { renderer, input, math, run, finish, } = createEngine()
const { ctx, canvas } = renderer
run(update)

let speed = 0;
let isFinished = false;
let timeSinceFinish = 0;


function background() {
  ctx.fillStyle = "white";
  ctx.fillRect(0, 0, canvas.width, canvas.height)
}
/*
function drawPath() {
  ctx.lineWidth = 50;

 
  ctx.moveTo(400, 2000)                                 
  ctx.bezierCurveTo(400, 2000, 400, 2000, 400, 1500)    
  ctx.bezierCurveTo(2500, 1500, 2500, 1500, 2500, 1500)    
  ctx.bezierCurveTo(2500, 2000, 2500, 2000, 2500, 2000)
  ctx.bezierCurveTo(400, 2000, 400, 2000, 400, 2000)
  

  ctx.moveTo(-100, 1300)
  ctx.lineTo(canvas.width+100, 1300)

  ctx.moveTo(-300, 1300)
  ctx.lineTo(3000, -200)

  ctx.moveTo(1500, -200)
  ctx.lineTo(1500, 2000)

  ctx.shadowBlur = 50;
  ctx.shadowColor = "grey";
  ctx.strokeStyle = "white"
  ctx.stroke();

}

function drawLights() {
  ctx.beginPath();
  ctx.roundRect(lightX, lightY, 500, 50, [80]);
  ctx.shadowBlur = 50;
  ctx.shadowColor = "rgb(245, 54, 255)";
  ctx.fillStyle = "rgb(245, 54, 255)";
  ctx.fill();
}
*/

const bubbles = []

function createBubble(x, y, length, rotation, speed) {
  const bubble = {
    x: x,
    y: y,
    length: length,
    rotation: rotation,
    speed: speed,
    lightX: -1000      // its own position along the line
  }
  bubbles.push(bubble)
  return bubble
}

createBubble(canvas.width/2, canvas.height/2 - 1000, 1000,  90, 2000)
createBubble(canvas.width,canvas.height/2 + 500, 700, 180, 1900)
createBubble(canvas.width/2-1000, canvas.height/2, 450, -30, 2000)

function drawLineWithBubble(bubble) {

//lines
  ctx.save()
  ctx.translate(bubble.x, bubble.y)
  ctx.rotate(math.toRadian(bubble.rotation))

  ctx.beginPath();
  ctx.moveTo(-canvas.width, 0)
  ctx.lineTo(canvas.width,0)

  ctx.lineWidth = 50;
  ctx.shadowBlur = 50;
  ctx.shadowColor = "grey";
  ctx.strokeStyle = "white"
  ctx.stroke();

//light bubble
  ctx.beginPath();
  ctx.roundRect(bubble.lightX, -25, bubble.length, 50, [80]);
  ctx.shadowBlur = 50;
  ctx.shadowColor = "rgb(155, 54, 255)";
  ctx.fillStyle = "rgb(155, 54, 255)";
  ctx.fill();

  ctx.restore()
}


function update(dt) {
	
	if (input.isPressed()) {
		speed += 20
	}

  background()

  for (const bubble of bubbles) {
	bubble.lightX += bubble.speed * dt
	if (bubble.lightX > canvas.width) {
	  bubble.lightX = -bubble.length
	}
	drawLineWithBubble(bubble)
  }


}


/*
if(!isFinished)
	{

		if(input.isPressed()){

			if(Math.abs(lightX) < 200)
			{
				isFinished = true;

			}
		}
		else{

			lightX += 20;
		}
		if (lightX > 2000) {
			lightX = -2000;
		}
	}
	else{
		timeSinceFinish += dt;
		lightX = math.moveTowards(lightX, 0, 3);

		if(timeSinceFinish > 2)
		{
			finish();
		}
	}
	*/