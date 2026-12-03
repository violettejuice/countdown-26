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

// intro: lines draw themselves before the bubbles start moving
let introProgress = 0;      // goes from 0 to 1
const introSpeed = 0.008;   // bigger = faster intro
let isIntro = true;


function background(color) {
  ctx.fillStyle = color;
  ctx.fillRect(0, 0, canvas.width, canvas.height)
}


// lineProgress: 0 = no line, 1 = full line
function drawLineWithBubble(x, y, length, rotation, color, lightX, lineProgress = 1, showBubble = true) {

//line
  ctx.save()
  ctx.translate(x, y)
  ctx.rotate(math.toRadian(rotation))

  const lineStart = -canvas.width;
  const lineEnd = canvas.width;
  ctx.beginPath();
  
  ctx.moveTo(lineStart, 0)
  ctx.lineTo(lineStart + (lineEnd - lineStart) * lineProgress, 0)

  ctx.lineWidth = 50;

  ctx.strokeStyle = color;
  ctx.stroke();

  if (!showBubble) {
    ctx.restore()
    return
  }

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
  if (isIntro) return; // ignore clicks while the lines are appearing

  if (!isFinished) {
	isPaused = !isPaused;
  } else {
	// last click: everything turns white and the light resumes
	isEnding = true;
  }
});



// eases a 0..1 value so the line starts fast and slows down at the end
function easeOut(t) {
	return 1 - Math.pow(1 - t, 3);
}

// each line starts a bit after the previous one (delay between 0 and 1)
function lineProgressFor(delay) {
	const t = (introProgress - delay) / (1	 - delay);
	return easeOut(Math.min(Math.max(t, 0), 1));
}

function update(dt) {
	// INTRO: white canvas, lines draw in one after another, no bubbles yet
	if (isIntro) {
		background("white");
		introProgress += introSpeed;

		drawLineWithBubble(canvas.width/2-900,canvas.height/2,520,-30,"rgb(237, 220, 255)", 0, lineProgressFor(0.4), false);
		drawLineWithBubble(canvas.width/2,canvas.height/2-1000,1050,90,"rgb(237, 220, 255)", 0, lineProgressFor(0), false);
		drawLineWithBubble(canvas.width-500,canvas.height/2+500,750,180,"rgb(237, 220, 255)", 0, lineProgressFor(0.2), false);
		

		if (introProgress >= 1) {
			isIntro = false; // bubbles start moving next frame
		}
		return;
	}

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
		 lineColor = "rgb(237, 220, 255)";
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

