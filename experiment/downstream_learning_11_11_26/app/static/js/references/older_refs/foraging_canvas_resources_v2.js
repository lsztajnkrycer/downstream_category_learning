// Updated 8/19/24
// Script containing all variables and functions for generating pond foraging environments for the foraging with agents project in JsPsych
// Post 18/19, includes sampling functions, and is filtered to remove unused information functions





/// GLOBAL VARIABLES:
// These can be changed readily to control Decision Tree Canvas and the like

//DISTRIBUTIONS AND INFORMATION

let start// = Date.now() //Overall start time, initate after instructions?
let start_pond// = Date.now() //start time for initial pond; updated when switching ponds
var n = 40 //number of fish in pond
var p = 0.625 //0.625 chance of each fish in each pond, for bin(40, 0.625)
var fish_rate = 0.008

// CANVAS
var scale_amount = 0.9; //determines the scaled size (from 1000 x 800) of the canvas the decision tree is drawn on
var transcoords = [-130, 0]; //determines the translation (before scaling) of the canvas, x = -130, y = 0 is a good default


var canvas_size = [800*scale_amount, 1000*scale_amount]
var base_pond_size = 1000*scale_amount
//x and y coordinates for the signpost button
var x_sign = 0.81*base_pond_size;
var y_sign = 0.625*base_pond_size; //prev [1.1, 0.78], not sure why the changes are needed (possibly due to screen size or resolution)
var font = "bold 25px sans-serif"; //could also be [0.81, 0.625], or [0.75, 0.55]
var large_font = "bold 30px sans-serif";


//pond size coordinates (for determining valid fish spawns)
var centerX = 0.475*base_pond_size;
var centerY = 0.55*base_pond_size;
var radiusX = (0.8-0.5)*base_pond_size;
var radiusY = (0.725-0.55)*base_pond_size;
var startAngle = 0;
var endAngle = 2*Math.PI;


//colors
var DN_color = "CornflowerBlue"; // Decision node color
var CN_color = "GoldenRod"; // Chance node color
var ON_color = "Black"; // Outcome node color
var path_color = "Lime"; // Color of path animation that occurs when DM selects a node.
//change DT button color/animation on #jspsych.css

//x,y starting coordinates for information (should change names later)
var x = 0
var y = 0




/// "SUB-GLOBAL" VARIABLES
// Less important global variables 
// and global variables derived from global variables. 
// These may be changed but probably shouldn't be


/// EVERYTHING ELSE
// Probably don't change these parameters/functions unless you need to do something completely different.

/// SAMPLING FUNCTIONS

//can sample multiple instances of time if I desire, but one at a time is simplest for now
function sampleFishTime(lambda) {
    //sampling how long it will take a fish to appear based on exp. distribution
    //this function is relatively easy because we can take the inverse of the CDF
    var cdf_point = Math.random()

    //inverse of CDF of exponential dist.:
    var sample_time = Math.log(1 - cdf_point) / (-lambda)
    
    if (sample_time == Infinity) {
        sample_time = 7000 //set sample time to 10 seconds for invisible refresh if no fish remain
    }
    

    return sample_time
}

//Possible concern: is it ok to have pond size to be possibly 5 or less fish (extreme: 0 or 1)? Should we put a floor at 5 fish? 
//How would this affect the optimization?

//this concern isn't too big of a deal, because the chance of <5 fish is EXTREMELY unlikely based on the samples/sims I just ran
//However, this function is far harder because we cannot take the inverse of the cdf. I will approximate it here to the best of my ability

//in fact, javascript has VERY few math functions, so we need to define a few ourselves

function factorial(n) {
    var output_num = 1
    for (var i = 1; i <= n; i++) {
        output_num*=i
    }

    return output_num
}

function binCoef(n, k) {
    return (factorial(n) / (factorial(k) * factorial(n - k)))
}


function getBinCDF(n, p) {
    var cdf_list = []
    for (var k = 0; k <= n; k++) {
        var temp_summation = 0
        for (var i = 0; i <= k; i++) { //no summation sign for javascript lol
            //var prob = factorial(n, i) * Math.pow(p, i) * Math.pow(1-p, n-i)
            temp_summation += binCoef(n, i) * Math.pow(p, i) * Math.pow(1-p, n-i)
        }
        cdf_list.push(temp_summation)
    }
    
    return cdf_list
}

