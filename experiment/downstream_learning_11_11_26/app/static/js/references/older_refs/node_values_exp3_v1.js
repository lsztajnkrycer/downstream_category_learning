// 9/4/2024
// Script for node values for dynamic decision making trees, experiment 3 (double chance nodes)
// TRIMMED VERSION OF NODE VALUES

/// Global parameters
var base_levels = [24, 34, 44, 54, 64] // possible values assigned to base ON (ON0)
var var_levels = [5, 10, 15, 20] //possible values assigned to +- variation from base ON

/// Example/Practice Stimuli
var traditional_example = [34, 4, 54, 29, 3, 75, 39]; //first choice: 34. Bottom: 4/54, 29; 3/75, 39
var new_example = [34, 4, 54, 28, 30, 7, 71, 35, 43];
var practice_1 = [40, 14, 56, 22, 48, 18, 72, 30, 60];
var practice_2 = [30, 4, 16, 6, 14, 10, 90, 25, 75];
var demo_stim = [{block_00: new_example}];
var practice_stim = [{block_020: practice_1},
                     {block_020: practice_2}];




// original shuffle function taken from old exp.
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

// Fisher-Yates-Durstenfeeld shuffle from https://stackoverflow.com/questions/3718282/javascript-shuffling-objects-inside-an-object-randomize 
function shuffle(sourceArray) {
    for (var i = 0; i < sourceArray.length - 1; i++) {
        var j = i + Math.floor(Math.random() * (sourceArray.length - i));

        var temp = sourceArray[j];
        sourceArray[j] = sourceArray[i];
        sourceArray[i] = temp;
    }
    return sourceArray;
}

// modification to allow for algorithm's use on objects
// note that we actually don't want to shuffle the objects, but rather the values in the objects
function shuffleObject(obj) {
    var obj_length = Object.keys(obj).length
    for (var i = 0; i < obj_length - 1; i++) {
        var j = i + Math.floor(Math.random() * (obj_length - i));

        var temp = obj[j]; // for now this works, if keys were not integers we'd have to do something different
        obj[j] = obj[i];
        obj[i] = temp;
    }
    return obj;
}


function generateReplicatedNodes(base_num, r = 5) {
    //function to generate a balanced set of nodes, with same criteria as in previous experiment
    //base_num takes in a number that determines the relative size of all nodes:
    //1) ON0 takes the value of base_num
    //2) ON3 and 6 (sure outcomes at DN2) differ from ON0 by a certain amount (r)
    //3) Chance nodes at DN2 must have expected value equivalent to ON3, 6

    var ON0 = base_num;

    var sure_ON_good = ON0 + r;
    var sure_ON_bad = ON0 - r;


    var ratio = 7/8; //for now setting ratio to 7/8 to be relatively extreme. Ratio will have to differ between good, bad DNs for both low values to be less than 10

    var ON_good_good = Math.round((2*sure_ON_good)*ratio) //i.e. Good side Chance Node, good outcome
    var ON_good_bad = (2*sure_ON_good) - ON_good_good // Good side CN, bad outcome

    var ON_bad_good = Math.round((2*sure_ON_bad)*ratio) // Bad side CN, good outcome
    var ON_bad_bad = (2*sure_ON_bad) - ON_bad_good // Bad side CN, bad outcome

    var nodes = [ON0, ON_bad_bad, ON_bad_good, sure_ON_bad,
                ON_good_bad, ON_good_good, sure_ON_good] //case 0: bad DN2 left, good right, good CN2 outcomes right in both cases

    //option to set order randomly; won't mess with values, just their positions on the bottom of the tree
    /*
    var order = randomInt(0,7); //determine which order to display nodes
    nodes = reorder(nodes, ON_order_indices[order]) //may have to do this more systematically, but it does work
    */

    return nodes
}

function generateReplicatedNodesExp3(base_num, r = 5) {
    //function to generate a balanced set of nodes for experiment 3
    //base_num takes in a number that determines the relative size of all nodes:
    //1) ON0 takes the value of base_num
    //2) CN2L and R (sure outcomes at DN2) differ from ON0 by a certain amount (r)
    //3) Chance nodes at DN2 must have equal expected value, but differ by a certain factor

    var ON0 = base_num;

    var DN2_EV_good = ON0 + r;
    var DN2_EV_bad = ON0 - r;


    var lratio = 7/8; //Left ratio = extreme;
    var rratio = 3/4; //right ratio = less extreme

    //in (approximate) order of appearance:
    var risky_bad_good = Math.round((2*DN2_EV_bad) * lratio)
    var risky_bad_bad = (2*DN2_EV_bad) - risky_bad_good //bad side DN, bad outcome, risky CN

    var safe_bad_good = Math.round((2*DN2_EV_bad) * rratio)
    var safe_bad_bad = (2*DN2_EV_bad) - safe_bad_good //bad side DN, bad outcome, safe CN

    var risky_good_good = Math.round((2*DN2_EV_good) * lratio) 
    var risky_good_bad = (2*DN2_EV_good) - risky_good_good //good side DN, bad outcome, risky CN

    var safe_good_good = Math.round((2*DN2_EV_good) * rratio) 
    var safe_good_bad = (2*DN2_EV_good) - safe_good_good //good side DN, bad outcome, safe CN

    var nodes = [ON0, risky_bad_bad, risky_bad_good, safe_bad_bad, safe_bad_good,
                risky_good_bad, risky_good_good, safe_good_bad, safe_good_good]

    return nodes
}


/// generate set of stimuli based on pre-assigned levels

//IMPOSE CONSTRAINT: DON'T ALLOW SAME BASE-LEVELS TO FOLLOW EACH OTHER (e.g. can't get 24+-2, followed by 24+-2)
// this can only happen when the last trial in a block is the same as the first trial in the next block

//define nodes in order given by base and variance level
var nodes_noreorder = {}; //array to hold all node value sets for varying levels above, but no reordering (bad always left, good always right)
var counter = 0
var nodes
for (i in base_levels) { //no way to declare variable itself. I guess
    for (j in var_levels) {
        nodes = generateReplicatedNodesExp3(base_levels[i], var_levels[j]);
        nodes_noreorder[counter] = nodes;
        counter += 1;
    }
}
 
//it turns out that shuffling nodes_reorder will change anything generated by it, i.e. shuffled_1 and shuffled_2
//so until I figure out how to fix it, the above method does not work
//I will try altering the values directly and calling them into the print function

function print_nodes(nodes) {
    //prints the set of nodes for a subject so that I can copy and paste them back down (effectively saving them)
    //should look something like the following:
    /*
    0: {block_1: [1 2 3 4 5 6 7], block_2: [1 2 3 4 5 6 7]},
    1: {block_1: [1 2 3 4 5 6 7], block_2: [1 2 3 4 5 6 7]},...
    */
    n = (nodes.length)/2
    var stringy = `[`
    for (i = 0; i < n; i++) {
        b1 = nodes[i] // block 1 values, shortened for readability
        b2 = nodes[i+16] // block 2 values, shortnened for readability
        stringy = `${stringy}\n {block_1: [${b1}], block_2: [${b2}]},`
        //console.log(i+': {block_1: [' + b1 + '], block_2: [' + b2 + ']},')
    }
    stringy = stringy + '\n]'
    return stringy
}

function get_subj_vals() {
    var n = Object.keys(nodes_noreorder).length
    shuffleObject(nodes_noreorder)
    var nodes_list = []
    for (i = 0; i < n; i++) {
        nodes_list.push(nodes_noreorder[i])
    }

    shuffleObject(nodes_noreorder)
    for (i = 0; i < n; i++) {
        nodes_list.push(nodes_noreorder[i])
    }

    var stringy = print_nodes(nodes_list)
    return stringy
}

// 3 block variant (update if needed)
function print_nodes_3block(nodes) {
    //prints the set of nodes for a subject so that I can copy and paste them back down (effectively saving them)
    //should look something like the following:
    /*
    0: {block_1: [1 2 3 4 5 6 7], block_2: [1 2 3 4 5 6 7]},
    1: {block_1: [1 2 3 4 5 6 7], block_2: [1 2 3 4 5 6 7]},...
    */
    var n = (nodes.length)/3
    var stringy = `[`
    for (i = 0; i < n; i++) {
        b1 = nodes[i] // block 1 values, shortened for readability
        b2 = nodes[i + n] // block 2 values, shortened for readability
        b3 = nodes[i + (2*n)] // block 3 values
        stringy = `${stringy}\n {block_1: [${b1}], block_2: [${b2}], block_3: [${b3}]},`
        //console.log(i+': {block_1: [' + b1 + '], block_2: [' + b2 + ']},')
    }
    stringy = stringy + '\n]'
    return stringy
}

function get_subj_vals_3block() {
    var n = Object.keys(nodes_noreorder).length
    // to prevent between-list overlaps: compare first trial of next list to last trial of previous list
    var first_item // last stim of the previous list
    var last_item // first stim of the next list

    shuffleObject(nodes_noreorder)
    var nodes_list = []
    for (i = 0; i < n; i++) { // block 1
        nodes_list.push(nodes_noreorder[i])
    }
    last_item = nodes_noreorder[n-1]


    shuffleObject(nodes_noreorder)
    first_item = nodes_noreorder[1]
    // shouldn't trigger if items aren't equal, but want it to be able to shuffle more than once 
    // in rare cases where the beginning of the list doesn't shuffle. So we use a while loop.
    while (first_item == last_item) { // prevent first item of list 2 from being last item of list 1
        shuffleObject(nodes_noreorder)
        first_item = nodes_noreorder[1]
    } // once re-shuffled (if necessary), continue to record information as normal
    for (i = 0; i < n; i++) { // block 2
        nodes_list.push(nodes_noreorder[i])
    }
    last_item = nodes_noreorder[n-1]


    shuffleObject(nodes_noreorder)
    first_item = nodes_noreorder[1]
    if (first_item == last_item) {
        shuffleObject(nodes_noreorder)
        first_item = nodes_noreorder[1]
    }
    for (i = 0; i < n; i++) { // block 3
        nodes_list.push(nodes_noreorder[i])
    }

    var stringy = print_nodes_3block(nodes_list)
    return stringy
}


function gen_node_set_3block(first_id, last_id) {
    var stringy = `var subj_${first_id} = ${get_subj_vals_3block()}`
    //console.log(stringy)
    for (var i = first_id+1; i<last_id; i++) {
        stringy_2 = `var subj_${i} = ${get_subj_vals_3block()}`
        //console.log(stringy_2)
        stringy = stringy + '\n\n' + stringy_2
    }
    return stringy
}

function printNums(first_num, last_num) {
    //by pushing all numbers to a list, we wind up with a list of a number sequence
    //that cannot be simply copied and pasted. I want a sequence of numbers without
    //any other characters, so I do this as a line-break string
    var stringy = `${first_num}`
    for (var i = first_num+1; i <= last_num; i++) {
        stringy_2 = `${i}`
        stringy = stringy + '\n' + stringy_2
    }
    return stringy
}



/// Subject value sets (by number)
/*Each subject will be assigned a participant number, 
and entering that participant number will select the stimuli for them given below.
By suggestion of Jared: have saved, predefined sets of subject stimuli, don't generate them randomly each time.
*/

/* Alternative option: specify like 50-100 different sets for this and then use a random number
 generator to choose the set randomly. 
 This way, the some subjects will have the same set, but the number of subjects with the same stimuli set will be
 minimal, the assignment of these sets will be random, the order of values within each set is still random,
 and the stimuli are still precomputed such that we can use the set number to reference what each subject had 
 as their stimuli.
 */

 /*
 for (var i = 51; i<80; i++) {
    `var subj_${i} = ${get_subj_vals_3block()}`
 }
 */

//new subj 1: test
var subj_1 = [
    {block_1: [64,15,103,29,89,17,121,34,104], block_2: [54,10,68,19,59,17,121,34,104], block_3: [54,10,68,19,59,17,121,34,104]},
    {block_1: [64,12,86,24,74,20,138,39,119], block_2: [24,2,16,4,14,10,68,19,59], block_3: [64,11,77,22,66,21,147,42,126]},
    {block_1: [34,6,42,12,36,11,77,22,66], block_2: [34,6,42,12,36,11,77,22,66], block_3: [54,8,60,17,51,18,130,37,111]},
    {block_1: [54,11,77,22,66,16,112,32,96], block_2: [64,15,103,29,89,17,121,34,104], block_3: [44,8,60,17,51,13,95,27,81]},
    {block_1: [44,10,68,19,59,12,86,24,74], block_2: [44,10,68,19,59,12,86,24,74], block_3: [54,11,77,22,66,16,112,32,96]},
    {block_1: [24,5,33,9,29,7,51,14,44], block_2: [64,11,77,22,66,21,147,42,126], block_3: [24,5,33,9,29,7,51,14,44]},
    {block_1: [24,3,25,7,21,8,60,17,51], block_2: [44,7,51,14,44,15,103,29,89], block_3: [34,6,42,12,36,11,77,22,66]},
    {block_1: [24,2,16,4,14,10,68,19,59], block_2: [34,7,51,14,44,10,68,19,59], block_3: [44,6,42,12,36,16,112,32,96]},
    {block_1: [34,7,51,14,44,10,68,19,59], block_2: [44,6,42,12,36,16,112,32,96], block_3: [54,12,86,24,74,15,103,29,89]},
    {block_1: [54,12,86,24,74,15,103,29,89], block_2: [24,1,7,2,6,11,77,22,66], block_3: [64,15,103,29,89,17,121,34,104]},
    {block_1: [34,3,25,7,21,13,95,27,81], block_2: [24,5,33,9,29,7,51,14,44], block_3: [44,10,68,19,59,12,86,24,74]},
    {block_1: [34,5,33,9,29,12,86,24,74], block_2: [34,3,25,7,21,13,95,27,81], block_3: [34,5,33,9,29,12,86,24,74]},
    {block_1: [64,13,95,27,81,18,130,37,111], block_2: [44,8,60,17,51,13,95,27,81], block_3: [24,2,16,4,14,10,68,19,59]},
    {block_1: [44,8,60,17,51,13,95,27,81], block_2: [64,12,86,24,74,20,138,39,119], block_3: [44,7,51,14,44,15,103,29,89]},
    {block_1: [44,7,51,14,44,15,103,29,89], block_2: [34,5,33,9,29,12,86,24,74], block_3: [24,3,25,7,21,8,60,17,51]},
    {block_1: [44,6,42,12,36,16,112,32,96], block_2: [64,13,95,27,81,18,130,37,111], block_3: [24,1,7,2,6,11,77,22,66]},
    {block_1: [24,1,7,2,6,11,77,22,66], block_2: [54,11,77,22,66,16,112,32,96], block_3: [64,13,95,27,81,18,130,37,111]},
    {block_1: [64,11,77,22,66,21,147,42,126], block_2: [24,3,25,7,21,8,60,17,51], block_3: [34,3,25,7,21,13,95,27,81]},
    {block_1: [54,10,68,19,59,17,121,34,104], block_2: [54,8,60,17,51,18,130,37,111], block_3: [34,7,51,14,44,10,68,19,59]},
    {block_1: [54,8,60,17,51,18,130,37,111], block_2: [54,12,86,24,74,15,103,29,89], block_3: [64,12,86,24,74,20,138,39,119]},
]

/*
var subj_1 = [
    {block_1: [54,8,60,34,18,130,74], block_2: [44,10,68,39,12,86,49], block_3: [44,10,68,39,12,86,49]},
    {block_1: [44,7,51,29,15,103,59], block_2: [64,12,86,49,20,138,79], block_3: [34,5,33,19,12,86,49]},
    {block_1: [24,1,7,4,11,77,44], block_2: [24,5,33,19,7,51,29], block_3: [54,10,68,39,17,121,69]},
    {block_1: [54,11,77,44,16,112,64], block_2: [34,5,33,19,12,86,49], block_3: [34,6,42,24,11,77,44]},
    {block_1: [34,5,33,19,12,86,49], block_2: [44,8,60,34,13,95,54], block_3: [64,12,86,49,20,138,79]},
    {block_1: [64,11,77,44,21,147,84], block_2: [64,13,95,54,18,130,74], block_3: [34,7,51,29,10,68,39]},
    {block_1: [64,15,103,59,17,121,69], block_2: [64,15,103,59,17,121,69], block_3: [54,8,60,34,18,130,74]},
    {block_1: [64,13,95,54,18,130,74], block_2: [54,11,77,44,16,112,64], block_3: [64,13,95,54,18,130,74]},
    {block_1: [34,3,25,14,13,95,54], block_2: [54,12,86,49,15,103,59], block_3: [64,15,103,59,17,121,69]},
    {block_1: [54,10,68,39,17,121,69], block_2: [34,7,51,29,10,68,39], block_3: [54,12,86,49,15,103,59]},
    {block_1: [54,12,86,49,15,103,59], block_2: [64,11,77,44,21,147,84], block_3: [64,11,77,44,21,147,84]},
    {block_1: [34,7,51,29,10,68,39], block_2: [24,2,16,9,10,68,39], block_3: [24,1,7,4,11,77,44]},
    {block_1: [24,5,33,19,7,51,29], block_2: [44,7,51,29,15,103,59], block_3: [44,7,51,29,15,103,59]},
    {block_1: [24,3,25,14,8,60,34], block_2: [34,3,25,14,13,95,54], block_3: [44,6,42,24,16,112,64]},
    {block_1: [24,2,16,9,10,68,39], block_2: [24,3,25,14,8,60,34], block_3: [24,3,25,14,8,60,34]},
    {block_1: [34,6,42,24,11,77,44], block_2: [44,6,42,24,16,112,64], block_3: [24,5,33,19,7,51,29]},
    {block_1: [64,12,86,49,20,138,79], block_2: [24,1,7,4,11,77,44], block_3: [44,8,60,34,13,95,54]},
    {block_1: [44,6,42,24,16,112,64], block_2: [54,8,60,34,18,130,74], block_3: [34,3,25,14,13,95,54]},
    {block_1: [44,10,68,39,12,86,49], block_2: [54,10,68,39,17,121,69], block_3: [54,11,77,44,16,112,64]},
    {block_1: [44,8,60,34,13,95,54], block_2: [34,6,42,24,11,77,44], block_3: [24,2,16,9,10,68,39]},
]
*/

var subj_2 = [
    {block_1: [64,11,77,44,21,147,84], block_2: [64,11,77,44,21,147,84], block_3: [34,5,33,19,12,86,49]},
    {block_1: [44,8,60,34,13,95,54], block_2: [64,15,103,59,17,121,69], block_3: [34,7,51,29,10,68,39]},
    {block_1: [64,13,95,54,18,130,74], block_2: [34,3,25,14,13,95,54], block_3: [44,7,51,29,15,103,59]},
    {block_1: [54,10,68,39,17,121,69], block_2: [64,13,95,54,18,130,74], block_3: [54,10,68,39,17,121,69]},
    {block_1: [64,15,103,59,17,121,69], block_2: [54,12,86,49,15,103,59], block_3: [54,11,77,44,16,112,64]},
    {block_1: [24,5,33,19,7,51,29], block_2: [64,12,86,49,20,138,79], block_3: [24,1,7,4,11,77,44]},
    {block_1: [64,12,86,49,20,138,79], block_2: [44,7,51,29,15,103,59], block_3: [34,3,25,14,13,95,54]},
    {block_1: [44,7,51,29,15,103,59], block_2: [44,6,42,24,16,112,64], block_3: [64,13,95,54,18,130,74]},
    {block_1: [44,6,42,24,16,112,64], block_2: [44,10,68,39,12,86,49], block_3: [54,8,60,34,18,130,74]},
    {block_1: [24,1,7,4,11,77,44], block_2: [34,6,42,24,11,77,44], block_3: [24,3,25,14,8,60,34]},
    {block_1: [34,5,33,19,12,86,49], block_2: [24,3,25,14,8,60,34], block_3: [34,6,42,24,11,77,44]},
    {block_1: [54,11,77,44,16,112,64], block_2: [54,10,68,39,17,121,69], block_3: [24,2,16,9,10,68,39]},
    {block_1: [54,12,86,49,15,103,59], block_2: [44,8,60,34,13,95,54], block_3: [44,6,42,24,16,112,64]},
    {block_1: [34,6,42,24,11,77,44], block_2: [24,2,16,9,10,68,39], block_3: [44,8,60,34,13,95,54]},
    {block_1: [24,3,25,14,8,60,34], block_2: [54,8,60,34,18,130,74], block_3: [64,12,86,49,20,138,79]},
    {block_1: [44,10,68,39,12,86,49], block_2: [34,5,33,19,12,86,49], block_3: [24,5,33,19,7,51,29]},
    {block_1: [54,8,60,34,18,130,74], block_2: [54,11,77,44,16,112,64], block_3: [64,15,103,59,17,121,69]},
    {block_1: [34,3,25,14,13,95,54], block_2: [34,7,51,29,10,68,39], block_3: [64,11,77,44,21,147,84]},
    {block_1: [34,7,51,29,10,68,39], block_2: [24,1,7,4,11,77,44], block_3: [54,12,86,49,15,103,59]},
    {block_1: [24,2,16,9,10,68,39], block_2: [24,5,33,19,7,51,29], block_3: [44,10,68,39,12,86,49]},
]

var subj_3 = [
    {block_1: [64,12,86,49,20,138,79], block_2: [64,13,95,54,18,130,74], block_3: [64,15,103,59,17,121,69]},
    {block_1: [54,11,77,44,16,112,64], block_2: [54,10,68,39,17,121,69], block_3: [24,3,25,14,8,60,34]},
    {block_1: [54,8,60,34,18,130,74], block_2: [54,12,86,49,15,103,59], block_3: [34,5,33,19,12,86,49]},
    {block_1: [24,2,16,9,10,68,39], block_2: [54,11,77,44,16,112,64], block_3: [44,6,42,24,16,112,64]},
    {block_1: [44,8,60,34,13,95,54], block_2: [24,5,33,19,7,51,29], block_3: [44,7,51,29,15,103,59]},
    {block_1: [34,6,42,24,11,77,44], block_2: [44,6,42,24,16,112,64], block_3: [24,2,16,9,10,68,39]},
    {block_1: [54,12,86,49,15,103,59], block_2: [44,8,60,34,13,95,54], block_3: [54,8,60,34,18,130,74]},
    {block_1: [34,7,51,29,10,68,39], block_2: [34,7,51,29,10,68,39], block_3: [54,12,86,49,15,103,59]},
    {block_1: [44,7,51,29,15,103,59], block_2: [64,12,86,49,20,138,79], block_3: [64,11,77,44,21,147,84]},
    {block_1: [24,5,33,19,7,51,29], block_2: [44,7,51,29,15,103,59], block_3: [64,13,95,54,18,130,74]},
    {block_1: [64,13,95,54,18,130,74], block_2: [24,3,25,14,8,60,34], block_3: [34,6,42,24,11,77,44]},
    {block_1: [64,15,103,59,17,121,69], block_2: [34,3,25,14,13,95,54], block_3: [64,12,86,49,20,138,79]},
    {block_1: [64,11,77,44,21,147,84], block_2: [34,5,33,19,12,86,49], block_3: [34,3,25,14,13,95,54]},
    {block_1: [44,10,68,39,12,86,49], block_2: [54,8,60,34,18,130,74], block_3: [24,5,33,19,7,51,29]},
    {block_1: [54,10,68,39,17,121,69], block_2: [64,11,77,44,21,147,84], block_3: [44,10,68,39,12,86,49]},
    {block_1: [44,6,42,24,16,112,64], block_2: [34,6,42,24,11,77,44], block_3: [54,10,68,39,17,121,69]},
    {block_1: [24,1,7,4,11,77,44], block_2: [64,15,103,59,17,121,69], block_3: [44,8,60,34,13,95,54]},
    {block_1: [34,3,25,14,13,95,54], block_2: [24,1,7,4,11,77,44], block_3: [34,7,51,29,10,68,39]},
    {block_1: [24,3,25,14,8,60,34], block_2: [24,2,16,9,10,68,39], block_3: [24,1,7,4,11,77,44]},
    {block_1: [34,5,33,19,12,86,49], block_2: [44,10,68,39,12,86,49], block_3: [54,11,77,44,16,112,64]},
]

var subj_4 = [
    {block_1: [64,11,77,44,21,147,84], block_2: [24,5,33,19,7,51,29], block_3: [54,8,60,34,18,130,74]},
    {block_1: [44,10,68,39,12,86,49], block_2: [44,10,68,39,12,86,49], block_3: [64,11,77,44,21,147,84]},
    {block_1: [34,3,25,14,13,95,54], block_2: [34,3,25,14,13,95,54], block_3: [34,3,25,14,13,95,54]},
    {block_1: [64,12,86,49,20,138,79], block_2: [64,13,95,54,18,130,74], block_3: [44,7,51,29,15,103,59]},
    {block_1: [34,7,51,29,10,68,39], block_2: [24,2,16,9,10,68,39], block_3: [24,1,7,4,11,77,44]},
    {block_1: [34,6,42,24,11,77,44], block_2: [54,8,60,34,18,130,74], block_3: [44,6,42,24,16,112,64]},
    {block_1: [64,15,103,59,17,121,69], block_2: [54,11,77,44,16,112,64], block_3: [24,5,33,19,7,51,29]},
    {block_1: [64,13,95,54,18,130,74], block_2: [64,11,77,44,21,147,84], block_3: [54,10,68,39,17,121,69]},
    {block_1: [44,8,60,34,13,95,54], block_2: [44,7,51,29,15,103,59], block_3: [34,5,33,19,12,86,49]},
    {block_1: [44,6,42,24,16,112,64], block_2: [34,7,51,29,10,68,39], block_3: [54,11,77,44,16,112,64]},
    {block_1: [54,12,86,49,15,103,59], block_2: [34,6,42,24,11,77,44], block_3: [24,2,16,9,10,68,39]},
    {block_1: [24,1,7,4,11,77,44], block_2: [64,12,86,49,20,138,79], block_3: [34,6,42,24,11,77,44]},
    {block_1: [24,3,25,14,8,60,34], block_2: [44,8,60,34,13,95,54], block_3: [64,15,103,59,17,121,69]},
    {block_1: [54,8,60,34,18,130,74], block_2: [64,15,103,59,17,121,69], block_3: [44,8,60,34,13,95,54]},
    {block_1: [54,10,68,39,17,121,69], block_2: [34,5,33,19,12,86,49], block_3: [64,12,86,49,20,138,79]},
    {block_1: [34,5,33,19,12,86,49], block_2: [44,6,42,24,16,112,64], block_3: [44,10,68,39,12,86,49]},
    {block_1: [54,11,77,44,16,112,64], block_2: [54,10,68,39,17,121,69], block_3: [64,13,95,54,18,130,74]},
    {block_1: [24,5,33,19,7,51,29], block_2: [54,12,86,49,15,103,59], block_3: [34,7,51,29,10,68,39]},
    {block_1: [24,2,16,9,10,68,39], block_2: [24,1,7,4,11,77,44], block_3: [24,3,25,14,8,60,34]},
    {block_1: [44,7,51,29,15,103,59], block_2: [24,3,25,14,8,60,34], block_3: [54,12,86,49,15,103,59]}
]

var subj_5 = [
    {block_1: [64,11,77,44,21,147,84], block_2: [64,13,95,54,18,130,74], block_3: [34,3,25,14,13,95,54]},
    {block_1: [24,1,7,4,11,77,44], block_2: [64,12,86,49,20,138,79], block_3: [24,3,25,14,8,60,34]},
    {block_1: [64,13,95,54,18,130,74], block_2: [24,5,33,19,7,51,29], block_3: [64,13,95,54,18,130,74]},
    {block_1: [54,8,60,34,18,130,74], block_2: [24,1,7,4,11,77,44], block_3: [54,10,68,39,17,121,69]},
    {block_1: [24,2,16,9,10,68,39], block_2: [34,7,51,29,10,68,39], block_3: [44,7,51,29,15,103,59]},
    {block_1: [64,15,103,59,17,121,69], block_2: [64,11,77,44,21,147,84], block_3: [24,5,33,19,7,51,29]},
    {block_1: [44,7,51,29,15,103,59], block_2: [44,8,60,34,13,95,54], block_3: [24,2,16,9,10,68,39]},
    {block_1: [24,3,25,14,8,60,34], block_2: [44,10,68,39,12,86,49], block_3: [64,11,77,44,21,147,84]},
    {block_1: [44,10,68,39,12,86,49], block_2: [24,2,16,9,10,68,39], block_3: [44,10,68,39,12,86,49]},
    {block_1: [44,6,42,24,16,112,64], block_2: [44,6,42,24,16,112,64], block_3: [64,15,103,59,17,121,69]},
    {block_1: [34,5,33,19,12,86,49], block_2: [24,3,25,14,8,60,34], block_3: [54,12,86,49,15,103,59]},
    {block_1: [54,11,77,44,16,112,64], block_2: [34,5,33,19,12,86,49], block_3: [24,1,7,4,11,77,44]},
    {block_1: [34,7,51,29,10,68,39], block_2: [54,11,77,44,16,112,64], block_3: [44,8,60,34,13,95,54]},
    {block_1: [34,6,42,24,11,77,44], block_2: [44,7,51,29,15,103,59], block_3: [34,6,42,24,11,77,44]},
    {block_1: [64,12,86,49,20,138,79], block_2: [34,6,42,24,11,77,44], block_3: [64,12,86,49,20,138,79]},
    {block_1: [44,8,60,34,13,95,54], block_2: [54,8,60,34,18,130,74], block_3: [54,11,77,44,16,112,64]},
    {block_1: [54,12,86,49,15,103,59], block_2: [54,12,86,49,15,103,59], block_3: [44,6,42,24,16,112,64]},
    {block_1: [54,10,68,39,17,121,69], block_2: [54,10,68,39,17,121,69], block_3: [34,5,33,19,12,86,49]},
    {block_1: [34,3,25,14,13,95,54], block_2: [64,15,103,59,17,121,69], block_3: [34,7,51,29,10,68,39]},
    {block_1: [24,5,33,19,7,51,29], block_2: [34,3,25,14,13,95,54], block_3: [54,8,60,34,18,130,74]}
]

var subj_6 = [
    {block_1: [54,12,86,49,15,103,59], block_2: [24,1,7,4,11,77,44], block_3: [54,11,77,44,16,112,64]},
    {block_1: [44,10,68,39,12,86,49], block_2: [54,8,60,34,18,130,74], block_3: [34,3,25,14,13,95,54]},
    {block_1: [24,1,7,4,11,77,44], block_2: [24,5,33,19,7,51,29], block_3: [24,1,7,4,11,77,44]},
    {block_1: [54,10,68,39,17,121,69], block_2: [64,13,95,54,18,130,74], block_3: [24,3,25,14,8,60,34]},
    {block_1: [44,8,60,34,13,95,54], block_2: [64,15,103,59,17,121,69], block_3: [44,10,68,39,12,86,49]},
    {block_1: [54,11,77,44,16,112,64], block_2: [44,10,68,39,12,86,49], block_3: [34,6,42,24,11,77,44]},
    {block_1: [44,6,42,24,16,112,64], block_2: [54,10,68,39,17,121,69], block_3: [64,13,95,54,18,130,74]},
    {block_1: [64,13,95,54,18,130,74], block_2: [44,7,51,29,15,103,59], block_3: [64,11,77,44,21,147,84]},
    {block_1: [34,5,33,19,12,86,49], block_2: [24,2,16,9,10,68,39], block_3: [64,15,103,59,17,121,69]},
    {block_1: [64,12,86,49,20,138,79], block_2: [64,11,77,44,21,147,84], block_3: [44,7,51,29,15,103,59]},
    {block_1: [34,7,51,29,10,68,39], block_2: [54,12,86,49,15,103,59], block_3: [54,8,60,34,18,130,74]},
    {block_1: [34,3,25,14,13,95,54], block_2: [44,6,42,24,16,112,64], block_3: [54,12,86,49,15,103,59]},
    {block_1: [24,5,33,19,7,51,29], block_2: [54,11,77,44,16,112,64], block_3: [44,6,42,24,16,112,64]},
    {block_1: [24,2,16,9,10,68,39], block_2: [24,3,25,14,8,60,34], block_3: [34,5,33,19,12,86,49]},
    {block_1: [54,8,60,34,18,130,74], block_2: [44,8,60,34,13,95,54], block_3: [54,10,68,39,17,121,69]},
    {block_1: [34,6,42,24,11,77,44], block_2: [64,12,86,49,20,138,79], block_3: [24,2,16,9,10,68,39]},
    {block_1: [44,7,51,29,15,103,59], block_2: [34,5,33,19,12,86,49], block_3: [64,12,86,49,20,138,79]},
    {block_1: [24,3,25,14,8,60,34], block_2: [34,7,51,29,10,68,39], block_3: [44,8,60,34,13,95,54]},
    {block_1: [64,11,77,44,21,147,84], block_2: [34,3,25,14,13,95,54], block_3: [34,7,51,29,10,68,39]},
    {block_1: [64,15,103,59,17,121,69], block_2: [34,6,42,24,11,77,44], block_3: [24,5,33,19,7,51,29]}
]

