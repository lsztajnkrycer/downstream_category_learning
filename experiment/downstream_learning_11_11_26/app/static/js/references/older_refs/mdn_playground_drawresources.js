var body_color = "Red"
var head_color = "Black"
var x = 500
var y = 400 //test; half of canvas size
function draw() {
  const canvas = document.getElementById("canvas");
  if (canvas.getContext) {
    const ctx = canvas.getContext("2d");


    ctx.save()

    //draw head
    ctx.fillStyle = head_color
    var head = new Path2D();
    head.arc(x, y - 135, 50, 0, 2*Math.PI)
    ctx.fill(head)
    ctx.stroke(head)
    ctx.restore()

    //body
    ctx.fillStyle = body_color //color
    var body = new Path2D(); //ensures only this node is colored during fill
    body.ellipse(x, y,
        150, 100, //radius
        (Math.PI/180)*90, //rotation (in degrees); straight up
        0, Math.PI * 2
    );
    ctx.fill(body)
    ctx.stroke(body) //optional: black line to outline the body

    // draw spots
    ctx.fillStyle = "Black"
    ctx.beginPath()
    ctx.moveTo(x - 40 + 15, y - 90)
    ctx.ellipse(x-40, y - 90, 15, 15, 0, 0, Math.PI*2)
    ctx.moveTo(x + 40 + 15, y - 90)
    ctx.ellipse(x + 40, y - 90, 15, 15, 0, 0, Math.PI*2)
    ctx.moveTo(x - 60 + 15, y - 30)
    ctx.ellipse(x - 60, y - 30, 15, 15, 0, 0, Math.PI*2)
    ctx.moveTo(x + 60 + 15, y - 30)
    ctx.ellipse(x + 60, y - 30, 15, 15, 0, 0, Math.PI*2)
    ctx.moveTo(x - 60 + 15, y + 30)
    ctx.ellipse(x - 60, y + 30, 15, 15, 0, 0, Math.PI*2)
    ctx.moveTo(x + 60 + 15, y + 30)
    ctx.ellipse(x + 60, y + 30, 15, 15, 0, 0, Math.PI*2)
    ctx.moveTo(x - 40 + 15, y + 90)
    ctx.ellipse(x - 40, y + 90, 15, 15, 0, 0, Math.PI*2)
    ctx.moveTo(x + 40 + 15, y + 90)
    ctx.ellipse(x + 40, y + 90, 15, 15, 0, 0, Math.PI*2)
    ctx.stroke()
    ctx.fill()


    //draw legs
    ctx.beginPath()
    ctx.lineWidth = 4
    ctx.moveTo(x - 80, y - 90);                        
    ctx.arcTo(x - 140, y - 100, x - 140, y - 140, 40);
    ctx.moveTo(x + 80, y - 90);                        
    ctx.arcTo(x + 140, y - 100, x + 140, y - 140, 40);
    ctx.moveTo(x - 99, y - 30)
    ctx.arcTo(x - 159, y - 40, x - 159, y - 80, 40);
    ctx.moveTo(x + 99, y - 30);
    ctx.arcTo(x + 159, y - 40, x + 159, y - 80, 40);
    ctx.moveTo(x - 99, y + 30);
    ctx.arcTo(x - 159, y + 40, x - 159, y + 80, 40)
    ctx.moveTo(x + 99, y + 30);
    ctx.arcTo(x + 159, y + 40, x + 159, y + 80, 40)
    ctx.moveTo(x - 80, y + 90);
    ctx.arcTo(x - 140, y + 100, x - 140, y + 140, 40)
    ctx.moveTo(x + 80, y + 90);
    ctx.arcTo(x + 140, y + 100, x + 140, y + 140, 40)

    //example/test: arc inside rectangle
    ctx.moveTo(50, 50)
    ctx.arcTo(100, 50, 100, 100, 10)
    ctx.moveTo(50,50)
    ctx.strokeRect(50, 50, 50, 50)
    ctx.stroke()

    // draw antennae
    ctx.beginPath()
    ctx.moveTo(x - 20, y - 180)
    ctx.lineTo(x - 30, y - 220)
    ctx.moveTo(x + 20, y - 180)
    ctx.lineTo(x + 30, y - 220)

    //draw antennae tips
    //type 2: circles
    /*
    ctx.fillStyle = "red"
    ctx.moveTo(x - 24, y - 220)
    ctx.ellipse(x - 30, y - 220,
               6, 6,
               0,
               0, Math.PI*2)
    ctx.moveTo(x + 24, y - 220)
    ctx.ellipse(x + 30, y - 220,
               6, 6,
               0,
               0, Math.PI*2)
            */

    //type 1: square
    /*
    ctx.fillStyle = "red"
    ctx.fillRect(x - 36, y - 232, 12, 12)
    ctx.strokeRect(x - 36, y - 232, 12, 12)

    ctx.fillRect(x + 24, y - 232, 12, 12)
    ctx.strokeRect(x + 24, y - 232, 12, 12)
    */

    //type 0: triangle
    ctx.save()
    ctx.fillStyle = "red"
    //ctx.rotate((Math.PI / 180) * 45)
    ctx.moveTo(x - 38, y - 219)
    ctx.lineTo(x - 24, y - 221)
    ctx.lineTo(x - 32, y - 233)
    ctx.lineTo(x - 36, y - 219)
    ctx.restore()

    ctx.fillStyle = "red"
    //ctx.rotate((Math.PI / 180) * 45)
    ctx.moveTo(x + 38, y - 219)
    ctx.lineTo(x + 24, y - 221)
    ctx.lineTo(x + 32, y - 233)
    ctx.lineTo(x + 36, y - 219)


    /*
    //failed rotation attempt(?)
    ctx.save()
    ctx.rotate((Math.PI / 180) * 45)
    ctx.translate(x + 30, y - 221)
    ctx.moveTo(8, 0)
    ctx.lineTo(-6, 0)
    ctx.lineTo(0, 0)
    ctx.lineTo(6,0)
    ctx.restore()
    */
    
    
    
    ctx.stroke()
    ctx.fill()
    

ctx.beginPath();
ctx.moveTo(50, 200);

for (let x = 50; x < 400; x += 5) {
  let y = 200 + Math.sin((x - 50) / 10) * 20;
  ctx.lineTo(x, y);
}

ctx.strokeStyle = "red";
ctx.lineWidth = 5;
ctx.stroke();

ctx.beginPath();
ctx.moveTo(50, 200);

for (let x = 50; x < 400; x += 5) {
  let y = 200 + (x - 50) * 0.5   // slope term (0.5 = rise/run)
          + Math.sin((x - 50) / 20) * 40; // sine wave loops
  ctx.lineTo(x, y);
}

ctx.strokeStyle = "blue";
ctx.lineWidth = 5;
ctx.stroke();
    
    

  }
}
draw();


//visualize color spectrum
const canvas = document.getElementById("canvas");
  const ctx = canvas.getContext("2d");

  const width = 500;
  const height = 200;

  for (let i = 0; i < width; i++) {
    // lightness varies from 20% → 80% across the canvas
    let lightness = 20 + (60 * i / width); 
    ctx.fillStyle = `hsl(0, 100%, ${lightness}%)`;
    ctx.fillRect(i, 0, 1, height);
  }