var cdf = getBinCDF(n, p)
function sampleFishPond(cdf) {
    var cdf_point = Math.random()

    //closest function from https://stackoverflow.com/questions/8584902/get-the-closest-number-out-of-an-array
    var closest = cdf.reduce(function(prev, curr) {
        return (Math.abs(curr - cdf_point) < Math.abs(prev - cdf_point) ? curr : prev);
    })

    //prevent absolute 0 so that participants don't get stuck at a pond
    if (cdf.indexOf(closest) == 0) {
        cdf_point = Math.random()
        closest = cdf.reduce(function(prev, curr) {
            return (Math.abs(curr - cdf_point) < Math.abs(prev - cdf_point) ? curr : prev);
        })
    }

    return cdf.indexOf(closest)
}

function sampleFishPondBin(n, p) {
    //alternative function for sampling from binomial distribution suggested by Sunbeom
    //Literally simulate n coinflips with p probability
    var summation = 0
    for (var i = 0; i <= n; i++) {
        if (Math.random() < p) { //don't need to assign the Math.random to a variable I think
            summation += 1
        }
    }

    return summation
}

///POND DRAW FUNCTIONS

//draw pond from scratch
// will probably have to use this method so that we can configure the exact pond radius and have fish spawn in it accordingly
//NOTE: We can seemingly ensure that the screen doesn't move if the amount of canvas around the 
// pond is sufficiently large.
//ideally, we use a large canvas size with a medium/large pond and medium/large border.

function drawPondRaw(canvas, scale = 1, transcoords = [0, 0]) {
    var ctx = canvas.getContext('2d');
    ctx.scale(scale,scale);
    ctx.translate(transcoords[0],transcoords[1]);

    // gpt suggestion for details
    // Draw water
    ctx.fillStyle = '#75a3a3'; // Blue color for water
    ctx.fillRect(0, canvas_size[0] * 0.6, canvas_size[1], canvas_size[0] * 0.4);

    // Draw rocks
    ctx.fillStyle = '#808080'; // Gray color for rocks
    ctx.beginPath();
    ctx.arc(200, canvas_size[0] * 0.7, 30, 0, Math.PI * 2); // Rock 1
    ctx.arc(400, canvas_size[0] * 0.65, 25, 0, Math.PI * 2); // Rock 2
    ctx.arc(600, canvas_size[0] * 0.7, 35, 0, Math.PI * 2); // Rock 3
    ctx.fill();

    // Draw trees
    ctx.fillStyle = '#228B22'; // Green color for trees
    ctx.fillRect(50, canvas_size[0] * 0.4, 20, canvas_size[0] * 0.2); // Tree trunk 1
    ctx.fillRect(350, canvas_size[0] * 0.35, 20, canvas_size[0] * 0.25); // Tree trunk 2
    ctx.fillRect(700, canvas_size[0] * 0.4, 20, canvas_size[0] * 0.2); // Tree trunk 3
    ctx.fillStyle = '#008000'; // Dark green color for leaves
    ctx.beginPath();
    ctx.arc(60, canvas_size[0] * 0.3, 50, 0, Math.PI * 2); // Tree 1
    ctx.arc(360, canvas_size[0] * 0.25, 45, 0, Math.PI * 2); // Tree 2
    ctx.arc(710, canvas_size[0] * 0.3, 55, 0, Math.PI * 2); // Tree 3
    ctx.fill();

    // Draw sun
    ctx.fillStyle = '#FFD700'; // Yellow color for sun
    ctx.beginPath();
    ctx.arc(canvas_size[1] - 100, 100, 50, 0, Math.PI * 2); // Sun
    ctx.fill();
}

