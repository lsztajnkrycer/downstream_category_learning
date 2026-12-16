/*
Poisonous Bugs Classification and Signal Detection experiment 1 (10/05/2025)

CANVAS DRAWING FUNCTIONS FOR INSECT STIMULI

v1 10/05/2025
- All functions for drawing the insect (tested on webdm playground)
- Test drawing functions

v2 10/26/2025
- No more variable size or antennae
- Drawing functions were modified and cleaned up accordingly

v3 11/10/2025
- Modification to spot drawing
  - Random location of dots anywhere on chassis (to prevent even-odd matching)
  - Smaller dots ranging from 0 to 20 (again, to prevent explicit counting)
*/





/// GLOBAL VARIABLES:
// These can be changed to easily control timing, size, position of bugs
var bug_duration = 5 * 1000; //5 seconds

var canvas_scale = 1; //determines the scaled size (from 1000 x 800) of the canvas the decision tree is drawn on
var transcoords = [-130, 0]; //determines the translation (before scaling) of the canvas, x = -130, y = 0 is a good default
var font = "bold 25px sans-serif"; //previously "bold 25px serif"


/// "SUB-GLOBAL" VARIABLES
// Less important global variables 
// and global variables derived from global variables. 
// Changing affects sub-positions of bug parts, canvas ratio, etc. No easy changes.

// derived general global variables
var canvas_size = [800*canvas_scale, 1000*canvas_scale] //may need to remove scale amount

//starting coords (canvas center)
var x = canvas_size[1] / 2
var y = canvas_size[0] / 2
var head_color = "Black"
var body_length = 150; //technically the x-axis, rotated 90º to be the y axis
var body_width = 100;

//variables for random spot placement
var spot_radius = 7;
var centerX = x;
var centerY = y;
var radiusX = body_width - 10; //ensure spots don't go off the bug
var radiusY = body_length - 10; 
var startAngle = 0;
var endAngle = 2*Math.PI;


/// EVERYTHING ELSE

function drawBugBase(canvas, x, y, lightness) {
    //generate base body of the bug, ignoring all special features
    var ctx = canvas.getContext("2d");
    ctx.save()

    // Draw head
    // Head comes first
    ctx.fillStyle = head_color
    var head = new Path2D();
    head.arc(x, y - 135, 50, 0, 2 * Math.PI)
    ctx.fill(head)
    ctx.stroke(head)
    
    // Draw body
    ctx.fillStyle = lightness //lightness of red
    var body = new Path2D(); //ensures only this node is colored during fill
    body.ellipse(x, y,
        body_length, body_width, //radius
        (Math.PI/180)*90, //rotation (in degrees); straight up
        0, Math.PI * 2
    );
    ctx.fill(body)
    ctx.stroke(body) //optional: black line to outline the body

    ctx.restore()
}

//spots should be spaced out, between 0 and 8
/* from center x,y:
1) -40, -90
2) +40, -90
3, 4) +-60, -30
5, 6) +-60, +30
7, 8) +-40, +90
var spot_coords = {
    0: [x - 40, y - 90],
    1: [x + 40, y - 90],
    2: [x - 60, y - 30],
    3: [x + 60, y - 30],
    4: [x - 60, y + 30],
    5: [x + 60, y + 30],
    6: [x - 40, y + 90],
    7: [x + 40, y + 90]
}
*/

//NOTE: body radius is 100 wide, 150 long, so we can't go outside [x +- 100, y+- 150]
//should be easy enough to fix
//In particular, we should be able to use the same trick we used with the fishing coordinates:
function getSpotCoords() {
    var randAngle  = startAngle + Math.random()*(endAngle - startAngle);
    var randRadiusX = Math.random()*radiusX;
    var randRadiusY = Math.random()*radiusY;
    var randX = centerX + randRadiusX * Math.cos(randAngle);
    var randY = centerY + randRadiusY * Math.sin(randAngle);

    //output randX, randY
    return [randX, randY]
}

function drawSpots(canvas, num_spots) {
    var ctx = canvas.getContext("2d")
    ctx.save()
    ctx.fillStyle = "Black"

    ctx.beginPath()
    for (var i = 0; i < num_spots; i++) {
        [rand_x, rand_y] = getSpotCoords()
        ctx.moveTo(rand_x + spot_radius, rand_y)
        ctx.ellipse(rand_x, rand_y,
            spot_radius, spot_radius,
            0,
            0, Math.PI*2
        )
    }
    ctx.stroke()
    ctx.fill()

    ctx.restore()
}