var subj_7 = [
    {block_1: [44,8,60,34,13,95,54], block_2: [54,11,77,44,16,112,64], block_3: [64,11,77,44,21,147,84]},
    {block_1: [54,8,60,34,18,130,74], block_2: [44,8,60,34,13,95,54], block_3: [44,6,42,24,16,112,64]},
    {block_1: [64,15,103,59,17,121,69], block_2: [34,3,25,14,13,95,54], block_3: [24,3,25,14,8,60,34]},
    {block_1: [34,7,51,29,10,68,39], block_2: [44,6,42,24,16,112,64], block_3: [34,7,51,29,10,68,39]},
    {block_1: [24,5,33,19,7,51,29], block_2: [54,8,60,34,18,130,74], block_3: [44,10,68,39,12,86,49]},
    {block_1: [44,10,68,39,12,86,49], block_2: [24,3,25,14,8,60,34], block_3: [24,2,16,9,10,68,39]},
    {block_1: [54,12,86,49,15,103,59], block_2: [64,15,103,59,17,121,69], block_3: [64,13,95,54,18,130,74]},
    {block_1: [24,3,25,14,8,60,34], block_2: [34,5,33,19,12,86,49], block_3: [24,5,33,19,7,51,29]},
    {block_1: [44,7,51,29,15,103,59], block_2: [44,10,68,39,12,86,49], block_3: [54,11,77,44,16,112,64]},
    {block_1: [24,2,16,9,10,68,39], block_2: [34,7,51,29,10,68,39], block_3: [24,1,7,4,11,77,44]},
    {block_1: [64,12,86,49,20,138,79], block_2: [44,7,51,29,15,103,59], block_3: [54,10,68,39,17,121,69]},
    {block_1: [54,11,77,44,16,112,64], block_2: [24,2,16,9,10,68,39], block_3: [44,7,51,29,15,103,59]},
    {block_1: [34,5,33,19,12,86,49], block_2: [24,1,7,4,11,77,44], block_3: [64,15,103,59,17,121,69]},
    {block_1: [44,6,42,24,16,112,64], block_2: [64,13,95,54,18,130,74], block_3: [34,5,33,19,12,86,49]},
    {block_1: [24,1,7,4,11,77,44], block_2: [64,12,86,49,20,138,79], block_3: [34,6,42,24,11,77,44]},
    {block_1: [64,13,95,54,18,130,74], block_2: [24,5,33,19,7,51,29], block_3: [54,12,86,49,15,103,59]},
    {block_1: [34,3,25,14,13,95,54], block_2: [54,12,86,49,15,103,59], block_3: [64,12,86,49,20,138,79]},
    {block_1: [54,10,68,39,17,121,69], block_2: [64,11,77,44,21,147,84], block_3: [34,3,25,14,13,95,54]},
    {block_1: [34,6,42,24,11,77,44], block_2: [34,6,42,24,11,77,44], block_3: [54,8,60,34,18,130,74]},
    {block_1: [64,11,77,44,21,147,84], block_2: [54,10,68,39,17,121,69], block_3: [44,8,60,34,13,95,54]}
]

var subj_8 = [
    {block_1: [24,3,25,14,8,60,34], block_2: [44,6,42,24,16,112,64], block_3: [54,10,68,39,17,121,69]},
    {block_1: [54,11,77,44,16,112,64], block_2: [34,7,51,29,10,68,39], block_3: [44,7,51,29,15,103,59]},
    {block_1: [54,12,86,49,15,103,59], block_2: [24,1,7,4,11,77,44], block_3: [24,2,16,9,10,68,39]},
    {block_1: [44,7,51,29,15,103,59], block_2: [44,8,60,34,13,95,54], block_3: [64,12,86,49,20,138,79]},
    {block_1: [54,10,68,39,17,121,69], block_2: [54,12,86,49,15,103,59], block_3: [24,1,7,4,11,77,44]},
    {block_1: [64,13,95,54,18,130,74], block_2: [64,13,95,54,18,130,74], block_3: [44,6,42,24,16,112,64]},
    {block_1: [34,6,42,24,11,77,44], block_2: [54,11,77,44,16,112,64], block_3: [44,8,60,34,13,95,54]},
    {block_1: [44,8,60,34,13,95,54], block_2: [54,8,60,34,18,130,74], block_3: [64,11,77,44,21,147,84]},
    {block_1: [44,6,42,24,16,112,64], block_2: [34,5,33,19,12,86,49], block_3: [24,3,25,14,8,60,34]},
    {block_1: [64,12,86,49,20,138,79], block_2: [34,6,42,24,11,77,44], block_3: [54,8,60,34,18,130,74]},
    {block_1: [24,2,16,9,10,68,39], block_2: [24,3,25,14,8,60,34], block_3: [34,3,25,14,13,95,54]},
    {block_1: [34,3,25,14,13,95,54], block_2: [24,2,16,9,10,68,39], block_3: [44,10,68,39,12,86,49]},
    {block_1: [44,10,68,39,12,86,49], block_2: [64,15,103,59,17,121,69], block_3: [64,13,95,54,18,130,74]},
    {block_1: [24,1,7,4,11,77,44], block_2: [34,3,25,14,13,95,54], block_3: [64,15,103,59,17,121,69]},
    {block_1: [24,5,33,19,7,51,29], block_2: [64,11,77,44,21,147,84], block_3: [34,6,42,24,11,77,44]},
    {block_1: [34,7,51,29,10,68,39], block_2: [24,5,33,19,7,51,29], block_3: [54,12,86,49,15,103,59]},
    {block_1: [54,8,60,34,18,130,74], block_2: [54,10,68,39,17,121,69], block_3: [34,5,33,19,12,86,49]},
    {block_1: [64,11,77,44,21,147,84], block_2: [44,10,68,39,12,86,49], block_3: [34,7,51,29,10,68,39]},
    {block_1: [64,15,103,59,17,121,69], block_2: [44,7,51,29,15,103,59], block_3: [24,5,33,19,7,51,29]},
    {block_1: [34,5,33,19,12,86,49], block_2: [64,12,86,49,20,138,79], block_3: [54,11,77,44,16,112,64]},
]

var subj_9 = [
    {block_1: [24,1,7,4,11,77,44], block_2: [44,6,42,24,16,112,64], block_3: [54,11,77,44,16,112,64]},
    {block_1: [44,8,60,34,13,95,54], block_2: [54,11,77,44,16,112,64], block_3: [44,10,68,39,12,86,49]},
    {block_1: [44,6,42,24,16,112,64], block_2: [24,3,25,14,8,60,34], block_3: [34,5,33,19,12,86,49]},
    {block_1: [24,3,25,14,8,60,34], block_2: [44,10,68,39,12,86,49], block_3: [44,7,51,29,15,103,59]},
    {block_1: [34,3,25,14,13,95,54], block_2: [54,8,60,34,18,130,74], block_3: [34,3,25,14,13,95,54]},
    {block_1: [24,5,33,19,7,51,29], block_2: [34,6,42,24,11,77,44], block_3: [34,6,42,24,11,77,44]},
    {block_1: [54,11,77,44,16,112,64], block_2: [64,15,103,59,17,121,69], block_3: [64,11,77,44,21,147,84]},
    {block_1: [64,12,86,49,20,138,79], block_2: [34,7,51,29,10,68,39], block_3: [24,2,16,9,10,68,39]},
    {block_1: [24,2,16,9,10,68,39], block_2: [44,8,60,34,13,95,54], block_3: [44,6,42,24,16,112,64]},
    {block_1: [64,15,103,59,17,121,69], block_2: [54,10,68,39,17,121,69], block_3: [54,10,68,39,17,121,69]},
    {block_1: [34,5,33,19,12,86,49], block_2: [24,2,16,9,10,68,39], block_3: [54,12,86,49,15,103,59]},
    {block_1: [44,7,51,29,15,103,59], block_2: [54,12,86,49,15,103,59], block_3: [44,8,60,34,13,95,54]},
    {block_1: [64,11,77,44,21,147,84], block_2: [44,7,51,29,15,103,59], block_3: [64,12,86,49,20,138,79]},
    {block_1: [44,10,68,39,12,86,49], block_2: [24,5,33,19,7,51,29], block_3: [34,7,51,29,10,68,39]},
    {block_1: [54,8,60,34,18,130,74], block_2: [64,13,95,54,18,130,74], block_3: [64,13,95,54,18,130,74]},
    {block_1: [54,10,68,39,17,121,69], block_2: [34,3,25,14,13,95,54], block_3: [54,8,60,34,18,130,74]},
    {block_1: [34,7,51,29,10,68,39], block_2: [24,1,7,4,11,77,44], block_3: [64,15,103,59,17,121,69]},
    {block_1: [64,13,95,54,18,130,74], block_2: [64,11,77,44,21,147,84], block_3: [24,3,25,14,8,60,34]},
    {block_1: [54,12,86,49,15,103,59], block_2: [34,5,33,19,12,86,49], block_3: [24,5,33,19,7,51,29]},
    {block_1: [34,6,42,24,11,77,44], block_2: [64,12,86,49,20,138,79], block_3: [24,1,7,4,11,77,44]},
]

var subj_10 = [
    {block_1: [44,10,68,39,12,86,49], block_2: [54,11,77,44,16,112,64], block_3: [64,12,86,49,20,138,79]},
    {block_1: [54,10,68,39,17,121,69], block_2: [34,3,25,14,13,95,54], block_3: [24,2,16,9,10,68,39]},
    {block_1: [54,11,77,44,16,112,64], block_2: [24,1,7,4,11,77,44], block_3: [44,6,42,24,16,112,64]},
    {block_1: [44,7,51,29,15,103,59], block_2: [34,6,42,24,11,77,44], block_3: [64,13,95,54,18,130,74]},
    {block_1: [54,8,60,34,18,130,74], block_2: [54,8,60,34,18,130,74], block_3: [34,3,25,14,13,95,54]},
    {block_1: [34,7,51,29,10,68,39], block_2: [24,2,16,9,10,68,39], block_3: [34,6,42,24,11,77,44]},
    {block_1: [54,12,86,49,15,103,59], block_2: [34,7,51,29,10,68,39], block_3: [54,11,77,44,16,112,64]},
    {block_1: [34,3,25,14,13,95,54], block_2: [34,5,33,19,12,86,49], block_3: [44,7,51,29,15,103,59]},
    {block_1: [64,11,77,44,21,147,84], block_2: [44,10,68,39,12,86,49], block_3: [44,10,68,39,12,86,49]},
    {block_1: [24,3,25,14,8,60,34], block_2: [44,7,51,29,15,103,59], block_3: [54,8,60,34,18,130,74]},
    {block_1: [34,6,42,24,11,77,44], block_2: [44,6,42,24,16,112,64], block_3: [64,15,103,59,17,121,69]},
    {block_1: [64,12,86,49,20,138,79], block_2: [64,12,86,49,20,138,79], block_3: [34,7,51,29,10,68,39]},
    {block_1: [24,1,7,4,11,77,44], block_2: [64,11,77,44,21,147,84], block_3: [24,1,7,4,11,77,44]},
    {block_1: [44,6,42,24,16,112,64], block_2: [54,12,86,49,15,103,59], block_3: [54,10,68,39,17,121,69]},
    {block_1: [64,13,95,54,18,130,74], block_2: [24,3,25,14,8,60,34], block_3: [24,5,33,19,7,51,29]},
    {block_1: [24,5,33,19,7,51,29], block_2: [54,10,68,39,17,121,69], block_3: [24,3,25,14,8,60,34]},
    {block_1: [34,5,33,19,12,86,49], block_2: [24,5,33,19,7,51,29], block_3: [54,12,86,49,15,103,59]},
    {block_1: [44,8,60,34,13,95,54], block_2: [64,13,95,54,18,130,74], block_3: [44,8,60,34,13,95,54]},
    {block_1: [64,15,103,59,17,121,69], block_2: [44,8,60,34,13,95,54], block_3: [34,5,33,19,12,86,49]},
    {block_1: [24,2,16,9,10,68,39], block_2: [64,15,103,59,17,121,69], block_3: [64,11,77,44,21,147,84]},
]

var subj_11 = [
    {block_1: [44,6,42,24,16,112,64], block_2: [34,3,25,14,13,95,54], block_3: [34,6,42,24,11,77,44]},
    {block_1: [54,10,68,39,17,121,69], block_2: [54,11,77,44,16,112,64], block_3: [34,5,33,19,12,86,49]},
    {block_1: [54,11,77,44,16,112,64], block_2: [54,8,60,34,18,130,74], block_3: [44,7,51,29,15,103,59]},
    {block_1: [24,2,16,9,10,68,39], block_2: [44,7,51,29,15,103,59], block_3: [54,10,68,39,17,121,69]},
    {block_1: [64,15,103,59,17,121,69], block_2: [24,3,25,14,8,60,34], block_3: [24,3,25,14,8,60,34]},
    {block_1: [54,12,86,49,15,103,59], block_2: [54,12,86,49,15,103,59], block_3: [24,5,33,19,7,51,29]},
    {block_1: [44,10,68,39,12,86,49], block_2: [44,8,60,34,13,95,54], block_3: [34,3,25,14,13,95,54]},
    {block_1: [24,5,33,19,7,51,29], block_2: [24,2,16,9,10,68,39], block_3: [44,8,60,34,13,95,54]},
    {block_1: [34,7,51,29,10,68,39], block_2: [64,11,77,44,21,147,84], block_3: [64,11,77,44,21,147,84]},
    {block_1: [64,13,95,54,18,130,74], block_2: [34,6,42,24,11,77,44], block_3: [24,2,16,9,10,68,39]},
    {block_1: [64,12,86,49,20,138,79], block_2: [64,13,95,54,18,130,74], block_3: [44,10,68,39,12,86,49]},
    {block_1: [34,6,42,24,11,77,44], block_2: [24,1,7,4,11,77,44], block_3: [24,1,7,4,11,77,44]},
    {block_1: [34,5,33,19,12,86,49], block_2: [34,7,51,29,10,68,39], block_3: [44,6,42,24,16,112,64]},
    {block_1: [64,11,77,44,21,147,84], block_2: [24,5,33,19,7,51,29], block_3: [64,13,95,54,18,130,74]},
    {block_1: [34,3,25,14,13,95,54], block_2: [64,12,86,49,20,138,79], block_3: [64,15,103,59,17,121,69]},
    {block_1: [54,8,60,34,18,130,74], block_2: [44,6,42,24,16,112,64], block_3: [34,7,51,29,10,68,39]},
    {block_1: [44,8,60,34,13,95,54], block_2: [34,5,33,19,12,86,49], block_3: [64,12,86,49,20,138,79]},
    {block_1: [44,7,51,29,15,103,59], block_2: [54,10,68,39,17,121,69], block_3: [54,11,77,44,16,112,64]},
    {block_1: [24,3,25,14,8,60,34], block_2: [44,10,68,39,12,86,49], block_3: [54,12,86,49,15,103,59]},
    {block_1: [24,1,7,4,11,77,44], block_2: [64,15,103,59,17,121,69], block_3: [54,8,60,34,18,130,74]},
]

var subj_12 = [
    {block_1: [34,7,51,29,10,68,39], block_2: [54,10,68,39,17,121,69], block_3: [64,12,86,49,20,138,79]},
    {block_1: [54,12,86,49,15,103,59], block_2: [34,5,33,19,12,86,49], block_3: [44,8,60,34,13,95,54]},
    {block_1: [24,2,16,9,10,68,39], block_2: [34,3,25,14,13,95,54], block_3: [64,13,95,54,18,130,74]},
    {block_1: [54,10,68,39,17,121,69], block_2: [64,12,86,49,20,138,79], block_3: [24,1,7,4,11,77,44]},
    {block_1: [44,6,42,24,16,112,64], block_2: [24,3,25,14,8,60,34], block_3: [24,2,16,9,10,68,39]},
    {block_1: [34,6,42,24,11,77,44], block_2: [44,8,60,34,13,95,54], block_3: [24,3,25,14,8,60,34]},
    {block_1: [64,11,77,44,21,147,84], block_2: [44,7,51,29,15,103,59], block_3: [34,5,33,19,12,86,49]},
    {block_1: [54,11,77,44,16,112,64], block_2: [54,12,86,49,15,103,59], block_3: [44,6,42,24,16,112,64]},
    {block_1: [34,5,33,19,12,86,49], block_2: [44,6,42,24,16,112,64], block_3: [24,5,33,19,7,51,29]},
    {block_1: [44,7,51,29,15,103,59], block_2: [24,1,7,4,11,77,44], block_3: [34,6,42,24,11,77,44]},
    {block_1: [34,3,25,14,13,95,54], block_2: [64,11,77,44,21,147,84], block_3: [44,7,51,29,15,103,59]},
    {block_1: [24,3,25,14,8,60,34], block_2: [44,10,68,39,12,86,49], block_3: [64,15,103,59,17,121,69]},
    {block_1: [24,1,7,4,11,77,44], block_2: [24,2,16,9,10,68,39], block_3: [54,10,68,39,17,121,69]},
    {block_1: [64,13,95,54,18,130,74], block_2: [24,5,33,19,7,51,29], block_3: [54,11,77,44,16,112,64]},
    {block_1: [44,8,60,34,13,95,54], block_2: [64,15,103,59,17,121,69], block_3: [44,10,68,39,12,86,49]},
    {block_1: [64,12,86,49,20,138,79], block_2: [54,11,77,44,16,112,64], block_3: [54,12,86,49,15,103,59]},
    {block_1: [24,5,33,19,7,51,29], block_2: [54,8,60,34,18,130,74], block_3: [64,11,77,44,21,147,84]},
    {block_1: [64,15,103,59,17,121,69], block_2: [34,6,42,24,11,77,44], block_3: [34,7,51,29,10,68,39]},
    {block_1: [44,10,68,39,12,86,49], block_2: [34,7,51,29,10,68,39], block_3: [34,3,25,14,13,95,54]},
    {block_1: [54,8,60,34,18,130,74], block_2: [64,13,95,54,18,130,74], block_3: [54,8,60,34,18,130,74]},
]

var subj_13 = [
    {block_1: [24,5,33,19,7,51,29], block_2: [44,7,51,29,15,103,59], block_3: [64,12,86,49,20,138,79]},
    {block_1: [34,6,42,24,11,77,44], block_2: [34,7,51,29,10,68,39], block_3: [54,8,60,34,18,130,74]},
    {block_1: [44,7,51,29,15,103,59], block_2: [64,11,77,44,21,147,84], block_3: [24,2,16,9,10,68,39]},
    {block_1: [34,3,25,14,13,95,54], block_2: [24,2,16,9,10,68,39], block_3: [44,6,42,24,16,112,64]},
    {block_1: [54,11,77,44,16,112,64], block_2: [34,6,42,24,11,77,44], block_3: [64,15,103,59,17,121,69]},
    {block_1: [64,15,103,59,17,121,69], block_2: [54,10,68,39,17,121,69], block_3: [44,10,68,39,12,86,49]},
    {block_1: [24,1,7,4,11,77,44], block_2: [54,12,86,49,15,103,59], block_3: [24,3,25,14,8,60,34]},
    {block_1: [54,8,60,34,18,130,74], block_2: [34,5,33,19,12,86,49], block_3: [34,5,33,19,12,86,49]},
    {block_1: [34,5,33,19,12,86,49], block_2: [44,6,42,24,16,112,64], block_3: [24,1,7,4,11,77,44]},
    {block_1: [24,2,16,9,10,68,39], block_2: [34,3,25,14,13,95,54], block_3: [64,11,77,44,21,147,84]},
    {block_1: [44,8,60,34,13,95,54], block_2: [24,3,25,14,8,60,34], block_3: [44,7,51,29,15,103,59]},
    {block_1: [54,12,86,49,15,103,59], block_2: [64,13,95,54,18,130,74], block_3: [64,13,95,54,18,130,74]},
    {block_1: [24,3,25,14,8,60,34], block_2: [64,15,103,59,17,121,69], block_3: [34,3,25,14,13,95,54]},
    {block_1: [44,6,42,24,16,112,64], block_2: [24,5,33,19,7,51,29], block_3: [34,7,51,29,10,68,39]},
    {block_1: [34,7,51,29,10,68,39], block_2: [44,10,68,39,12,86,49], block_3: [54,10,68,39,17,121,69]},
    {block_1: [64,12,86,49,20,138,79], block_2: [54,8,60,34,18,130,74], block_3: [54,12,86,49,15,103,59]},
    {block_1: [64,11,77,44,21,147,84], block_2: [54,11,77,44,16,112,64], block_3: [24,5,33,19,7,51,29]},
    {block_1: [44,10,68,39,12,86,49], block_2: [64,12,86,49,20,138,79], block_3: [54,11,77,44,16,112,64]},
    {block_1: [64,13,95,54,18,130,74], block_2: [24,1,7,4,11,77,44], block_3: [44,8,60,34,13,95,54]},
    {block_1: [54,10,68,39,17,121,69], block_2: [44,8,60,34,13,95,54], block_3: [34,6,42,24,11,77,44]},
]

var subj_14 = [
    {block_1: [54,8,60,34,18,130,74], block_2: [24,2,16,9,10,68,39], block_3: [44,10,68,39,12,86,49]},
    {block_1: [54,12,86,49,15,103,59], block_2: [64,15,103,59,17,121,69], block_3: [34,3,25,14,13,95,54]},
    {block_1: [24,3,25,14,8,60,34], block_2: [34,5,33,19,12,86,49], block_3: [54,10,68,39,17,121,69]},
    {block_1: [64,15,103,59,17,121,69], block_2: [24,5,33,19,7,51,29], block_3: [64,11,77,44,21,147,84]},
    {block_1: [44,6,42,24,16,112,64], block_2: [24,3,25,14,8,60,34], block_3: [34,6,42,24,11,77,44]},
    {block_1: [54,11,77,44,16,112,64], block_2: [24,1,7,4,11,77,44], block_3: [54,11,77,44,16,112,64]},
    {block_1: [24,5,33,19,7,51,29], block_2: [34,6,42,24,11,77,44], block_3: [34,5,33,19,12,86,49]},
    {block_1: [44,10,68,39,12,86,49], block_2: [34,7,51,29,10,68,39], block_3: [44,6,42,24,16,112,64]},
    {block_1: [64,12,86,49,20,138,79], block_2: [54,8,60,34,18,130,74], block_3: [34,7,51,29,10,68,39]},
    {block_1: [24,2,16,9,10,68,39], block_2: [44,6,42,24,16,112,64], block_3: [24,2,16,9,10,68,39]},
    {block_1: [44,8,60,34,13,95,54], block_2: [34,3,25,14,13,95,54], block_3: [64,13,95,54,18,130,74]},
    {block_1: [34,3,25,14,13,95,54], block_2: [44,10,68,39,12,86,49], block_3: [64,12,86,49,20,138,79]},
    {block_1: [64,13,95,54,18,130,74], block_2: [54,11,77,44,16,112,64], block_3: [24,1,7,4,11,77,44]},
    {block_1: [64,11,77,44,21,147,84], block_2: [54,10,68,39,17,121,69], block_3: [24,3,25,14,8,60,34]},
    {block_1: [34,7,51,29,10,68,39], block_2: [64,13,95,54,18,130,74], block_3: [54,12,86,49,15,103,59]},
    {block_1: [34,6,42,24,11,77,44], block_2: [64,12,86,49,20,138,79], block_3: [54,8,60,34,18,130,74]},
    {block_1: [54,10,68,39,17,121,69], block_2: [54,12,86,49,15,103,59], block_3: [44,8,60,34,13,95,54]},
    {block_1: [44,7,51,29,15,103,59], block_2: [44,8,60,34,13,95,54], block_3: [64,15,103,59,17,121,69]},
    {block_1: [24,1,7,4,11,77,44], block_2: [44,7,51,29,15,103,59], block_3: [24,5,33,19,7,51,29]},
    {block_1: [34,5,33,19,12,86,49], block_2: [64,11,77,44,21,147,84], block_3: [44,7,51,29,15,103,59]},
]

var subj_15 = [
    {block_1: [64,11,77,44,21,147,84], block_2: [44,8,60,34,13,95,54], block_3: [34,3,25,14,13,95,54]},
    {block_1: [54,11,77,44,16,112,64], block_2: [34,5,33,19,12,86,49], block_3: [34,6,42,24,11,77,44]},
    {block_1: [24,3,25,14,8,60,34], block_2: [24,1,7,4,11,77,44], block_3: [44,7,51,29,15,103,59]},
    {block_1: [34,3,25,14,13,95,54], block_2: [24,5,33,19,7,51,29], block_3: [44,10,68,39,12,86,49]},
    {block_1: [34,5,33,19,12,86,49], block_2: [64,15,103,59,17,121,69], block_3: [24,5,33,19,7,51,29]},
    {block_1: [64,13,95,54,18,130,74], block_2: [34,6,42,24,11,77,44], block_3: [44,8,60,34,13,95,54]},
    {block_1: [44,10,68,39,12,86,49], block_2: [54,12,86,49,15,103,59], block_3: [54,8,60,34,18,130,74]},
    {block_1: [54,8,60,34,18,130,74], block_2: [24,3,25,14,8,60,34], block_3: [24,3,25,14,8,60,34]},
    {block_1: [64,15,103,59,17,121,69], block_2: [54,11,77,44,16,112,64], block_3: [64,15,103,59,17,121,69]},
    {block_1: [44,7,51,29,15,103,59], block_2: [34,7,51,29,10,68,39], block_3: [34,7,51,29,10,68,39]},
    {block_1: [54,12,86,49,15,103,59], block_2: [54,10,68,39,17,121,69], block_3: [44,6,42,24,16,112,64]},
    {block_1: [24,2,16,9,10,68,39], block_2: [64,11,77,44,21,147,84], block_3: [64,11,77,44,21,147,84]},
    {block_1: [24,5,33,19,7,51,29], block_2: [64,13,95,54,18,130,74], block_3: [24,1,7,4,11,77,44]},
    {block_1: [34,7,51,29,10,68,39], block_2: [44,7,51,29,15,103,59], block_3: [64,12,86,49,20,138,79]},
    {block_1: [34,6,42,24,11,77,44], block_2: [24,2,16,9,10,68,39], block_3: [54,11,77,44,16,112,64]},
    {block_1: [44,8,60,34,13,95,54], block_2: [44,10,68,39,12,86,49], block_3: [54,10,68,39,17,121,69]},
    {block_1: [64,12,86,49,20,138,79], block_2: [54,8,60,34,18,130,74], block_3: [24,2,16,9,10,68,39]},
    {block_1: [54,10,68,39,17,121,69], block_2: [64,12,86,49,20,138,79], block_3: [64,13,95,54,18,130,74]},
    {block_1: [44,6,42,24,16,112,64], block_2: [34,3,25,14,13,95,54], block_3: [54,12,86,49,15,103,59]},
    {block_1: [24,1,7,4,11,77,44], block_2: [44,6,42,24,16,112,64], block_3: [34,5,33,19,12,86,49]},
]

var subj_16 = [
    {block_1: [24,5,33,19,7,51,29], block_2: [64,11,77,44,21,147,84], block_3: [54,10,68,39,17,121,69]},
    {block_1: [34,7,51,29,10,68,39], block_2: [34,5,33,19,12,86,49], block_3: [64,11,77,44,21,147,84]},
    {block_1: [34,6,42,24,11,77,44], block_2: [54,8,60,34,18,130,74], block_3: [24,3,25,14,8,60,34]},
    {block_1: [64,11,77,44,21,147,84], block_2: [44,10,68,39,12,86,49], block_3: [44,6,42,24,16,112,64]},
    {block_1: [64,12,86,49,20,138,79], block_2: [34,3,25,14,13,95,54], block_3: [34,7,51,29,10,68,39]},
    {block_1: [34,3,25,14,13,95,54], block_2: [44,8,60,34,13,95,54], block_3: [24,2,16,9,10,68,39]},
    {block_1: [24,1,7,4,11,77,44], block_2: [54,10,68,39,17,121,69], block_3: [24,5,33,19,7,51,29]},
    {block_1: [34,5,33,19,12,86,49], block_2: [44,6,42,24,16,112,64], block_3: [44,10,68,39,12,86,49]},
    {block_1: [54,12,86,49,15,103,59], block_2: [34,7,51,29,10,68,39], block_3: [34,6,42,24,11,77,44]},
    {block_1: [54,10,68,39,17,121,69], block_2: [24,3,25,14,8,60,34], block_3: [54,8,60,34,18,130,74]},
    {block_1: [64,15,103,59,17,121,69], block_2: [54,11,77,44,16,112,64], block_3: [34,3,25,14,13,95,54]},
    {block_1: [44,6,42,24,16,112,64], block_2: [64,13,95,54,18,130,74], block_3: [64,15,103,59,17,121,69]},
    {block_1: [44,8,60,34,13,95,54], block_2: [24,5,33,19,7,51,29], block_3: [44,7,51,29,15,103,59]},
    {block_1: [54,11,77,44,16,112,64], block_2: [64,15,103,59,17,121,69], block_3: [34,5,33,19,12,86,49]},
    {block_1: [24,3,25,14,8,60,34], block_2: [24,2,16,9,10,68,39], block_3: [54,11,77,44,16,112,64]},
    {block_1: [24,2,16,9,10,68,39], block_2: [54,12,86,49,15,103,59], block_3: [24,1,7,4,11,77,44]},
    {block_1: [54,8,60,34,18,130,74], block_2: [34,6,42,24,11,77,44], block_3: [64,13,95,54,18,130,74]},
    {block_1: [64,13,95,54,18,130,74], block_2: [24,1,7,4,11,77,44], block_3: [64,12,86,49,20,138,79]},
    {block_1: [44,10,68,39,12,86,49], block_2: [64,12,86,49,20,138,79], block_3: [54,12,86,49,15,103,59]},
    {block_1: [44,7,51,29,15,103,59], block_2: [44,7,51,29,15,103,59], block_3: [44,8,60,34,13,95,54]},
]

var subj_17 = [
    {block_1: [54,12,86,49,15,103,59], block_2: [64,11,77,44,21,147,84], block_3: [24,5,33,19,7,51,29]},
    {block_1: [64,13,95,54,18,130,74], block_2: [54,8,60,34,18,130,74], block_3: [34,7,51,29,10,68,39]},
    {block_1: [44,10,68,39,12,86,49], block_2: [34,5,33,19,12,86,49], block_3: [54,8,60,34,18,130,74]},
    {block_1: [34,6,42,24,11,77,44], block_2: [64,15,103,59,17,121,69], block_3: [34,5,33,19,12,86,49]},
    {block_1: [34,5,33,19,12,86,49], block_2: [34,7,51,29,10,68,39], block_3: [24,3,25,14,8,60,34]},
    {block_1: [64,12,86,49,20,138,79], block_2: [44,7,51,29,15,103,59], block_3: [64,13,95,54,18,130,74]},
    {block_1: [24,2,16,9,10,68,39], block_2: [44,8,60,34,13,95,54], block_3: [34,6,42,24,11,77,44]},
    {block_1: [54,11,77,44,16,112,64], block_2: [54,10,68,39,17,121,69], block_3: [24,2,16,9,10,68,39]},
    {block_1: [44,8,60,34,13,95,54], block_2: [24,5,33,19,7,51,29], block_3: [24,1,7,4,11,77,44]},
    {block_1: [54,8,60,34,18,130,74], block_2: [54,11,77,44,16,112,64], block_3: [64,15,103,59,17,121,69]},
    {block_1: [54,10,68,39,17,121,69], block_2: [24,2,16,9,10,68,39], block_3: [64,12,86,49,20,138,79]},
    {block_1: [44,7,51,29,15,103,59], block_2: [24,3,25,14,8,60,34], block_3: [44,6,42,24,16,112,64]},
    {block_1: [64,11,77,44,21,147,84], block_2: [34,3,25,14,13,95,54], block_3: [44,8,60,34,13,95,54]},
    {block_1: [24,3,25,14,8,60,34], block_2: [44,10,68,39,12,86,49], block_3: [54,10,68,39,17,121,69]},
    {block_1: [34,7,51,29,10,68,39], block_2: [54,12,86,49,15,103,59], block_3: [44,7,51,29,15,103,59]},
    {block_1: [34,3,25,14,13,95,54], block_2: [24,1,7,4,11,77,44], block_3: [54,11,77,44,16,112,64]},
    {block_1: [64,15,103,59,17,121,69], block_2: [64,13,95,54,18,130,74], block_3: [54,12,86,49,15,103,59]},
    {block_1: [24,5,33,19,7,51,29], block_2: [44,6,42,24,16,112,64], block_3: [44,10,68,39,12,86,49]},
    {block_1: [24,1,7,4,11,77,44], block_2: [64,12,86,49,20,138,79], block_3: [34,3,25,14,13,95,54]},
    {block_1: [44,6,42,24,16,112,64], block_2: [34,6,42,24,11,77,44], block_3: [64,11,77,44,21,147,84]},
]

