// Updated 9/5/2024
// Script containing all variables and functions for generating decision trees for dynamic DM projects in JsPsych
// Included new and modified versions of functions from this original script, as a form of version control
// This new script primarily exists due to the modification of the entire draw_DT function, which in turn is due to animation constraints.

// For 9/5: decision trees modified to reflect the new tree design in experiment 3: 2 chance nodes





/// GLOBAL VARIABLES:
// These can be changed readily to control Decision Tree Canvas and the like

var scale_amount = 0.8; //determines the scaled size (from 1000 x 800) of the canvas the decision tree is drawn on
var transcoords = [-130, 0]; //determines the translation (before scaling) of the canvas, x = -130, y = 0 is a good default

var node_radius = 40; //determines pre-scaled size of all nodes. Note that the DT buttons on #jspsych.css should be adjusted accordingly
//DT_button_radius = node_radius
var font = "bold 25px sans-serif"; //previously "bold 25px serif"

//colors
var DN_color = "CornflowerBlue"; // Decision node color
var CN_color = "GoldenRod"; // Chance node color
var ON_color = "Black"; // Outcome node color
var path_color = "Lime"; // Color of path animation that occurs when DM selects a node.
//change DT button color/animation on #jspsych.css





/// "SUB-GLOBAL" VARIABLES
// Less important global variables 
// and global variables derived from global variables. 
// These may be changed but probably shouldn't be

// derived general global variables
var canvas_size = [800*scale_amount, 1000*scale_amount]

// Starting and movement coordinate global vars for DT:
// only change if node_radius has been changed
var x_base = 790; //starting x_value for DT. All bases taken from center of object, so squares have (-radius, -radius) offset
var y_base = 40; //starting y_value for DT

var y_move = 80; //preset y movement for each layer deeper in
var x_move = 160; //movement is actually 120, but includes an extra 40 since all objects have a radius of 40
var secondline_x_move = 280; //extra spread on second set of lines to clutter decision nodes less
var thirdline_x_move = 120; //need to keep 2nd decision nodes away from each other, 2nd chance nodes (line 3) close to prevent overlap
var endnodes_x_shift = 20; //and finally need to keep the final ON's from the chance node even closer together
//separate x_move for final endnodes can be found in the endNodes function


// DT positional/movement sub-global variables

var x_left = x_base - x_move - secondline_x_move; // x_coords for left DN2
var x_right = x_base - x_move + secondline_x_move; // x_coords for right DN2
var y_DN2 = 4 * y_move; // y_coords for both DN2

var y_end = 6*y_move; // y_coords for C2/O3/O6 nodes

