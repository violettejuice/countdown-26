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


function background(color) {
  ctx.fillStyle = color;
  ctx.fillRect(0, 0, canvas.width, canvas.height)
}


function drawLineWithBubble(x, y, length, rotation, color, lightX) {

  ctx.save()
  ctx.translate(x, y)
  ctx.rotate(math.toRadian(rotation))

  ctx.beginPath();
  ctx.moveTo(-canvas.width, 0)
  ctx.lineTo(canvas.width-500,0)

  ctx.lineWidth = 2;
 
  ctx.strokeStyle = color;
  ctx.stroke();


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
  }
});



function update(dt) {
	// loop if out of canvas
	if (lightX > 2000) {
		lightX = -2000;
	}	

	if (!isPaused) {
 		 lightX += 20;
		 lineColor = "grey";
		 background("white");
		 
	}
	else {
		lineColor = "black";
		background("black");
		
	}

	if (isPaused && lightX >= 400 && lightX <= 600) {
		lightX = math.moveTowards(lightX, 500, 2);

		isFinished = true;

	}

	
	

	/*
	if (isFinished=true && timeSinceFinish > 2) {
		finish();
	}
	*/

	drawLineWithBubble(canvas.width/2,canvas.height/2-1000,1050,90,lineColor, lightX*0.95);
	drawLineWithBubble(canvas.width-350,canvas.height/2+500,750,180,lineColor, lightX*1.6);
	drawLineWithBubble(canvas.width/2-900,canvas.height/2,520,-30,lineColor, lightX*1.05);
	console.log("lightX: ", lightX);
	
}