var subj_18 = [
    {block_1: [44,7,51,29,15,103,59], block_2: [54,10,68,39,17,121,69], block_3: [64,13,95,54,18,130,74]},
    {block_1: [64,15,103,59,17,121,69], block_2: [64,13,95,54,18,130,74], block_3: [54,8,60,34,18,130,74]},
    {block_1: [54,8,60,34,18,130,74], block_2: [24,2,16,9,10,68,39], block_3: [44,10,68,39,12,86,49]},
    {block_1: [54,12,86,49,15,103,59], block_2: [44,7,51,29,15,103,59], block_3: [34,3,25,14,13,95,54]},
    {block_1: [24,1,7,4,11,77,44], block_2: [44,10,68,39,12,86,49], block_3: [24,5,33,19,7,51,29]},
    {block_1: [24,3,25,14,8,60,34], block_2: [64,12,86,49,20,138,79], block_3: [44,8,60,34,13,95,54]},
    {block_1: [34,6,42,24,11,77,44], block_2: [54,8,60,34,18,130,74], block_3: [54,11,77,44,16,112,64]},
    {block_1: [54,10,68,39,17,121,69], block_2: [24,3,25,14,8,60,34], block_3: [24,2,16,9,10,68,39]},
    {block_1: [54,11,77,44,16,112,64], block_2: [34,5,33,19,12,86,49], block_3: [64,11,77,44,21,147,84]},
    {block_1: [44,6,42,24,16,112,64], block_2: [24,5,33,19,7,51,29], block_3: [34,5,33,19,12,86,49]},
    {block_1: [24,5,33,19,7,51,29], block_2: [64,11,77,44,21,147,84], block_3: [44,7,51,29,15,103,59]},
    {block_1: [24,2,16,9,10,68,39], block_2: [34,3,25,14,13,95,54], block_3: [24,3,25,14,8,60,34]},
    {block_1: [34,5,33,19,12,86,49], block_2: [24,1,7,4,11,77,44], block_3: [64,12,86,49,20,138,79]},
    {block_1: [34,3,25,14,13,95,54], block_2: [44,8,60,34,13,95,54], block_3: [44,6,42,24,16,112,64]},
    {block_1: [64,12,86,49,20,138,79], block_2: [54,11,77,44,16,112,64], block_3: [54,12,86,49,15,103,59]},
    {block_1: [34,7,51,29,10,68,39], block_2: [44,6,42,24,16,112,64], block_3: [64,15,103,59,17,121,69]},
    {block_1: [64,13,95,54,18,130,74], block_2: [34,7,51,29,10,68,39], block_3: [54,10,68,39,17,121,69]},
    {block_1: [44,10,68,39,12,86,49], block_2: [54,12,86,49,15,103,59], block_3: [34,6,42,24,11,77,44]},
    {block_1: [44,8,60,34,13,95,54], block_2: [64,15,103,59,17,121,69], block_3: [24,1,7,4,11,77,44]},
    {block_1: [64,11,77,44,21,147,84], block_2: [34,6,42,24,11,77,44], block_3: [34,7,51,29,10,68,39]},
]

var subj_19 = [
    {block_1: [34,7,51,29,10,68,39], block_2: [54,11,77,44,16,112,64], block_3: [64,11,77,44,21,147,84]},
    {block_1: [24,1,7,4,11,77,44], block_2: [64,15,103,59,17,121,69], block_3: [34,5,33,19,12,86,49]},
    {block_1: [44,7,51,29,15,103,59], block_2: [24,5,33,19,7,51,29], block_3: [24,1,7,4,11,77,44]},
    {block_1: [64,11,77,44,21,147,84], block_2: [64,11,77,44,21,147,84], block_3: [44,10,68,39,12,86,49]},
    {block_1: [64,15,103,59,17,121,69], block_2: [64,12,86,49,20,138,79], block_3: [44,6,42,24,16,112,64]},
    {block_1: [64,13,95,54,18,130,74], block_2: [24,2,16,9,10,68,39], block_3: [24,2,16,9,10,68,39]},
    {block_1: [34,3,25,14,13,95,54], block_2: [44,8,60,34,13,95,54], block_3: [54,12,86,49,15,103,59]},
    {block_1: [34,6,42,24,11,77,44], block_2: [34,3,25,14,13,95,54], block_3: [44,7,51,29,15,103,59]},
    {block_1: [34,5,33,19,12,86,49], block_2: [24,3,25,14,8,60,34], block_3: [64,15,103,59,17,121,69]},
    {block_1: [44,10,68,39,12,86,49], block_2: [64,13,95,54,18,130,74], block_3: [34,6,42,24,11,77,44]},
    {block_1: [24,3,25,14,8,60,34], block_2: [54,12,86,49,15,103,59], block_3: [54,8,60,34,18,130,74]},
    {block_1: [64,12,86,49,20,138,79], block_2: [44,10,68,39,12,86,49], block_3: [54,10,68,39,17,121,69]},
    {block_1: [54,8,60,34,18,130,74], block_2: [24,1,7,4,11,77,44], block_3: [24,3,25,14,8,60,34]},
    {block_1: [24,2,16,9,10,68,39], block_2: [54,10,68,39,17,121,69], block_3: [34,3,25,14,13,95,54]},
    {block_1: [44,6,42,24,16,112,64], block_2: [44,6,42,24,16,112,64], block_3: [44,8,60,34,13,95,54]},
    {block_1: [24,5,33,19,7,51,29], block_2: [34,7,51,29,10,68,39], block_3: [54,11,77,44,16,112,64]},
    {block_1: [54,10,68,39,17,121,69], block_2: [54,8,60,34,18,130,74], block_3: [64,12,86,49,20,138,79]},
    {block_1: [44,8,60,34,13,95,54], block_2: [34,6,42,24,11,77,44], block_3: [64,13,95,54,18,130,74]},
    {block_1: [54,11,77,44,16,112,64], block_2: [34,5,33,19,12,86,49], block_3: [34,7,51,29,10,68,39]},
    {block_1: [54,12,86,49,15,103,59], block_2: [44,7,51,29,15,103,59], block_3: [24,5,33,19,7,51,29]},
]


var subj_20 = [
    {block_1: [44,6,42,24,16,112,64], block_2: [64,15,103,59,17,121,69], block_3: [44,8,60,34,13,95,54]},
    {block_1: [34,5,33,19,12,86,49], block_2: [24,5,33,19,7,51,29], block_3: [24,3,25,14,8,60,34]},
    {block_1: [34,7,51,29,10,68,39], block_2: [34,5,33,19,12,86,49], block_3: [34,5,33,19,12,86,49]},
    {block_1: [64,11,77,44,21,147,84], block_2: [34,6,42,24,11,77,44], block_3: [54,12,86,49,15,103,59]},
    {block_1: [44,7,51,29,15,103,59], block_2: [24,2,16,9,10,68,39], block_3: [64,11,77,44,21,147,84]},
    {block_1: [54,12,86,49,15,103,59], block_2: [44,10,68,39,12,86,49], block_3: [54,8,60,34,18,130,74]},
    {block_1: [44,10,68,39,12,86,49], block_2: [54,8,60,34,18,130,74], block_3: [44,10,68,39,12,86,49]},
    {block_1: [54,8,60,34,18,130,74], block_2: [54,12,86,49,15,103,59], block_3: [54,10,68,39,17,121,69]},
    {block_1: [24,3,25,14,8,60,34], block_2: [44,7,51,29,15,103,59], block_3: [64,13,95,54,18,130,74]},
    {block_1: [64,13,95,54,18,130,74], block_2: [44,8,60,34,13,95,54], block_3: [34,3,25,14,13,95,54]},
    {block_1: [34,6,42,24,11,77,44], block_2: [54,11,77,44,16,112,64], block_3: [64,12,86,49,20,138,79]},
    {block_1: [24,5,33,19,7,51,29], block_2: [24,1,7,4,11,77,44], block_3: [24,5,33,19,7,51,29]},
    {block_1: [64,12,86,49,20,138,79], block_2: [64,13,95,54,18,130,74], block_3: [34,7,51,29,10,68,39]},
    {block_1: [44,8,60,34,13,95,54], block_2: [54,10,68,39,17,121,69], block_3: [54,11,77,44,16,112,64]},
    {block_1: [54,10,68,39,17,121,69], block_2: [64,12,86,49,20,138,79], block_3: [24,1,7,4,11,77,44]},
    {block_1: [34,3,25,14,13,95,54], block_2: [24,3,25,14,8,60,34], block_3: [24,2,16,9,10,68,39]},
    {block_1: [24,1,7,4,11,77,44], block_2: [64,11,77,44,21,147,84], block_3: [44,6,42,24,16,112,64]},
    {block_1: [54,11,77,44,16,112,64], block_2: [44,6,42,24,16,112,64], block_3: [44,7,51,29,15,103,59]},
    {block_1: [64,15,103,59,17,121,69], block_2: [34,3,25,14,13,95,54], block_3: [64,15,103,59,17,121,69]},
    {block_1: [24,2,16,9,10,68,39], block_2: [34,7,51,29,10,68,39], block_3: [34,6,42,24,11,77,44]},
]

var subj_21 = [
    {block_1: [34,3,25,14,13,95,54], block_2: [54,11,77,44,16,112,64], block_3: [54,8,60,34,18,130,74]},
    {block_1: [44,7,51,29,15,103,59], block_2: [24,3,25,14,8,60,34], block_3: [64,15,103,59,17,121,69]},
    {block_1: [54,12,86,49,15,103,59], block_2: [44,7,51,29,15,103,59], block_3: [54,12,86,49,15,103,59]},
    {block_1: [64,13,95,54,18,130,74], block_2: [24,5,33,19,7,51,29], block_3: [24,5,33,19,7,51,29]},
    {block_1: [34,5,33,19,12,86,49], block_2: [64,12,86,49,20,138,79], block_3: [54,10,68,39,17,121,69]},
    {block_1: [34,6,42,24,11,77,44], block_2: [34,3,25,14,13,95,54], block_3: [54,11,77,44,16,112,64]},
    {block_1: [54,8,60,34,18,130,74], block_2: [64,15,103,59,17,121,69], block_3: [34,5,33,19,12,86,49]},
    {block_1: [44,10,68,39,12,86,49], block_2: [64,11,77,44,21,147,84], block_3: [24,3,25,14,8,60,34]},
    {block_1: [24,3,25,14,8,60,34], block_2: [24,1,7,4,11,77,44], block_3: [24,2,16,9,10,68,39]},
    {block_1: [54,10,68,39,17,121,69], block_2: [44,10,68,39,12,86,49], block_3: [64,11,77,44,21,147,84]},
    {block_1: [64,15,103,59,17,121,69], block_2: [44,8,60,34,13,95,54], block_3: [44,8,60,34,13,95,54]},
    {block_1: [44,6,42,24,16,112,64], block_2: [44,6,42,24,16,112,64], block_3: [64,13,95,54,18,130,74]},
    {block_1: [24,5,33,19,7,51,29], block_2: [54,8,60,34,18,130,74], block_3: [64,12,86,49,20,138,79]},
    {block_1: [24,2,16,9,10,68,39], block_2: [54,10,68,39,17,121,69], block_3: [34,3,25,14,13,95,54]},
    {block_1: [44,8,60,34,13,95,54], block_2: [34,5,33,19,12,86,49], block_3: [44,7,51,29,15,103,59]},
    {block_1: [34,7,51,29,10,68,39], block_2: [34,7,51,29,10,68,39], block_3: [44,10,68,39,12,86,49]},
    {block_1: [64,12,86,49,20,138,79], block_2: [54,12,86,49,15,103,59], block_3: [44,6,42,24,16,112,64]},
    {block_1: [54,11,77,44,16,112,64], block_2: [24,2,16,9,10,68,39], block_3: [34,6,42,24,11,77,44]},
    {block_1: [24,1,7,4,11,77,44], block_2: [64,13,95,54,18,130,74], block_3: [34,7,51,29,10,68,39]},
    {block_1: [64,11,77,44,21,147,84], block_2: [34,6,42,24,11,77,44], block_3: [24,1,7,4,11,77,44]},
]

var subj_22 = [
    {block_1: [34,3,25,14,13,95,54], block_2: [64,11,77,44,21,147,84], block_3: [34,6,42,24,11,77,44]},
    {block_1: [64,15,103,59,17,121,69], block_2: [24,5,33,19,7,51,29], block_3: [54,8,60,34,18,130,74]},
    {block_1: [34,5,33,19,12,86,49], block_2: [34,5,33,19,12,86,49], block_3: [44,6,42,24,16,112,64]},
    {block_1: [44,7,51,29,15,103,59], block_2: [44,10,68,39,12,86,49], block_3: [24,1,7,4,11,77,44]},
    {block_1: [64,13,95,54,18,130,74], block_2: [34,3,25,14,13,95,54], block_3: [24,5,33,19,7,51,29]},
    {block_1: [24,3,25,14,8,60,34], block_2: [24,3,25,14,8,60,34], block_3: [54,11,77,44,16,112,64]},
    {block_1: [24,1,7,4,11,77,44], block_2: [24,1,7,4,11,77,44], block_3: [64,15,103,59,17,121,69]},
    {block_1: [64,11,77,44,21,147,84], block_2: [44,8,60,34,13,95,54], block_3: [24,3,25,14,8,60,34]},
    {block_1: [44,8,60,34,13,95,54], block_2: [54,11,77,44,16,112,64], block_3: [34,5,33,19,12,86,49]},
    {block_1: [24,2,16,9,10,68,39], block_2: [64,12,86,49,20,138,79], block_3: [54,12,86,49,15,103,59]},
    {block_1: [54,10,68,39,17,121,69], block_2: [64,15,103,59,17,121,69], block_3: [44,10,68,39,12,86,49]},
    {block_1: [44,6,42,24,16,112,64], block_2: [54,12,86,49,15,103,59], block_3: [64,12,86,49,20,138,79]},
    {block_1: [24,5,33,19,7,51,29], block_2: [54,10,68,39,17,121,69], block_3: [64,13,95,54,18,130,74]},
    {block_1: [54,8,60,34,18,130,74], block_2: [44,6,42,24,16,112,64], block_3: [64,11,77,44,21,147,84]},
    {block_1: [64,12,86,49,20,138,79], block_2: [54,8,60,34,18,130,74], block_3: [34,7,51,29,10,68,39]},
    {block_1: [44,10,68,39,12,86,49], block_2: [64,13,95,54,18,130,74], block_3: [54,10,68,39,17,121,69]},
    {block_1: [54,11,77,44,16,112,64], block_2: [34,6,42,24,11,77,44], block_3: [24,2,16,9,10,68,39]},
    {block_1: [34,7,51,29,10,68,39], block_2: [24,2,16,9,10,68,39], block_3: [34,3,25,14,13,95,54]},
    {block_1: [34,6,42,24,11,77,44], block_2: [44,7,51,29,15,103,59], block_3: [44,7,51,29,15,103,59]},
    {block_1: [54,12,86,49,15,103,59], block_2: [34,7,51,29,10,68,39], block_3: [44,8,60,34,13,95,54]},
]

var subj_23 = [
    {block_1: [64,11,77,44,21,147,84], block_2: [54,11,77,44,16,112,64], block_3: [54,12,86,49,15,103,59]},
    {block_1: [34,3,25,14,13,95,54], block_2: [24,3,25,14,8,60,34], block_3: [34,3,25,14,13,95,54]},
    {block_1: [34,6,42,24,11,77,44], block_2: [54,12,86,49,15,103,59], block_3: [24,1,7,4,11,77,44]},
    {block_1: [44,10,68,39,12,86,49], block_2: [44,6,42,24,16,112,64], block_3: [44,6,42,24,16,112,64]},
    {block_1: [54,12,86,49,15,103,59], block_2: [24,5,33,19,7,51,29], block_3: [54,8,60,34,18,130,74]},
    {block_1: [44,7,51,29,15,103,59], block_2: [24,1,7,4,11,77,44], block_3: [24,2,16,9,10,68,39]},
    {block_1: [64,12,86,49,20,138,79], block_2: [54,10,68,39,17,121,69], block_3: [54,10,68,39,17,121,69]},
    {block_1: [24,1,7,4,11,77,44], block_2: [64,12,86,49,20,138,79], block_3: [44,8,60,34,13,95,54]},
    {block_1: [44,6,42,24,16,112,64], block_2: [34,7,51,29,10,68,39], block_3: [34,7,51,29,10,68,39]},
    {block_1: [54,8,60,34,18,130,74], block_2: [44,7,51,29,15,103,59], block_3: [34,6,42,24,11,77,44]},
    {block_1: [24,3,25,14,8,60,34], block_2: [64,11,77,44,21,147,84], block_3: [24,3,25,14,8,60,34]},
    {block_1: [24,2,16,9,10,68,39], block_2: [24,2,16,9,10,68,39], block_3: [44,7,51,29,15,103,59]},
    {block_1: [64,15,103,59,17,121,69], block_2: [44,8,60,34,13,95,54], block_3: [64,11,77,44,21,147,84]},
    {block_1: [44,8,60,34,13,95,54], block_2: [64,15,103,59,17,121,69], block_3: [64,15,103,59,17,121,69]},
    {block_1: [54,10,68,39,17,121,69], block_2: [44,10,68,39,12,86,49], block_3: [24,5,33,19,7,51,29]},
    {block_1: [34,7,51,29,10,68,39], block_2: [34,5,33,19,12,86,49], block_3: [44,10,68,39,12,86,49]},
    {block_1: [54,11,77,44,16,112,64], block_2: [34,6,42,24,11,77,44], block_3: [64,13,95,54,18,130,74]},
    {block_1: [24,5,33,19,7,51,29], block_2: [54,8,60,34,18,130,74], block_3: [54,11,77,44,16,112,64]},
    {block_1: [64,13,95,54,18,130,74], block_2: [34,3,25,14,13,95,54], block_3: [34,5,33,19,12,86,49]},
    {block_1: [34,5,33,19,12,86,49], block_2: [64,13,95,54,18,130,74], block_3: [64,12,86,49,20,138,79]},
]

var subj_24 = [
    {block_1: [34,7,51,29,10,68,39], block_2: [54,11,77,44,16,112,64], block_3: [24,5,33,19,7,51,29]},
    {block_1: [64,13,95,54,18,130,74], block_2: [54,10,68,39,17,121,69], block_3: [64,13,95,54,18,130,74]},
    {block_1: [24,1,7,4,11,77,44], block_2: [44,6,42,24,16,112,64], block_3: [54,12,86,49,15,103,59]},
    {block_1: [64,12,86,49,20,138,79], block_2: [64,12,86,49,20,138,79], block_3: [54,8,60,34,18,130,74]},
    {block_1: [44,7,51,29,15,103,59], block_2: [44,10,68,39,12,86,49], block_3: [64,12,86,49,20,138,79]},
    {block_1: [24,5,33,19,7,51,29], block_2: [24,3,25,14,8,60,34], block_3: [34,5,33,19,12,86,49]},
    {block_1: [34,6,42,24,11,77,44], block_2: [54,12,86,49,15,103,59], block_3: [44,7,51,29,15,103,59]},
    {block_1: [64,11,77,44,21,147,84], block_2: [54,8,60,34,18,130,74], block_3: [54,10,68,39,17,121,69]},
    {block_1: [54,12,86,49,15,103,59], block_2: [64,11,77,44,21,147,84], block_3: [44,6,42,24,16,112,64]},
    {block_1: [24,3,25,14,8,60,34], block_2: [34,5,33,19,12,86,49], block_3: [24,1,7,4,11,77,44]},
    {block_1: [34,5,33,19,12,86,49], block_2: [24,1,7,4,11,77,44], block_3: [34,7,51,29,10,68,39]},
    {block_1: [44,6,42,24,16,112,64], block_2: [34,6,42,24,11,77,44], block_3: [24,3,25,14,8,60,34]},
    {block_1: [44,8,60,34,13,95,54], block_2: [24,5,33,19,7,51,29], block_3: [64,15,103,59,17,121,69]},
    {block_1: [64,15,103,59,17,121,69], block_2: [64,15,103,59,17,121,69], block_3: [34,3,25,14,13,95,54]},
    {block_1: [34,3,25,14,13,95,54], block_2: [34,3,25,14,13,95,54], block_3: [44,8,60,34,13,95,54]},
    {block_1: [44,10,68,39,12,86,49], block_2: [24,2,16,9,10,68,39], block_3: [64,11,77,44,21,147,84]},
    {block_1: [54,8,60,34,18,130,74], block_2: [44,7,51,29,15,103,59], block_3: [34,6,42,24,11,77,44]},
    {block_1: [54,11,77,44,16,112,64], block_2: [34,7,51,29,10,68,39], block_3: [44,10,68,39,12,86,49]},
    {block_1: [54,10,68,39,17,121,69], block_2: [64,13,95,54,18,130,74], block_3: [54,11,77,44,16,112,64]},
    {block_1: [24,2,16,9,10,68,39], block_2: [44,8,60,34,13,95,54], block_3: [24,2,16,9,10,68,39]},
]

var subj_25 = [
    {block_1: [54,12,86,49,15,103,59], block_2: [64,11,77,44,21,147,84], block_3: [44,8,60,34,13,95,54]},
    {block_1: [34,3,25,14,13,95,54], block_2: [34,3,25,14,13,95,54], block_3: [34,5,33,19,12,86,49]},
    {block_1: [24,2,16,9,10,68,39], block_2: [44,10,68,39,12,86,49], block_3: [24,1,7,4,11,77,44]},
    {block_1: [64,15,103,59,17,121,69], block_2: [24,3,25,14,8,60,34], block_3: [54,10,68,39,17,121,69]},
    {block_1: [54,10,68,39,17,121,69], block_2: [44,7,51,29,15,103,59], block_3: [64,15,103,59,17,121,69]},
    {block_1: [24,1,7,4,11,77,44], block_2: [44,6,42,24,16,112,64], block_3: [24,2,16,9,10,68,39]},
    {block_1: [24,5,33,19,7,51,29], block_2: [24,2,16,9,10,68,39], block_3: [64,13,95,54,18,130,74]},
    {block_1: [44,6,42,24,16,112,64], block_2: [54,10,68,39,17,121,69], block_3: [44,6,42,24,16,112,64]},
    {block_1: [44,7,51,29,15,103,59], block_2: [34,6,42,24,11,77,44], block_3: [34,6,42,24,11,77,44]},
    {block_1: [64,12,86,49,20,138,79], block_2: [54,8,60,34,18,130,74], block_3: [64,12,86,49,20,138,79]},
    {block_1: [34,5,33,19,12,86,49], block_2: [24,1,7,4,11,77,44], block_3: [24,3,25,14,8,60,34]},
    {block_1: [34,6,42,24,11,77,44], block_2: [44,8,60,34,13,95,54], block_3: [54,12,86,49,15,103,59]},
    {block_1: [64,11,77,44,21,147,84], block_2: [34,7,51,29,10,68,39], block_3: [54,8,60,34,18,130,74]},
    {block_1: [54,8,60,34,18,130,74], block_2: [54,11,77,44,16,112,64], block_3: [44,10,68,39,12,86,49]},
    {block_1: [34,7,51,29,10,68,39], block_2: [64,12,86,49,20,138,79], block_3: [64,11,77,44,21,147,84]},
    {block_1: [44,8,60,34,13,95,54], block_2: [24,5,33,19,7,51,29], block_3: [24,5,33,19,7,51,29]},
    {block_1: [44,10,68,39,12,86,49], block_2: [64,13,95,54,18,130,74], block_3: [54,11,77,44,16,112,64]},
    {block_1: [54,11,77,44,16,112,64], block_2: [34,5,33,19,12,86,49], block_3: [34,3,25,14,13,95,54]},
    {block_1: [24,3,25,14,8,60,34], block_2: [54,12,86,49,15,103,59], block_3: [34,7,51,29,10,68,39]},
    {block_1: [64,13,95,54,18,130,74], block_2: [64,15,103,59,17,121,69], block_3: [44,7,51,29,15,103,59]},
]

var subj_26 = [
    {block_1: [54,10,68,39,17,121,69], block_2: [64,11,77,44,21,147,84], block_3: [54,11,77,44,16,112,64]},
    {block_1: [24,1,7,4,11,77,44], block_2: [44,8,60,34,13,95,54], block_3: [54,10,68,39,17,121,69]},
    {block_1: [44,7,51,29,15,103,59], block_2: [64,13,95,54,18,130,74], block_3: [34,5,33,19,12,86,49]},
    {block_1: [34,3,25,14,13,95,54], block_2: [44,6,42,24,16,112,64], block_3: [24,1,7,4,11,77,44]},
    {block_1: [34,6,42,24,11,77,44], block_2: [24,1,7,4,11,77,44], block_3: [24,5,33,19,7,51,29]},
    {block_1: [44,8,60,34,13,95,54], block_2: [54,8,60,34,18,130,74], block_3: [44,6,42,24,16,112,64]},
    {block_1: [64,11,77,44,21,147,84], block_2: [34,3,25,14,13,95,54], block_3: [54,12,86,49,15,103,59]},
    {block_1: [44,10,68,39,12,86,49], block_2: [34,5,33,19,12,86,49], block_3: [54,8,60,34,18,130,74]},
    {block_1: [64,13,95,54,18,130,74], block_2: [64,12,86,49,20,138,79], block_3: [64,13,95,54,18,130,74]},
    {block_1: [44,6,42,24,16,112,64], block_2: [24,5,33,19,7,51,29], block_3: [34,7,51,29,10,68,39]},
    {block_1: [24,5,33,19,7,51,29], block_2: [54,10,68,39,17,121,69], block_3: [34,6,42,24,11,77,44]},
    {block_1: [34,5,33,19,12,86,49], block_2: [34,6,42,24,11,77,44], block_3: [44,7,51,29,15,103,59]},
    {block_1: [64,15,103,59,17,121,69], block_2: [24,2,16,9,10,68,39], block_3: [24,3,25,14,8,60,34]},
    {block_1: [54,8,60,34,18,130,74], block_2: [44,10,68,39,12,86,49], block_3: [34,3,25,14,13,95,54]},
    {block_1: [24,2,16,9,10,68,39], block_2: [24,3,25,14,8,60,34], block_3: [44,10,68,39,12,86,49]},
    {block_1: [64,12,86,49,20,138,79], block_2: [64,15,103,59,17,121,69], block_3: [44,8,60,34,13,95,54]},
    {block_1: [54,11,77,44,16,112,64], block_2: [34,7,51,29,10,68,39], block_3: [64,12,86,49,20,138,79]},
    {block_1: [34,7,51,29,10,68,39], block_2: [54,11,77,44,16,112,64], block_3: [24,2,16,9,10,68,39]},
    {block_1: [24,3,25,14,8,60,34], block_2: [44,7,51,29,15,103,59], block_3: [64,11,77,44,21,147,84]},
    {block_1: [54,12,86,49,15,103,59], block_2: [54,12,86,49,15,103,59], block_3: [64,15,103,59,17,121,69]},
]

var subj_27 = [
    {block_1: [34,7,51,29,10,68,39], block_2: [54,10,68,39,17,121,69], block_3: [24,5,33,19,7,51,29]},
    {block_1: [54,10,68,39,17,121,69], block_2: [64,11,77,44,21,147,84], block_3: [44,6,42,24,16,112,64]},
    {block_1: [24,1,7,4,11,77,44], block_2: [44,6,42,24,16,112,64], block_3: [24,3,25,14,8,60,34]},
    {block_1: [64,15,103,59,17,121,69], block_2: [64,12,86,49,20,138,79], block_3: [44,7,51,29,15,103,59]},
    {block_1: [24,2,16,9,10,68,39], block_2: [34,7,51,29,10,68,39], block_3: [64,15,103,59,17,121,69]},
    {block_1: [44,6,42,24,16,112,64], block_2: [34,3,25,14,13,95,54], block_3: [54,10,68,39,17,121,69]},
    {block_1: [44,7,51,29,15,103,59], block_2: [64,13,95,54,18,130,74], block_3: [54,11,77,44,16,112,64]},
    {block_1: [64,13,95,54,18,130,74], block_2: [24,3,25,14,8,60,34], block_3: [44,8,60,34,13,95,54]},
    {block_1: [44,8,60,34,13,95,54], block_2: [64,15,103,59,17,121,69], block_3: [24,1,7,4,11,77,44]},
    {block_1: [54,12,86,49,15,103,59], block_2: [34,6,42,24,11,77,44], block_3: [44,10,68,39,12,86,49]},
    {block_1: [34,6,42,24,11,77,44], block_2: [44,10,68,39,12,86,49], block_3: [34,5,33,19,12,86,49]},
    {block_1: [44,10,68,39,12,86,49], block_2: [44,7,51,29,15,103,59], block_3: [64,12,86,49,20,138,79]},
    {block_1: [54,11,77,44,16,112,64], block_2: [54,8,60,34,18,130,74], block_3: [64,11,77,44,21,147,84]},
    {block_1: [24,3,25,14,8,60,34], block_2: [44,8,60,34,13,95,54], block_3: [64,13,95,54,18,130,74]},
    {block_1: [64,12,86,49,20,138,79], block_2: [24,2,16,9,10,68,39], block_3: [54,8,60,34,18,130,74]},
    {block_1: [54,8,60,34,18,130,74], block_2: [54,12,86,49,15,103,59], block_3: [34,3,25,14,13,95,54]},
    {block_1: [24,5,33,19,7,51,29], block_2: [34,5,33,19,12,86,49], block_3: [34,6,42,24,11,77,44]},
    {block_1: [34,3,25,14,13,95,54], block_2: [24,1,7,4,11,77,44], block_3: [34,7,51,29,10,68,39]},
    {block_1: [64,11,77,44,21,147,84], block_2: [24,5,33,19,7,51,29], block_3: [24,2,16,9,10,68,39]},
    {block_1: [34,5,33,19,12,86,49], block_2: [54,11,77,44,16,112,64], block_3: [54,12,86,49,15,103,59]},
]

var subj_28 = [
    {block_1: [34,3,25,14,13,95,54], block_2: [64,12,86,49,20,138,79], block_3: [54,12,86,49,15,103,59]},
    {block_1: [64,11,77,44,21,147,84], block_2: [64,13,95,54,18,130,74], block_3: [54,11,77,44,16,112,64]},
    {block_1: [44,8,60,34,13,95,54], block_2: [24,3,25,14,8,60,34], block_3: [44,6,42,24,16,112,64]},
    {block_1: [64,15,103,59,17,121,69], block_2: [44,7,51,29,15,103,59], block_3: [64,15,103,59,17,121,69]},
    {block_1: [24,3,25,14,8,60,34], block_2: [44,8,60,34,13,95,54], block_3: [24,3,25,14,8,60,34]},
    {block_1: [54,11,77,44,16,112,64], block_2: [34,7,51,29,10,68,39], block_3: [24,1,7,4,11,77,44]},
    {block_1: [54,12,86,49,15,103,59], block_2: [24,5,33,19,7,51,29], block_3: [24,5,33,19,7,51,29]},
    {block_1: [54,8,60,34,18,130,74], block_2: [34,5,33,19,12,86,49], block_3: [64,12,86,49,20,138,79]},
    {block_1: [34,7,51,29,10,68,39], block_2: [64,15,103,59,17,121,69], block_3: [34,5,33,19,12,86,49]},
    {block_1: [24,1,7,4,11,77,44], block_2: [54,11,77,44,16,112,64], block_3: [64,11,77,44,21,147,84]},
    {block_1: [44,6,42,24,16,112,64], block_2: [54,10,68,39,17,121,69], block_3: [34,3,25,14,13,95,54]},
    {block_1: [54,10,68,39,17,121,69], block_2: [24,1,7,4,11,77,44], block_3: [54,8,60,34,18,130,74]},
    {block_1: [44,10,68,39,12,86,49], block_2: [24,2,16,9,10,68,39], block_3: [44,7,51,29,15,103,59]},
    {block_1: [64,12,86,49,20,138,79], block_2: [44,10,68,39,12,86,49], block_3: [44,10,68,39,12,86,49]},
    {block_1: [24,2,16,9,10,68,39], block_2: [54,8,60,34,18,130,74], block_3: [44,8,60,34,13,95,54]},
    {block_1: [24,5,33,19,7,51,29], block_2: [34,6,42,24,11,77,44], block_3: [34,7,51,29,10,68,39]},
    {block_1: [64,13,95,54,18,130,74], block_2: [34,3,25,14,13,95,54], block_3: [64,13,95,54,18,130,74]},
    {block_1: [34,6,42,24,11,77,44], block_2: [54,12,86,49,15,103,59], block_3: [54,10,68,39,17,121,69]},
    {block_1: [44,7,51,29,15,103,59], block_2: [44,6,42,24,16,112,64], block_3: [34,6,42,24,11,77,44]},
    {block_1: [34,5,33,19,12,86,49], block_2: [64,11,77,44,21,147,84], block_3: [24,2,16,9,10,68,39]},
]