var lineto_coords = { //object storing coordinates for all the lineto movements //PUT IN ENDNODES LATER
                    // line set 1
                    D1_bot: [x_base, y_base + 40], // base 1: bottom of DN1
                    C1_top: [x_base - x_move, 2 * y_move], // top of CN1 (left)
                    O0_top: [x_base + x_move, 2 * y_move], // top of ON0 (right)

                    // line set 2
                    C1_bot: [x_base - x_move, 3 * y_move], // base 2: bottom of CN1
                    D2L_top:[x_left, y_DN2], // top of left DN 2 (left)
                    D2R_top:[x_right, y_DN2], // top of right DN 2 (right)

                    // line set 3
                    D2L_bot:[x_left, 5 * y_move], // base 3L: bottom of left DN 2
                    C2LL_top:[x_left - thirdline_x_move, y_end], // top of left CN 2
                    C2LR_top: [x_left + thirdline_x_move, y_end], // top of sure ON on left side, i.e. ON 3

                    D2R_bot:[x_right, 5 * y_move], // base 3R: bottom of right DN 2
                    C2RL_top:[x_right - thirdline_x_move, y_end], // top of right CN 2
                    C2RR_top: [x_right + thirdline_x_move, y_end], // top of sure ON on right side, i.e. ON 6

                    // Endnodes line sets (chance 2 layers) 
                    //(note the endnodes function works differently so for now these are only implemented for draw_line)
                    C2LL_bot: [x_left - thirdline_x_move, y_end + y_move], // base bottom left: bottom of left CN 2
                    O1_top: [x_left - thirdline_x_move - endnodes_x_shift - node_radius, y_end + (2 * y_move)], // top of left chance ON on left side, i.e. ON 1
                    O2_top: [x_left - thirdline_x_move + endnodes_x_shift + node_radius, y_end + (2 * y_move)], // top of right chance ON on left side, i.e. ON 2

                    C2LR_bot: [x_left + thirdline_x_move, y_end + y_move],
                    O3_top: [x_left + thirdline_x_move - endnodes_x_shift - node_radius, y_end + (2 * y_move)],
                    O4_top: [x_left + thirdline_x_move + endnodes_x_shift + node_radius, y_end + (2 * y_move)],

                    C2RL_bot: [x_right - thirdline_x_move, y_end + y_move], // base bottom right: bottom of right CN 2
                    O5_top: [x_right - thirdline_x_move - endnodes_x_shift - node_radius, y_end + (2 * y_move)], // top of left chance ON on right side, i.e. ON 4
                    O6_top: [x_right - thirdline_x_move + endnodes_x_shift + node_radius, y_end + (2 * y_move)], // top of right chance ON on right side, i.e. ON 5

                    C2RR_bot: [x_right + thirdline_x_move, y_end + y_move],
                    O7_top: [x_right + thirdline_x_move - endnodes_x_shift - node_radius, y_end + (2 * y_move)],
                    O8_top: [x_right + thirdline_x_move + endnodes_x_shift + node_radius, y_end + (2 * y_move)]
};







/// EVERYTHING ELSE
// Probably don't change these parameters/functions unless you need to do something completely different.

function decisionNode(canvas,prompt,x,y) { //Function to generate the decision node. All other nodes work similarly
    //draw node
    var ctx = canvas.getContext("2d");
    ctx.save()
    ctx.fillStyle = DN_color; //color
    var rectangle = new Path2D(); //ensures only this node is colored during fill
    rectangle.rect(x,y,node_radius*2,node_radius*2); //draws the actual node
    ctx.fill(rectangle) //fills the node

    //add text
    ctx.fillStyle = "Black";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = font;
    ctx.fillText("D"+prompt, x+node_radius, y+node_radius);
    ctx.restore()
}

function chanceNode(canvas,prompt,x,y) { //Function to generate the chance node.
    //draw node
    var ctx = canvas.getContext("2d");
    ctx.save()
    ctx.fillStyle = CN_color;
    var circle = new Path2D();
    circle.arc(x,y, node_radius, 0, 2 * Math.PI); //radius of 40
    ctx.fill(circle);

    //add text
    ctx.fillStyle = "Black";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = font;
    ctx.fillText("C"+prompt, x, y);
    ctx.restore()
}

function outcomeNode(canvas,prompt,x,y) { //Function to generate the chance node.
    //draw node
    var ctx = canvas.getContext("2d");
    ctx.save()
    ctx.fillStyle = ON_color;
    var circle = new Path2D();
    circle.arc(x,y, node_radius, 0, 2 * Math.PI); //radius of 40
    ctx.fill(circle);

    //add text
    ctx.fillStyle = "White";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = font;
    ctx.fillText(prompt, x, y); //Prompt will include a raw value, rather than "D1," "C2," etc.
    ctx.restore()
}

