import { createEngine } from "countdown-engine"
import { Spring } from "countdown-utils"

const { renderer, input, math, run, finish, } = createEngine()
const { ctx, canvas } = renderer
run(update)

let lightX = -1000;
let lineColor

let isFinished = false;
let timeSinceFinish = 0;

let isPaused = false;
let isEnding = false;
let hasFinished = false;


function background(color) {
  ctx.fillStyle = color;
  ctx.fillRect(0, 0, canvas.width, canvas.height)
}


function drawLineWithBubble(x, y, length, rotation, color, lightX) {
	
//line
  ctx.save()
  ctx.translate(x, y)
  ctx.rotate(math.toRadian(rotation))

  ctx.beginPath();
  ctx.moveTo(-canvas.width, 0)
  ctx.lineTo(canvas.width,0)

  ctx.lineWidth = 2;
 
  ctx.strokeStyle = color;
  ctx.stroke();

//bubbles
  ctx.beginPath();
  ctx.roundRect(lightX, -25, length, 50, [80]);
  ctx.shadowBlur = 50;
  ctx.shadowColor = "rgb(155, 54, 255)";
  ctx.fillStyle = "rgb(155, 54, 255)";
  ctx.fill();

  ctx.restore()
}


canvas.addEventListener("click", () => {
  if (!isFinished) {
	isPaused = !isPaused;
  } else {
	// last click: everything turns white and the light resumes
	isEnding = true;
  }
});



function update(dt) {
	// loop if out of canvas (not during the ending)
	if (!isEnding && lightX > 2000) {
		lightX = -2000;
	}	

	if (isEnding) {
		lightX += 20;
		lineColor = "white";
		background("white");

		// no looping: once the light has left the canvas, finish
		if (lightX > 2000 && !hasFinished) {
			hasFinished = true;
			finish();
		}
	}
	else if (!isPaused) {
 		 lightX += 20;
		 lineColor = "grey";
		 background("white");
		 
	}
	else {
		lineColor = "black";
		background("black");
		
	}

	if (!isEnding && isPaused && lightX >= 400 && lightX <= 600) {
		lightX = math.moveTowards(lightX, 500, 2);

		isFinished = true;

	}


	drawLineWithBubble(canvas.width/2,canvas.height/2-1000,1050,90,lineColor, lightX*0.95);
	drawLineWithBubble(canvas.width-500,canvas.height/2+500,750,180,lineColor, lightX*1.3);
	drawLineWithBubble(canvas.width/2-900,canvas.height/2,520,-30,lineColor, lightX*1.05);
	console.log("lightX: ", lightX);
	
}