//draw pond using an image
function drawPondPng(canvas, scale = 1, transcoords = [0, 0]) {
    const ctx = canvas.getContext("2d");
    ctx.scale(scale,scale);
    ctx.translate(transcoords[0],transcoords[1]);

    //coordinates
    //switch sign coords
    var x = 0.8*base_pond_size; //these coords (x, y) will have to change based on what kind of pond we are using
    var y = 0.7*base_pond_size;
    var w = 0.20*base_pond_size; // these cords can probably stay the same
    var h = 0.10*base_pond_size;
    var pole_w = 15 // this is hard coded mainly because we want a relatively thin pole regardless
    //pond number coordinates
    var num_x = 0.30*base_pond_size;
    var num_y = 0.30*base_pond_size;

    //draw sign
    const img = new Image();
    img.src = "../static/img/pond_ex_1_trimmed.png";
    img.onload = () => {
        ctx.drawImage(img, 0, 0, base_pond_size, base_pond_size);

        //draw switching sign
        ctx.fillStyle = "SaddleBrown"; //could consider using different colors for sign and pole, not a big deal
        var sign = new Path2D();
        sign.rect(x, y, w, h)
        
        var pole = new Path2D();
        pole.rect(x + (w/2) - (pole_w / 2), y+h, pole_w, h) // pole centering

        ctx.fill(sign)
        ctx.fill(pole)
    
        //add text
        ctx.fillStyle = "Black";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.font = font;
        ctx.fillText("Switch", x + (w/2), y + (h/2));

        //add pond number text
        ctx.fillStyle = "SaddleBrown";
        var num_stim = `Pond ${pond_number}`
        ctx.fillText(num_stim, num_x, num_y)

        //add information text
        //level 1 is no information and thus ignored
        if (information_level == 2) { //level 2: time only
            clockAnimLeftAlt2(); //can go here or in the experiment file
        } else if (information_level == 3) { //level 3: time + catches
            clockAnimLeftAlt2();
            fishCounterMiddle2(canvas, 0, 0);
        } else if (information_level == 0) { //level 4 = 0: everything
            clockAnimLeftAlt2();
            fishCounterMiddle2(canvas, 0, 0);
            catchRateRight2()
        }

        //TEST: draw pond border and sizes (for testing border constraints only)
        //just eyeballing it for now; probably need to make my own pond to set the exact border values I want
        /*
        ctx.fillStyle = "Red"
        //seems 0.5*size, 0.5*size is just above the center of the pond, so we push it down slightly (0.5y -> 0.55y)
        var center_point = new Path2D();
        center_point.arc(0.5*base_pond_size, 0.55*base_pond_size, 6, 0, 2*Math.PI)
        ctx.fill(center_point)

        //radii
        ctx.strokeStyle = "Red";
        ctx.lineWidth = 3;
        ctx.beginPath();

        //y_radius: 
        ctx.moveTo(0.5*base_pond_size, 0.55*base_pond_size);
        ctx.lineTo(0.5*base_pond_size, 0.375*base_pond_size); //above
        ctx.moveTo(0.5*base_pond_size, 0.55*base_pond_size);
        ctx.lineTo(0.5*base_pond_size, 0.725*base_pond_size); //below

        //x_radius
        ctx.moveTo(0.5*base_pond_size, 0.55*base_pond_size);
        ctx.lineTo(0.775*base_pond_size, 0.55*base_pond_size); //right
        ctx.moveTo(0.5*base_pond_size, 0.55*base_pond_size);
        ctx.lineTo(0.225*base_pond_size, 0.55*base_pond_size); //left; could be closer to 0.8
        //ctx.ClosePath();
        ctx.stroke();

        //draw the border
        //ctx.translate(-0.025*base_pond_size, 0) //translate helps a bit; ideal centerX should be 0.5-0.025=0.475
        var border = new Path2D();
        var centerX = 0.475*base_pond_size;
        var centerY = 0.55*base_pond_size;
        var radiusX = (0.8-0.5)*base_pond_size;
        var radiusY = (0.725-0.55)*base_pond_size;
        var startAngle = 0;
        var endAngle = 2*Math.PI;
        border.ellipse(centerX, centerY, 
            radiusX = radiusX, radiusY = radiusY, 
            rotation = 0, startAngle = startAngle, endAngle = endAngle)
        ctx.stroke(border)
        
        //test from stackexchange: plotting random points in a circle (modified to have 2 radii)
        //https://stackoverflow.com/questions/23430094/plotting-random-points-in-circle-sector
        //It works (I think)! This is some mad scientist shit...
        var randAngle  = startAngle + Math.random()*(endAngle - startAngle);
        var randRadiusX = Math.random()*radiusX;
        var randRadiusY = Math.random()*radiusY;
        var randX = centerX + randRadiusX * Math.cos(randAngle);
        var randY = centerY + randRadiusY * Math.sin(randAngle);
        ctx.fillRect(randX, randY, 10, 10) 
        */
      };
}