function EndNodes(canvas,prompts,x,y) { //Function which draws a chance node followed by two final decision nodes to save space.
    //Note this translates from (500,500), not to the location declared.
    //In the larger script, I compute the desired point (x*,y*) and solve (x*,y*) = (500,460)+(current_x,current_y)
    var ctx = canvas.getContext("2d");
    ctx.save() //translation seems to permenantly shift the canvas axis. So we save, translate, draw, and revert.
    ctx.translate(x,y);
    
    //draw nodes
    //x,y_base are 500 since we impose the endnodes starting at (500,500) and then shift them
    x_shift = endnodes_x_shift //20
    y_shift = y_move //80
    chanceNode(canvas,prompts[0],500,500); //put in middle arbitrarily, since will be translating
    outcomeNode(canvas,prompts[1],500-x_shift-node_radius,500+(2*y_shift)); //want an x shift of 20 (from 460) and a y shift of 40 (from 620)
    outcomeNode(canvas,prompts[2],500+x_shift+node_radius,500+(2*y_shift)); 


    //draw lines
    ctx.beginPath();
    ctx.lineWidth = 2;
    ctx.fillStyle = ON_color;

    ctx.moveTo(500,540);
    ctx.lineTo(500-x_shift-node_radius,540+y_shift);

    ctx.moveTo(500,540);
    ctx.lineTo(500+x_shift+node_radius,540+y_shift);
    ctx.stroke();

    ctx.restore(); //restore original settings after translation
}


function trialText(canvas, trial_num, x, y) { //function to label trial type
    var ctx = canvas.getContext("2d")
    var stim
    ctx.save()

    ctx.fillStyle = "Black";
    ctx.textAlign = "left"; // generate text from left (not center) so we can start at x = 0 w/o clipping
    ctx.textBaseline = "top"; // generate text from top (not middle) so we can start at y = 0 w/o clipping
    ctx.font = font;
    if (block_num == '00') {
        stim = "Demo Trial"
    } else if (block_num == '020') { //block_num == 20 == '020'
        stim = `Practice Trial ${trial_num} / 2`
    } else {
        stim = `Trial ${trial_num} / ${total_trials}`
    }
    ctx.fillText(stim, x, y);
    ctx.restore()
}


function anim_coord_change(start_coords, end_coords, breaks=10) {
    //also from inspiration of stackoverflow post below.
    //We want to take the line we draw and break it into a number of pieces, choosing 10 by default right now.
    //The breaks will have their coordinate positions saved starting from start_coords.

    //calculate total distance travelled
    x_travel = end_coords[0] - start_coords[0]
    y_travel = end_coords[1] - start_coords[1]

    //break up total travel into n breaks
    x_shift = x_travel/breaks //how much to increase each x,y by each time
    y_shift = y_travel/breaks

    var waypoints = {x:[], y:[]}
    waypoints.x.push(start_coords[0])
    waypoints.y.push(start_coords[1])
    for (var n=1; n<breaks; n++) {
        waypoints.x.push(waypoints.x[n-1] + x_shift)
        waypoints.y.push(waypoints.y[n-1] + y_shift)
    }
    waypoints.x.push(end_coords[0])
    waypoints.y.push(end_coords[1])
    return(waypoints)
}

function draw_line(canvas, start_coords, end_coords, breaks=10) {
    //line drawing attempt from inspiration of https://stackoverflow.com/questions/23939588/how-to-animate-drawing-lines-on-canvas
    //canvas will likely not update more than once, so all animations will play at once (e.g. the clock example)
    //one way to circumvent this may just be allow for an optional secondline draw within the same looping function,
    //or, if repositioning line is too hard, add an invisible segment through the middle of the chance node connecting both sides.
    var ctx = canvas.getContext("2d");
    
    var points = anim_coord_change(start_coords, end_coords, breaks)
    //console.log(points) // log points to ensure anim_coord_change function is running.
    var frame = 0 //starting frame
    var frame_limit = 10*(breaks) //we want break update per interval loop
    var isfinished = false;
    //console.log(isfinished)

    //begin animation
    var animation_loop = setInterval(function(){
        if (frame == frame_limit) {
            clearInterval(animation_loop)
            ctx.restore() //restore original settings
            isfinished = true;
        }

        t = frame/breaks
        //console.log(t)

        ctx.beginPath()
        ctx.lineWidth = 4;
        ctx.strokeStyle = path_color;

        ctx.moveTo(points.x[t], points.y[t])
        ctx.lineTo(points.x[t+1], points.y[t+1])
        ctx.stroke()

        frame++
    }, 5) //number determines refresh rate; i.e. speed. Can't seem to refresh faster than 5 ms, but 5 is fast enough
}