var subj_29 = [
    {block_1: [24,3,25,14,8,60,34], block_2: [54,8,60,34,18,130,74], block_3: [64,12,86,49,20,138,79]},
    {block_1: [34,7,51,29,10,68,39], block_2: [64,11,77,44,21,147,84], block_3: [34,3,25,14,13,95,54]},
    {block_1: [24,5,33,19,7,51,29], block_2: [24,3,25,14,8,60,34], block_3: [34,7,51,29,10,68,39]},
    {block_1: [34,3,25,14,13,95,54], block_2: [44,10,68,39,12,86,49], block_3: [34,5,33,19,12,86,49]},
    {block_1: [44,7,51,29,15,103,59], block_2: [44,7,51,29,15,103,59], block_3: [44,6,42,24,16,112,64]},
    {block_1: [54,11,77,44,16,112,64], block_2: [34,3,25,14,13,95,54], block_3: [54,11,77,44,16,112,64]},
    {block_1: [54,8,60,34,18,130,74], block_2: [64,13,95,54,18,130,74], block_3: [54,10,68,39,17,121,69]},
    {block_1: [64,13,95,54,18,130,74], block_2: [44,6,42,24,16,112,64], block_3: [24,2,16,9,10,68,39]},
    {block_1: [44,10,68,39,12,86,49], block_2: [34,7,51,29,10,68,39], block_3: [64,11,77,44,21,147,84]},
    {block_1: [44,8,60,34,13,95,54], block_2: [24,5,33,19,7,51,29], block_3: [34,6,42,24,11,77,44]},
    {block_1: [34,6,42,24,11,77,44], block_2: [24,1,7,4,11,77,44], block_3: [24,5,33,19,7,51,29]},
    {block_1: [54,10,68,39,17,121,69], block_2: [64,15,103,59,17,121,69], block_3: [44,7,51,29,15,103,59]},
    {block_1: [24,1,7,4,11,77,44], block_2: [54,11,77,44,16,112,64], block_3: [54,12,86,49,15,103,59]},
    {block_1: [54,12,86,49,15,103,59], block_2: [64,12,86,49,20,138,79], block_3: [44,8,60,34,13,95,54]},
    {block_1: [44,6,42,24,16,112,64], block_2: [54,10,68,39,17,121,69], block_3: [64,13,95,54,18,130,74]},
    {block_1: [64,11,77,44,21,147,84], block_2: [54,12,86,49,15,103,59], block_3: [64,15,103,59,17,121,69]},
    {block_1: [64,12,86,49,20,138,79], block_2: [24,2,16,9,10,68,39], block_3: [54,8,60,34,18,130,74]},
    {block_1: [34,5,33,19,12,86,49], block_2: [44,8,60,34,13,95,54], block_3: [44,10,68,39,12,86,49]},
    {block_1: [64,15,103,59,17,121,69], block_2: [34,6,42,24,11,77,44], block_3: [24,1,7,4,11,77,44]},
    {block_1: [24,2,16,9,10,68,39], block_2: [34,5,33,19,12,86,49], block_3: [24,3,25,14,8,60,34]},
]

var subj_30 = [
    {block_1: [24,3,25,14,8,60,34], block_2: [54,8,60,34,18,130,74], block_3: [64,12,86,49,20,138,79]},
    {block_1: [34,7,51,29,10,68,39], block_2: [64,11,77,44,21,147,84], block_3: [34,3,25,14,13,95,54]},
    {block_1: [24,5,33,19,7,51,29], block_2: [24,3,25,14,8,60,34], block_3: [34,7,51,29,10,68,39]},
    {block_1: [34,3,25,14,13,95,54], block_2: [44,10,68,39,12,86,49], block_3: [34,5,33,19,12,86,49]},
    {block_1: [44,7,51,29,15,103,59], block_2: [44,7,51,29,15,103,59], block_3: [44,6,42,24,16,112,64]},
    {block_1: [54,11,77,44,16,112,64], block_2: [34,3,25,14,13,95,54], block_3: [54,11,77,44,16,112,64]},
    {block_1: [54,8,60,34,18,130,74], block_2: [64,13,95,54,18,130,74], block_3: [54,10,68,39,17,121,69]},
    {block_1: [64,13,95,54,18,130,74], block_2: [44,6,42,24,16,112,64], block_3: [24,2,16,9,10,68,39]},
    {block_1: [44,10,68,39,12,86,49], block_2: [34,7,51,29,10,68,39], block_3: [64,11,77,44,21,147,84]},
    {block_1: [44,8,60,34,13,95,54], block_2: [24,5,33,19,7,51,29], block_3: [34,6,42,24,11,77,44]},
    {block_1: [34,6,42,24,11,77,44], block_2: [24,1,7,4,11,77,44], block_3: [24,5,33,19,7,51,29]},
    {block_1: [54,10,68,39,17,121,69], block_2: [64,15,103,59,17,121,69], block_3: [44,7,51,29,15,103,59]},
    {block_1: [24,1,7,4,11,77,44], block_2: [54,11,77,44,16,112,64], block_3: [54,12,86,49,15,103,59]},
    {block_1: [54,12,86,49,15,103,59], block_2: [64,12,86,49,20,138,79], block_3: [44,8,60,34,13,95,54]},
    {block_1: [44,6,42,24,16,112,64], block_2: [54,10,68,39,17,121,69], block_3: [64,13,95,54,18,130,74]},
    {block_1: [64,11,77,44,21,147,84], block_2: [54,12,86,49,15,103,59], block_3: [64,15,103,59,17,121,69]},
    {block_1: [64,12,86,49,20,138,79], block_2: [24,2,16,9,10,68,39], block_3: [54,8,60,34,18,130,74]},
    {block_1: [34,5,33,19,12,86,49], block_2: [44,8,60,34,13,95,54], block_3: [44,10,68,39,12,86,49]},
    {block_1: [64,15,103,59,17,121,69], block_2: [34,6,42,24,11,77,44], block_3: [24,1,7,4,11,77,44]},
    {block_1: [24,2,16,9,10,68,39], block_2: [34,5,33,19,12,86,49], block_3: [24,3,25,14,8,60,34]},
]

var subj_31 = [
    {block_1: [24,5,33,19,7,51,29], block_2: [44,7,51,29,15,103,59], block_3: [64,13,95,54,18,130,74]},
    {block_1: [64,15,103,59,17,121,69], block_2: [34,7,51,29,10,68,39], block_3: [24,3,25,14,8,60,34]},
    {block_1: [34,6,42,24,11,77,44], block_2: [24,5,33,19,7,51,29], block_3: [54,8,60,34,18,130,74]},
    {block_1: [64,13,95,54,18,130,74], block_2: [24,1,7,4,11,77,44], block_3: [54,12,86,49,15,103,59]},
    {block_1: [24,2,16,9,10,68,39], block_2: [34,6,42,24,11,77,44], block_3: [34,6,42,24,11,77,44]},
    {block_1: [24,1,7,4,11,77,44], block_2: [64,11,77,44,21,147,84], block_3: [44,8,60,34,13,95,54]},
    {block_1: [54,10,68,39,17,121,69], block_2: [64,15,103,59,17,121,69], block_3: [54,10,68,39,17,121,69]},
    {block_1: [44,8,60,34,13,95,54], block_2: [34,3,25,14,13,95,54], block_3: [64,11,77,44,21,147,84]},
    {block_1: [54,12,86,49,15,103,59], block_2: [54,10,68,39,17,121,69], block_3: [54,11,77,44,16,112,64]},
    {block_1: [24,3,25,14,8,60,34], block_2: [64,13,95,54,18,130,74], block_3: [44,6,42,24,16,112,64]},
    {block_1: [64,12,86,49,20,138,79], block_2: [24,3,25,14,8,60,34], block_3: [64,15,103,59,17,121,69]},
    {block_1: [34,7,51,29,10,68,39], block_2: [54,12,86,49,15,103,59], block_3: [24,5,33,19,7,51,29]},
    {block_1: [44,10,68,39,12,86,49], block_2: [24,2,16,9,10,68,39], block_3: [44,10,68,39,12,86,49]},
    {block_1: [54,11,77,44,16,112,64], block_2: [64,12,86,49,20,138,79], block_3: [34,5,33,19,12,86,49]},
    {block_1: [44,7,51,29,15,103,59], block_2: [54,8,60,34,18,130,74], block_3: [34,7,51,29,10,68,39]},
    {block_1: [54,8,60,34,18,130,74], block_2: [34,5,33,19,12,86,49], block_3: [44,7,51,29,15,103,59]},
    {block_1: [64,11,77,44,21,147,84], block_2: [44,10,68,39,12,86,49], block_3: [24,2,16,9,10,68,39]},
    {block_1: [34,3,25,14,13,95,54], block_2: [44,6,42,24,16,112,64], block_3: [24,1,7,4,11,77,44]},
    {block_1: [34,5,33,19,12,86,49], block_2: [44,8,60,34,13,95,54], block_3: [34,3,25,14,13,95,54]},
    {block_1: [44,6,42,24,16,112,64], block_2: [54,11,77,44,16,112,64], block_3: [64,12,86,49,20,138,79]},
]

var subj_32 = [
    {block_1: [24,2,16,9,10,68,39], block_2: [64,11,77,44,21,147,84], block_3: [44,10,68,39,12,86,49]},
    {block_1: [54,11,77,44,16,112,64], block_2: [54,10,68,39,17,121,69], block_3: [54,8,60,34,18,130,74]},
    {block_1: [54,8,60,34,18,130,74], block_2: [54,12,86,49,15,103,59], block_3: [24,5,33,19,7,51,29]},
    {block_1: [64,15,103,59,17,121,69], block_2: [44,6,42,24,16,112,64], block_3: [34,6,42,24,11,77,44]},
    {block_1: [54,10,68,39,17,121,69], block_2: [34,5,33,19,12,86,49], block_3: [44,6,42,24,16,112,64]},
    {block_1: [24,5,33,19,7,51,29], block_2: [64,13,95,54,18,130,74], block_3: [24,3,25,14,8,60,34]},
    {block_1: [24,1,7,4,11,77,44], block_2: [24,5,33,19,7,51,29], block_3: [54,10,68,39,17,121,69]},
    {block_1: [64,13,95,54,18,130,74], block_2: [24,3,25,14,8,60,34], block_3: [54,11,77,44,16,112,64]},
    {block_1: [24,3,25,14,8,60,34], block_2: [54,8,60,34,18,130,74], block_3: [34,7,51,29,10,68,39]},
    {block_1: [64,11,77,44,21,147,84], block_2: [44,7,51,29,15,103,59], block_3: [64,13,95,54,18,130,74]},
    {block_1: [54,12,86,49,15,103,59], block_2: [34,3,25,14,13,95,54], block_3: [24,1,7,4,11,77,44]},
    {block_1: [44,6,42,24,16,112,64], block_2: [34,6,42,24,11,77,44], block_3: [54,12,86,49,15,103,59]},
    {block_1: [44,7,51,29,15,103,59], block_2: [64,15,103,59,17,121,69], block_3: [34,5,33,19,12,86,49]},
    {block_1: [34,6,42,24,11,77,44], block_2: [24,1,7,4,11,77,44], block_3: [64,15,103,59,17,121,69]},
    {block_1: [44,10,68,39,12,86,49], block_2: [64,12,86,49,20,138,79], block_3: [24,2,16,9,10,68,39]},
    {block_1: [34,7,51,29,10,68,39], block_2: [44,10,68,39,12,86,49], block_3: [34,3,25,14,13,95,54]},
    {block_1: [34,3,25,14,13,95,54], block_2: [54,11,77,44,16,112,64], block_3: [64,11,77,44,21,147,84]},
    {block_1: [44,8,60,34,13,95,54], block_2: [24,2,16,9,10,68,39], block_3: [44,8,60,34,13,95,54]},
    {block_1: [34,5,33,19,12,86,49], block_2: [34,7,51,29,10,68,39], block_3: [44,7,51,29,15,103,59]},
    {block_1: [64,12,86,49,20,138,79], block_2: [44,8,60,34,13,95,54], block_3: [64,12,86,49,20,138,79]},
]

var subj_33 = [
    {block_1: [54,10,68,39,17,121,69], block_2: [64,15,103,59,17,121,69], block_3: [64,12,86,49,20,138,79]},
    {block_1: [24,1,7,4,11,77,44], block_2: [44,10,68,39,12,86,49], block_3: [34,7,51,29,10,68,39]},
    {block_1: [64,13,95,54,18,130,74], block_2: [44,7,51,29,15,103,59], block_3: [64,15,103,59,17,121,69]},
    {block_1: [44,6,42,24,16,112,64], block_2: [44,6,42,24,16,112,64], block_3: [44,10,68,39,12,86,49]},
    {block_1: [34,5,33,19,12,86,49], block_2: [54,8,60,34,18,130,74], block_3: [34,6,42,24,11,77,44]},
    {block_1: [44,8,60,34,13,95,54], block_2: [64,13,95,54,18,130,74], block_3: [54,8,60,34,18,130,74]},
    {block_1: [44,10,68,39,12,86,49], block_2: [24,1,7,4,11,77,44], block_3: [24,5,33,19,7,51,29]},
    {block_1: [64,11,77,44,21,147,84], block_2: [54,12,86,49,15,103,59], block_3: [54,11,77,44,16,112,64]},
    {block_1: [54,12,86,49,15,103,59], block_2: [34,3,25,14,13,95,54], block_3: [24,3,25,14,8,60,34]},
    {block_1: [54,8,60,34,18,130,74], block_2: [34,5,33,19,12,86,49], block_3: [34,5,33,19,12,86,49]},
    {block_1: [54,11,77,44,16,112,64], block_2: [34,6,42,24,11,77,44], block_3: [34,3,25,14,13,95,54]},
    {block_1: [64,15,103,59,17,121,69], block_2: [24,5,33,19,7,51,29], block_3: [24,2,16,9,10,68,39]},
    {block_1: [64,12,86,49,20,138,79], block_2: [54,10,68,39,17,121,69], block_3: [54,10,68,39,17,121,69]},
    {block_1: [24,2,16,9,10,68,39], block_2: [54,11,77,44,16,112,64], block_3: [54,12,86,49,15,103,59]},
    {block_1: [34,3,25,14,13,95,54], block_2: [24,3,25,14,8,60,34], block_3: [64,13,95,54,18,130,74]},
    {block_1: [44,7,51,29,15,103,59], block_2: [44,8,60,34,13,95,54], block_3: [44,6,42,24,16,112,64]},
    {block_1: [24,5,33,19,7,51,29], block_2: [64,12,86,49,20,138,79], block_3: [44,8,60,34,13,95,54]},
    {block_1: [34,6,42,24,11,77,44], block_2: [34,7,51,29,10,68,39], block_3: [64,11,77,44,21,147,84]},
    {block_1: [24,3,25,14,8,60,34], block_2: [64,11,77,44,21,147,84], block_3: [24,1,7,4,11,77,44]},
    {block_1: [34,7,51,29,10,68,39], block_2: [24,2,16,9,10,68,39], block_3: [44,7,51,29,15,103,59]},
]

var subj_34 = [
    {block_1: [44,10,68,39,12,86,49], block_2: [34,6,42,24,11,77,44], block_3: [54,11,77,44,16,112,64]},
    {block_1: [24,3,25,14,8,60,34], block_2: [64,15,103,59,17,121,69], block_3: [54,12,86,49,15,103,59]},
    {block_1: [34,6,42,24,11,77,44], block_2: [24,5,33,19,7,51,29], block_3: [24,5,33,19,7,51,29]},
    {block_1: [34,3,25,14,13,95,54], block_2: [24,3,25,14,8,60,34], block_3: [54,10,68,39,17,121,69]},
    {block_1: [34,5,33,19,12,86,49], block_2: [64,12,86,49,20,138,79], block_3: [34,5,33,19,12,86,49]},
    {block_1: [24,2,16,9,10,68,39], block_2: [34,5,33,19,12,86,49], block_3: [44,10,68,39,12,86,49]},
    {block_1: [54,8,60,34,18,130,74], block_2: [44,6,42,24,16,112,64], block_3: [24,2,16,9,10,68,39]},
    {block_1: [44,7,51,29,15,103,59], block_2: [64,13,95,54,18,130,74], block_3: [24,1,7,4,11,77,44]},
    {block_1: [64,12,86,49,20,138,79], block_2: [54,12,86,49,15,103,59], block_3: [44,8,60,34,13,95,54]},
    {block_1: [44,6,42,24,16,112,64], block_2: [34,3,25,14,13,95,54], block_3: [64,15,103,59,17,121,69]},
    {block_1: [64,13,95,54,18,130,74], block_2: [44,8,60,34,13,95,54], block_3: [44,7,51,29,15,103,59]},
    {block_1: [64,15,103,59,17,121,69], block_2: [54,10,68,39,17,121,69], block_3: [34,6,42,24,11,77,44]},
    {block_1: [54,12,86,49,15,103,59], block_2: [44,10,68,39,12,86,49], block_3: [64,13,95,54,18,130,74]},
    {block_1: [54,10,68,39,17,121,69], block_2: [24,2,16,9,10,68,39], block_3: [34,3,25,14,13,95,54]},
    {block_1: [54,11,77,44,16,112,64], block_2: [24,1,7,4,11,77,44], block_3: [64,12,86,49,20,138,79]},
    {block_1: [34,7,51,29,10,68,39], block_2: [54,8,60,34,18,130,74], block_3: [64,11,77,44,21,147,84]},
    {block_1: [64,11,77,44,21,147,84], block_2: [64,11,77,44,21,147,84], block_3: [24,3,25,14,8,60,34]},
    {block_1: [24,5,33,19,7,51,29], block_2: [54,11,77,44,16,112,64], block_3: [54,8,60,34,18,130,74]},
    {block_1: [24,1,7,4,11,77,44], block_2: [34,7,51,29,10,68,39], block_3: [34,7,51,29,10,68,39]},
    {block_1: [44,8,60,34,13,95,54], block_2: [44,7,51,29,15,103,59], block_3: [44,6,42,24,16,112,64]},
]

var subj_35 = [
    {block_1: [54,8,60,34,18,130,74], block_2: [24,3,25,14,8,60,34], block_3: [64,15,103,59,17,121,69]},
    {block_1: [34,6,42,24,11,77,44], block_2: [64,15,103,59,17,121,69], block_3: [34,5,33,19,12,86,49]},
    {block_1: [44,7,51,29,15,103,59], block_2: [24,5,33,19,7,51,29], block_3: [54,11,77,44,16,112,64]},
    {block_1: [24,1,7,4,11,77,44], block_2: [54,8,60,34,18,130,74], block_3: [64,13,95,54,18,130,74]},
    {block_1: [24,5,33,19,7,51,29], block_2: [44,7,51,29,15,103,59], block_3: [34,6,42,24,11,77,44]},
    {block_1: [44,6,42,24,16,112,64], block_2: [64,12,86,49,20,138,79], block_3: [54,8,60,34,18,130,74]},
    {block_1: [54,10,68,39,17,121,69], block_2: [34,5,33,19,12,86,49], block_3: [34,7,51,29,10,68,39]},
    {block_1: [24,2,16,9,10,68,39], block_2: [54,11,77,44,16,112,64], block_3: [64,11,77,44,21,147,84]},
    {block_1: [54,12,86,49,15,103,59], block_2: [24,1,7,4,11,77,44], block_3: [44,10,68,39,12,86,49]},
    {block_1: [44,10,68,39,12,86,49], block_2: [54,12,86,49,15,103,59], block_3: [64,12,86,49,20,138,79]},
    {block_1: [54,11,77,44,16,112,64], block_2: [44,8,60,34,13,95,54], block_3: [24,2,16,9,10,68,39]},
    {block_1: [64,15,103,59,17,121,69], block_2: [64,13,95,54,18,130,74], block_3: [54,12,86,49,15,103,59]},
    {block_1: [34,7,51,29,10,68,39], block_2: [34,7,51,29,10,68,39], block_3: [34,3,25,14,13,95,54]},
    {block_1: [64,13,95,54,18,130,74], block_2: [24,2,16,9,10,68,39], block_3: [44,7,51,29,15,103,59]},
    {block_1: [44,8,60,34,13,95,54], block_2: [44,6,42,24,16,112,64], block_3: [24,3,25,14,8,60,34]},
    {block_1: [34,3,25,14,13,95,54], block_2: [64,11,77,44,21,147,84], block_3: [24,5,33,19,7,51,29]},
    {block_1: [64,12,86,49,20,138,79], block_2: [34,6,42,24,11,77,44], block_3: [54,10,68,39,17,121,69]},
    {block_1: [24,3,25,14,8,60,34], block_2: [34,3,25,14,13,95,54], block_3: [44,8,60,34,13,95,54]},
    {block_1: [64,11,77,44,21,147,84], block_2: [54,10,68,39,17,121,69], block_3: [44,6,42,24,16,112,64]},
    {block_1: [34,5,33,19,12,86,49], block_2: [44,10,68,39,12,86,49], block_3: [24,1,7,4,11,77,44]},
]

var subj_36 = [
    {block_1: [64,11,77,44,21,147,84], block_2: [64,12,86,49,20,138,79], block_3: [54,8,60,34,18,130,74]},
    {block_1: [64,13,95,54,18,130,74], block_2: [24,2,16,9,10,68,39], block_3: [24,3,25,14,8,60,34]},
    {block_1: [64,12,86,49,20,138,79], block_2: [54,11,77,44,16,112,64], block_3: [54,11,77,44,16,112,64]},
    {block_1: [64,15,103,59,17,121,69], block_2: [34,7,51,29,10,68,39], block_3: [44,10,68,39,12,86,49]},
    {block_1: [54,10,68,39,17,121,69], block_2: [24,3,25,14,8,60,34], block_3: [64,12,86,49,20,138,79]},
    {block_1: [44,10,68,39,12,86,49], block_2: [24,5,33,19,7,51,29], block_3: [34,5,33,19,12,86,49]},
    {block_1: [34,5,33,19,12,86,49], block_2: [54,10,68,39,17,121,69], block_3: [44,8,60,34,13,95,54]},
    {block_1: [34,6,42,24,11,77,44], block_2: [44,7,51,29,15,103,59], block_3: [54,10,68,39,17,121,69]},
    {block_1: [34,7,51,29,10,68,39], block_2: [64,15,103,59,17,121,69], block_3: [34,6,42,24,11,77,44]},
    {block_1: [24,3,25,14,8,60,34], block_2: [54,12,86,49,15,103,59], block_3: [34,3,25,14,13,95,54]},
    {block_1: [44,8,60,34,13,95,54], block_2: [64,11,77,44,21,147,84], block_3: [24,2,16,9,10,68,39]},
    {block_1: [24,1,7,4,11,77,44], block_2: [24,1,7,4,11,77,44], block_3: [24,5,33,19,7,51,29]},
    {block_1: [24,2,16,9,10,68,39], block_2: [44,10,68,39,12,86,49], block_3: [54,12,86,49,15,103,59]},
    {block_1: [44,6,42,24,16,112,64], block_2: [64,13,95,54,18,130,74], block_3: [44,6,42,24,16,112,64]},
    {block_1: [54,11,77,44,16,112,64], block_2: [34,5,33,19,12,86,49], block_3: [64,15,103,59,17,121,69]},
    {block_1: [54,12,86,49,15,103,59], block_2: [34,6,42,24,11,77,44], block_3: [64,11,77,44,21,147,84]},
    {block_1: [54,8,60,34,18,130,74], block_2: [34,3,25,14,13,95,54], block_3: [64,13,95,54,18,130,74]},
    {block_1: [24,5,33,19,7,51,29], block_2: [54,8,60,34,18,130,74], block_3: [44,7,51,29,15,103,59]},
    {block_1: [34,3,25,14,13,95,54], block_2: [44,6,42,24,16,112,64], block_3: [24,1,7,4,11,77,44]},
    {block_1: [44,7,51,29,15,103,59], block_2: [44,8,60,34,13,95,54], block_3: [34,7,51,29,10,68,39]},
]

var subj_37 = [
    {block_1: [64,13,95,54,18,130,74], block_2: [64,11,77,44,21,147,84], block_3: [64,15,103,59,17,121,69]},
    {block_1: [54,10,68,39,17,121,69], block_2: [34,7,51,29,10,68,39], block_3: [44,7,51,29,15,103,59]},
    {block_1: [24,5,33,19,7,51,29], block_2: [44,6,42,24,16,112,64], block_3: [24,1,7,4,11,77,44]},
    {block_1: [64,12,86,49,20,138,79], block_2: [54,10,68,39,17,121,69], block_3: [34,3,25,14,13,95,54]},
    {block_1: [44,6,42,24,16,112,64], block_2: [34,3,25,14,13,95,54], block_3: [64,12,86,49,20,138,79]},
    {block_1: [64,15,103,59,17,121,69], block_2: [44,8,60,34,13,95,54], block_3: [24,2,16,9,10,68,39]},
    {block_1: [34,7,51,29,10,68,39], block_2: [44,10,68,39,12,86,49], block_3: [34,6,42,24,11,77,44]},
    {block_1: [54,11,77,44,16,112,64], block_2: [24,1,7,4,11,77,44], block_3: [54,8,60,34,18,130,74]},
    {block_1: [24,2,16,9,10,68,39], block_2: [24,3,25,14,8,60,34], block_3: [34,7,51,29,10,68,39]},
    {block_1: [64,11,77,44,21,147,84], block_2: [34,5,33,19,12,86,49], block_3: [44,8,60,34,13,95,54]},
    {block_1: [54,12,86,49,15,103,59], block_2: [24,5,33,19,7,51,29], block_3: [54,11,77,44,16,112,64]},
    {block_1: [24,3,25,14,8,60,34], block_2: [64,13,95,54,18,130,74], block_3: [34,5,33,19,12,86,49]},
    {block_1: [34,3,25,14,13,95,54], block_2: [54,11,77,44,16,112,64], block_3: [64,11,77,44,21,147,84]},
    {block_1: [44,7,51,29,15,103,59], block_2: [64,12,86,49,20,138,79], block_3: [24,3,25,14,8,60,34]},
    {block_1: [34,6,42,24,11,77,44], block_2: [54,12,86,49,15,103,59], block_3: [44,6,42,24,16,112,64]},
    {block_1: [24,1,7,4,11,77,44], block_2: [34,6,42,24,11,77,44], block_3: [64,13,95,54,18,130,74]},
    {block_1: [44,10,68,39,12,86,49], block_2: [54,8,60,34,18,130,74], block_3: [44,10,68,39,12,86,49]},
    {block_1: [54,8,60,34,18,130,74], block_2: [44,7,51,29,15,103,59], block_3: [24,5,33,19,7,51,29]},
    {block_1: [34,5,33,19,12,86,49], block_2: [64,15,103,59,17,121,69], block_3: [54,12,86,49,15,103,59]},
    {block_1: [44,8,60,34,13,95,54], block_2: [24,2,16,9,10,68,39], block_3: [54,10,68,39,17,121,69]},
]

var subj_38 = [
    {block_1: [24,5,33,19,7,51,29], block_2: [24,5,33,19,7,51,29], block_3: [64,15,103,59,17,121,69]},
    {block_1: [54,11,77,44,16,112,64], block_2: [44,10,68,39,12,86,49], block_3: [54,8,60,34,18,130,74]},
    {block_1: [54,10,68,39,17,121,69], block_2: [24,2,16,9,10,68,39], block_3: [34,5,33,19,12,86,49]},
    {block_1: [34,5,33,19,12,86,49], block_2: [34,3,25,14,13,95,54], block_3: [24,2,16,9,10,68,39]},
    {block_1: [24,1,7,4,11,77,44], block_2: [54,12,86,49,15,103,59], block_3: [54,12,86,49,15,103,59]},
    {block_1: [44,7,51,29,15,103,59], block_2: [54,11,77,44,16,112,64], block_3: [34,3,25,14,13,95,54]},
    {block_1: [54,12,86,49,15,103,59], block_2: [34,6,42,24,11,77,44], block_3: [44,8,60,34,13,95,54]},
    {block_1: [24,2,16,9,10,68,39], block_2: [64,15,103,59,17,121,69], block_3: [64,11,77,44,21,147,84]},
    {block_1: [44,8,60,34,13,95,54], block_2: [44,6,42,24,16,112,64], block_3: [44,10,68,39,12,86,49]},
    {block_1: [64,12,86,49,20,138,79], block_2: [24,3,25,14,8,60,34], block_3: [34,7,51,29,10,68,39]},
    {block_1: [64,13,95,54,18,130,74], block_2: [44,7,51,29,15,103,59], block_3: [64,13,95,54,18,130,74]},
    {block_1: [64,15,103,59,17,121,69], block_2: [64,11,77,44,21,147,84], block_3: [54,10,68,39,17,121,69]},
    {block_1: [34,3,25,14,13,95,54], block_2: [54,10,68,39,17,121,69], block_3: [44,7,51,29,15,103,59]},
    {block_1: [44,6,42,24,16,112,64], block_2: [34,5,33,19,12,86,49], block_3: [54,11,77,44,16,112,64]},
    {block_1: [54,8,60,34,18,130,74], block_2: [64,12,86,49,20,138,79], block_3: [34,6,42,24,11,77,44]},
    {block_1: [34,6,42,24,11,77,44], block_2: [54,8,60,34,18,130,74], block_3: [44,6,42,24,16,112,64]},
    {block_1: [24,3,25,14,8,60,34], block_2: [44,8,60,34,13,95,54], block_3: [24,3,25,14,8,60,34]},
    {block_1: [44,10,68,39,12,86,49], block_2: [24,1,7,4,11,77,44], block_3: [64,12,86,49,20,138,79]},
    {block_1: [64,11,77,44,21,147,84], block_2: [34,7,51,29,10,68,39], block_3: [24,1,7,4,11,77,44]},
    {block_1: [34,7,51,29,10,68,39], block_2: [64,13,95,54,18,130,74], block_3: [24,5,33,19,7,51,29]},
]

var subj_39 = [
    {block_1: [24,3,25,14,8,60,34], block_2: [64,12,86,49,20,138,79], block_3: [44,7,51,29,15,103,59]},
    {block_1: [54,12,86,49,15,103,59], block_2: [34,7,51,29,10,68,39], block_3: [64,12,86,49,20,138,79]},
    {block_1: [44,8,60,34,13,95,54], block_2: [34,5,33,19,12,86,49], block_3: [34,5,33,19,12,86,49]},
    {block_1: [44,7,51,29,15,103,59], block_2: [44,7,51,29,15,103,59], block_3: [34,7,51,29,10,68,39]},
    {block_1: [34,5,33,19,12,86,49], block_2: [44,6,42,24,16,112,64], block_3: [34,6,42,24,11,77,44]},
    {block_1: [34,7,51,29,10,68,39], block_2: [34,6,42,24,11,77,44], block_3: [24,3,25,14,8,60,34]},
    {block_1: [64,12,86,49,20,138,79], block_2: [24,1,7,4,11,77,44], block_3: [24,1,7,4,11,77,44]},
    {block_1: [54,8,60,34,18,130,74], block_2: [34,3,25,14,13,95,54], block_3: [44,6,42,24,16,112,64]},
    {block_1: [64,13,95,54,18,130,74], block_2: [64,11,77,44,21,147,84], block_3: [54,11,77,44,16,112,64]},
    {block_1: [64,11,77,44,21,147,84], block_2: [54,11,77,44,16,112,64], block_3: [44,10,68,39,12,86,49]},
    {block_1: [24,1,7,4,11,77,44], block_2: [24,3,25,14,8,60,34], block_3: [44,8,60,34,13,95,54]},
    {block_1: [24,5,33,19,7,51,29], block_2: [54,10,68,39,17,121,69], block_3: [64,15,103,59,17,121,69]},
    {block_1: [34,3,25,14,13,95,54], block_2: [54,12,86,49,15,103,59], block_3: [34,3,25,14,13,95,54]},
    {block_1: [54,11,77,44,16,112,64], block_2: [64,13,95,54,18,130,74], block_3: [24,5,33,19,7,51,29]},
    {block_1: [34,6,42,24,11,77,44], block_2: [24,2,16,9,10,68,39], block_3: [24,2,16,9,10,68,39]},
    {block_1: [44,10,68,39,12,86,49], block_2: [24,5,33,19,7,51,29], block_3: [54,8,60,34,18,130,74]},
    {block_1: [64,15,103,59,17,121,69], block_2: [44,8,60,34,13,95,54], block_3: [64,11,77,44,21,147,84]},
    {block_1: [24,2,16,9,10,68,39], block_2: [54,8,60,34,18,130,74], block_3: [64,13,95,54,18,130,74]},
    {block_1: [44,6,42,24,16,112,64], block_2: [64,15,103,59,17,121,69], block_3: [54,12,86,49,15,103,59]},
    {block_1: [54,10,68,39,17,121,69], block_2: [44,10,68,39,12,86,49], block_3: [54,10,68,39,17,121,69]},
]

var subj_40 = [
    {block_1: [24,3,25,14,8,60,34], block_2: [64,11,77,44,21,147,84], block_3: [44,8,60,34,13,95,54]},
    {block_1: [44,6,42,24,16,112,64], block_2: [24,3,25,14,8,60,34], block_3: [34,5,33,19,12,86,49]},
    {block_1: [44,7,51,29,15,103,59], block_2: [54,12,86,49,15,103,59], block_3: [24,5,33,19,7,51,29]},
    {block_1: [34,5,33,19,12,86,49], block_2: [54,11,77,44,16,112,64], block_3: [64,11,77,44,21,147,84]},
    {block_1: [24,5,33,19,7,51,29], block_2: [34,6,42,24,11,77,44], block_3: [54,12,86,49,15,103,59]},
    {block_1: [54,12,86,49,15,103,59], block_2: [34,3,25,14,13,95,54], block_3: [54,8,60,34,18,130,74]},
    {block_1: [34,3,25,14,13,95,54], block_2: [44,6,42,24,16,112,64], block_3: [34,7,51,29,10,68,39]},
    {block_1: [34,7,51,29,10,68,39], block_2: [44,10,68,39,12,86,49], block_3: [34,3,25,14,13,95,54]},
    {block_1: [24,1,7,4,11,77,44], block_2: [64,12,86,49,20,138,79], block_3: [64,12,86,49,20,138,79]},
    {block_1: [64,11,77,44,21,147,84], block_2: [54,10,68,39,17,121,69], block_3: [54,10,68,39,17,121,69]},
    {block_1: [54,11,77,44,16,112,64], block_2: [64,15,103,59,17,121,69], block_3: [24,1,7,4,11,77,44]},
    {block_1: [64,15,103,59,17,121,69], block_2: [64,13,95,54,18,130,74], block_3: [24,2,16,9,10,68,39]},
    {block_1: [44,8,60,34,13,95,54], block_2: [44,8,60,34,13,95,54], block_3: [64,15,103,59,17,121,69]},
    {block_1: [24,2,16,9,10,68,39], block_2: [24,5,33,19,7,51,29], block_3: [24,3,25,14,8,60,34]},
    {block_1: [64,12,86,49,20,138,79], block_2: [54,8,60,34,18,130,74], block_3: [44,10,68,39,12,86,49]},
    {block_1: [54,10,68,39,17,121,69], block_2: [44,7,51,29,15,103,59], block_3: [54,11,77,44,16,112,64]},
    {block_1: [64,13,95,54,18,130,74], block_2: [34,7,51,29,10,68,39], block_3: [34,6,42,24,11,77,44]},
    {block_1: [54,8,60,34,18,130,74], block_2: [24,1,7,4,11,77,44], block_3: [44,7,51,29,15,103,59]},
    {block_1: [34,6,42,24,11,77,44], block_2: [34,5,33,19,12,86,49], block_3: [44,6,42,24,16,112,64]},
    {block_1: [44,10,68,39,12,86,49], block_2: [24,2,16,9,10,68,39], block_3: [64,13,95,54,18,130,74]},
]