//legs should also be spaced out
/* From center x, y:
1) moveTo(-80, -90) -> arcTo(-140, -100; -140, -140, 40)
2) moveTo(80, -90) -> arcTo(140, -100; 140, -140, 40)
3) moveTo(-99, -30) -> arcTo(-159, -40; -159, -80, 40)
4) moveTo(99, -30) -> arcTo(159, -40; 159, -80, 40)
5) moveTo(-99, 30) -> arcTo(-159, 40; -159, 80, 40)
6) moveTo(99, 30) -> arcTo(159, 40; 159, 80, 40)
7) moveTo(-80, 90) -> arcTo(-140, 100; -140, 140, 40)
8) moveTo(80, 90) -> arcTo(140, 100; 140, 140, 40)
*/

var leg_radius = 40;
var limb_thickness = 4;
var leg_coords = {
    //moveTo coords, x1y1, x2y2
    0: [x - 80, y - 90, x - 140, y - 100, x - 140, y - 140],
    1: [x + 80, y - 90, x + 140, y - 100, x + 140, y - 140],
    2: [x - 99, y - 30, x - 159, y - 40, x - 159, y - 80],
    3: [x + 99, y - 30, x + 159, y - 40, x + 159, y - 80],
    4: [x - 99, y + 30, x - 159, y + 40, x - 159, y + 80],
    5: [x + 99, y + 30, x + 159, y + 40, x + 159, y + 80],
    6: [x - 80, y + 90, x - 140, y + 100, x - 140, y + 140],
    7: [x + 80, y + 90, x + 140, y + 100, x + 140, y + 140]
}
function drawLegs(canvas, num_legs) { //may need spot coords or x and y
    //shuffle spot_coords (check if shuffle or shuffle objects)
    shuffleObject(leg_coords)

    var ctx = canvas.getContext("2d")
    ctx.save()
    ctx.fillStyle = "Black";
    ctx.lineWidth = limb_thickness;

    ctx.beginPath()
    for (var i = 0; i < num_legs; i++) {
        ctx.moveTo(leg_coords[i][0], leg_coords[i][1])
        ctx.arcTo(leg_coords[i][2], leg_coords[i][3],
            leg_coords[i][4], leg_coords[i][5],
            leg_radius
        )
    }
    ctx.stroke()

    ctx.restore()
}

var bulb_radius = 6
function drawBulb(canvas, x_left, y_left, x_right, y_right,
     bulb_radius, bulb_type, lightness) {
    var ctx = canvas.getContext("2d");
    var d = bulb_radius*2;
    ctx.save();
    ctx.fillStyle = lightness;
    ctx.beginPath();

    if (bulb_type == 0) { //0 is triangle
        //slight slant on triangles

        //left side
        ctx.moveTo(x_left - bulb_radius - 2, y_left + 1) //move to bottom left
        ctx.lineTo(x_left + bulb_radius, y_left - 1) //draw to bottom right
        ctx.lineTo(x_left - 2, y_left - d - 1) //draw to top/middle
        ctx.lineTo(x_left - bulb_radius, y_left + 1) //draw back to bottom left

        //right side
        ctx.moveTo(x_right + bulb_radius + 2, y_right + 1) //move to bottom right
        ctx.lineTo(x_right - bulb_radius, y_right - 1) //draw to bottom left
        ctx.lineTo(x_right + 2, y_right - d - 1) //draw to top/middle
        ctx.lineTo(x_right + bulb_radius, y_right + 1) //draw back to bottom right
    }

    if (bulb_type == 1) { //1 is square
        //may want to change linewidth
        //left
        ctx.fillRect(x_left - bulb_radius, y_left - d, d, d)
        ctx.strokeRect(x_left - bulb_radius, y_left - d, d, d)
        //right
        ctx.fillRect(x_right - bulb_radius, y_right - d, d, d)
        ctx.strokeRect(x_right - bulb_radius, y_right - d, d, d)
    }

    if (bulb_type == 2) { //2 is circle
        //left
        ctx.moveTo(x_left + bulb_radius, y_left);
        ctx.ellipse(x_left, y_left,
               bulb_radius, bulb_radius,
               0,
               0, Math.PI*2)
        //right
        ctx.moveTo(x_right + bulb_radius, y_right);
        ctx.ellipse(x_right, y_right,
               bulb_radius, bulb_radius,
               0,
               0, Math.PI*2)
    }

    ctx.stroke()
    ctx.fill()
    ctx.restore()
} 

