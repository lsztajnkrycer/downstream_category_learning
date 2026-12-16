/*
Poisonous Bugs Classification and Signal Detection experiment 1 (10/05/2025)

SAMPLING DISTRIBUTIONS AND PARAMETERS

v1 10/05/2025
- Script for parameters associated with poison and NP dists (normal; SDT frameowrk)
- 5 dimensions: color, spots, legs, antennae, size

v2 10/26/2025
- Reduced number of dimensions from 5 to 3: color, spots, legs
- Record the params of each bug to data (in order to measure trial difficulty during analysis)

v3 11/10/2025
- Modifying spot parameter: now ranges from 0 to 20, but smaller
- Modifying Poison-NP variation: each experiment, which distribution corresponds to which poison type is randomly chosen
for each of the 3 dimensions.
- Place (conditional) group stimulus declarations in this script (to avoid bugs)
- Slight Cleanup of unused params
*/

if (stim_num != "indiv") { //i.e., if this is not an individual-condition experiment
    var subj_stim = eval(`subj_${stim_num}`)
    var param_order = eval(`subj_${stim_num}_dist`)
}

/// DISTRIBUTION PARAMETERS
//params for normal approximations are [NP_mean, P_mean, sd, scale min, scale max]
var color_params
var spot_params
var leg_params

// Randomize means:
// color:
if (param_order[0] == 0) {
    color_params = [40, 60, 15, 20, 80];
} else {
    color_params = [60, 40, 15, 20, 80]; // reverse if the order is 1
}

// spots:
if (param_order[1] == 0) {
    spot_params = [7, 13, 4, 0, 20]; // 1.5 sd difference
} else {
    spot_params = [13, 7, 4, 0, 20];
}

// legs:
if (param_order[2] == 0) {
    leg_params = [2, 6, 2, 0, 8]; //2 sd difference
} else {
    leg_params = [6, 2, 2, 0, 8];
}

//UNUSED PARAMS
// params for the antennae are a little different 
// essentially a 3-number bernoulli (i.e., multinomial?) distribution
// probability of: [triangle, square, circle]
var NP_antennae = [.2, .3, .5];
var P_antennae = [.5, .3, .2];
var size_params = [150, 140, 10, 100, 175] //input after visualization, in percent (x 100)

/// SAMPLING FUNCTIONS
// random gaussian function (based on Box_muller Transform) taken from 
//(https://stackoverflow.com/questions/25582882/javascript-math-random-normal-distribution-gaussian-bell-curve)
function gaussianRandom(mean=0, sd=1) {
    const u = 1 - Math.random(); // Converting [0,1) to (0,1]
    const v = Math.random();
    const z = Math.sqrt( -2.0 * Math.log( u ) ) * Math.cos( 2.0 * Math.PI * v );
    // Transform to the desired mean and standard deviation:
    return z * sd + mean;
}

// Discrete approximation using rounding (very simple)
// Is there a better way of doing this?
function roundGaussian(mean, sd, lower, upper) {
    //upper, lower = max, min; not using max, min as they are functions of their own
    var sample = gaussianRandom(mean = mean, sd = sd);

    sample = Math.round(sample);

    //could just do sample = max(sample, lower)
    //sample = min(sample, upper)
    //but technically the if statements should save time since otherwise we
    //re-declare sample 3 times
    if (sample < lower) {
        sample = lower;
    }

    if (sample > upper) {
        sample = upper;
    }

    return sample
}

// For shuffling the leg and spot coords
//taken from consequentialism exp. (node_values script)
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


/// FEATURE SELECTION FUNCTIONS
//1) lightness of the body color (red)
function redLightness(poison) {
    //picks lightness from distribution based on poisonousness and assigns it to the color
    //poison should take value 0 (not poisonous) or 1 (poisonous)
    var lightness = roundGaussian(color_params[poison], color_params[2],
        color_params[3], color_params[4])
    var color =  `hsl(0, 100%, ${lightness}%)`;
    
    return [color, lightness]
}

//2) number of spots
function numSpots(poison) {
    var spots = roundGaussian(spot_params[poison], spot_params[2],
        spot_params[3], spot_params[4])

    return spots
}

//3) number of legs
function numLegs(poison) {
    var legs = roundGaussian(leg_params[poison], leg_params[2],
        leg_params[3], leg_params[4])

    return legs
}

//4) type of antennae
function bulbType(poison) {
    //set discrete distribution
    var dist
    if (poison == 0) {
        dist = NP_antennae;
    } else if (poison == 1) {//explicit coding to prevent errors if poison != 0 or 1
        dist = P_antennae;
    }

    //draw from discrete distribution
    var sample = Math.random();
    var bulb_type
    if (sample < dist[0]) { //between 0 and first bound
        //e.g. 0-0.5 for poisonous, 0-0.2 for NP
        bulb_type = 0;
    } else if (sample >= dist[0] && sample < (dist[0] + dist[1])) { //between 1st and 2nd bound
        //e.g. 0.5-0.8 for poisonous, 0.2-0.5 for NP
        bulb_type = 1;
    } else if (sample >= (dist[0] + dist[1])) { //between 2nd bound and 1
        //e.g. 0.8-1 for poisonous, 0.5-1 for NP
        bulb_type = 2;
    }

    return bulb_type
}

//5: size of insect
function sizeMultiplier(poison) {
    var m = roundGaussian(size_params[poison], size_params[2],
        size_params[3], size_params[4])

    m = m / 100;

    return m
}