var subj_41 = [
    {block_1: [44,8,60,34,13,95,54], block_2: [64,15,103,59,17,121,69], block_3: [34,3,25,14,13,95,54]},
    {block_1: [64,11,77,44,21,147,84], block_2: [34,5,33,19,12,86,49], block_3: [54,10,68,39,17,121,69]},
    {block_1: [34,5,33,19,12,86,49], block_2: [44,8,60,34,13,95,54], block_3: [24,3,25,14,8,60,34]},
    {block_1: [44,10,68,39,12,86,49], block_2: [24,3,25,14,8,60,34], block_3: [64,11,77,44,21,147,84]},
    {block_1: [24,2,16,9,10,68,39], block_2: [34,7,51,29,10,68,39], block_3: [34,6,42,24,11,77,44]},
    {block_1: [64,12,86,49,20,138,79], block_2: [64,12,86,49,20,138,79], block_3: [54,11,77,44,16,112,64]},
    {block_1: [54,11,77,44,16,112,64], block_2: [34,6,42,24,11,77,44], block_3: [24,2,16,9,10,68,39]},
    {block_1: [24,1,7,4,11,77,44], block_2: [44,10,68,39,12,86,49], block_3: [64,12,86,49,20,138,79]},
    {block_1: [24,5,33,19,7,51,29], block_2: [54,8,60,34,18,130,74], block_3: [64,15,103,59,17,121,69]},
    {block_1: [64,13,95,54,18,130,74], block_2: [54,12,86,49,15,103,59], block_3: [34,5,33,19,12,86,49]},
    {block_1: [54,8,60,34,18,130,74], block_2: [64,11,77,44,21,147,84], block_3: [64,13,95,54,18,130,74]},
    {block_1: [44,7,51,29,15,103,59], block_2: [54,10,68,39,17,121,69], block_3: [34,7,51,29,10,68,39]},
    {block_1: [34,3,25,14,13,95,54], block_2: [44,7,51,29,15,103,59], block_3: [54,8,60,34,18,130,74]},
    {block_1: [44,6,42,24,16,112,64], block_2: [54,11,77,44,16,112,64], block_3: [24,5,33,19,7,51,29]},
    {block_1: [34,6,42,24,11,77,44], block_2: [64,13,95,54,18,130,74], block_3: [44,8,60,34,13,95,54]},
    {block_1: [24,3,25,14,8,60,34], block_2: [24,1,7,4,11,77,44], block_3: [44,10,68,39,12,86,49]},
    {block_1: [54,10,68,39,17,121,69], block_2: [34,3,25,14,13,95,54], block_3: [44,7,51,29,15,103,59]},
    {block_1: [54,12,86,49,15,103,59], block_2: [24,2,16,9,10,68,39], block_3: [44,6,42,24,16,112,64]},
    {block_1: [64,15,103,59,17,121,69], block_2: [24,5,33,19,7,51,29], block_3: [54,12,86,49,15,103,59]},
    {block_1: [34,7,51,29,10,68,39], block_2: [44,6,42,24,16,112,64], block_3: [24,1,7,4,11,77,44]},
]

var subj_42 = [
    {block_1: [44,8,60,34,13,95,54], block_2: [54,10,68,39,17,121,69], block_3: [44,7,51,29,15,103,59]},
    {block_1: [54,12,86,49,15,103,59], block_2: [44,6,42,24,16,112,64], block_3: [54,11,77,44,16,112,64]},
    {block_1: [34,7,51,29,10,68,39], block_2: [64,15,103,59,17,121,69], block_3: [44,8,60,34,13,95,54]},
    {block_1: [34,6,42,24,11,77,44], block_2: [64,12,86,49,20,138,79], block_3: [54,8,60,34,18,130,74]},
    {block_1: [34,3,25,14,13,95,54], block_2: [24,1,7,4,11,77,44], block_3: [64,15,103,59,17,121,69]},
    {block_1: [44,6,42,24,16,112,64], block_2: [54,12,86,49,15,103,59], block_3: [24,2,16,9,10,68,39]},
    {block_1: [24,3,25,14,8,60,34], block_2: [44,10,68,39,12,86,49], block_3: [64,13,95,54,18,130,74]},
    {block_1: [24,5,33,19,7,51,29], block_2: [54,8,60,34,18,130,74], block_3: [64,11,77,44,21,147,84]},
    {block_1: [34,5,33,19,12,86,49], block_2: [64,11,77,44,21,147,84], block_3: [34,6,42,24,11,77,44]},
    {block_1: [54,10,68,39,17,121,69], block_2: [24,2,16,9,10,68,39], block_3: [34,3,25,14,13,95,54]},
    {block_1: [54,11,77,44,16,112,64], block_2: [24,5,33,19,7,51,29], block_3: [24,5,33,19,7,51,29]},
    {block_1: [64,15,103,59,17,121,69], block_2: [44,7,51,29,15,103,59], block_3: [24,3,25,14,8,60,34]},
    {block_1: [44,7,51,29,15,103,59], block_2: [34,5,33,19,12,86,49], block_3: [34,5,33,19,12,86,49]},
    {block_1: [24,2,16,9,10,68,39], block_2: [34,3,25,14,13,95,54], block_3: [44,6,42,24,16,112,64]},
    {block_1: [64,13,95,54,18,130,74], block_2: [24,3,25,14,8,60,34], block_3: [54,12,86,49,15,103,59]},
    {block_1: [44,10,68,39,12,86,49], block_2: [34,6,42,24,11,77,44], block_3: [34,7,51,29,10,68,39]},
    {block_1: [64,12,86,49,20,138,79], block_2: [54,11,77,44,16,112,64], block_3: [54,10,68,39,17,121,69]},
    {block_1: [24,1,7,4,11,77,44], block_2: [34,7,51,29,10,68,39], block_3: [64,12,86,49,20,138,79]},
    {block_1: [64,11,77,44,21,147,84], block_2: [64,13,95,54,18,130,74], block_3: [24,1,7,4,11,77,44]},
    {block_1: [54,8,60,34,18,130,74], block_2: [44,8,60,34,13,95,54], block_3: [44,10,68,39,12,86,49]},
]

var subj_43 = [
    {block_1: [24,1,7,4,11,77,44], block_2: [34,7,51,29,10,68,39], block_3: [54,11,77,44,16,112,64]},
    {block_1: [44,10,68,39,12,86,49], block_2: [44,7,51,29,15,103,59], block_3: [44,10,68,39,12,86,49]},
    {block_1: [34,7,51,29,10,68,39], block_2: [64,12,86,49,20,138,79], block_3: [34,6,42,24,11,77,44]},
    {block_1: [24,3,25,14,8,60,34], block_2: [54,12,86,49,15,103,59], block_3: [54,8,60,34,18,130,74]},
    {block_1: [54,12,86,49,15,103,59], block_2: [34,3,25,14,13,95,54], block_3: [44,6,42,24,16,112,64]},
    {block_1: [24,5,33,19,7,51,29], block_2: [24,3,25,14,8,60,34], block_3: [24,1,7,4,11,77,44]},
    {block_1: [34,5,33,19,12,86,49], block_2: [44,10,68,39,12,86,49], block_3: [34,7,51,29,10,68,39]},
    {block_1: [24,2,16,9,10,68,39], block_2: [34,6,42,24,11,77,44], block_3: [64,13,95,54,18,130,74]},
    {block_1: [64,15,103,59,17,121,69], block_2: [24,2,16,9,10,68,39], block_3: [54,10,68,39,17,121,69]},
    {block_1: [64,13,95,54,18,130,74], block_2: [64,15,103,59,17,121,69], block_3: [64,12,86,49,20,138,79]},
    {block_1: [34,3,25,14,13,95,54], block_2: [54,8,60,34,18,130,74], block_3: [64,15,103,59,17,121,69]},
    {block_1: [54,10,68,39,17,121,69], block_2: [54,10,68,39,17,121,69], block_3: [34,5,33,19,12,86,49]},
    {block_1: [44,6,42,24,16,112,64], block_2: [44,6,42,24,16,112,64], block_3: [54,12,86,49,15,103,59]},
    {block_1: [64,12,86,49,20,138,79], block_2: [24,1,7,4,11,77,44], block_3: [64,11,77,44,21,147,84]},
    {block_1: [54,8,60,34,18,130,74], block_2: [64,13,95,54,18,130,74], block_3: [24,2,16,9,10,68,39]},
    {block_1: [64,11,77,44,21,147,84], block_2: [24,5,33,19,7,51,29], block_3: [44,8,60,34,13,95,54]},
    {block_1: [44,8,60,34,13,95,54], block_2: [54,11,77,44,16,112,64], block_3: [24,5,33,19,7,51,29]},
    {block_1: [44,7,51,29,15,103,59], block_2: [34,5,33,19,12,86,49], block_3: [24,3,25,14,8,60,34]},
    {block_1: [54,11,77,44,16,112,64], block_2: [44,8,60,34,13,95,54], block_3: [44,7,51,29,15,103,59]},
    {block_1: [34,6,42,24,11,77,44], block_2: [64,11,77,44,21,147,84], block_3: [34,3,25,14,13,95,54]},
]

var subj_44 = [
    {block_1: [64,15,103,59,17,121,69], block_2: [24,2,16,9,10,68,39], block_3: [64,15,103,59,17,121,69]},
    {block_1: [64,13,95,54,18,130,74], block_2: [64,13,95,54,18,130,74], block_3: [34,5,33,19,12,86,49]},
    {block_1: [64,11,77,44,21,147,84], block_2: [34,5,33,19,12,86,49], block_3: [54,11,77,44,16,112,64]},
    {block_1: [54,11,77,44,16,112,64], block_2: [34,3,25,14,13,95,54], block_3: [44,10,68,39,12,86,49]},
    {block_1: [34,3,25,14,13,95,54], block_2: [24,5,33,19,7,51,29], block_3: [44,7,51,29,15,103,59]},
    {block_1: [24,5,33,19,7,51,29], block_2: [24,1,7,4,11,77,44], block_3: [24,5,33,19,7,51,29]},
    {block_1: [34,7,51,29,10,68,39], block_2: [24,3,25,14,8,60,34], block_3: [24,2,16,9,10,68,39]},
    {block_1: [24,2,16,9,10,68,39], block_2: [44,10,68,39,12,86,49], block_3: [64,13,95,54,18,130,74]},
    {block_1: [54,10,68,39,17,121,69], block_2: [54,8,60,34,18,130,74], block_3: [44,6,42,24,16,112,64]},
    {block_1: [24,1,7,4,11,77,44], block_2: [54,12,86,49,15,103,59], block_3: [54,10,68,39,17,121,69]},
    {block_1: [24,3,25,14,8,60,34], block_2: [44,8,60,34,13,95,54], block_3: [64,12,86,49,20,138,79]},
    {block_1: [34,6,42,24,11,77,44], block_2: [64,11,77,44,21,147,84], block_3: [24,1,7,4,11,77,44]},
    {block_1: [54,12,86,49,15,103,59], block_2: [54,11,77,44,16,112,64], block_3: [34,6,42,24,11,77,44]},
    {block_1: [44,6,42,24,16,112,64], block_2: [44,6,42,24,16,112,64], block_3: [44,8,60,34,13,95,54]},
    {block_1: [44,10,68,39,12,86,49], block_2: [54,10,68,39,17,121,69], block_3: [34,7,51,29,10,68,39]},
    {block_1: [44,8,60,34,13,95,54], block_2: [44,7,51,29,15,103,59], block_3: [54,12,86,49,15,103,59]},
    {block_1: [54,8,60,34,18,130,74], block_2: [34,7,51,29,10,68,39], block_3: [64,11,77,44,21,147,84]},
    {block_1: [34,5,33,19,12,86,49], block_2: [64,15,103,59,17,121,69], block_3: [24,3,25,14,8,60,34]},
    {block_1: [64,12,86,49,20,138,79], block_2: [34,6,42,24,11,77,44], block_3: [34,3,25,14,13,95,54]},
    {block_1: [44,7,51,29,15,103,59], block_2: [64,12,86,49,20,138,79], block_3: [54,8,60,34,18,130,74]},
]

var subj_45 = [
    {block_1: [34,7,51,29,10,68,39], block_2: [34,5,33,19,12,86,49], block_3: [54,12,86,49,15,103,59]},
    {block_1: [64,13,95,54,18,130,74], block_2: [24,1,7,4,11,77,44], block_3: [64,13,95,54,18,130,74]},
    {block_1: [24,2,16,9,10,68,39], block_2: [34,7,51,29,10,68,39], block_3: [24,2,16,9,10,68,39]},
    {block_1: [34,3,25,14,13,95,54], block_2: [54,8,60,34,18,130,74], block_3: [54,10,68,39,17,121,69]},
    {block_1: [24,5,33,19,7,51,29], block_2: [34,3,25,14,13,95,54], block_3: [34,7,51,29,10,68,39]},
    {block_1: [44,6,42,24,16,112,64], block_2: [44,8,60,34,13,95,54], block_3: [34,3,25,14,13,95,54]},
    {block_1: [24,1,7,4,11,77,44], block_2: [54,12,86,49,15,103,59], block_3: [64,11,77,44,21,147,84]},
    {block_1: [44,7,51,29,15,103,59], block_2: [44,6,42,24,16,112,64], block_3: [34,5,33,19,12,86,49]},
    {block_1: [54,12,86,49,15,103,59], block_2: [24,5,33,19,7,51,29], block_3: [64,15,103,59,17,121,69]},
    {block_1: [54,8,60,34,18,130,74], block_2: [54,10,68,39,17,121,69], block_3: [54,11,77,44,16,112,64]},
    {block_1: [24,3,25,14,8,60,34], block_2: [64,12,86,49,20,138,79], block_3: [44,7,51,29,15,103,59]},
    {block_1: [44,8,60,34,13,95,54], block_2: [64,13,95,54,18,130,74], block_3: [44,10,68,39,12,86,49]},
    {block_1: [64,11,77,44,21,147,84], block_2: [64,15,103,59,17,121,69], block_3: [24,1,7,4,11,77,44]},
    {block_1: [54,10,68,39,17,121,69], block_2: [24,3,25,14,8,60,34], block_3: [54,8,60,34,18,130,74]},
    {block_1: [34,5,33,19,12,86,49], block_2: [44,10,68,39,12,86,49], block_3: [44,8,60,34,13,95,54]},
    {block_1: [34,6,42,24,11,77,44], block_2: [34,6,42,24,11,77,44], block_3: [44,6,42,24,16,112,64]},
    {block_1: [64,12,86,49,20,138,79], block_2: [64,11,77,44,21,147,84], block_3: [64,12,86,49,20,138,79]},
    {block_1: [64,15,103,59,17,121,69], block_2: [44,7,51,29,15,103,59], block_3: [34,6,42,24,11,77,44]},
    {block_1: [54,11,77,44,16,112,64], block_2: [54,11,77,44,16,112,64], block_3: [24,5,33,19,7,51,29]},
    {block_1: [44,10,68,39,12,86,49], block_2: [24,2,16,9,10,68,39], block_3: [24,3,25,14,8,60,34]},
]

var subj_46 = [
    {block_1: [44,7,51,29,15,103,59], block_2: [44,6,42,24,16,112,64], block_3: [24,3,25,14,8,60,34]},
    {block_1: [54,11,77,44,16,112,64], block_2: [54,8,60,34,18,130,74], block_3: [34,6,42,24,11,77,44]},
    {block_1: [54,12,86,49,15,103,59], block_2: [44,7,51,29,15,103,59], block_3: [34,5,33,19,12,86,49]},
    {block_1: [64,11,77,44,21,147,84], block_2: [64,12,86,49,20,138,79], block_3: [64,15,103,59,17,121,69]},
    {block_1: [44,8,60,34,13,95,54], block_2: [24,2,16,9,10,68,39], block_3: [24,1,7,4,11,77,44]},
    {block_1: [44,6,42,24,16,112,64], block_2: [44,10,68,39,12,86,49], block_3: [54,10,68,39,17,121,69]},
    {block_1: [34,3,25,14,13,95,54], block_2: [54,12,86,49,15,103,59], block_3: [34,7,51,29,10,68,39]},
    {block_1: [24,1,7,4,11,77,44], block_2: [54,10,68,39,17,121,69], block_3: [64,11,77,44,21,147,84]},
    {block_1: [24,2,16,9,10,68,39], block_2: [24,5,33,19,7,51,29], block_3: [34,3,25,14,13,95,54]},
    {block_1: [34,6,42,24,11,77,44], block_2: [64,15,103,59,17,121,69], block_3: [54,8,60,34,18,130,74]},
    {block_1: [24,3,25,14,8,60,34], block_2: [64,13,95,54,18,130,74], block_3: [24,2,16,9,10,68,39]},
    {block_1: [34,5,33,19,12,86,49], block_2: [34,6,42,24,11,77,44], block_3: [24,5,33,19,7,51,29]},
    {block_1: [54,8,60,34,18,130,74], block_2: [34,3,25,14,13,95,54], block_3: [64,12,86,49,20,138,79]},
    {block_1: [34,7,51,29,10,68,39], block_2: [34,5,33,19,12,86,49], block_3: [44,6,42,24,16,112,64]},
    {block_1: [64,12,86,49,20,138,79], block_2: [24,3,25,14,8,60,34], block_3: [64,13,95,54,18,130,74]},
    {block_1: [44,10,68,39,12,86,49], block_2: [24,1,7,4,11,77,44], block_3: [44,8,60,34,13,95,54]},
    {block_1: [64,15,103,59,17,121,69], block_2: [34,7,51,29,10,68,39], block_3: [44,10,68,39,12,86,49]},
    {block_1: [64,13,95,54,18,130,74], block_2: [64,11,77,44,21,147,84], block_3: [44,7,51,29,15,103,59]},
    {block_1: [54,10,68,39,17,121,69], block_2: [44,8,60,34,13,95,54], block_3: [54,12,86,49,15,103,59]},
    {block_1: [24,5,33,19,7,51,29], block_2: [54,11,77,44,16,112,64], block_3: [54,11,77,44,16,112,64]},
]

var subj_47 = [
    {block_1: [24,3,25,14,8,60,34], block_2: [64,13,95,54,18,130,74], block_3: [64,11,77,44,21,147,84]},
    {block_1: [54,8,60,34,18,130,74], block_2: [34,5,33,19,12,86,49], block_3: [44,6,42,24,16,112,64]},
    {block_1: [64,12,86,49,20,138,79], block_2: [24,2,16,9,10,68,39], block_3: [24,1,7,4,11,77,44]},
    {block_1: [54,10,68,39,17,121,69], block_2: [64,12,86,49,20,138,79], block_3: [34,5,33,19,12,86,49]},
    {block_1: [54,11,77,44,16,112,64], block_2: [24,5,33,19,7,51,29], block_3: [54,8,60,34,18,130,74]},
    {block_1: [44,10,68,39,12,86,49], block_2: [44,6,42,24,16,112,64], block_3: [34,7,51,29,10,68,39]},
    {block_1: [24,5,33,19,7,51,29], block_2: [34,3,25,14,13,95,54], block_3: [64,15,103,59,17,121,69]},
    {block_1: [34,6,42,24,11,77,44], block_2: [64,15,103,59,17,121,69], block_3: [34,6,42,24,11,77,44]},
    {block_1: [24,1,7,4,11,77,44], block_2: [54,10,68,39,17,121,69], block_3: [44,7,51,29,15,103,59]},
    {block_1: [64,13,95,54,18,130,74], block_2: [34,7,51,29,10,68,39], block_3: [24,5,33,19,7,51,29]},
    {block_1: [44,8,60,34,13,95,54], block_2: [54,8,60,34,18,130,74], block_3: [44,10,68,39,12,86,49]},
    {block_1: [24,2,16,9,10,68,39], block_2: [44,8,60,34,13,95,54], block_3: [54,11,77,44,16,112,64]},
    {block_1: [64,15,103,59,17,121,69], block_2: [44,7,51,29,15,103,59], block_3: [54,10,68,39,17,121,69]},
    {block_1: [54,12,86,49,15,103,59], block_2: [44,10,68,39,12,86,49], block_3: [44,8,60,34,13,95,54]},
    {block_1: [44,7,51,29,15,103,59], block_2: [54,11,77,44,16,112,64], block_3: [24,2,16,9,10,68,39]},
    {block_1: [34,3,25,14,13,95,54], block_2: [24,3,25,14,8,60,34], block_3: [64,13,95,54,18,130,74]},
    {block_1: [34,5,33,19,12,86,49], block_2: [64,11,77,44,21,147,84], block_3: [64,12,86,49,20,138,79]},
    {block_1: [64,11,77,44,21,147,84], block_2: [34,6,42,24,11,77,44], block_3: [24,3,25,14,8,60,34]},
    {block_1: [44,6,42,24,16,112,64], block_2: [24,1,7,4,11,77,44], block_3: [34,3,25,14,13,95,54]},
    {block_1: [34,7,51,29,10,68,39], block_2: [54,12,86,49,15,103,59], block_3: [54,12,86,49,15,103,59]},
]

var subj_48 = [
    {block_1: [54,8,60,34,18,130,74], block_2: [34,7,51,29,10,68,39], block_3: [24,2,16,9,10,68,39]},
    {block_1: [64,12,86,49,20,138,79], block_2: [44,8,60,34,13,95,54], block_3: [64,15,103,59,17,121,69]},
    {block_1: [44,8,60,34,13,95,54], block_2: [64,12,86,49,20,138,79], block_3: [54,8,60,34,18,130,74]},
    {block_1: [34,3,25,14,13,95,54], block_2: [54,10,68,39,17,121,69], block_3: [24,3,25,14,8,60,34]},
    {block_1: [34,7,51,29,10,68,39], block_2: [24,3,25,14,8,60,34], block_3: [44,10,68,39,12,86,49]},
    {block_1: [44,6,42,24,16,112,64], block_2: [44,10,68,39,12,86,49], block_3: [34,5,33,19,12,86,49]},
    {block_1: [54,12,86,49,15,103,59], block_2: [24,1,7,4,11,77,44], block_3: [34,6,42,24,11,77,44]},
    {block_1: [54,11,77,44,16,112,64], block_2: [44,6,42,24,16,112,64], block_3: [54,10,68,39,17,121,69]},
    {block_1: [24,2,16,9,10,68,39], block_2: [34,6,42,24,11,77,44], block_3: [44,6,42,24,16,112,64]},
    {block_1: [24,5,33,19,7,51,29], block_2: [64,11,77,44,21,147,84], block_3: [54,12,86,49,15,103,59]},
    {block_1: [34,6,42,24,11,77,44], block_2: [24,2,16,9,10,68,39], block_3: [24,1,7,4,11,77,44]},
    {block_1: [64,15,103,59,17,121,69], block_2: [54,12,86,49,15,103,59], block_3: [34,7,51,29,10,68,39]},
    {block_1: [44,7,51,29,15,103,59], block_2: [34,5,33,19,12,86,49], block_3: [44,8,60,34,13,95,54]},
    {block_1: [34,5,33,19,12,86,49], block_2: [54,11,77,44,16,112,64], block_3: [24,5,33,19,7,51,29]},
    {block_1: [54,10,68,39,17,121,69], block_2: [24,5,33,19,7,51,29], block_3: [64,13,95,54,18,130,74]},
    {block_1: [64,11,77,44,21,147,84], block_2: [34,3,25,14,13,95,54], block_3: [44,7,51,29,15,103,59]},
    {block_1: [44,10,68,39,12,86,49], block_2: [64,15,103,59,17,121,69], block_3: [64,11,77,44,21,147,84]},
    {block_1: [24,1,7,4,11,77,44], block_2: [44,7,51,29,15,103,59], block_3: [64,12,86,49,20,138,79]},
    {block_1: [64,13,95,54,18,130,74], block_2: [64,13,95,54,18,130,74], block_3: [34,3,25,14,13,95,54]},
    {block_1: [24,3,25,14,8,60,34], block_2: [54,8,60,34,18,130,74], block_3: [54,11,77,44,16,112,64]},
]

var subj_49 = [
    {block_1: [24,5,33,19,7,51,29], block_2: [34,7,51,29,10,68,39], block_3: [64,11,77,44,21,147,84]},
    {block_1: [24,3,25,14,8,60,34], block_2: [34,5,33,19,12,86,49], block_3: [54,12,86,49,15,103,59]},
    {block_1: [64,11,77,44,21,147,84], block_2: [24,3,25,14,8,60,34], block_3: [24,1,7,4,11,77,44]},
    {block_1: [24,1,7,4,11,77,44], block_2: [34,3,25,14,13,95,54], block_3: [24,5,33,19,7,51,29]},
    {block_1: [44,7,51,29,15,103,59], block_2: [24,1,7,4,11,77,44], block_3: [34,6,42,24,11,77,44]},
    {block_1: [24,2,16,9,10,68,39], block_2: [24,5,33,19,7,51,29], block_3: [34,3,25,14,13,95,54]},
    {block_1: [54,12,86,49,15,103,59], block_2: [44,7,51,29,15,103,59], block_3: [24,3,25,14,8,60,34]},
    {block_1: [64,13,95,54,18,130,74], block_2: [24,2,16,9,10,68,39], block_3: [64,13,95,54,18,130,74]},
    {block_1: [64,12,86,49,20,138,79], block_2: [54,8,60,34,18,130,74], block_3: [64,15,103,59,17,121,69]},
    {block_1: [34,5,33,19,12,86,49], block_2: [54,10,68,39,17,121,69], block_3: [34,5,33,19,12,86,49]},
    {block_1: [44,10,68,39,12,86,49], block_2: [44,6,42,24,16,112,64], block_3: [44,6,42,24,16,112,64]},
    {block_1: [44,6,42,24,16,112,64], block_2: [64,11,77,44,21,147,84], block_3: [64,12,86,49,20,138,79]},
    {block_1: [34,6,42,24,11,77,44], block_2: [44,10,68,39,12,86,49], block_3: [34,7,51,29,10,68,39]},
    {block_1: [34,3,25,14,13,95,54], block_2: [34,6,42,24,11,77,44], block_3: [54,11,77,44,16,112,64]},
    {block_1: [54,11,77,44,16,112,64], block_2: [64,13,95,54,18,130,74], block_3: [54,8,60,34,18,130,74]},
    {block_1: [54,8,60,34,18,130,74], block_2: [64,12,86,49,20,138,79], block_3: [54,10,68,39,17,121,69]},
    {block_1: [44,8,60,34,13,95,54], block_2: [44,8,60,34,13,95,54], block_3: [44,7,51,29,15,103,59]},
    {block_1: [64,15,103,59,17,121,69], block_2: [54,12,86,49,15,103,59], block_3: [44,8,60,34,13,95,54]},
    {block_1: [54,10,68,39,17,121,69], block_2: [54,11,77,44,16,112,64], block_3: [24,2,16,9,10,68,39]},
    {block_1: [34,7,51,29,10,68,39], block_2: [64,15,103,59,17,121,69], block_3: [44,10,68,39,12,86,49]},
]

var subj_50 = [
    {block_1: [64,13,95,54,18,130,74], block_2: [34,3,25,14,13,95,54], block_3: [44,10,68,39,12,86,49]},
    {block_1: [34,5,33,19,12,86,49], block_2: [24,2,16,9,10,68,39], block_3: [64,11,77,44,21,147,84]},
    {block_1: [44,10,68,39,12,86,49], block_2: [24,5,33,19,7,51,29], block_3: [24,1,7,4,11,77,44]},
    {block_1: [24,2,16,9,10,68,39], block_2: [44,8,60,34,13,95,54], block_3: [44,6,42,24,16,112,64]},
    {block_1: [24,5,33,19,7,51,29], block_2: [44,10,68,39,12,86,49], block_3: [24,5,33,19,7,51,29]},
    {block_1: [34,3,25,14,13,95,54], block_2: [64,13,95,54,18,130,74], block_3: [44,7,51,29,15,103,59]},
    {block_1: [24,3,25,14,8,60,34], block_2: [24,1,7,4,11,77,44], block_3: [64,13,95,54,18,130,74]},
    {block_1: [64,11,77,44,21,147,84], block_2: [34,7,51,29,10,68,39], block_3: [34,7,51,29,10,68,39]},
    {block_1: [44,6,42,24,16,112,64], block_2: [64,11,77,44,21,147,84], block_3: [54,8,60,34,18,130,74]},
    {block_1: [24,1,7,4,11,77,44], block_2: [34,6,42,24,11,77,44], block_3: [24,2,16,9,10,68,39]},
    {block_1: [64,15,103,59,17,121,69], block_2: [54,11,77,44,16,112,64], block_3: [34,6,42,24,11,77,44]},
    {block_1: [54,10,68,39,17,121,69], block_2: [54,10,68,39,17,121,69], block_3: [54,11,77,44,16,112,64]},
    {block_1: [44,7,51,29,15,103,59], block_2: [44,6,42,24,16,112,64], block_3: [54,12,86,49,15,103,59]},
    {block_1: [54,8,60,34,18,130,74], block_2: [54,8,60,34,18,130,74], block_3: [44,8,60,34,13,95,54]},
    {block_1: [54,12,86,49,15,103,59], block_2: [44,7,51,29,15,103,59], block_3: [54,10,68,39,17,121,69]},
    {block_1: [44,8,60,34,13,95,54], block_2: [34,5,33,19,12,86,49], block_3: [64,12,86,49,20,138,79]},
    {block_1: [54,11,77,44,16,112,64], block_2: [24,3,25,14,8,60,34], block_3: [34,3,25,14,13,95,54]},
    {block_1: [64,12,86,49,20,138,79], block_2: [64,15,103,59,17,121,69], block_3: [24,3,25,14,8,60,34]},
    {block_1: [34,6,42,24,11,77,44], block_2: [64,12,86,49,20,138,79], block_3: [34,5,33,19,12,86,49]},
    {block_1: [34,7,51,29,10,68,39], block_2: [54,12,86,49,15,103,59], block_3: [64,15,103,59,17,121,69]},
]