function init_coinSpin() {
    requestAnimationFrame(coinSpin)
}

var repeat = true
var nofill = true
var x_spin //define outside of function to have global scope
var y_spin //then declare actual value inside function
var L_R //left or right
function coinSpin() {
    const ctx = canvas.getContext("2d");
    var y_increase = 2*node_radius //currently moving up coin by 2x node width

    var width = 5
    var height = (4/3)*node_radius

    ctx.moveTo(0,0)
    ctx.fillStyle = "Gray";

    setTimeout(() => { //spin for 1200ms, then fill in for remaining 800
        nofill = false
    }, 1200)

    ctx.save() //can seemingly go before or after clearRect; make sure it doesn't clear other anims
    if (nofill == true) { //fill in the circle after elapsed time
        //only want to fill in portion where the circle is spinning
        ctx.clearRect(x_spin-height/2, //y position is correct but x needs to be moved left
                        y_spin - y_increase,
                        1.1*height, //height clearing is correct but needs a bit more width clearing
                        height);
    }


    ctx.translate(x_spin + (width/2), y_spin + (height / 2) - y_increase) //rectangle origin is off-center
    var time = new Date();
    ctx.rotate( //rotate around rectangle origin/center
        ((2 * Math.PI) / 400) * time.getMilliseconds(),
    );

    ctx.translate(-width/2,-height/2) //translate back so we can draw rectangle
    ctx.fillRect(0, 0, width, height)

   ctx.restore()

    setTimeout(() => { //flip for 1.2 sec
        repeat = false;
        ctx.fillStyle = "Black";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.font = font;
        ctx.fillText(L_R, x_spin + (width/2), y_spin + (height/2) - y_increase)

        /*
        var circle = new Path2D();
        circle.arc(x_spin + (width/2), 
                    y_spin + (width/2), 
                    height/2, 0, 2 * Math.PI); //radius of 40
        ctx.fill(circle);*/
    }, 1600)

    if (repeat == true) { //timeout after 1.2 sec
        requestAnimationFrame(coinSpin)
    }
}



var bonus_trial
function textCycle() {
    // rapidly appearing and disappearing text animation to mimic a number spinner
    // ctx params
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "Black";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = "bold 60px sans-serif"
    
    // make centered text announcing reward draw
    ctx.save()
    ctx.font = font; //make font normal size for text
    var x = canvas_size[1]/2;
    var y = canvas_size[0]/4;
    var y_lower = y + (canvas_size[0]/4);
    var stim = "Your bonus tree is being chosen below:";
    ctx.fillText(stim, x, y);
    ctx.restore() // revert font back to 60px

    // begin animation
    // rapidly and randomly cycle through trials 1-60
    let cycle_anim
    cycle_anim = setInterval(() => {
        ctx.clearRect(x - 50, y_lower - 50, 100, 100)
        var num = Math.floor(Math.random()*60)
        ctx.fillText(num, x, y_lower)
    }, 50) // (this number adjusts switching time of numbers)

    setTimeout(() => { //animation end: announce chosen tree
        clearInterval(cycle_anim); //clear animation after set time
        cycle_anim = null;

        ctx.save()
        ctx.fillStyle = "DarkSeaGreen";
        var circle = new Path2D();
        circle.arc(x, y_lower, node_radius*2, 0, 2 * Math.PI); //radius of 40
        ctx.fill(circle);

        ctx.restore()
        ctx.fillText(bonus_trial, x, y_lower)

    }, 3020) // (this number adjusts duration of animation)
}




