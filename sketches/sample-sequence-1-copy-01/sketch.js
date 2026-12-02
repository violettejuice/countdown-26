import { createEngine } from "countdown-engine"
import { Spring } from "countdown-utils"

const { renderer, input, math, run, finish, } = createEngine()
const { ctx, canvas } = renderer
run(update)

let lightX = -1000;
let lightY = 1275;
let isFinished = false;
let timeSinceFinish = 0;



function background(color) {
  ctx.fillStyle = color;
  ctx.fillRect(0, 0, canvas.width, canvas.height)
}


function drawLineWithBubble(x, y, length, rotation, color) {

  ctx.save()
  ctx.translate(x, y)
  ctx.rotate(math.toRadian(rotation))

  ctx.beginPath();
  ctx.moveTo(-canvas.width, 0)
  ctx.lineTo(canvas.width,0)

  ctx.lineWidth = 50;
  ctx.shadowBlur = 1;
  ctx.shadowColor = "grey";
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

// mouse click event listener
canvas.addEventListener("click", () => {
	  const mouseX = input.getX()
  	  const mouseY = input.getY()
	 
	  
	  if (!isFinished && Math.abs(lightX) < 500) {
	    isFinished = true;
	  	
		
	  }
	  console.log(isFinished, lightX)
})

function update(dt) {


	if(!isFinished){

		// if bubble within 100px of center canvas and mouse is pressed, finish the sketch
		if(input.isPressed()){
			if(Math.abs(lightX) < 100){
				isFinished = true;
			}
		}
		else{
			// speed 20px per frame
			lightX += 20;
		}
			//loop when bubble is out of canvas
		if (lightX > 2000) {
			lightX = -2000;
		}
	}
	else{
			//bubbles go to center canvas	
		timeSinceFinish += dt;
		lightX = math.moveTowards(lightX, 0, 3);

		if(timeSinceFinish > 2)
		{
			finish();
		}
	}

	background("black");
	drawLineWithBubble(canvas.width/2,canvas.height/2-1000,1000,90,"black");
	drawLineWithBubble(canvas.width-350,canvas.height/2+500,700,180,"black");
	drawLineWithBubble(canvas.width/2-900,canvas.height/2,500,-30,"black");
	
}