function drawAntennae(canvas, x, y, bulb_type, lightness) { //draw antennae
    var ctx = canvas.getContext("2d")
    ctx.save()
    ctx.fillStyle = "Black"
    ctx.lineWidth = limb_thickness;
    x_left = x - 30;
    y_left = y - 220;
    x_right = x + 30;
    y_right = y_left;
    ctx.beginPath()

    //antennae lines
    ctx.moveTo(x - 20, y - 180);
    ctx.lineTo(x_left, y_left);
    ctx.moveTo(x + 20, y - 180);
    ctx.lineTo(x_right, y_right);

    ctx.stroke()
    ctx.fill() //may need to put these in the drawBulb function instead/also
    ctx.restore()

    // antennae tips
    drawBulb(canvas, x_left, y_left,
        x_right, y_right, bulb_radius,
        bulb_type, lightness
    )
}


/// Draw the entire bug using functions defined earlier
// Define variables globally so that they can be added to the data
var lightness
var num_spots
var num_legs
function drawWholeBug(canvas, x, y, poison) {

    //get distribution parameters (updating the global functions)
    var [color, l] = redLightness(poison)
    lightness = l; //record raw lightness num, not the 3 var color code
    num_spots = numSpots(poison);
    num_legs = numLegs(poison);
    //var bulb_type = bulbType(poison);
    //var m = sizeMultiplier(poison);
    var bulb_type = 2; //no longer including bulb_type
    var m = 1.5; //no longer including size

    // set canvas and start drawing
    var ctx = canvas.getContext("2d");
    ctx.scale(m, m);
    //see test script below for translate details
    var trans_x = -x*(m-1) / m
    var trans_y = -y*(m-1) / 2
    ctx.translate(trans_x, trans_y)

    drawBugBase(canvas, x, y, color);
    drawSpots(canvas, num_spots);
    drawLegs(canvas, num_legs);
    drawAntennae(canvas, x, y, bulb_type, color);

    /// TEST LOGS
    //console.log(bulb_type) // check proper printing
    //console.log(m)
    //console.log([trans_x, trans_y])
}

//Function to draw a bug with exactly the specifications I want, in order to generate test and example stimuli
function drawSampleBug(canvas, x, y, 
    lightness_percent = 50, num_spots = 8, num_legs = 8, bulb_type = 2) {

    //get distribution parameters
    var lightness = `hsl(0, 100%, ${lightness_percent}%)`;
    var num_spots = num_spots;
    var num_legs = num_legs;
    var bulb_type = bulb_type;
    console.log(bulb_type) // check proper printing
    var m = 1.5
    // set canvas and start drawing
    var ctx = canvas.getContext("2d");
    ctx.scale(m, m);
    //translate amounts are unequal because of the ellpise;
    //it appears translation is -(mx - x) / 1.5; -(my - y) / 2
    //e.g. (1.5x - x) = 750 - 500 = 250; 250 / 2 = 125 (wrong), 250 / 1.5 = 166.666 (seemingly right)
    //and 1.5 y - y = 0.5y = 0.5*400 = 200; 200 / 2 = 100 (seemingly right)
    //scaling pushes down and right, so translation values are always negative

    //between 1 and 1.75, we see a large scaling effect; m = 2 clips off the page
    //after second testing, it appears that there is not a constant translation scale of 1.5, 2 because of the ellipse
    //rather, y scales by /2 (halfway up the screen), but x scales by /m (e.g. if m = 1.75, we must divide the x coord by 1.75)
    //this may be because it pushes x right by the amount scaled, but always down to the bottom? Not sure...
    //Either way, we have a better working answer!
    var trans_x = -x*(m-1) / m
    var trans_y = -y*(m-1) / 2
    console.log([trans_x, trans_y])
    ctx.translate(trans_x, trans_y)

    drawBugBase(canvas, x, y, lightness);
    drawSpots(canvas, num_spots);
    drawLegs(canvas, num_legs);
    drawAntennae(canvas, x, y, bulb_type, lightness);
}


/* Illustrate arc movement:
moveTo(x,y) is the starting point of the line
x1,y1 defines the point at which the curve starts
x2,y2 defines the point at which the line ends
the angle determines how close to the corner of the rectangle the curve is (smaller angle = better)
ctx.moveTo(50, 50)
ctx.arcTo(100, 50, 100, 100, 10)
ctx.moveTo(50,50)
ctx.strokeRect(50, 50, 50, 50)
*/