var subj_51 = [
    {block_1: [24,3,25,14,8,60,34], block_2: [34,6,42,24,11,77,44], block_3: [34,7,51,29,10,68,39]},
    {block_1: [54,11,77,44,16,112,64], block_2: [64,11,77,44,21,147,84], block_3: [54,12,86,49,15,103,59]},
    {block_1: [64,13,95,54,18,130,74], block_2: [34,5,33,19,12,86,49], block_3: [64,15,103,59,17,121,69]},
    {block_1: [24,5,33,19,7,51,29], block_2: [64,13,95,54,18,130,74], block_3: [24,3,25,14,8,60,34]},
    {block_1: [54,8,60,34,18,130,74], block_2: [54,12,86,49,15,103,59], block_3: [54,11,77,44,16,112,64]},
    {block_1: [24,1,7,4,11,77,44], block_2: [44,10,68,39,12,86,49], block_3: [64,12,86,49,20,138,79]},
    {block_1: [34,7,51,29,10,68,39], block_2: [24,2,16,9,10,68,39], block_3: [34,6,42,24,11,77,44]},
    {block_1: [44,7,51,29,15,103,59], block_2: [54,11,77,44,16,112,64], block_3: [44,7,51,29,15,103,59]},
    {block_1: [54,12,86,49,15,103,59], block_2: [24,1,7,4,11,77,44], block_3: [44,8,60,34,13,95,54]},
    {block_1: [64,11,77,44,21,147,84], block_2: [34,3,25,14,13,95,54], block_3: [64,13,95,54,18,130,74]},
    {block_1: [34,6,42,24,11,77,44], block_2: [44,8,60,34,13,95,54], block_3: [34,5,33,19,12,86,49]},
    {block_1: [64,15,103,59,17,121,69], block_2: [54,8,60,34,18,130,74], block_3: [34,3,25,14,13,95,54]},
    {block_1: [34,3,25,14,13,95,54], block_2: [44,7,51,29,15,103,59], block_3: [44,6,42,24,16,112,64]},
    {block_1: [34,5,33,19,12,86,49], block_2: [64,15,103,59,17,121,69], block_3: [24,2,16,9,10,68,39]},
    {block_1: [44,6,42,24,16,112,64], block_2: [34,7,51,29,10,68,39], block_3: [44,10,68,39,12,86,49]},
    {block_1: [54,10,68,39,17,121,69], block_2: [44,6,42,24,16,112,64], block_3: [24,1,7,4,11,77,44]},
    {block_1: [44,8,60,34,13,95,54], block_2: [24,3,25,14,8,60,34], block_3: [64,11,77,44,21,147,84]},
    {block_1: [24,2,16,9,10,68,39], block_2: [54,10,68,39,17,121,69], block_3: [24,5,33,19,7,51,29]},
    {block_1: [64,12,86,49,20,138,79], block_2: [24,5,33,19,7,51,29], block_3: [54,8,60,34,18,130,74]},
    {block_1: [44,10,68,39,12,86,49], block_2: [64,12,86,49,20,138,79], block_3: [54,10,68,39,17,121,69]},
   ]
   
   var subj_52 = [
    {block_1: [64,13,95,54,18,130,74], block_2: [64,12,86,49,20,138,79], block_3: [44,8,60,34,13,95,54]},
    {block_1: [24,5,33,19,7,51,29], block_2: [44,8,60,34,13,95,54], block_3: [54,11,77,44,16,112,64]},
    {block_1: [34,3,25,14,13,95,54], block_2: [44,7,51,29,15,103,59], block_3: [34,5,33,19,12,86,49]},
    {block_1: [54,10,68,39,17,121,69], block_2: [24,3,25,14,8,60,34], block_3: [64,15,103,59,17,121,69]},
    {block_1: [54,12,86,49,15,103,59], block_2: [54,10,68,39,17,121,69], block_3: [24,3,25,14,8,60,34]},
    {block_1: [44,10,68,39,12,86,49], block_2: [54,12,86,49,15,103,59], block_3: [54,8,60,34,18,130,74]},
    {block_1: [44,6,42,24,16,112,64], block_2: [34,5,33,19,12,86,49], block_3: [44,6,42,24,16,112,64]},
    {block_1: [54,11,77,44,16,112,64], block_2: [24,5,33,19,7,51,29], block_3: [64,12,86,49,20,138,79]},
    {block_1: [54,8,60,34,18,130,74], block_2: [44,10,68,39,12,86,49], block_3: [34,3,25,14,13,95,54]},
    {block_1: [24,2,16,9,10,68,39], block_2: [64,13,95,54,18,130,74], block_3: [44,10,68,39,12,86,49]},
    {block_1: [24,1,7,4,11,77,44], block_2: [44,6,42,24,16,112,64], block_3: [24,5,33,19,7,51,29]},
    {block_1: [34,5,33,19,12,86,49], block_2: [64,15,103,59,17,121,69], block_3: [44,7,51,29,15,103,59]},
    {block_1: [34,6,42,24,11,77,44], block_2: [34,3,25,14,13,95,54], block_3: [54,12,86,49,15,103,59]},
    {block_1: [34,7,51,29,10,68,39], block_2: [24,1,7,4,11,77,44], block_3: [54,10,68,39,17,121,69]},
    {block_1: [64,15,103,59,17,121,69], block_2: [34,6,42,24,11,77,44], block_3: [64,11,77,44,21,147,84]},
    {block_1: [44,8,60,34,13,95,54], block_2: [54,11,77,44,16,112,64], block_3: [34,7,51,29,10,68,39]},
    {block_1: [64,11,77,44,21,147,84], block_2: [24,2,16,9,10,68,39], block_3: [34,6,42,24,11,77,44]},
    {block_1: [44,7,51,29,15,103,59], block_2: [34,7,51,29,10,68,39], block_3: [24,1,7,4,11,77,44]},
    {block_1: [24,3,25,14,8,60,34], block_2: [54,8,60,34,18,130,74], block_3: [24,2,16,9,10,68,39]},
    {block_1: [64,12,86,49,20,138,79], block_2: [64,11,77,44,21,147,84], block_3: [64,13,95,54,18,130,74]},
   ]
   
   var subj_53 = [
    {block_1: [54,12,86,49,15,103,59], block_2: [44,8,60,34,13,95,54], block_3: [34,7,51,29,10,68,39]},
    {block_1: [54,10,68,39,17,121,69], block_2: [54,8,60,34,18,130,74], block_3: [44,8,60,34,13,95,54]},
    {block_1: [44,6,42,24,16,112,64], block_2: [24,2,16,9,10,68,39], block_3: [34,3,25,14,13,95,54]},
    {block_1: [24,5,33,19,7,51,29], block_2: [64,12,86,49,20,138,79], block_3: [54,11,77,44,16,112,64]},
    {block_1: [44,8,60,34,13,95,54], block_2: [44,10,68,39,12,86,49], block_3: [44,7,51,29,15,103,59]},
    {block_1: [34,7,51,29,10,68,39], block_2: [34,5,33,19,12,86,49], block_3: [44,6,42,24,16,112,64]},
    {block_1: [64,15,103,59,17,121,69], block_2: [54,12,86,49,15,103,59], block_3: [64,11,77,44,21,147,84]},
    {block_1: [64,11,77,44,21,147,84], block_2: [44,6,42,24,16,112,64], block_3: [54,12,86,49,15,103,59]},
    {block_1: [34,5,33,19,12,86,49], block_2: [24,1,7,4,11,77,44], block_3: [34,5,33,19,12,86,49]},
    {block_1: [24,2,16,9,10,68,39], block_2: [64,13,95,54,18,130,74], block_3: [24,1,7,4,11,77,44]},
    {block_1: [54,11,77,44,16,112,64], block_2: [54,10,68,39,17,121,69], block_3: [24,5,33,19,7,51,29]},
    {block_1: [64,13,95,54,18,130,74], block_2: [64,15,103,59,17,121,69], block_3: [54,8,60,34,18,130,74]},
    {block_1: [44,10,68,39,12,86,49], block_2: [24,3,25,14,8,60,34], block_3: [64,15,103,59,17,121,69]},
    {block_1: [54,8,60,34,18,130,74], block_2: [34,6,42,24,11,77,44], block_3: [24,3,25,14,8,60,34]},
    {block_1: [44,7,51,29,15,103,59], block_2: [64,11,77,44,21,147,84], block_3: [54,10,68,39,17,121,69]},
    {block_1: [24,3,25,14,8,60,34], block_2: [34,7,51,29,10,68,39], block_3: [64,12,86,49,20,138,79]},
    {block_1: [24,1,7,4,11,77,44], block_2: [44,7,51,29,15,103,59], block_3: [34,6,42,24,11,77,44]},
    {block_1: [34,3,25,14,13,95,54], block_2: [24,5,33,19,7,51,29], block_3: [24,2,16,9,10,68,39]},
    {block_1: [64,12,86,49,20,138,79], block_2: [54,11,77,44,16,112,64], block_3: [64,13,95,54,18,130,74]},
    {block_1: [34,6,42,24,11,77,44], block_2: [34,3,25,14,13,95,54], block_3: [44,10,68,39,12,86,49]},
   ]
   
   var subj_54 = [
    {block_1: [54,10,68,39,17,121,69], block_2: [54,12,86,49,15,103,59], block_3: [54,10,68,39,17,121,69]},
    {block_1: [24,3,25,14,8,60,34], block_2: [34,6,42,24,11,77,44], block_3: [34,3,25,14,13,95,54]},
    {block_1: [44,6,42,24,16,112,64], block_2: [64,11,77,44,21,147,84], block_3: [64,15,103,59,17,121,69]},
    {block_1: [24,1,7,4,11,77,44], block_2: [34,3,25,14,13,95,54], block_3: [44,10,68,39,12,86,49]},
    {block_1: [34,7,51,29,10,68,39], block_2: [44,6,42,24,16,112,64], block_3: [34,5,33,19,12,86,49]},
    {block_1: [64,12,86,49,20,138,79], block_2: [54,10,68,39,17,121,69], block_3: [64,13,95,54,18,130,74]},
    {block_1: [54,11,77,44,16,112,64], block_2: [34,5,33,19,12,86,49], block_3: [24,3,25,14,8,60,34]},
    {block_1: [24,5,33,19,7,51,29], block_2: [44,10,68,39,12,86,49], block_3: [34,6,42,24,11,77,44]},
    {block_1: [64,15,103,59,17,121,69], block_2: [24,3,25,14,8,60,34], block_3: [54,11,77,44,16,112,64]},
    {block_1: [34,5,33,19,12,86,49], block_2: [24,2,16,9,10,68,39], block_3: [24,5,33,19,7,51,29]},
    {block_1: [34,6,42,24,11,77,44], block_2: [24,5,33,19,7,51,29], block_3: [24,1,7,4,11,77,44]},
    {block_1: [34,3,25,14,13,95,54], block_2: [54,11,77,44,16,112,64], block_3: [64,12,86,49,20,138,79]},
    {block_1: [44,7,51,29,15,103,59], block_2: [64,12,86,49,20,138,79], block_3: [24,2,16,9,10,68,39]},
    {block_1: [44,8,60,34,13,95,54], block_2: [44,8,60,34,13,95,54], block_3: [34,7,51,29,10,68,39]},
    {block_1: [54,8,60,34,18,130,74], block_2: [34,7,51,29,10,68,39], block_3: [54,8,60,34,18,130,74]},
    {block_1: [24,2,16,9,10,68,39], block_2: [44,7,51,29,15,103,59], block_3: [44,7,51,29,15,103,59]},
    {block_1: [54,12,86,49,15,103,59], block_2: [24,1,7,4,11,77,44], block_3: [44,8,60,34,13,95,54]},
    {block_1: [44,10,68,39,12,86,49], block_2: [64,13,95,54,18,130,74], block_3: [64,11,77,44,21,147,84]},
    {block_1: [64,13,95,54,18,130,74], block_2: [64,15,103,59,17,121,69], block_3: [44,6,42,24,16,112,64]},
    {block_1: [64,11,77,44,21,147,84], block_2: [54,8,60,34,18,130,74], block_3: [54,12,86,49,15,103,59]},
   ]
   
   var subj_55 = [
    {block_1: [44,8,60,34,13,95,54], block_2: [24,3,25,14,8,60,34], block_3: [64,15,103,59,17,121,69]},
    {block_1: [64,13,95,54,18,130,74], block_2: [34,7,51,29,10,68,39], block_3: [54,8,60,34,18,130,74]},
    {block_1: [24,5,33,19,7,51,29], block_2: [54,12,86,49,15,103,59], block_3: [54,12,86,49,15,103,59]},
    {block_1: [24,1,7,4,11,77,44], block_2: [64,11,77,44,21,147,84], block_3: [54,10,68,39,17,121,69]},
    {block_1: [64,15,103,59,17,121,69], block_2: [34,6,42,24,11,77,44], block_3: [34,7,51,29,10,68,39]},
    {block_1: [44,7,51,29,15,103,59], block_2: [44,10,68,39,12,86,49], block_3: [24,5,33,19,7,51,29]},
    {block_1: [34,6,42,24,11,77,44], block_2: [34,5,33,19,12,86,49], block_3: [64,13,95,54,18,130,74]},
    {block_1: [24,3,25,14,8,60,34], block_2: [54,10,68,39,17,121,69], block_3: [64,12,86,49,20,138,79]},
    {block_1: [64,11,77,44,21,147,84], block_2: [64,12,86,49,20,138,79], block_3: [34,3,25,14,13,95,54]},
    {block_1: [54,11,77,44,16,112,64], block_2: [34,3,25,14,13,95,54], block_3: [44,8,60,34,13,95,54]},
    {block_1: [54,12,86,49,15,103,59], block_2: [44,6,42,24,16,112,64], block_3: [34,5,33,19,12,86,49]},
    {block_1: [34,3,25,14,13,95,54], block_2: [54,11,77,44,16,112,64], block_3: [44,10,68,39,12,86,49]},
    {block_1: [44,6,42,24,16,112,64], block_2: [24,2,16,9,10,68,39], block_3: [24,3,25,14,8,60,34]},
    {block_1: [34,7,51,29,10,68,39], block_2: [54,8,60,34,18,130,74], block_3: [34,6,42,24,11,77,44]},
    {block_1: [34,5,33,19,12,86,49], block_2: [64,13,95,54,18,130,74], block_3: [64,11,77,44,21,147,84]},
    {block_1: [64,12,86,49,20,138,79], block_2: [44,8,60,34,13,95,54], block_3: [24,2,16,9,10,68,39]},
    {block_1: [54,8,60,34,18,130,74], block_2: [24,5,33,19,7,51,29], block_3: [54,11,77,44,16,112,64]},
    {block_1: [24,2,16,9,10,68,39], block_2: [64,15,103,59,17,121,69], block_3: [24,1,7,4,11,77,44]},
    {block_1: [44,10,68,39,12,86,49], block_2: [24,1,7,4,11,77,44], block_3: [44,6,42,24,16,112,64]},
    {block_1: [54,10,68,39,17,121,69], block_2: [44,7,51,29,15,103,59], block_3: [44,7,51,29,15,103,59]},
   ]
   
   var subj_56 = [
    {block_1: [64,13,95,54,18,130,74], block_2: [34,7,51,29,10,68,39], block_3: [44,10,68,39,12,86,49]},
    {block_1: [64,15,103,59,17,121,69], block_2: [24,3,25,14,8,60,34], block_3: [54,11,77,44,16,112,64]},
    {block_1: [44,6,42,24,16,112,64], block_2: [44,7,51,29,15,103,59], block_3: [64,12,86,49,20,138,79]},
    {block_1: [54,10,68,39,17,121,69], block_2: [54,11,77,44,16,112,64], block_3: [34,5,33,19,12,86,49]},
    {block_1: [54,8,60,34,18,130,74], block_2: [54,12,86,49,15,103,59], block_3: [54,12,86,49,15,103,59]},
    {block_1: [44,8,60,34,13,95,54], block_2: [54,10,68,39,17,121,69], block_3: [24,1,7,4,11,77,44]},
    {block_1: [54,11,77,44,16,112,64], block_2: [24,5,33,19,7,51,29], block_3: [24,3,25,14,8,60,34]},
    {block_1: [44,7,51,29,15,103,59], block_2: [64,15,103,59,17,121,69], block_3: [34,6,42,24,11,77,44]},
    {block_1: [54,12,86,49,15,103,59], block_2: [64,11,77,44,21,147,84], block_3: [64,13,95,54,18,130,74]},
    {block_1: [34,6,42,24,11,77,44], block_2: [44,8,60,34,13,95,54], block_3: [64,11,77,44,21,147,84]},
    {block_1: [24,3,25,14,8,60,34], block_2: [34,3,25,14,13,95,54], block_3: [44,8,60,34,13,95,54]},
    {block_1: [24,5,33,19,7,51,29], block_2: [64,12,86,49,20,138,79], block_3: [44,6,42,24,16,112,64]},
    {block_1: [24,1,7,4,11,77,44], block_2: [44,10,68,39,12,86,49], block_3: [34,7,51,29,10,68,39]},
    {block_1: [34,7,51,29,10,68,39], block_2: [24,2,16,9,10,68,39], block_3: [24,5,33,19,7,51,29]},
    {block_1: [64,12,86,49,20,138,79], block_2: [34,5,33,19,12,86,49], block_3: [54,10,68,39,17,121,69]},
    {block_1: [34,3,25,14,13,95,54], block_2: [64,13,95,54,18,130,74], block_3: [54,8,60,34,18,130,74]},
    {block_1: [34,5,33,19,12,86,49], block_2: [44,6,42,24,16,112,64], block_3: [44,7,51,29,15,103,59]},
    {block_1: [44,10,68,39,12,86,49], block_2: [34,6,42,24,11,77,44], block_3: [24,2,16,9,10,68,39]},
    {block_1: [24,2,16,9,10,68,39], block_2: [54,8,60,34,18,130,74], block_3: [34,3,25,14,13,95,54]},
    {block_1: [64,11,77,44,21,147,84], block_2: [24,1,7,4,11,77,44], block_3: [64,15,103,59,17,121,69]},
   ]
   
   var subj_57 = [
    {block_1: [44,10,68,39,12,86,49], block_2: [54,11,77,44,16,112,64], block_3: [44,7,51,29,15,103,59]},
    {block_1: [54,8,60,34,18,130,74], block_2: [54,10,68,39,17,121,69], block_3: [34,7,51,29,10,68,39]},
    {block_1: [64,15,103,59,17,121,69], block_2: [34,7,51,29,10,68,39], block_3: [34,6,42,24,11,77,44]},
    {block_1: [64,11,77,44,21,147,84], block_2: [34,5,33,19,12,86,49], block_3: [54,8,60,34,18,130,74]},
    {block_1: [34,5,33,19,12,86,49], block_2: [34,3,25,14,13,95,54], block_3: [34,3,25,14,13,95,54]},
    {block_1: [34,3,25,14,13,95,54], block_2: [64,15,103,59,17,121,69], block_3: [24,3,25,14,8,60,34]},
    {block_1: [64,13,95,54,18,130,74], block_2: [64,13,95,54,18,130,74], block_3: [44,10,68,39,12,86,49]},
    {block_1: [44,7,51,29,15,103,59], block_2: [64,12,86,49,20,138,79], block_3: [54,12,86,49,15,103,59]},
    {block_1: [64,12,86,49,20,138,79], block_2: [54,8,60,34,18,130,74], block_3: [24,2,16,9,10,68,39]},
    {block_1: [54,11,77,44,16,112,64], block_2: [34,6,42,24,11,77,44], block_3: [24,1,7,4,11,77,44]},
    {block_1: [24,1,7,4,11,77,44], block_2: [24,1,7,4,11,77,44], block_3: [54,10,68,39,17,121,69]},
    {block_1: [24,5,33,19,7,51,29], block_2: [24,3,25,14,8,60,34], block_3: [24,5,33,19,7,51,29]},
    {block_1: [34,7,51,29,10,68,39], block_2: [64,11,77,44,21,147,84], block_3: [44,6,42,24,16,112,64]},
    {block_1: [54,12,86,49,15,103,59], block_2: [44,7,51,29,15,103,59], block_3: [64,11,77,44,21,147,84]},
    {block_1: [34,6,42,24,11,77,44], block_2: [24,5,33,19,7,51,29], block_3: [54,11,77,44,16,112,64]},
    {block_1: [54,10,68,39,17,121,69], block_2: [24,2,16,9,10,68,39], block_3: [64,15,103,59,17,121,69]},
    {block_1: [24,2,16,9,10,68,39], block_2: [54,12,86,49,15,103,59], block_3: [64,12,86,49,20,138,79]},
    {block_1: [44,8,60,34,13,95,54], block_2: [44,6,42,24,16,112,64], block_3: [34,5,33,19,12,86,49]},
    {block_1: [24,3,25,14,8,60,34], block_2: [44,8,60,34,13,95,54], block_3: [44,8,60,34,13,95,54]},
    {block_1: [44,6,42,24,16,112,64], block_2: [44,10,68,39,12,86,49], block_3: [64,13,95,54,18,130,74]},
   ]
   
   var subj_58 = [
    {block_1: [24,3,25,14,8,60,34], block_2: [34,3,25,14,13,95,54], block_3: [34,7,51,29,10,68,39]},
    {block_1: [34,6,42,24,11,77,44], block_2: [34,6,42,24,11,77,44], block_3: [24,3,25,14,8,60,34]},
    {block_1: [64,15,103,59,17,121,69], block_2: [24,2,16,9,10,68,39], block_3: [44,8,60,34,13,95,54]},
    {block_1: [34,7,51,29,10,68,39], block_2: [64,13,95,54,18,130,74], block_3: [24,5,33,19,7,51,29]},
    {block_1: [64,13,95,54,18,130,74], block_2: [44,6,42,24,16,112,64], block_3: [34,6,42,24,11,77,44]},
    {block_1: [24,1,7,4,11,77,44], block_2: [24,1,7,4,11,77,44], block_3: [64,11,77,44,21,147,84]},
    {block_1: [64,11,77,44,21,147,84], block_2: [54,11,77,44,16,112,64], block_3: [34,5,33,19,12,86,49]},
    {block_1: [44,6,42,24,16,112,64], block_2: [64,15,103,59,17,121,69], block_3: [44,10,68,39,12,86,49]},
    {block_1: [44,10,68,39,12,86,49], block_2: [44,8,60,34,13,95,54], block_3: [54,12,86,49,15,103,59]},
    {block_1: [34,5,33,19,12,86,49], block_2: [44,7,51,29,15,103,59], block_3: [54,10,68,39,17,121,69]},
    {block_1: [24,5,33,19,7,51,29], block_2: [64,12,86,49,20,138,79], block_3: [24,2,16,9,10,68,39]},
    {block_1: [44,7,51,29,15,103,59], block_2: [24,5,33,19,7,51,29], block_3: [54,8,60,34,18,130,74]},
    {block_1: [54,11,77,44,16,112,64], block_2: [44,10,68,39,12,86,49], block_3: [24,1,7,4,11,77,44]},
    {block_1: [34,3,25,14,13,95,54], block_2: [64,11,77,44,21,147,84], block_3: [64,13,95,54,18,130,74]},
    {block_1: [54,12,86,49,15,103,59], block_2: [34,5,33,19,12,86,49], block_3: [54,11,77,44,16,112,64]},
    {block_1: [64,12,86,49,20,138,79], block_2: [54,12,86,49,15,103,59], block_3: [44,6,42,24,16,112,64]},
    {block_1: [24,2,16,9,10,68,39], block_2: [54,10,68,39,17,121,69], block_3: [34,3,25,14,13,95,54]},
    {block_1: [44,8,60,34,13,95,54], block_2: [24,3,25,14,8,60,34], block_3: [44,7,51,29,15,103,59]},
    {block_1: [54,10,68,39,17,121,69], block_2: [54,8,60,34,18,130,74], block_3: [64,15,103,59,17,121,69]},
    {block_1: [54,8,60,34,18,130,74], block_2: [34,7,51,29,10,68,39], block_3: [64,12,86,49,20,138,79]},
   ]
   
   var subj_59 = [
    {block_1: [24,1,7,4,11,77,44], block_2: [34,5,33,19,12,86,49], block_3: [64,13,95,54,18,130,74]},
    {block_1: [54,11,77,44,16,112,64], block_2: [64,13,95,54,18,130,74], block_3: [34,6,42,24,11,77,44]},
    {block_1: [54,12,86,49,15,103,59], block_2: [54,10,68,39,17,121,69], block_3: [64,12,86,49,20,138,79]},
    {block_1: [64,15,103,59,17,121,69], block_2: [24,3,25,14,8,60,34], block_3: [44,8,60,34,13,95,54]},
    {block_1: [64,13,95,54,18,130,74], block_2: [44,8,60,34,13,95,54], block_3: [44,7,51,29,15,103,59]},
    {block_1: [24,3,25,14,8,60,34], block_2: [64,15,103,59,17,121,69], block_3: [24,2,16,9,10,68,39]},
    {block_1: [34,6,42,24,11,77,44], block_2: [64,12,86,49,20,138,79], block_3: [54,8,60,34,18,130,74]},
    {block_1: [24,5,33,19,7,51,29], block_2: [54,11,77,44,16,112,64], block_3: [34,7,51,29,10,68,39]},
    {block_1: [64,11,77,44,21,147,84], block_2: [44,6,42,24,16,112,64], block_3: [44,10,68,39,12,86,49]},
    {block_1: [44,10,68,39,12,86,49], block_2: [64,11,77,44,21,147,84], block_3: [24,3,25,14,8,60,34]},
    {block_1: [54,8,60,34,18,130,74], block_2: [44,7,51,29,15,103,59], block_3: [44,6,42,24,16,112,64]},
    {block_1: [34,3,25,14,13,95,54], block_2: [34,7,51,29,10,68,39], block_3: [54,12,86,49,15,103,59]},
    {block_1: [24,2,16,9,10,68,39], block_2: [34,3,25,14,13,95,54], block_3: [54,10,68,39,17,121,69]},
    {block_1: [54,10,68,39,17,121,69], block_2: [24,2,16,9,10,68,39], block_3: [24,1,7,4,11,77,44]},
    {block_1: [34,7,51,29,10,68,39], block_2: [34,6,42,24,11,77,44], block_3: [34,5,33,19,12,86,49]},
    {block_1: [44,6,42,24,16,112,64], block_2: [54,8,60,34,18,130,74], block_3: [64,15,103,59,17,121,69]},
    {block_1: [34,5,33,19,12,86,49], block_2: [44,10,68,39,12,86,49], block_3: [24,5,33,19,7,51,29]},
    {block_1: [44,7,51,29,15,103,59], block_2: [24,1,7,4,11,77,44], block_3: [34,3,25,14,13,95,54]},
    {block_1: [44,8,60,34,13,95,54], block_2: [54,12,86,49,15,103,59], block_3: [54,11,77,44,16,112,64]},
    {block_1: [64,12,86,49,20,138,79], block_2: [24,5,33,19,7,51,29], block_3: [64,11,77,44,21,147,84]},
   ]
   
   var subj_60 = [
    {block_1: [24,2,16,9,10,68,39], block_2: [34,5,33,19,12,86,49], block_3: [24,5,33,19,7,51,29]},
    {block_1: [24,5,33,19,7,51,29], block_2: [64,11,77,44,21,147,84], block_3: [44,7,51,29,15,103,59]},
    {block_1: [34,5,33,19,12,86,49], block_2: [44,7,51,29,15,103,59], block_3: [54,8,60,34,18,130,74]},
    {block_1: [34,7,51,29,10,68,39], block_2: [34,3,25,14,13,95,54], block_3: [34,3,25,14,13,95,54]},
    {block_1: [34,6,42,24,11,77,44], block_2: [64,15,103,59,17,121,69], block_3: [54,12,86,49,15,103,59]},
    {block_1: [44,8,60,34,13,95,54], block_2: [24,5,33,19,7,51,29], block_3: [44,10,68,39,12,86,49]},
    {block_1: [64,15,103,59,17,121,69], block_2: [64,13,95,54,18,130,74], block_3: [34,7,51,29,10,68,39]},
    {block_1: [44,7,51,29,15,103,59], block_2: [34,6,42,24,11,77,44], block_3: [54,10,68,39,17,121,69]},
    {block_1: [64,13,95,54,18,130,74], block_2: [44,10,68,39,12,86,49], block_3: [44,6,42,24,16,112,64]},
    {block_1: [64,11,77,44,21,147,84], block_2: [24,2,16,9,10,68,39], block_3: [64,12,86,49,20,138,79]},
    {block_1: [54,8,60,34,18,130,74], block_2: [54,11,77,44,16,112,64], block_3: [34,6,42,24,11,77,44]},
    {block_1: [54,12,86,49,15,103,59], block_2: [64,12,86,49,20,138,79], block_3: [54,11,77,44,16,112,64]},
    {block_1: [54,10,68,39,17,121,69], block_2: [54,10,68,39,17,121,69], block_3: [24,1,7,4,11,77,44]},
    {block_1: [64,12,86,49,20,138,79], block_2: [44,8,60,34,13,95,54], block_3: [44,8,60,34,13,95,54]},
    {block_1: [44,10,68,39,12,86,49], block_2: [54,8,60,34,18,130,74], block_3: [34,5,33,19,12,86,49]},
    {block_1: [44,6,42,24,16,112,64], block_2: [54,12,86,49,15,103,59], block_3: [24,3,25,14,8,60,34]},
    {block_1: [54,11,77,44,16,112,64], block_2: [34,7,51,29,10,68,39], block_3: [24,2,16,9,10,68,39]},
    {block_1: [34,3,25,14,13,95,54], block_2: [44,6,42,24,16,112,64], block_3: [64,15,103,59,17,121,69]},
    {block_1: [24,3,25,14,8,60,34], block_2: [24,3,25,14,8,60,34], block_3: [64,11,77,44,21,147,84]},
    {block_1: [24,1,7,4,11,77,44], block_2: [24,1,7,4,11,77,44], block_3: [64,13,95,54,18,130,74]},
   ]
   
   var subj_61 = [
    {block_1: [54,8,60,34,18,130,74], block_2: [64,11,77,44,21,147,84], block_3: [34,5,33,19,12,86,49]},
    {block_1: [24,5,33,19,7,51,29], block_2: [34,7,51,29,10,68,39], block_3: [54,8,60,34,18,130,74]},
    {block_1: [44,10,68,39,12,86,49], block_2: [44,10,68,39,12,86,49], block_3: [34,6,42,24,11,77,44]},
    {block_1: [34,5,33,19,12,86,49], block_2: [64,13,95,54,18,130,74], block_3: [44,8,60,34,13,95,54]},
    {block_1: [54,11,77,44,16,112,64], block_2: [64,15,103,59,17,121,69], block_3: [54,10,68,39,17,121,69]},
    {block_1: [44,7,51,29,15,103,59], block_2: [64,12,86,49,20,138,79], block_3: [64,12,86,49,20,138,79]},
    {block_1: [34,7,51,29,10,68,39], block_2: [44,8,60,34,13,95,54], block_3: [24,1,7,4,11,77,44]},
    {block_1: [34,3,25,14,13,95,54], block_2: [34,6,42,24,11,77,44], block_3: [64,15,103,59,17,121,69]},
    {block_1: [64,11,77,44,21,147,84], block_2: [44,6,42,24,16,112,64], block_3: [64,13,95,54,18,130,74]},
    {block_1: [24,3,25,14,8,60,34], block_2: [24,3,25,14,8,60,34], block_3: [24,5,33,19,7,51,29]},
    {block_1: [44,6,42,24,16,112,64], block_2: [34,5,33,19,12,86,49], block_3: [44,6,42,24,16,112,64]},
    {block_1: [54,12,86,49,15,103,59], block_2: [24,2,16,9,10,68,39], block_3: [34,3,25,14,13,95,54]},
    {block_1: [64,13,95,54,18,130,74], block_2: [54,8,60,34,18,130,74], block_3: [54,12,86,49,15,103,59]},
    {block_1: [64,15,103,59,17,121,69], block_2: [54,11,77,44,16,112,64], block_3: [64,11,77,44,21,147,84]},
    {block_1: [44,8,60,34,13,95,54], block_2: [54,10,68,39,17,121,69], block_3: [34,7,51,29,10,68,39]},
    {block_1: [54,10,68,39,17,121,69], block_2: [44,7,51,29,15,103,59], block_3: [24,2,16,9,10,68,39]},
    {block_1: [24,1,7,4,11,77,44], block_2: [24,1,7,4,11,77,44], block_3: [24,3,25,14,8,60,34]},
    {block_1: [64,12,86,49,20,138,79], block_2: [54,12,86,49,15,103,59], block_3: [44,10,68,39,12,86,49]},
    {block_1: [34,6,42,24,11,77,44], block_2: [34,3,25,14,13,95,54], block_3: [54,11,77,44,16,112,64]},
    {block_1: [24,2,16,9,10,68,39], block_2: [24,5,33,19,7,51,29], block_3: [44,7,51,29,15,103,59]},
   ]
   
   var subj_62 = [
    {block_1: [34,7,51,29,10,68,39], block_2: [34,7,51,29,10,68,39], block_3: [24,5,33,19,7,51,29]},
    {block_1: [44,7,51,29,15,103,59], block_2: [44,10,68,39,12,86,49], block_3: [44,8,60,34,13,95,54]},
    {block_1: [54,11,77,44,16,112,64], block_2: [44,8,60,34,13,95,54], block_3: [34,7,51,29,10,68,39]},
    {block_1: [34,5,33,19,12,86,49], block_2: [44,6,42,24,16,112,64], block_3: [64,13,95,54,18,130,74]},
    {block_1: [24,1,7,4,11,77,44], block_2: [64,12,86,49,20,138,79], block_3: [64,11,77,44,21,147,84]},
    {block_1: [34,3,25,14,13,95,54], block_2: [64,11,77,44,21,147,84], block_3: [24,3,25,14,8,60,34]},
    {block_1: [24,2,16,9,10,68,39], block_2: [24,3,25,14,8,60,34], block_3: [34,3,25,14,13,95,54]},
    {block_1: [64,12,86,49,20,138,79], block_2: [44,7,51,29,15,103,59], block_3: [54,8,60,34,18,130,74]},
    {block_1: [24,5,33,19,7,51,29], block_2: [34,3,25,14,13,95,54], block_3: [54,12,86,49,15,103,59]},
    {block_1: [54,10,68,39,17,121,69], block_2: [54,8,60,34,18,130,74], block_3: [64,12,86,49,20,138,79]},
    {block_1: [44,6,42,24,16,112,64], block_2: [24,5,33,19,7,51,29], block_3: [24,1,7,4,11,77,44]},
    {block_1: [54,12,86,49,15,103,59], block_2: [54,11,77,44,16,112,64], block_3: [54,11,77,44,16,112,64]},
    {block_1: [64,15,103,59,17,121,69], block_2: [24,1,7,4,11,77,44], block_3: [54,10,68,39,17,121,69]},
    {block_1: [64,11,77,44,21,147,84], block_2: [64,13,95,54,18,130,74], block_3: [44,7,51,29,15,103,59]},
    {block_1: [34,6,42,24,11,77,44], block_2: [64,15,103,59,17,121,69], block_3: [44,6,42,24,16,112,64]},
    {block_1: [44,8,60,34,13,95,54], block_2: [24,2,16,9,10,68,39], block_3: [34,5,33,19,12,86,49]},
    {block_1: [24,3,25,14,8,60,34], block_2: [34,6,42,24,11,77,44], block_3: [44,10,68,39,12,86,49]},
    {block_1: [64,13,95,54,18,130,74], block_2: [54,12,86,49,15,103,59], block_3: [64,15,103,59,17,121,69]},
    {block_1: [44,10,68,39,12,86,49], block_2: [34,5,33,19,12,86,49], block_3: [24,2,16,9,10,68,39]},
    {block_1: [54,8,60,34,18,130,74], block_2: [54,10,68,39,17,121,69], block_3: [34,6,42,24,11,77,44]},
   ]
   
   var subj_63 = [
    {block_1: [44,8,60,34,13,95,54], block_2: [54,11,77,44,16,112,64], block_3: [54,11,77,44,16,112,64]},
    {block_1: [64,15,103,59,17,121,69], block_2: [64,13,95,54,18,130,74], block_3: [64,13,95,54,18,130,74]},
    {block_1: [24,5,33,19,7,51,29], block_2: [34,7,51,29,10,68,39], block_3: [34,6,42,24,11,77,44]},
    {block_1: [44,10,68,39,12,86,49], block_2: [24,3,25,14,8,60,34], block_3: [34,5,33,19,12,86,49]},
    {block_1: [34,7,51,29,10,68,39], block_2: [34,3,25,14,13,95,54], block_3: [64,15,103,59,17,121,69]},
    {block_1: [24,3,25,14,8,60,34], block_2: [64,15,103,59,17,121,69], block_3: [34,7,51,29,10,68,39]},
    {block_1: [44,6,42,24,16,112,64], block_2: [34,5,33,19,12,86,49], block_3: [64,12,86,49,20,138,79]},
    {block_1: [54,8,60,34,18,130,74], block_2: [24,1,7,4,11,77,44], block_3: [54,12,86,49,15,103,59]},
    {block_1: [64,13,95,54,18,130,74], block_2: [44,10,68,39,12,86,49], block_3: [24,3,25,14,8,60,34]},
    {block_1: [24,2,16,9,10,68,39], block_2: [64,11,77,44,21,147,84], block_3: [44,10,68,39,12,86,49]},
    {block_1: [24,1,7,4,11,77,44], block_2: [34,6,42,24,11,77,44], block_3: [24,5,33,19,7,51,29]},
    {block_1: [64,12,86,49,20,138,79], block_2: [54,8,60,34,18,130,74], block_3: [44,8,60,34,13,95,54]},
    {block_1: [44,7,51,29,15,103,59], block_2: [44,7,51,29,15,103,59], block_3: [34,3,25,14,13,95,54]},
    {block_1: [34,6,42,24,11,77,44], block_2: [54,10,68,39,17,121,69], block_3: [54,8,60,34,18,130,74]},
    {block_1: [34,5,33,19,12,86,49], block_2: [44,6,42,24,16,112,64], block_3: [44,7,51,29,15,103,59]},
    {block_1: [54,12,86,49,15,103,59], block_2: [54,12,86,49,15,103,59], block_3: [24,2,16,9,10,68,39]},
    {block_1: [54,10,68,39,17,121,69], block_2: [24,5,33,19,7,51,29], block_3: [24,1,7,4,11,77,44]},
    {block_1: [64,11,77,44,21,147,84], block_2: [44,8,60,34,13,95,54], block_3: [44,6,42,24,16,112,64]},
    {block_1: [54,11,77,44,16,112,64], block_2: [24,2,16,9,10,68,39], block_3: [64,11,77,44,21,147,84]},
    {block_1: [34,3,25,14,13,95,54], block_2: [64,12,86,49,20,138,79], block_3: [54,10,68,39,17,121,69]},
   ]
   
   var subj_64 = [
    {block_1: [44,6,42,24,16,112,64], block_2: [34,6,42,24,11,77,44], block_3: [64,12,86,49,20,138,79]},
    {block_1: [54,12,86,49,15,103,59], block_2: [64,12,86,49,20,138,79], block_3: [34,6,42,24,11,77,44]},
    {block_1: [44,7,51,29,15,103,59], block_2: [54,12,86,49,15,103,59], block_3: [44,8,60,34,13,95,54]},
    {block_1: [24,2,16,9,10,68,39], block_2: [24,1,7,4,11,77,44], block_3: [34,3,25,14,13,95,54]},
    {block_1: [54,11,77,44,16,112,64], block_2: [44,8,60,34,13,95,54], block_3: [54,8,60,34,18,130,74]},
    {block_1: [34,3,25,14,13,95,54], block_2: [24,3,25,14,8,60,34], block_3: [64,15,103,59,17,121,69]},
    {block_1: [34,5,33,19,12,86,49], block_2: [64,11,77,44,21,147,84], block_3: [34,7,51,29,10,68,39]},
    {block_1: [24,1,7,4,11,77,44], block_2: [44,7,51,29,15,103,59], block_3: [44,7,51,29,15,103,59]},
    {block_1: [64,11,77,44,21,147,84], block_2: [64,13,95,54,18,130,74], block_3: [24,1,7,4,11,77,44]},
    {block_1: [44,10,68,39,12,86,49], block_2: [34,5,33,19,12,86,49], block_3: [64,13,95,54,18,130,74]},
    {block_1: [34,7,51,29,10,68,39], block_2: [44,6,42,24,16,112,64], block_3: [44,10,68,39,12,86,49]},
    {block_1: [64,15,103,59,17,121,69], block_2: [64,15,103,59,17,121,69], block_3: [24,2,16,9,10,68,39]},
    {block_1: [24,3,25,14,8,60,34], block_2: [24,2,16,9,10,68,39], block_3: [34,5,33,19,12,86,49]},
    {block_1: [34,6,42,24,11,77,44], block_2: [54,8,60,34,18,130,74], block_3: [24,5,33,19,7,51,29]},
    {block_1: [54,8,60,34,18,130,74], block_2: [24,5,33,19,7,51,29], block_3: [44,6,42,24,16,112,64]},
    {block_1: [64,12,86,49,20,138,79], block_2: [34,3,25,14,13,95,54], block_3: [24,3,25,14,8,60,34]},
    {block_1: [64,13,95,54,18,130,74], block_2: [54,10,68,39,17,121,69], block_3: [54,12,86,49,15,103,59]},
    {block_1: [24,5,33,19,7,51,29], block_2: [54,11,77,44,16,112,64], block_3: [54,10,68,39,17,121,69]},
    {block_1: [44,8,60,34,13,95,54], block_2: [44,10,68,39,12,86,49], block_3: [54,11,77,44,16,112,64]},
    {block_1: [54,10,68,39,17,121,69], block_2: [34,7,51,29,10,68,39], block_3: [64,11,77,44,21,147,84]},
   ]
   
   var subj_65 = [
    {block_1: [24,5,33,19,7,51,29], block_2: [34,6,42,24,11,77,44], block_3: [64,13,95,54,18,130,74]},
    {block_1: [64,13,95,54,18,130,74], block_2: [44,6,42,24,16,112,64], block_3: [34,3,25,14,13,95,54]},
    {block_1: [44,7,51,29,15,103,59], block_2: [34,5,33,19,12,86,49], block_3: [34,6,42,24,11,77,44]},
    {block_1: [44,6,42,24,16,112,64], block_2: [24,1,7,4,11,77,44], block_3: [24,5,33,19,7,51,29]},
    {block_1: [54,8,60,34,18,130,74], block_2: [44,7,51,29,15,103,59], block_3: [34,7,51,29,10,68,39]},
    {block_1: [34,6,42,24,11,77,44], block_2: [34,3,25,14,13,95,54], block_3: [64,12,86,49,20,138,79]},
    {block_1: [64,11,77,44,21,147,84], block_2: [24,2,16,9,10,68,39], block_3: [44,6,42,24,16,112,64]},
    {block_1: [34,3,25,14,13,95,54], block_2: [64,13,95,54,18,130,74], block_3: [24,3,25,14,8,60,34]},
    {block_1: [54,12,86,49,15,103,59], block_2: [24,5,33,19,7,51,29], block_3: [24,1,7,4,11,77,44]},
    {block_1: [24,2,16,9,10,68,39], block_2: [54,11,77,44,16,112,64], block_3: [44,10,68,39,12,86,49]},
    {block_1: [24,3,25,14,8,60,34], block_2: [34,7,51,29,10,68,39], block_3: [54,10,68,39,17,121,69]},
    {block_1: [54,10,68,39,17,121,69], block_2: [54,8,60,34,18,130,74], block_3: [24,2,16,9,10,68,39]},
    {block_1: [24,1,7,4,11,77,44], block_2: [54,10,68,39,17,121,69], block_3: [54,11,77,44,16,112,64]},
    {block_1: [34,5,33,19,12,86,49], block_2: [64,11,77,44,21,147,84], block_3: [44,7,51,29,15,103,59]},
    {block_1: [64,15,103,59,17,121,69], block_2: [44,8,60,34,13,95,54], block_3: [54,12,86,49,15,103,59]},
    {block_1: [44,10,68,39,12,86,49], block_2: [64,15,103,59,17,121,69], block_3: [34,5,33,19,12,86,49]},
    {block_1: [64,12,86,49,20,138,79], block_2: [64,12,86,49,20,138,79], block_3: [64,11,77,44,21,147,84]},
    {block_1: [44,8,60,34,13,95,54], block_2: [44,10,68,39,12,86,49], block_3: [64,15,103,59,17,121,69]},
    {block_1: [54,11,77,44,16,112,64], block_2: [54,12,86,49,15,103,59], block_3: [44,8,60,34,13,95,54]},
    {block_1: [34,7,51,29,10,68,39], block_2: [24,3,25,14,8,60,34], block_3: [54,8,60,34,18,130,74]},
   ]
   
   var subj_66 = [
    {block_1: [34,5,33,19,12,86,49], block_2: [24,5,33,19,7,51,29], block_3: [24,3,25,14,8,60,34]},
    {block_1: [24,2,16,9,10,68,39], block_2: [34,3,25,14,13,95,54], block_3: [34,6,42,24,11,77,44]},
    {block_1: [24,1,7,4,11,77,44], block_2: [24,3,25,14,8,60,34], block_3: [44,7,51,29,15,103,59]},
    {block_1: [64,13,95,54,18,130,74], block_2: [54,11,77,44,16,112,64], block_3: [64,15,103,59,17,121,69]},
    {block_1: [64,15,103,59,17,121,69], block_2: [34,7,51,29,10,68,39], block_3: [64,11,77,44,21,147,84]},
    {block_1: [54,12,86,49,15,103,59], block_2: [64,11,77,44,21,147,84], block_3: [64,12,86,49,20,138,79]},
    {block_1: [44,8,60,34,13,95,54], block_2: [24,2,16,9,10,68,39], block_3: [24,5,33,19,7,51,29]},
    {block_1: [64,12,86,49,20,138,79], block_2: [54,8,60,34,18,130,74], block_3: [44,10,68,39,12,86,49]},
    {block_1: [24,3,25,14,8,60,34], block_2: [44,6,42,24,16,112,64], block_3: [34,7,51,29,10,68,39]},
    {block_1: [24,5,33,19,7,51,29], block_2: [34,5,33,19,12,86,49], block_3: [34,5,33,19,12,86,49]},
    {block_1: [34,3,25,14,13,95,54], block_2: [64,13,95,54,18,130,74], block_3: [54,10,68,39,17,121,69]},
    {block_1: [44,6,42,24,16,112,64], block_2: [24,1,7,4,11,77,44], block_3: [54,8,60,34,18,130,74]},
    {block_1: [54,11,77,44,16,112,64], block_2: [44,7,51,29,15,103,59], block_3: [34,3,25,14,13,95,54]},
    {block_1: [54,10,68,39,17,121,69], block_2: [64,15,103,59,17,121,69], block_3: [44,8,60,34,13,95,54]},
    {block_1: [44,10,68,39,12,86,49], block_2: [44,8,60,34,13,95,54], block_3: [24,1,7,4,11,77,44]},
    {block_1: [64,11,77,44,21,147,84], block_2: [54,10,68,39,17,121,69], block_3: [54,11,77,44,16,112,64]},
    {block_1: [34,7,51,29,10,68,39], block_2: [44,10,68,39,12,86,49], block_3: [24,2,16,9,10,68,39]},
    {block_1: [54,8,60,34,18,130,74], block_2: [54,12,86,49,15,103,59], block_3: [64,13,95,54,18,130,74]},
    {block_1: [34,6,42,24,11,77,44], block_2: [34,6,42,24,11,77,44], block_3: [44,6,42,24,16,112,64]},
    {block_1: [44,7,51,29,15,103,59], block_2: [64,12,86,49,20,138,79], block_3: [54,12,86,49,15,103,59]},
   ]
   
   var subj_67 = [
    {block_1: [34,3,25,14,13,95,54], block_2: [64,12,86,49,20,138,79], block_3: [64,12,86,49,20,138,79]},
    {block_1: [44,10,68,39,12,86,49], block_2: [44,6,42,24,16,112,64], block_3: [64,11,77,44,21,147,84]},
    {block_1: [64,13,95,54,18,130,74], block_2: [44,7,51,29,15,103,59], block_3: [64,15,103,59,17,121,69]},
    {block_1: [34,5,33,19,12,86,49], block_2: [44,10,68,39,12,86,49], block_3: [44,8,60,34,13,95,54]},
    {block_1: [24,1,7,4,11,77,44], block_2: [34,5,33,19,12,86,49], block_3: [54,10,68,39,17,121,69]},
    {block_1: [34,7,51,29,10,68,39], block_2: [34,6,42,24,11,77,44], block_3: [44,7,51,29,15,103,59]},
    {block_1: [54,11,77,44,16,112,64], block_2: [64,11,77,44,21,147,84], block_3: [24,2,16,9,10,68,39]},
    {block_1: [54,12,86,49,15,103,59], block_2: [24,1,7,4,11,77,44], block_3: [64,13,95,54,18,130,74]},
    {block_1: [24,5,33,19,7,51,29], block_2: [54,11,77,44,16,112,64], block_3: [54,8,60,34,18,130,74]},
    {block_1: [44,8,60,34,13,95,54], block_2: [34,3,25,14,13,95,54], block_3: [54,12,86,49,15,103,59]},
    {block_1: [34,6,42,24,11,77,44], block_2: [54,12,86,49,15,103,59], block_3: [24,1,7,4,11,77,44]},
    {block_1: [44,7,51,29,15,103,59], block_2: [34,7,51,29,10,68,39], block_3: [24,5,33,19,7,51,29]},
    {block_1: [54,10,68,39,17,121,69], block_2: [54,10,68,39,17,121,69], block_3: [54,11,77,44,16,112,64]},
    {block_1: [54,8,60,34,18,130,74], block_2: [54,8,60,34,18,130,74], block_3: [44,10,68,39,12,86,49]},
    {block_1: [44,6,42,24,16,112,64], block_2: [44,8,60,34,13,95,54], block_3: [34,7,51,29,10,68,39]},
    {block_1: [24,3,25,14,8,60,34], block_2: [64,15,103,59,17,121,69], block_3: [34,3,25,14,13,95,54]},
    {block_1: [64,11,77,44,21,147,84], block_2: [24,5,33,19,7,51,29], block_3: [44,6,42,24,16,112,64]},
    {block_1: [64,12,86,49,20,138,79], block_2: [24,3,25,14,8,60,34], block_3: [24,3,25,14,8,60,34]},
    {block_1: [24,2,16,9,10,68,39], block_2: [64,13,95,54,18,130,74], block_3: [34,6,42,24,11,77,44]},
    {block_1: [64,15,103,59,17,121,69], block_2: [24,2,16,9,10,68,39], block_3: [34,5,33,19,12,86,49]},
   ]
   
   var subj_68 = [
    {block_1: [24,1,7,4,11,77,44], block_2: [54,11,77,44,16,112,64], block_3: [34,5,33,19,12,86,49]},
    {block_1: [64,11,77,44,21,147,84], block_2: [34,6,42,24,11,77,44], block_3: [24,2,16,9,10,68,39]},
    {block_1: [54,12,86,49,15,103,59], block_2: [64,13,95,54,18,130,74], block_3: [54,12,86,49,15,103,59]},
    {block_1: [34,6,42,24,11,77,44], block_2: [44,7,51,29,15,103,59], block_3: [44,8,60,34,13,95,54]},
    {block_1: [54,8,60,34,18,130,74], block_2: [54,8,60,34,18,130,74], block_3: [64,12,86,49,20,138,79]},
    {block_1: [44,6,42,24,16,112,64], block_2: [54,12,86,49,15,103,59], block_3: [24,3,25,14,8,60,34]},
    {block_1: [64,15,103,59,17,121,69], block_2: [44,6,42,24,16,112,64], block_3: [44,6,42,24,16,112,64]},
    {block_1: [64,13,95,54,18,130,74], block_2: [34,5,33,19,12,86,49], block_3: [34,7,51,29,10,68,39]},
    {block_1: [64,12,86,49,20,138,79], block_2: [24,3,25,14,8,60,34], block_3: [54,10,68,39,17,121,69]},
    {block_1: [24,5,33,19,7,51,29], block_2: [44,10,68,39,12,86,49], block_3: [54,11,77,44,16,112,64]},
    {block_1: [44,7,51,29,15,103,59], block_2: [64,11,77,44,21,147,84], block_3: [64,11,77,44,21,147,84]},
    {block_1: [24,3,25,14,8,60,34], block_2: [24,2,16,9,10,68,39], block_3: [44,10,68,39,12,86,49]},
    {block_1: [44,8,60,34,13,95,54], block_2: [24,5,33,19,7,51,29], block_3: [24,1,7,4,11,77,44]},
    {block_1: [34,3,25,14,13,95,54], block_2: [64,12,86,49,20,138,79], block_3: [44,7,51,29,15,103,59]},
    {block_1: [54,11,77,44,16,112,64], block_2: [34,7,51,29,10,68,39], block_3: [34,3,25,14,13,95,54]},
    {block_1: [34,5,33,19,12,86,49], block_2: [34,3,25,14,13,95,54], block_3: [24,5,33,19,7,51,29]},
    {block_1: [54,10,68,39,17,121,69], block_2: [44,8,60,34,13,95,54], block_3: [34,6,42,24,11,77,44]},
    {block_1: [44,10,68,39,12,86,49], block_2: [64,15,103,59,17,121,69], block_3: [64,13,95,54,18,130,74]},
    {block_1: [24,2,16,9,10,68,39], block_2: [24,1,7,4,11,77,44], block_3: [64,15,103,59,17,121,69]},
    {block_1: [34,7,51,29,10,68,39], block_2: [54,10,68,39,17,121,69], block_3: [54,8,60,34,18,130,74]},
   ]
   
   var subj_69 = [
    {block_1: [44,8,60,34,13,95,54], block_2: [64,13,95,54,18,130,74], block_3: [24,3,25,14,8,60,34]},
    {block_1: [24,5,33,19,7,51,29], block_2: [34,5,33,19,12,86,49], block_3: [44,6,42,24,16,112,64]},
    {block_1: [64,15,103,59,17,121,69], block_2: [34,3,25,14,13,95,54], block_3: [54,10,68,39,17,121,69]},
    {block_1: [54,10,68,39,17,121,69], block_2: [54,10,68,39,17,121,69], block_3: [64,13,95,54,18,130,74]},
    {block_1: [64,13,95,54,18,130,74], block_2: [24,2,16,9,10,68,39], block_3: [34,3,25,14,13,95,54]},
    {block_1: [44,10,68,39,12,86,49], block_2: [24,1,7,4,11,77,44], block_3: [44,8,60,34,13,95,54]},
    {block_1: [54,8,60,34,18,130,74], block_2: [44,10,68,39,12,86,49], block_3: [24,2,16,9,10,68,39]},
    {block_1: [24,2,16,9,10,68,39], block_2: [64,12,86,49,20,138,79], block_3: [64,12,86,49,20,138,79]},
    {block_1: [34,6,42,24,11,77,44], block_2: [24,5,33,19,7,51,29], block_3: [24,5,33,19,7,51,29]},
    {block_1: [34,5,33,19,12,86,49], block_2: [54,12,86,49,15,103,59], block_3: [64,15,103,59,17,121,69]},
    {block_1: [54,12,86,49,15,103,59], block_2: [44,8,60,34,13,95,54], block_3: [64,11,77,44,21,147,84]},
    {block_1: [34,7,51,29,10,68,39], block_2: [44,7,51,29,15,103,59], block_3: [44,7,51,29,15,103,59]},
    {block_1: [44,6,42,24,16,112,64], block_2: [64,11,77,44,21,147,84], block_3: [34,7,51,29,10,68,39]},
    {block_1: [54,11,77,44,16,112,64], block_2: [54,8,60,34,18,130,74], block_3: [34,6,42,24,11,77,44]},
    {block_1: [64,12,86,49,20,138,79], block_2: [54,11,77,44,16,112,64], block_3: [54,12,86,49,15,103,59]},
    {block_1: [24,3,25,14,8,60,34], block_2: [44,6,42,24,16,112,64], block_3: [54,11,77,44,16,112,64]},
    {block_1: [44,7,51,29,15,103,59], block_2: [64,15,103,59,17,121,69], block_3: [44,10,68,39,12,86,49]},
    {block_1: [64,11,77,44,21,147,84], block_2: [34,7,51,29,10,68,39], block_3: [54,8,60,34,18,130,74]},
    {block_1: [24,1,7,4,11,77,44], block_2: [24,3,25,14,8,60,34], block_3: [34,5,33,19,12,86,49]},
    {block_1: [34,3,25,14,13,95,54], block_2: [34,6,42,24,11,77,44], block_3: [24,1,7,4,11,77,44]},
   ]
   
   var subj_70 = [
    {block_1: [54,11,77,44,16,112,64], block_2: [64,13,95,54,18,130,74], block_3: [34,3,25,14,13,95,54]},
    {block_1: [34,6,42,24,11,77,44], block_2: [34,7,51,29,10,68,39], block_3: [34,5,33,19,12,86,49]},
    {block_1: [54,8,60,34,18,130,74], block_2: [54,12,86,49,15,103,59], block_3: [34,7,51,29,10,68,39]},
    {block_1: [24,1,7,4,11,77,44], block_2: [24,2,16,9,10,68,39], block_3: [44,10,68,39,12,86,49]},
    {block_1: [64,12,86,49,20,138,79], block_2: [34,5,33,19,12,86,49], block_3: [54,11,77,44,16,112,64]},
    {block_1: [54,10,68,39,17,121,69], block_2: [64,15,103,59,17,121,69], block_3: [24,2,16,9,10,68,39]},
    {block_1: [34,7,51,29,10,68,39], block_2: [24,5,33,19,7,51,29], block_3: [64,11,77,44,21,147,84]},
    {block_1: [44,10,68,39,12,86,49], block_2: [44,7,51,29,15,103,59], block_3: [54,8,60,34,18,130,74]},
    {block_1: [24,2,16,9,10,68,39], block_2: [34,3,25,14,13,95,54], block_3: [54,12,86,49,15,103,59]},
    {block_1: [34,5,33,19,12,86,49], block_2: [44,6,42,24,16,112,64], block_3: [54,10,68,39,17,121,69]},
    {block_1: [64,15,103,59,17,121,69], block_2: [34,6,42,24,11,77,44], block_3: [24,5,33,19,7,51,29]},
    {block_1: [24,3,25,14,8,60,34], block_2: [54,11,77,44,16,112,64], block_3: [24,1,7,4,11,77,44]},
    {block_1: [34,3,25,14,13,95,54], block_2: [54,8,60,34,18,130,74], block_3: [44,6,42,24,16,112,64]},
    {block_1: [54,12,86,49,15,103,59], block_2: [44,8,60,34,13,95,54], block_3: [24,3,25,14,8,60,34]},
    {block_1: [44,7,51,29,15,103,59], block_2: [44,10,68,39,12,86,49], block_3: [44,7,51,29,15,103,59]},
    {block_1: [24,5,33,19,7,51,29], block_2: [24,3,25,14,8,60,34], block_3: [64,12,86,49,20,138,79]},
    {block_1: [44,6,42,24,16,112,64], block_2: [24,1,7,4,11,77,44], block_3: [64,13,95,54,18,130,74]},
    {block_1: [64,11,77,44,21,147,84], block_2: [64,12,86,49,20,138,79], block_3: [44,8,60,34,13,95,54]},
    {block_1: [44,8,60,34,13,95,54], block_2: [64,11,77,44,21,147,84], block_3: [64,15,103,59,17,121,69]},
    {block_1: [64,13,95,54,18,130,74], block_2: [54,10,68,39,17,121,69], block_3: [34,6,42,24,11,77,44]},
   ]
   
   var subj_71 = [
    {block_1: [24,1,7,4,11,77,44], block_2: [64,11,77,44,21,147,84], block_3: [44,7,51,29,15,103,59]},
    {block_1: [44,7,51,29,15,103,59], block_2: [34,5,33,19,12,86,49], block_3: [24,3,25,14,8,60,34]},
    {block_1: [44,10,68,39,12,86,49], block_2: [34,3,25,14,13,95,54], block_3: [34,3,25,14,13,95,54]},
    {block_1: [64,13,95,54,18,130,74], block_2: [24,2,16,9,10,68,39], block_3: [24,2,16,9,10,68,39]},
    {block_1: [64,15,103,59,17,121,69], block_2: [44,6,42,24,16,112,64], block_3: [44,8,60,34,13,95,54]},
    {block_1: [24,5,33,19,7,51,29], block_2: [64,15,103,59,17,121,69], block_3: [54,8,60,34,18,130,74]},
    {block_1: [24,2,16,9,10,68,39], block_2: [24,1,7,4,11,77,44], block_3: [64,11,77,44,21,147,84]},
    {block_1: [24,3,25,14,8,60,34], block_2: [24,3,25,14,8,60,34], block_3: [24,5,33,19,7,51,29]},
    {block_1: [64,12,86,49,20,138,79], block_2: [44,10,68,39,12,86,49], block_3: [34,6,42,24,11,77,44]},
    {block_1: [44,6,42,24,16,112,64], block_2: [64,12,86,49,20,138,79], block_3: [44,6,42,24,16,112,64]},
    {block_1: [54,12,86,49,15,103,59], block_2: [44,7,51,29,15,103,59], block_3: [54,10,68,39,17,121,69]},
    {block_1: [44,8,60,34,13,95,54], block_2: [54,10,68,39,17,121,69], block_3: [44,10,68,39,12,86,49]},
    {block_1: [34,5,33,19,12,86,49], block_2: [64,13,95,54,18,130,74], block_3: [54,12,86,49,15,103,59]},
    {block_1: [34,7,51,29,10,68,39], block_2: [44,8,60,34,13,95,54], block_3: [64,13,95,54,18,130,74]},
    {block_1: [34,6,42,24,11,77,44], block_2: [54,11,77,44,16,112,64], block_3: [64,15,103,59,17,121,69]},
    {block_1: [54,10,68,39,17,121,69], block_2: [34,7,51,29,10,68,39], block_3: [34,7,51,29,10,68,39]},
    {block_1: [64,11,77,44,21,147,84], block_2: [54,12,86,49,15,103,59], block_3: [34,5,33,19,12,86,49]},
    {block_1: [34,3,25,14,13,95,54], block_2: [54,8,60,34,18,130,74], block_3: [24,1,7,4,11,77,44]},
    {block_1: [54,11,77,44,16,112,64], block_2: [34,6,42,24,11,77,44], block_3: [64,12,86,49,20,138,79]},
    {block_1: [54,8,60,34,18,130,74], block_2: [24,5,33,19,7,51,29], block_3: [54,11,77,44,16,112,64]},
   ]
   
   var subj_72 = [
    {block_1: [24,1,7,4,11,77,44], block_2: [54,12,86,49,15,103,59], block_3: [34,7,51,29,10,68,39]},
    {block_1: [24,5,33,19,7,51,29], block_2: [64,15,103,59,17,121,69], block_3: [44,10,68,39,12,86,49]},
    {block_1: [64,11,77,44,21,147,84], block_2: [54,11,77,44,16,112,64], block_3: [54,10,68,39,17,121,69]},
    {block_1: [44,10,68,39,12,86,49], block_2: [24,1,7,4,11,77,44], block_3: [64,11,77,44,21,147,84]},
    {block_1: [44,8,60,34,13,95,54], block_2: [24,3,25,14,8,60,34], block_3: [64,13,95,54,18,130,74]},
    {block_1: [64,12,86,49,20,138,79], block_2: [34,3,25,14,13,95,54], block_3: [24,1,7,4,11,77,44]},
    {block_1: [54,12,86,49,15,103,59], block_2: [54,10,68,39,17,121,69], block_3: [34,6,42,24,11,77,44]},
    {block_1: [54,11,77,44,16,112,64], block_2: [34,7,51,29,10,68,39], block_3: [34,3,25,14,13,95,54]},
    {block_1: [24,3,25,14,8,60,34], block_2: [44,10,68,39,12,86,49], block_3: [44,7,51,29,15,103,59]},
    {block_1: [24,2,16,9,10,68,39], block_2: [24,5,33,19,7,51,29], block_3: [54,12,86,49,15,103,59]},
    {block_1: [44,6,42,24,16,112,64], block_2: [34,5,33,19,12,86,49], block_3: [54,11,77,44,16,112,64]},
    {block_1: [54,10,68,39,17,121,69], block_2: [44,8,60,34,13,95,54], block_3: [64,15,103,59,17,121,69]},
    {block_1: [64,13,95,54,18,130,74], block_2: [24,2,16,9,10,68,39], block_3: [64,12,86,49,20,138,79]},
    {block_1: [34,7,51,29,10,68,39], block_2: [64,12,86,49,20,138,79], block_3: [54,8,60,34,18,130,74]},
    {block_1: [34,5,33,19,12,86,49], block_2: [34,6,42,24,11,77,44], block_3: [24,5,33,19,7,51,29]},
    {block_1: [44,7,51,29,15,103,59], block_2: [64,11,77,44,21,147,84], block_3: [34,5,33,19,12,86,49]},
    {block_1: [64,15,103,59,17,121,69], block_2: [44,6,42,24,16,112,64], block_3: [24,3,25,14,8,60,34]},
    {block_1: [54,8,60,34,18,130,74], block_2: [64,13,95,54,18,130,74], block_3: [44,6,42,24,16,112,64]},
    {block_1: [34,3,25,14,13,95,54], block_2: [54,8,60,34,18,130,74], block_3: [44,8,60,34,13,95,54]},
    {block_1: [34,6,42,24,11,77,44], block_2: [44,7,51,29,15,103,59], block_3: [24,2,16,9,10,68,39]},
   ]
   
   var subj_73 = [
    {block_1: [54,8,60,34,18,130,74], block_2: [64,13,95,54,18,130,74], block_3: [24,2,16,9,10,68,39]},
    {block_1: [44,10,68,39,12,86,49], block_2: [54,8,60,34,18,130,74], block_3: [44,10,68,39,12,86,49]},
    {block_1: [44,7,51,29,15,103,59], block_2: [44,8,60,34,13,95,54], block_3: [64,13,95,54,18,130,74]},
    {block_1: [34,7,51,29,10,68,39], block_2: [34,7,51,29,10,68,39], block_3: [44,8,60,34,13,95,54]},
    {block_1: [24,1,7,4,11,77,44], block_2: [24,2,16,9,10,68,39], block_3: [54,12,86,49,15,103,59]},
    {block_1: [64,11,77,44,21,147,84], block_2: [64,11,77,44,21,147,84], block_3: [34,5,33,19,12,86,49]},
    {block_1: [44,8,60,34,13,95,54], block_2: [54,10,68,39,17,121,69], block_3: [54,11,77,44,16,112,64]},
    {block_1: [64,13,95,54,18,130,74], block_2: [44,7,51,29,15,103,59], block_3: [34,3,25,14,13,95,54]},
    {block_1: [34,3,25,14,13,95,54], block_2: [34,6,42,24,11,77,44], block_3: [24,3,25,14,8,60,34]},
    {block_1: [24,5,33,19,7,51,29], block_2: [54,11,77,44,16,112,64], block_3: [54,8,60,34,18,130,74]},
    {block_1: [34,6,42,24,11,77,44], block_2: [54,12,86,49,15,103,59], block_3: [54,10,68,39,17,121,69]},
    {block_1: [54,10,68,39,17,121,69], block_2: [24,1,7,4,11,77,44], block_3: [44,7,51,29,15,103,59]},
    {block_1: [34,5,33,19,12,86,49], block_2: [24,3,25,14,8,60,34], block_3: [34,7,51,29,10,68,39]},
    {block_1: [24,3,25,14,8,60,34], block_2: [44,10,68,39,12,86,49], block_3: [64,15,103,59,17,121,69]},
    {block_1: [54,11,77,44,16,112,64], block_2: [34,3,25,14,13,95,54], block_3: [44,6,42,24,16,112,64]},
    {block_1: [64,15,103,59,17,121,69], block_2: [24,5,33,19,7,51,29], block_3: [64,12,86,49,20,138,79]},
    {block_1: [24,2,16,9,10,68,39], block_2: [34,5,33,19,12,86,49], block_3: [24,5,33,19,7,51,29]},
    {block_1: [44,6,42,24,16,112,64], block_2: [64,15,103,59,17,121,69], block_3: [64,11,77,44,21,147,84]},
    {block_1: [64,12,86,49,20,138,79], block_2: [44,6,42,24,16,112,64], block_3: [24,1,7,4,11,77,44]},
    {block_1: [54,12,86,49,15,103,59], block_2: [64,12,86,49,20,138,79], block_3: [34,6,42,24,11,77,44]},
   ]
   
   var subj_74 = [
    {block_1: [44,7,51,29,15,103,59], block_2: [34,3,25,14,13,95,54], block_3: [24,3,25,14,8,60,34]},
    {block_1: [64,11,77,44,21,147,84], block_2: [24,3,25,14,8,60,34], block_3: [34,6,42,24,11,77,44]},
    {block_1: [24,2,16,9,10,68,39], block_2: [34,7,51,29,10,68,39], block_3: [64,15,103,59,17,121,69]},
    {block_1: [34,7,51,29,10,68,39], block_2: [44,6,42,24,16,112,64], block_3: [44,10,68,39,12,86,49]},
    {block_1: [64,13,95,54,18,130,74], block_2: [24,1,7,4,11,77,44], block_3: [54,12,86,49,15,103,59]},
    {block_1: [54,12,86,49,15,103,59], block_2: [54,8,60,34,18,130,74], block_3: [44,6,42,24,16,112,64]},
    {block_1: [24,1,7,4,11,77,44], block_2: [64,15,103,59,17,121,69], block_3: [34,7,51,29,10,68,39]},
    {block_1: [34,6,42,24,11,77,44], block_2: [44,7,51,29,15,103,59], block_3: [64,13,95,54,18,130,74]},
    {block_1: [54,10,68,39,17,121,69], block_2: [44,10,68,39,12,86,49], block_3: [54,8,60,34,18,130,74]},
    {block_1: [54,8,60,34,18,130,74], block_2: [44,8,60,34,13,95,54], block_3: [64,12,86,49,20,138,79]},
    {block_1: [44,10,68,39,12,86,49], block_2: [34,6,42,24,11,77,44], block_3: [54,11,77,44,16,112,64]},
    {block_1: [44,8,60,34,13,95,54], block_2: [24,2,16,9,10,68,39], block_3: [44,8,60,34,13,95,54]},
    {block_1: [44,6,42,24,16,112,64], block_2: [34,5,33,19,12,86,49], block_3: [34,3,25,14,13,95,54]},
    {block_1: [54,11,77,44,16,112,64], block_2: [54,10,68,39,17,121,69], block_3: [44,7,51,29,15,103,59]},
    {block_1: [64,12,86,49,20,138,79], block_2: [54,12,86,49,15,103,59], block_3: [24,5,33,19,7,51,29]},
    {block_1: [34,5,33,19,12,86,49], block_2: [64,13,95,54,18,130,74], block_3: [24,1,7,4,11,77,44]},
    {block_1: [64,15,103,59,17,121,69], block_2: [54,11,77,44,16,112,64], block_3: [24,2,16,9,10,68,39]},
    {block_1: [24,3,25,14,8,60,34], block_2: [24,5,33,19,7,51,29], block_3: [34,5,33,19,12,86,49]},
    {block_1: [24,5,33,19,7,51,29], block_2: [64,12,86,49,20,138,79], block_3: [64,11,77,44,21,147,84]},
    {block_1: [34,3,25,14,13,95,54], block_2: [64,11,77,44,21,147,84], block_3: [54,10,68,39,17,121,69]},
   ]
   
   var subj_75 = [
    {block_1: [44,6,42,24,16,112,64], block_2: [64,13,95,54,18,130,74], block_3: [64,15,103,59,17,121,69]},
    {block_1: [34,5,33,19,12,86,49], block_2: [44,6,42,24,16,112,64], block_3: [54,8,60,34,18,130,74]},
    {block_1: [24,5,33,19,7,51,29], block_2: [34,6,42,24,11,77,44], block_3: [54,10,68,39,17,121,69]},
    {block_1: [64,15,103,59,17,121,69], block_2: [24,3,25,14,8,60,34], block_3: [34,7,51,29,10,68,39]},
    {block_1: [64,11,77,44,21,147,84], block_2: [54,12,86,49,15,103,59], block_3: [64,11,77,44,21,147,84]},
    {block_1: [64,12,86,49,20,138,79], block_2: [24,1,7,4,11,77,44], block_3: [24,1,7,4,11,77,44]},
    {block_1: [34,3,25,14,13,95,54], block_2: [64,15,103,59,17,121,69], block_3: [24,3,25,14,8,60,34]},
    {block_1: [44,8,60,34,13,95,54], block_2: [54,10,68,39,17,121,69], block_3: [34,3,25,14,13,95,54]},
    {block_1: [64,13,95,54,18,130,74], block_2: [34,7,51,29,10,68,39], block_3: [34,6,42,24,11,77,44]},
    {block_1: [54,12,86,49,15,103,59], block_2: [64,11,77,44,21,147,84], block_3: [24,2,16,9,10,68,39]},
    {block_1: [24,2,16,9,10,68,39], block_2: [34,3,25,14,13,95,54], block_3: [64,13,95,54,18,130,74]},
    {block_1: [34,7,51,29,10,68,39], block_2: [24,2,16,9,10,68,39], block_3: [64,12,86,49,20,138,79]},
    {block_1: [44,10,68,39,12,86,49], block_2: [44,7,51,29,15,103,59], block_3: [54,11,77,44,16,112,64]},
    {block_1: [54,10,68,39,17,121,69], block_2: [44,8,60,34,13,95,54], block_3: [44,8,60,34,13,95,54]},
    {block_1: [54,8,60,34,18,130,74], block_2: [44,10,68,39,12,86,49], block_3: [54,12,86,49,15,103,59]},
    {block_1: [44,7,51,29,15,103,59], block_2: [54,8,60,34,18,130,74], block_3: [44,7,51,29,15,103,59]},
    {block_1: [54,11,77,44,16,112,64], block_2: [64,12,86,49,20,138,79], block_3: [44,10,68,39,12,86,49]},
    {block_1: [34,6,42,24,11,77,44], block_2: [54,11,77,44,16,112,64], block_3: [24,5,33,19,7,51,29]},
    {block_1: [24,3,25,14,8,60,34], block_2: [34,5,33,19,12,86,49], block_3: [44,6,42,24,16,112,64]},
    {block_1: [24,1,7,4,11,77,44], block_2: [24,5,33,19,7,51,29], block_3: [34,5,33,19,12,86,49]},
   ]
   
   var subj_76 = [
    {block_1: [34,5,33,19,12,86,49], block_2: [64,15,103,59,17,121,69], block_3: [64,13,95,54,18,130,74]},
    {block_1: [34,3,25,14,13,95,54], block_2: [24,1,7,4,11,77,44], block_3: [34,7,51,29,10,68,39]},
    {block_1: [24,2,16,9,10,68,39], block_2: [44,6,42,24,16,112,64], block_3: [54,11,77,44,16,112,64]},
    {block_1: [44,10,68,39,12,86,49], block_2: [54,12,86,49,15,103,59], block_3: [44,10,68,39,12,86,49]},
    {block_1: [54,8,60,34,18,130,74], block_2: [64,11,77,44,21,147,84], block_3: [64,11,77,44,21,147,84]},
    {block_1: [44,7,51,29,15,103,59], block_2: [54,10,68,39,17,121,69], block_3: [44,6,42,24,16,112,64]},
    {block_1: [54,12,86,49,15,103,59], block_2: [34,7,51,29,10,68,39], block_3: [24,2,16,9,10,68,39]},
    {block_1: [44,8,60,34,13,95,54], block_2: [24,2,16,9,10,68,39], block_3: [34,3,25,14,13,95,54]},
    {block_1: [24,1,7,4,11,77,44], block_2: [34,6,42,24,11,77,44], block_3: [44,7,51,29,15,103,59]},
    {block_1: [24,3,25,14,8,60,34], block_2: [44,10,68,39,12,86,49], block_3: [24,3,25,14,8,60,34]},
    {block_1: [24,5,33,19,7,51,29], block_2: [54,8,60,34,18,130,74], block_3: [54,10,68,39,17,121,69]},
    {block_1: [64,13,95,54,18,130,74], block_2: [24,3,25,14,8,60,34], block_3: [54,8,60,34,18,130,74]},
    {block_1: [54,10,68,39,17,121,69], block_2: [24,5,33,19,7,51,29], block_3: [54,12,86,49,15,103,59]},
    {block_1: [44,6,42,24,16,112,64], block_2: [44,7,51,29,15,103,59], block_3: [64,12,86,49,20,138,79]},
    {block_1: [64,12,86,49,20,138,79], block_2: [64,12,86,49,20,138,79], block_3: [24,5,33,19,7,51,29]},
    {block_1: [54,11,77,44,16,112,64], block_2: [34,5,33,19,12,86,49], block_3: [44,8,60,34,13,95,54]},
    {block_1: [64,15,103,59,17,121,69], block_2: [54,11,77,44,16,112,64], block_3: [64,15,103,59,17,121,69]},
    {block_1: [34,6,42,24,11,77,44], block_2: [44,8,60,34,13,95,54], block_3: [34,5,33,19,12,86,49]},
    {block_1: [64,11,77,44,21,147,84], block_2: [64,13,95,54,18,130,74], block_3: [34,6,42,24,11,77,44]},
    {block_1: [34,7,51,29,10,68,39], block_2: [34,3,25,14,13,95,54], block_3: [24,1,7,4,11,77,44]},
   ]
   
   var subj_77 = [
    {block_1: [34,7,51,29,10,68,39], block_2: [44,10,68,39,12,86,49], block_3: [34,5,33,19,12,86,49]},
    {block_1: [54,10,68,39,17,121,69], block_2: [34,5,33,19,12,86,49], block_3: [54,11,77,44,16,112,64]},
    {block_1: [44,10,68,39,12,86,49], block_2: [54,10,68,39,17,121,69], block_3: [54,10,68,39,17,121,69]},
    {block_1: [24,3,25,14,8,60,34], block_2: [34,7,51,29,10,68,39], block_3: [34,3,25,14,13,95,54]},
    {block_1: [34,3,25,14,13,95,54], block_2: [24,5,33,19,7,51,29], block_3: [24,2,16,9,10,68,39]},
    {block_1: [64,13,95,54,18,130,74], block_2: [54,8,60,34,18,130,74], block_3: [24,1,7,4,11,77,44]},
    {block_1: [64,11,77,44,21,147,84], block_2: [24,1,7,4,11,77,44], block_3: [44,10,68,39,12,86,49]},
    {block_1: [64,12,86,49,20,138,79], block_2: [44,7,51,29,15,103,59], block_3: [24,3,25,14,8,60,34]},
    {block_1: [44,6,42,24,16,112,64], block_2: [34,3,25,14,13,95,54], block_3: [34,6,42,24,11,77,44]},
    {block_1: [24,1,7,4,11,77,44], block_2: [64,12,86,49,20,138,79], block_3: [64,11,77,44,21,147,84]},
    {block_1: [34,5,33,19,12,86,49], block_2: [54,11,77,44,16,112,64], block_3: [44,7,51,29,15,103,59]},
    {block_1: [44,8,60,34,13,95,54], block_2: [24,3,25,14,8,60,34], block_3: [54,12,86,49,15,103,59]},
    {block_1: [44,7,51,29,15,103,59], block_2: [44,6,42,24,16,112,64], block_3: [64,13,95,54,18,130,74]},
    {block_1: [34,6,42,24,11,77,44], block_2: [24,2,16,9,10,68,39], block_3: [54,8,60,34,18,130,74]},
    {block_1: [24,5,33,19,7,51,29], block_2: [64,11,77,44,21,147,84], block_3: [34,7,51,29,10,68,39]},
    {block_1: [64,15,103,59,17,121,69], block_2: [44,8,60,34,13,95,54], block_3: [64,12,86,49,20,138,79]},
    {block_1: [54,8,60,34,18,130,74], block_2: [64,13,95,54,18,130,74], block_3: [44,6,42,24,16,112,64]},
    {block_1: [54,11,77,44,16,112,64], block_2: [64,15,103,59,17,121,69], block_3: [64,15,103,59,17,121,69]},
    {block_1: [24,2,16,9,10,68,39], block_2: [34,6,42,24,11,77,44], block_3: [24,5,33,19,7,51,29]},
    {block_1: [54,12,86,49,15,103,59], block_2: [54,12,86,49,15,103,59], block_3: [44,8,60,34,13,95,54]},
   ]
   
   var subj_78 = [
    {block_1: [24,1,7,4,11,77,44], block_2: [34,3,25,14,13,95,54], block_3: [54,10,68,39,17,121,69]},
    {block_1: [44,6,42,24,16,112,64], block_2: [54,11,77,44,16,112,64], block_3: [64,13,95,54,18,130,74]},
    {block_1: [54,12,86,49,15,103,59], block_2: [24,3,25,14,8,60,34], block_3: [24,1,7,4,11,77,44]},
    {block_1: [54,10,68,39,17,121,69], block_2: [24,2,16,9,10,68,39], block_3: [24,3,25,14,8,60,34]},
    {block_1: [44,8,60,34,13,95,54], block_2: [54,12,86,49,15,103,59], block_3: [34,5,33,19,12,86,49]},
    {block_1: [34,6,42,24,11,77,44], block_2: [64,12,86,49,20,138,79], block_3: [24,2,16,9,10,68,39]},
    {block_1: [44,10,68,39,12,86,49], block_2: [64,11,77,44,21,147,84], block_3: [64,15,103,59,17,121,69]},
    {block_1: [64,12,86,49,20,138,79], block_2: [34,7,51,29,10,68,39], block_3: [44,6,42,24,16,112,64]},
    {block_1: [54,8,60,34,18,130,74], block_2: [54,10,68,39,17,121,69], block_3: [34,6,42,24,11,77,44]},
    {block_1: [64,11,77,44,21,147,84], block_2: [44,7,51,29,15,103,59], block_3: [54,11,77,44,16,112,64]},
    {block_1: [64,13,95,54,18,130,74], block_2: [24,1,7,4,11,77,44], block_3: [34,3,25,14,13,95,54]},
    {block_1: [34,5,33,19,12,86,49], block_2: [44,10,68,39,12,86,49], block_3: [54,8,60,34,18,130,74]},
    {block_1: [24,5,33,19,7,51,29], block_2: [24,5,33,19,7,51,29], block_3: [54,12,86,49,15,103,59]},
    {block_1: [64,15,103,59,17,121,69], block_2: [64,15,103,59,17,121,69], block_3: [64,12,86,49,20,138,79]},
    {block_1: [54,11,77,44,16,112,64], block_2: [64,13,95,54,18,130,74], block_3: [44,8,60,34,13,95,54]},
    {block_1: [34,3,25,14,13,95,54], block_2: [34,6,42,24,11,77,44], block_3: [64,11,77,44,21,147,84]},
    {block_1: [24,3,25,14,8,60,34], block_2: [44,8,60,34,13,95,54], block_3: [24,5,33,19,7,51,29]},
    {block_1: [24,2,16,9,10,68,39], block_2: [54,8,60,34,18,130,74], block_3: [44,7,51,29,15,103,59]},
    {block_1: [44,7,51,29,15,103,59], block_2: [44,6,42,24,16,112,64], block_3: [34,7,51,29,10,68,39]},
    {block_1: [34,7,51,29,10,68,39], block_2: [34,5,33,19,12,86,49], block_3: [44,10,68,39,12,86,49]},
   ]
   
   var subj_79 = [
    {block_1: [24,3,25,14,8,60,34], block_2: [24,3,25,14,8,60,34], block_3: [54,10,68,39,17,121,69]},
    {block_1: [34,6,42,24,11,77,44], block_2: [24,5,33,19,7,51,29], block_3: [34,6,42,24,11,77,44]},
    {block_1: [24,2,16,9,10,68,39], block_2: [24,2,16,9,10,68,39], block_3: [54,8,60,34,18,130,74]},
    {block_1: [24,1,7,4,11,77,44], block_2: [24,1,7,4,11,77,44], block_3: [64,13,95,54,18,130,74]},
    {block_1: [44,6,42,24,16,112,64], block_2: [34,7,51,29,10,68,39], block_3: [24,1,7,4,11,77,44]},
    {block_1: [54,8,60,34,18,130,74], block_2: [64,11,77,44,21,147,84], block_3: [24,3,25,14,8,60,34]},
    {block_1: [54,12,86,49,15,103,59], block_2: [64,12,86,49,20,138,79], block_3: [24,2,16,9,10,68,39]},
    {block_1: [64,13,95,54,18,130,74], block_2: [34,3,25,14,13,95,54], block_3: [54,11,77,44,16,112,64]},
    {block_1: [44,7,51,29,15,103,59], block_2: [64,15,103,59,17,121,69], block_3: [34,3,25,14,13,95,54]},
    {block_1: [44,10,68,39,12,86,49], block_2: [54,11,77,44,16,112,64], block_3: [34,7,51,29,10,68,39]},
    {block_1: [64,12,86,49,20,138,79], block_2: [44,10,68,39,12,86,49], block_3: [44,10,68,39,12,86,49]},
    {block_1: [54,10,68,39,17,121,69], block_2: [44,6,42,24,16,112,64], block_3: [44,6,42,24,16,112,64]},
    {block_1: [64,11,77,44,21,147,84], block_2: [44,7,51,29,15,103,59], block_3: [44,7,51,29,15,103,59]},
    {block_1: [24,5,33,19,7,51,29], block_2: [64,13,95,54,18,130,74], block_3: [64,12,86,49,20,138,79]},
    {block_1: [34,7,51,29,10,68,39], block_2: [54,8,60,34,18,130,74], block_3: [44,8,60,34,13,95,54]},
    {block_1: [64,15,103,59,17,121,69], block_2: [54,12,86,49,15,103,59], block_3: [64,15,103,59,17,121,69]},
    {block_1: [34,5,33,19,12,86,49], block_2: [34,6,42,24,11,77,44], block_3: [54,12,86,49,15,103,59]},
    {block_1: [44,8,60,34,13,95,54], block_2: [54,10,68,39,17,121,69], block_3: [64,11,77,44,21,147,84]},
    {block_1: [34,3,25,14,13,95,54], block_2: [44,8,60,34,13,95,54], block_3: [24,5,33,19,7,51,29]},
    {block_1: [54,11,77,44,16,112,64], block_2: [34,5,33,19,12,86,49], block_3: [34,5,33,19,12,86,49]},
   ]
   
   var subj_80 = [
    {block_1: [64,15,103,59,17,121,69], block_2: [44,10,68,39,12,86,49], block_3: [24,3,25,14,8,60,34]},
    {block_1: [24,1,7,4,11,77,44], block_2: [44,6,42,24,16,112,64], block_3: [34,3,25,14,13,95,54]},
    {block_1: [54,11,77,44,16,112,64], block_2: [44,7,51,29,15,103,59], block_3: [34,7,51,29,10,68,39]},
    {block_1: [24,3,25,14,8,60,34], block_2: [54,11,77,44,16,112,64], block_3: [64,11,77,44,21,147,84]},
    {block_1: [34,6,42,24,11,77,44], block_2: [64,12,86,49,20,138,79], block_3: [24,1,7,4,11,77,44]},
    {block_1: [54,12,86,49,15,103,59], block_2: [54,12,86,49,15,103,59], block_3: [34,6,42,24,11,77,44]},
    {block_1: [44,8,60,34,13,95,54], block_2: [64,15,103,59,17,121,69], block_3: [24,2,16,9,10,68,39]},
    {block_1: [44,7,51,29,15,103,59], block_2: [24,3,25,14,8,60,34], block_3: [54,11,77,44,16,112,64]},
    {block_1: [54,8,60,34,18,130,74], block_2: [34,5,33,19,12,86,49], block_3: [44,8,60,34,13,95,54]},
    {block_1: [24,5,33,19,7,51,29], block_2: [64,11,77,44,21,147,84], block_3: [64,13,95,54,18,130,74]},
    {block_1: [54,10,68,39,17,121,69], block_2: [24,2,16,9,10,68,39], block_3: [54,12,86,49,15,103,59]},
    {block_1: [24,2,16,9,10,68,39], block_2: [34,3,25,14,13,95,54], block_3: [44,10,68,39,12,86,49]},
    {block_1: [34,3,25,14,13,95,54], block_2: [24,5,33,19,7,51,29], block_3: [44,6,42,24,16,112,64]},
    {block_1: [64,13,95,54,18,130,74], block_2: [54,8,60,34,18,130,74], block_3: [54,10,68,39,17,121,69]},
    {block_1: [64,11,77,44,21,147,84], block_2: [24,1,7,4,11,77,44], block_3: [54,8,60,34,18,130,74]},
    {block_1: [34,7,51,29,10,68,39], block_2: [34,6,42,24,11,77,44], block_3: [34,5,33,19,12,86,49]},
    {block_1: [44,6,42,24,16,112,64], block_2: [54,10,68,39,17,121,69], block_3: [24,5,33,19,7,51,29]},
    {block_1: [64,12,86,49,20,138,79], block_2: [44,8,60,34,13,95,54], block_3: [44,7,51,29,15,103,59]},
    {block_1: [44,10,68,39,12,86,49], block_2: [64,13,95,54,18,130,74], block_3: [64,12,86,49,20,138,79]},
    {block_1: [34,5,33,19,12,86,49], block_2: [34,7,51,29,10,68,39], block_3: [64,15,103,59,17,121,69]},
   ]
   
   var subj_81 = [
    {block_1: [24,3,25,14,8,60,34], block_2: [44,10,68,39,12,86,49], block_3: [24,2,16,9,10,68,39]},
    {block_1: [64,11,77,44,21,147,84], block_2: [34,7,51,29,10,68,39], block_3: [64,13,95,54,18,130,74]},
    {block_1: [64,12,86,49,20,138,79], block_2: [44,6,42,24,16,112,64], block_3: [34,3,25,14,13,95,54]},
    {block_1: [34,6,42,24,11,77,44], block_2: [54,10,68,39,17,121,69], block_3: [54,10,68,39,17,121,69]},
    {block_1: [24,2,16,9,10,68,39], block_2: [64,11,77,44,21,147,84], block_3: [34,7,51,29,10,68,39]},
    {block_1: [44,8,60,34,13,95,54], block_2: [54,11,77,44,16,112,64], block_3: [24,3,25,14,8,60,34]},
    {block_1: [44,7,51,29,15,103,59], block_2: [54,8,60,34,18,130,74], block_3: [44,6,42,24,16,112,64]},
    {block_1: [34,3,25,14,13,95,54], block_2: [64,12,86,49,20,138,79], block_3: [54,12,86,49,15,103,59]},
    {block_1: [54,12,86,49,15,103,59], block_2: [34,3,25,14,13,95,54], block_3: [64,12,86,49,20,138,79]},
    {block_1: [24,1,7,4,11,77,44], block_2: [64,13,95,54,18,130,74], block_3: [24,1,7,4,11,77,44]},
    {block_1: [44,10,68,39,12,86,49], block_2: [44,8,60,34,13,95,54], block_3: [54,8,60,34,18,130,74]},
    {block_1: [34,5,33,19,12,86,49], block_2: [54,12,86,49,15,103,59], block_3: [44,10,68,39,12,86,49]},
    {block_1: [44,6,42,24,16,112,64], block_2: [34,5,33,19,12,86,49], block_3: [64,15,103,59,17,121,69]},
    {block_1: [24,5,33,19,7,51,29], block_2: [44,7,51,29,15,103,59], block_3: [34,6,42,24,11,77,44]},
    {block_1: [54,8,60,34,18,130,74], block_2: [64,15,103,59,17,121,69], block_3: [24,5,33,19,7,51,29]},
    {block_1: [54,11,77,44,16,112,64], block_2: [24,2,16,9,10,68,39], block_3: [44,7,51,29,15,103,59]},
    {block_1: [34,7,51,29,10,68,39], block_2: [24,3,25,14,8,60,34], block_3: [44,8,60,34,13,95,54]},
    {block_1: [54,10,68,39,17,121,69], block_2: [34,6,42,24,11,77,44], block_3: [64,11,77,44,21,147,84]},
    {block_1: [64,13,95,54,18,130,74], block_2: [24,1,7,4,11,77,44], block_3: [54,11,77,44,16,112,64]},
    {block_1: [64,15,103,59,17,121,69], block_2: [24,5,33,19,7,51,29], block_3: [34,5,33,19,12,86,49]},
   ]
   
   var subj_82 = [
    {block_1: [54,12,86,49,15,103,59], block_2: [64,15,103,59,17,121,69], block_3: [24,3,25,14,8,60,34]},
    {block_1: [54,8,60,34,18,130,74], block_2: [24,2,16,9,10,68,39], block_3: [54,8,60,34,18,130,74]},
    {block_1: [44,6,42,24,16,112,64], block_2: [54,12,86,49,15,103,59], block_3: [54,11,77,44,16,112,64]},
    {block_1: [44,10,68,39,12,86,49], block_2: [54,8,60,34,18,130,74], block_3: [44,6,42,24,16,112,64]},
    {block_1: [64,12,86,49,20,138,79], block_2: [24,3,25,14,8,60,34], block_3: [64,13,95,54,18,130,74]},
    {block_1: [44,7,51,29,15,103,59], block_2: [64,11,77,44,21,147,84], block_3: [54,12,86,49,15,103,59]},
    {block_1: [24,2,16,9,10,68,39], block_2: [44,10,68,39,12,86,49], block_3: [64,11,77,44,21,147,84]},
    {block_1: [54,10,68,39,17,121,69], block_2: [44,8,60,34,13,95,54], block_3: [44,8,60,34,13,95,54]},
    {block_1: [64,13,95,54,18,130,74], block_2: [34,6,42,24,11,77,44], block_3: [44,10,68,39,12,86,49]},
    {block_1: [54,11,77,44,16,112,64], block_2: [34,7,51,29,10,68,39], block_3: [64,15,103,59,17,121,69]},
    {block_1: [64,15,103,59,17,121,69], block_2: [44,6,42,24,16,112,64], block_3: [64,12,86,49,20,138,79]},
    {block_1: [44,8,60,34,13,95,54], block_2: [24,1,7,4,11,77,44], block_3: [24,2,16,9,10,68,39]},
    {block_1: [34,6,42,24,11,77,44], block_2: [64,12,86,49,20,138,79], block_3: [44,7,51,29,15,103,59]},
    {block_1: [64,11,77,44,21,147,84], block_2: [24,5,33,19,7,51,29], block_3: [34,5,33,19,12,86,49]},
    {block_1: [34,3,25,14,13,95,54], block_2: [34,3,25,14,13,95,54], block_3: [34,6,42,24,11,77,44]},
    {block_1: [24,1,7,4,11,77,44], block_2: [64,13,95,54,18,130,74], block_3: [24,5,33,19,7,51,29]},
    {block_1: [24,5,33,19,7,51,29], block_2: [34,5,33,19,12,86,49], block_3: [34,3,25,14,13,95,54]},
    {block_1: [24,3,25,14,8,60,34], block_2: [44,7,51,29,15,103,59], block_3: [54,10,68,39,17,121,69]},
    {block_1: [34,5,33,19,12,86,49], block_2: [54,11,77,44,16,112,64], block_3: [34,7,51,29,10,68,39]},
    {block_1: [34,7,51,29,10,68,39], block_2: [54,10,68,39,17,121,69], block_3: [24,1,7,4,11,77,44]},
   ]
   
   var subj_83 = [
    {block_1: [34,3,25,14,13,95,54], block_2: [44,6,42,24,16,112,64], block_3: [44,10,68,39,12,86,49]},
    {block_1: [44,6,42,24,16,112,64], block_2: [34,6,42,24,11,77,44], block_3: [64,11,77,44,21,147,84]},
    {block_1: [24,5,33,19,7,51,29], block_2: [54,10,68,39,17,121,69], block_3: [64,12,86,49,20,138,79]},
    {block_1: [54,12,86,49,15,103,59], block_2: [44,8,60,34,13,95,54], block_3: [24,2,16,9,10,68,39]},
    {block_1: [64,11,77,44,21,147,84], block_2: [24,3,25,14,8,60,34], block_3: [24,5,33,19,7,51,29]},
    {block_1: [64,15,103,59,17,121,69], block_2: [54,8,60,34,18,130,74], block_3: [54,12,86,49,15,103,59]},
    {block_1: [44,10,68,39,12,86,49], block_2: [64,12,86,49,20,138,79], block_3: [24,1,7,4,11,77,44]},
    {block_1: [34,7,51,29,10,68,39], block_2: [24,5,33,19,7,51,29], block_3: [34,7,51,29,10,68,39]},
    {block_1: [44,7,51,29,15,103,59], block_2: [34,3,25,14,13,95,54], block_3: [34,5,33,19,12,86,49]},
    {block_1: [44,8,60,34,13,95,54], block_2: [64,15,103,59,17,121,69], block_3: [54,8,60,34,18,130,74]},
    {block_1: [54,8,60,34,18,130,74], block_2: [64,11,77,44,21,147,84], block_3: [44,6,42,24,16,112,64]},
    {block_1: [34,6,42,24,11,77,44], block_2: [54,11,77,44,16,112,64], block_3: [64,13,95,54,18,130,74]},
    {block_1: [64,12,86,49,20,138,79], block_2: [34,5,33,19,12,86,49], block_3: [54,11,77,44,16,112,64]},
    {block_1: [64,13,95,54,18,130,74], block_2: [44,10,68,39,12,86,49], block_3: [34,3,25,14,13,95,54]},
    {block_1: [54,10,68,39,17,121,69], block_2: [24,2,16,9,10,68,39], block_3: [24,3,25,14,8,60,34]},
    {block_1: [24,3,25,14,8,60,34], block_2: [54,12,86,49,15,103,59], block_3: [34,6,42,24,11,77,44]},
    {block_1: [54,11,77,44,16,112,64], block_2: [24,1,7,4,11,77,44], block_3: [54,10,68,39,17,121,69]},
    {block_1: [24,1,7,4,11,77,44], block_2: [44,7,51,29,15,103,59], block_3: [64,15,103,59,17,121,69]},
    {block_1: [24,2,16,9,10,68,39], block_2: [34,7,51,29,10,68,39], block_3: [44,8,60,34,13,95,54]},
    {block_1: [34,5,33,19,12,86,49], block_2: [64,13,95,54,18,130,74], block_3: [44,7,51,29,15,103,59]},
   ]
   
   var subj_84 = [
    {block_1: [34,6,42,24,11,77,44], block_2: [64,12,86,49,20,138,79], block_3: [34,7,51,29,10,68,39]},
    {block_1: [34,5,33,19,12,86,49], block_2: [34,3,25,14,13,95,54], block_3: [54,8,60,34,18,130,74]},
    {block_1: [54,12,86,49,15,103,59], block_2: [24,5,33,19,7,51,29], block_3: [34,6,42,24,11,77,44]},
    {block_1: [24,5,33,19,7,51,29], block_2: [64,11,77,44,21,147,84], block_3: [54,12,86,49,15,103,59]},
    {block_1: [54,11,77,44,16,112,64], block_2: [34,5,33,19,12,86,49], block_3: [54,11,77,44,16,112,64]},
    {block_1: [64,13,95,54,18,130,74], block_2: [24,2,16,9,10,68,39], block_3: [64,11,77,44,21,147,84]},
    {block_1: [64,15,103,59,17,121,69], block_2: [54,11,77,44,16,112,64], block_3: [24,2,16,9,10,68,39]},
    {block_1: [44,8,60,34,13,95,54], block_2: [24,3,25,14,8,60,34], block_3: [64,15,103,59,17,121,69]},
    {block_1: [34,7,51,29,10,68,39], block_2: [44,7,51,29,15,103,59], block_3: [34,5,33,19,12,86,49]},
    {block_1: [44,10,68,39,12,86,49], block_2: [44,10,68,39,12,86,49], block_3: [24,1,7,4,11,77,44]},
    {block_1: [54,8,60,34,18,130,74], block_2: [34,6,42,24,11,77,44], block_3: [44,8,60,34,13,95,54]},
    {block_1: [64,11,77,44,21,147,84], block_2: [34,7,51,29,10,68,39], block_3: [44,7,51,29,15,103,59]},
    {block_1: [64,12,86,49,20,138,79], block_2: [54,10,68,39,17,121,69], block_3: [44,10,68,39,12,86,49]},
    {block_1: [34,3,25,14,13,95,54], block_2: [54,12,86,49,15,103,59], block_3: [64,12,86,49,20,138,79]},
    {block_1: [24,1,7,4,11,77,44], block_2: [64,15,103,59,17,121,69], block_3: [24,5,33,19,7,51,29]},
    {block_1: [24,2,16,9,10,68,39], block_2: [24,1,7,4,11,77,44], block_3: [24,3,25,14,8,60,34]},
    {block_1: [24,3,25,14,8,60,34], block_2: [54,8,60,34,18,130,74], block_3: [64,13,95,54,18,130,74]},
    {block_1: [54,10,68,39,17,121,69], block_2: [64,13,95,54,18,130,74], block_3: [34,3,25,14,13,95,54]},
    {block_1: [44,6,42,24,16,112,64], block_2: [44,8,60,34,13,95,54], block_3: [44,6,42,24,16,112,64]},
    {block_1: [44,7,51,29,15,103,59], block_2: [44,6,42,24,16,112,64], block_3: [54,10,68,39,17,121,69]},
   ]