function drawDT_CI(canvas, OVs, trial_num, scale=1, transcoords=[-130,0], line_coords = {}, debug=false) {
    /*
    Stands for Consequential Inconsistency; this is the tree we'd like to use to study Consequential Inconsistency.
    Unlike the "full" tree, the bottom outcome nodes are no longer symmetric. The right Chance Node following both
    D2 nodes is instead replaced by an outcome node, forcing subjects to choose between a gamble and a sure reward
    at both decision node 1 and decision node 2.

    OVs takes a length-7 list input. This list contains the outcome node values (hence OV = outcome value)
    for each of the 7 outcome nodes in this decision tree. It reads top to bottom and left to right,
    so the 1st value should correspond to the D1 outcome mode, the 2nd value to the leftmost D2 outcome node,
    etc.

    scale is used takes an numeric input and is to redefine the size of the canvas window. 
    This allows for adjustment based on different screen sizes. 
    A base scale of 1 is used if no parameter is input. So far, 0.8 seems to be a good catch-all.

    transcoords takes a 1x2 list input, as shown above. It allows for translation in 2d space based
    on the coordinates specified. The way this canvas has been instantiated, a translation of x by 130 pixels
    to the left ensures screen centering. This is the default value and should not be altered without reason.

    line_coords is a dictionary of coordinates to allow line_draw to more easily draw scaled lines along
    those already defined for the tree. Should be inputted as some sort of dictionary, e.g. {a: [x1, y1 x2 y2], b: [x3, y3,...]...}
    Since we need a starting (x,y) pair and ending (x,y) pair, each input should correspond to a vector of length 4

    debug takes a boolean response which is false by default. 
    When true, the function provides some useful debug information, including
    1) console logs of coordinates for C1, D2, and C2 to help with button positioning
    2) a toy decision node ("D5") placed at (0,0) on the coordinate grid to help adjust scaling and sizing.
    */


    //draw nodes (other than end)
    var ctx = canvas.getContext("2d");
    ctx.scale(scale,scale);
    ctx.translate(transcoords[0],transcoords[1]); //allows translation to adjust for screensize if needed. Ideal seems to be (-130, 0) at the moment
    
    // Add counting trial number as a DIY progress bar (JsPsych progress bar isn't the best)
    // In top left of screen: want (0 - trans_x, 0 - trans_y) as coords
    trialText(canvas, trial_num, 0 - transcoords[0], 0 - transcoords[1])
    
    //node set 1
    //modify coordinates with arithmetic to prevent confusion:

    decisionNode(canvas,1,x_base-40, y_base-40); //coordinates should be (750,0)
    chanceNode(canvas,1,x_base-x_move, y_base+(2*y_move)); //(630, 200) (note we double the y_move due to the lines also moving down 80)
    outcomeNode(canvas,OVs[0],x_base+x_move, y_base+(2*y_move)); //(950, 200)

    //node set 2
    //First line set moves down 80 (y+80) and left/right 140 (x+-140) due to the radius of each shape of 40
    //Second line set moves down 80 but left/right 180 to allow more space for end nodes, 40 more x than before
    decisionNode(canvas,2,x_left-40, y_DN2); //line is to (430,320), so square must be drawn at (390,320) (4*ymove = 4*ymove+y_base-40)
    decisionNode(canvas,3,x_right-40, y_DN2); //line is to (830,320), so square must be drawn at (790,320)
    


    //draw lines between nodes
    ctx.beginPath();
    ctx.lineWidth = 2;
    ctx.strokeStyle = "Black";

    //line set 1 (x moving 160)
    ctx.moveTo(lineto_coords.D1_bot[0], lineto_coords.D1_bot[1]); //move to bottom-middle of DN1; center plus an additional 40 y
    ctx.lineTo(lineto_coords.C1_top[0], lineto_coords.C1_top[1]); //(630,160); since we move from bottom of first object, 2*y_base=y_move=80
    ctx.moveTo(lineto_coords.D1_bot[0], lineto_coords.D1_bot[1]);
    ctx.lineTo(lineto_coords.O0_top[0], lineto_coords.O0_top[1]); //(950,160)

    //line set 2 (now x moving 200)
    ctx.moveTo(lineto_coords.C1_bot[0], lineto_coords.C1_bot[1]); //bottom of chance node (630,240) (2*y_base + 2*y_move) = (3*y_move)
    ctx.lineTo(lineto_coords.D2L_top[0], lineto_coords.D2L_top[1]); //(430,320); again, (2*y_base + 3*y_move)
    ctx.moveTo(lineto_coords.C1_bot[0], lineto_coords.C1_bot[1]); 
    ctx.lineTo(lineto_coords.D2R_top[0], lineto_coords.D2R_top[1]); //(830,320). Moves left then right again.

    //line set 3 (now moving x by 80 due to final spacing concerns)
    //First (Leftmost D2)
    ctx.moveTo(lineto_coords.D2L_bot[0], lineto_coords.D2L_bot[1]) //(430, 400)
    ctx.lineTo(lineto_coords.C2LL_top[0], lineto_coords.C2LL_top[1]) //(350,480)
    ctx.moveTo(lineto_coords.D2L_bot[0], lineto_coords.D2L_bot[1])
    ctx.lineTo(lineto_coords.C2LR_top[0], lineto_coords.C2LR_top[1]) //(510,480)

    //Second (Rightmost D2)
    ctx.moveTo(lineto_coords.D2R_bot[0], lineto_coords.D2R_bot[1]) //(830, 400)
    ctx.lineTo(lineto_coords.C2RL_top[0], lineto_coords.C2RL_top[1]) //(750, 480)
    ctx.moveTo(lineto_coords.D2R_bot[0], lineto_coords.D2R_bot[1])
    ctx.lineTo(lineto_coords.C2RR_top[0], lineto_coords.C2RR_top[1]) //(910, 480)

    //ctx.moveTo(750,80);
    //ctx.lineTo(750,160); //for testing purposes; vertical change of 80
    ctx.stroke()

    //end node sets
    //compute translation amounts; since CN is centered at 500,500 (in the function), the top of CN is 500,460
    //x1_shift = x_now - 500 //4 different x values, easier to transfer them from the lineTo's above and -500
    y1_shift = y_end - 460 //i.e. the line ends above the CN, shift it up.

    //end chance nodes for left sides of DN2
    EndNodes(canvas,[2,OVs[1],OVs[2]], x_left-thirdline_x_move-500, y1_shift) 
    EndNodes(canvas,[4,OVs[5],OVs[6]], x_right-thirdline_x_move-500, y1_shift)

    //end chance nodes for right sides of DN2
    EndNodes(canvas, [3,OVs[3],OVs[4]], x_left+thirdline_x_move-500, y1_shift)
    EndNodes(canvas, [5,OVs[7],OVs[8]], x_right+thirdline_x_move-500, y1_shift)

    var n_coords = Object.keys(line_coords).length
    if (n_coords > 0) {// i.e. if coords are inputted
        //we only want to draw a line to the final coordinate, or final 2 coordinates if going through a chance node.
        //All previous coordinates should be colored in instantly to maintain continuity.
        var final_coord = Object.keys(line_coords).slice(-1); // determine final 2 coordinate pairs in the list.

        var n_remaining_coords = n_coords-1; // get number of previously animated segments
        
        var isfinished = true

        if (isfinished == true) {
            draw_line(canvas, [line_coords[final_coord][0], line_coords[final_coord][1]], 
                        [line_coords[final_coord][2], line_coords[final_coord][3]], 10)
                        //last value adjusts animation speed. 10 is seemingly 2x as fast as original value, 20
                        //this doesn't affect rate at which buttons appear, so faster animation doesn't really speed up exp by itself
                        //do we like 10, 20, or somewhere in between?
        }

        if (n_remaining_coords > 0) {
            for (i=0; i<n_remaining_coords; i++) { // stroke, rather than animate/draw, in all previously animated segments
                ctx.beginPath();
                ctx.lineWidth = 4;
                ctx.strokeStyle = path_color;
    
                var key = Object.keys(line_coords)[i]
                ctx.moveTo(line_coords[key][0], line_coords[key][1])
                ctx.lineTo(line_coords[key][2], line_coords[key][3])
                ctx.stroke()
            }
        }
    }

    if (debug==true) {

        // coordinate console logs to test button placements, if needed:
        console.log("outcome X = " + (x_base+x_move-130))
        console.log("outcome Y = " + (y_base+(2*y_move)))

        console.log("DN2 X = " + (x_left-40-130))
        console.log("DN2 Y = " + (4*y_move))

        console.log("y_3 = " + y_end)
        console.log("x_3_left = " + (x_left-thirdline_x_move))
        console.log("x_3_right = " + (x_left+thirdline_x_move))


        //test DN, draw_line to check for spacing
        decisionNode(canvas,5,130,0)
        //draw_line(canvas, [x_base, y_base+40], [x_base-x_move, 2*y_move], 20)
    }

}