//function to get random coordinates within a border for fish to appear
//based off of the test/debug code included in the drawPond function above
//we draw the shapes to use them but don't actually want to fill them since we are just obtaining coordinates
//NOTE: THIS FUNCTION IS NOW OLD; THE ONE BELOW IT SHOULD BE USED INSTEAD. There is no reason to draw the border on the canvas; it is not used to obtain the coordinate values
function getFishCoords_old(canvas, scale = 1, transcoords = [0, 0]) {
    const ctx = canvas.getContext("2d");
    ctx.scale(scale,scale);
    ctx.translate(transcoords[0],transcoords[1]);

    //declare border ellipse (params like centerX declared in global vars above)
    var border = new Path2D();
    border.ellipse(centerX, centerY, 
        radiusX = radiusX, radiusY = radiusY, 
        rotation = 0, startAngle = startAngle, endAngle = endAngle)
    
    //use border, random values to obtain random coordinates within the border
    var randAngle  = startAngle + Math.random()*(endAngle - startAngle);
    var randRadiusX = Math.random()*radiusX;
    var randRadiusY = Math.random()*radiusY;
    var randX = centerX + randRadiusX * Math.cos(randAngle);
    var randY = centerY + randRadiusY * Math.sin(randAngle);

    //output randX, randY
    return [randX, randY]
}

// There is actually no reason to set a canvas, as the border is not needed to define the coordinates.
// This function should be cleaner without the canvas
function getFishCoords() {
    var randAngle  = startAngle + Math.random()*(endAngle - startAngle);
    var randRadiusX = Math.random()*radiusX;
    var randRadiusY = Math.random()*radiusY;
    var randX = centerX + randRadiusX * Math.cos(randAngle);
    var randY = centerY + randRadiusY * Math.sin(randAngle);

    //output randX, randY
    return [randX, randY]
}

/// INFORMATION TRACKERS
// Currently the idea is to have 4 possible levels of information assigned to subjects
// 1) No information - no tracker needed (or a simple one if only tracking total fish caught)
// 2) Only fish caught information - tracker should record total number of fish caught AND number of fish caught at the specific pond
// (we could only track one of these things or the other, but I think both are helpful in different ways...)
// 3) Fish caught and time information - info from 2, with an additional 2 metrics: total time elapsed (in seconds) and current time at pond
// 4) Catch rates - all previous info plus a calculated rate of catching derived from said info.

// Ideally, one level is applied to the subject based on their ID. However, if I cannot find a way to do this, we can bundle all the functions into
// one mega-function, and this function provides the desired information based on the ID given to it.

// ALSO: do we want these to appear more like "virtual assistants" in any way? Or is simple text preferred?

//All test functions prior to these 3 can be referenced in the old foraging canvas resources plugins
//The 3 used below are the clean/working functions to be used in the experiment (valid as of 8/19/24)

function clockAnimLeftAlt2() { //STYLE 2: minimal extra text
    //alternative left-animating function for the clock
    // provides left-most text for total and pond, and then overhead text for "time"
    var ctx = canvas.getContext("2d")
    ctx.clearRect(x = 0, y = 0, w = 350, h = 75)

    ctx.fillStyle = "Black";
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    ctx.font = font;

    // time spent total
    var second = Math.floor((Date.now() - start) / 1000);
    var minute = Math.floor(second / 60);
    second %= 60;
    var clock_convert = minute.toString().padStart(2,"0")+":"+second.toString().padStart(2,"0")

    // time spent at current pond
    var second_pond = Math.floor((Date.now() - start_pond) / 1000);
    var minute_pond = Math.floor(second_pond / 60);
    second_pond %= 60;
    var clock_convert_pond = minute_pond.toString().padStart(2,"0")+":"+second_pond.toString().padStart(2,"0")

    ctx.save();
    ctx.fillStyle = "ForestGreen"; //could also consider changing colors if it would help with legibility
    ctx.fillText("Total:", x, y + 25);
    ctx.fillText("Current Pond:", x, y + 50);
    ctx.textAlign = "center";
    ctx.fillText(`Time Elapsed`, x + 225, y);
    ctx.restore();


    ctx.fillText(clock_convert, x + 200, y + 25);
    ctx.fillText(clock_convert_pond, x + 200, y + 50);

    requestAnimationFrame(clockAnimLeftAlt2)
}