function drawDT_CI_nodrawlines(canvas, OVs, trial_num, scale=1, transcoords=[-130,0], line_coords = {}, debug=false) {
    /*
    This function is the same as its original, drawDT_CI, except that it does not
    animate any lines being drawn.

    This function is called so that I can split canvas animations on DT's into 2 segments.

    This function is typically called with, but indepdently of, coinSpin
    */


    //draw nodes (other than end)
    var ctx = canvas.getContext("2d");
    ctx.scale(scale,scale);
    ctx.translate(transcoords[0],transcoords[1]); //allows translation to adjust for screensize if needed. Ideal seems to be (-130, 0) at the moment
    
    // Add counting trial number as a DIY progress bar (JsPsych progress bar isn't the best)
    // In top left of screen: want (0 - trans_x, 0 - trans_y) as coords
    trialText(canvas, trial_num, 0 - transcoords[0], 0 - transcoords[1])

    //node set 1
    //modify coordinates with arithmetic to prevent confusion:

    decisionNode(canvas,1,x_base-40, y_base-40); //coordinates should be (750,0)
    chanceNode(canvas,1,x_base-x_move, y_base+(2*y_move)); //(630, 200) (note we double the y_move due to the lines also moving down 80)
    outcomeNode(canvas,OVs[0],x_base+x_move, y_base+(2*y_move)); //(950, 200)

    //node set 2
    //First line set moves down 80 (y+80) and left/right 140 (x+-140) due to the radius of each shape of 40
    //Second line set moves down 80 but left/right 180 to allow more space for end nodes, 40 more x than before
    decisionNode(canvas,2,x_left-40, y_DN2); //line is to (430,320), so square must be drawn at (390,320) (4*ymove = 4*ymove+y_base-40)
    decisionNode(canvas,3,x_right-40, y_DN2); //line is to (830,320), so square must be drawn at (790,320)
    


    //draw lines between nodes
    ctx.beginPath();
    ctx.lineWidth = 2;
    ctx.strokeStyle = "Black";

    //line set 1 (x moving 160)
    ctx.moveTo(lineto_coords.D1_bot[0], lineto_coords.D1_bot[1]); //move to bottom-middle of DN1; center plus an additional 40 y
    ctx.lineTo(lineto_coords.C1_top[0], lineto_coords.C1_top[1]); //(630,160); since we move from bottom of first object, 2*y_base=y_move=80
    ctx.moveTo(lineto_coords.D1_bot[0], lineto_coords.D1_bot[1]);
    ctx.lineTo(lineto_coords.O0_top[0], lineto_coords.O0_top[1]); //(950,160)

    //line set 2 (now x moving 200)
    ctx.moveTo(lineto_coords.C1_bot[0], lineto_coords.C1_bot[1]); //bottom of chance node (630,240) (2*y_base + 2*y_move) = (3*y_move)
    ctx.lineTo(lineto_coords.D2L_top[0], lineto_coords.D2L_top[1]); //(430,320); again, (2*y_base + 3*y_move)
    ctx.moveTo(lineto_coords.C1_bot[0], lineto_coords.C1_bot[1]); 
    ctx.lineTo(lineto_coords.D2R_top[0], lineto_coords.D2R_top[1]); //(830,320). Moves left then right again.

    //line set 3 (now moving x by 80 due to final spacing concerns)
    //First (Leftmost D2)
    ctx.moveTo(lineto_coords.D2L_bot[0], lineto_coords.D2L_bot[1]) //(430, 400)
    ctx.lineTo(lineto_coords.C2LL_top[0], lineto_coords.C2LL_top[1]) //(350,480)
    ctx.moveTo(lineto_coords.D2L_bot[0], lineto_coords.D2L_bot[1])
    ctx.lineTo(lineto_coords.C2LR_top[0], lineto_coords.C2LR_top[1]) //(510,480)

    //Second (Rightmost D2)
    ctx.moveTo(lineto_coords.D2R_bot[0], lineto_coords.D2R_bot[1]) //(830, 400)
    ctx.lineTo(lineto_coords.C2RL_top[0], lineto_coords.C2RL_top[1]) //(750, 480)
    ctx.moveTo(lineto_coords.D2R_bot[0], lineto_coords.D2R_bot[1])
    ctx.lineTo(lineto_coords.C2RR_top[0], lineto_coords.C2RR_top[1]) //(910, 480)

    //ctx.moveTo(750,80);
    //ctx.lineTo(750,160); //for testing purposes; vertical change of 80
    ctx.stroke()

    //end node sets
    //compute translation amounts; since CN is centered at 500,500 (in the function), the top of CN is 500,460
    //x1_shift = x_now - 500 //4 different x values, easier to transfer them from the lineTo's above and -500
    y1_shift = y_end - 460 //i.e. the line ends above the CN, shift it up.

    //end chance nodes for left sides of DN2
    EndNodes(canvas,[2,OVs[1],OVs[2]], x_left-thirdline_x_move-500, y1_shift) 
    EndNodes(canvas,[4,OVs[5],OVs[6]], x_right-thirdline_x_move-500, y1_shift)

    //end chance nodes for right sides of DN2
    EndNodes(canvas, [3,OVs[3],OVs[4]], x_left+thirdline_x_move-500, y1_shift)
    EndNodes(canvas, [5,OVs[7],OVs[8]], x_right+thirdline_x_move-500, y1_shift)

    var n_coords = Object.keys(line_coords).length
    if (n_coords > 0) {// i.e. if coords are inputted
        //we only want to draw a line to the final coordinate, or final 2 coordinates if going through a chance node.
        //All previous coordinates should be colored in instantly to maintain continuity.

        for (i=0; i<n_coords; i++) { // stroke, rather than animate/draw, in all previously animated segments
            ctx.beginPath();
            ctx.lineWidth = 4;
            ctx.strokeStyle = path_color;

            var key = Object.keys(line_coords)[i]
            ctx.moveTo(line_coords[key][0], line_coords[key][1])
            ctx.lineTo(line_coords[key][2], line_coords[key][3])
            ctx.stroke()
        }
    }
    //init_coinSpin() //can also have coinspin in this function instead of in a timeline variable

    if (debug==true) {

        // coordinate console logs to test button placements, if needed:
        console.log("outcome X = " + (x_base+x_move-130))
        console.log("outcome Y = " + (y_base+(2*y_move)))

        console.log("DN2 X = " + (x_left-40-130))
        console.log("DN2 Y = " + (4*y_move))

        console.log("y_3 = " + y_end)
        console.log("x_3_left = " + (x_left-thirdline_x_move))
        console.log("x_3_right = " + (x_left+thirdline_x_move))


        //test DN, draw_line to check for spacing
        decisionNode(canvas,5,130,0)
        //draw_line(canvas, [x_base, y_base+40], [x_base-x_move, 2*y_move], 20)
    }
}


//randomization (left/right test)
//testing for bias because I am getting many lefts
function JSPRandomSample(n_tests) {
    var wins = 0;
    for (var i = 0; i < n_tests; i++) {
        var outcome = jsPsych.randomization.randomInt(0,1)
        wins += outcome //only increases if outcome is a win
        }
    var losses = n_tests - wins;
    var WL_prop = wins / n_tests;

    return [wins, losses, WL_prop]
    }