function fishCounterMiddle2(canvas, x, y) { // keeping with style 2
    var ctx = canvas.getContext("2d")
    //var stim
    ctx.save()

    ctx.fillStyle = "Black";
    ctx.textAlign = "center"; // generate text from left (not center) so we can start at x = 0 w/o clipping
    ctx.textBaseline = "top"; // generate text from top (not middle) so we can start at y = 0 w/o clipping
    ctx.font = font;

    ctx.save();
    ctx.fillStyle = "ForestGreen";
    ctx.fillText("Fish Caught", x + (canvas.width / 2), y);
    ctx.restore();

    ctx.fillText(fish_caught_total, x + (canvas.width / 2), y + 25);
    ctx.fillText(fish_caught_pond, x + (canvas.width / 2), y + 50);
    ctx.restore()
}

function catchRateRight2() { // right of screen, style 2
    // function to compute catch rate using the previous 2 sets of info
    // I think fish per minute makes more sense than fish per second

    var ctx = canvas.getContext("2d");
    ctx.clearRect(x + (canvas.width * (3/4)) - (canvas.width * (1/8)), y, w = 300, h = 75)

    ctx.fillStyle = "Black";
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    ctx.font = font;

    //check font size and spacing (should be 25px)
    /*
    var test_rect = new Path2D();
    test_rect.rect(400, 0, 25, 25);
    ctx.fill(test_rect);
    */


    //onchange="(function(el){el.value=parseFloat(el.value).toFixed(2);})(this)"
    // total catch rate - just update each second so it keeps counting in line with the timer
    var second = Math.floor((Date.now() - start) / 1000);
    var total_rate = fish_caught_total / (second / 60); //total fish / 60 seconds = avg rate of fish caught per minute
    total_rate = Math.round((total_rate) * 100) / 100; // round to 2nd decimal place; this is a relative simple (and ALMOST foolproof?) way to do it
    


    // catch rate at current pond
    var pond_second = Math.floor((Date.now() - start_pond) / 1000);
    var pond_rate = fish_caught_pond / (pond_second / 60); //avg rate of fish caught at pond
    pond_rate = Math.round((pond_rate) * 100) / 100;

    totalrate_convert = total_rate.toString().padEnd(4, ".00")
    pondrate_convert = pond_rate.toString().padEnd(4, ".00") //some small bugs visually but overall should be fine?


    ctx.save();
    ctx.fillStyle = "ForestGreen";
    ctx.fillText("Catch Rate", x + (canvas.width * (3/4)), y);
    ctx.restore();


    ctx.fillText(`${totalrate_convert} fish / min`, x + (canvas.width * (3/4)), y + 25);
    ctx.fillText(`${pondrate_convert} fish / min`, x + (canvas.width * (3/4)), y + 50);

    requestAnimationFrame(catchRateRight2)
}
// Timer SHOULD NOT pause during traveling periods, as travel time is incorporated when determining optimal foraging strategies 
//(else people wouldn't be punished for leaving too frequently)
//var clock_convert = minute.toString().padStart(2,"0")+":"+second.toString().padStart(2,"0")

//need some variable text in the instructions based on the level of information provided to the participant
function infoText(info_level) {
    var stim
    var img
    if (info_level == 1) {
        stim = `<p></p>`
        img = `<p></p>`
    } else if (info_level == 2) {
        stim = `<p> Above the pond, the computer will display the time you have spent fishing at your current pond, as well as the overall time
        you have spent in the experiment (example below). You may use this to help pace yourself and/or determine when to switch ponds. </p>`
        img = `<img src="../static/img/info_ex_time.png"></img>`
    } else if (info_level == 3) {
        stim = `<p> Above the pond, you will be provided with some helpful information by the computer (example below). 
        You can use this information to compare the time you spend and the fish you catch at your current pond 
        to the overall time and number of catches. This may help you determine when to switch ponds. </p>`
        img = `<img src="../static/img/info_ex_catch.png"></img>`
    } else if (info_level == 0) {
        stim = `<p> Above the pond, you will be provided with some helpful information by the computer (example below). 
        You can use this information to compare the time you spend and the fish you catch at your current pond 
        to the overall time and number of catches. This may help you determine when to switch ponds. </p>`
        img = `<img src="../static/img/info_ex_rate.png"></img>`
    }
    return [stim, img]
}