/*
Poisonous Bugs Classification and Signal Detection experiment 1 (10/05/2025)

EXPERIMENT (and testing/debugging) TRIALS
*/

/// GLOBAL VARIABLES
// Adjust things like starting block/trial numbers, number of trials per block, number of blocks, etc.
//var bug_duration = 10*1000;
//var trial_num = 1; //starting trial number; equivalently, the bug number

// EXPERIMENT TRIALS
console.log("experiment trials loaded")
console.log("experiment_trials_2")

//displays the bug.
var bug_trial = {
    type: jsPsychCanvasKeyboardResponse,
    stimulus: function(c) {
        var value = jsPsych.timelineVariable('p')
        //poison_type = randomPoisonType(); //poison type; random
        drawWholeBug(canvas = c, x = x, y = y, poison = value)
    },
    canvas_size: canvas_size,
    choices: "NO_KEYS",
    trial_duration: bug_duration,
    data: function() {
        var value = jsPsych.timelineVariable('p')
        return {poison: value} 
    }
}

//ptps choose whether bug is poisonous or not.
//old choice trial: a keyboard response
/*
var choice_trial_keyboard = {
    type: jsPsychHtmlKeyboardResponse,
    stimulus: function() {
        var msg = `
        <div style="display: flex; gap: 300px; font-size: 30px">
            <p><b>N = NON-POISONOUS</b></p>
            <p style="color:blue"><b>P = POISONOUS</b></p>
        </div>
        `
        return msg
    },
    choices: ['n', 'p']
}
*/

var choice_trial = {
    type: jsPsychHtmlButtonResponse,
    stimulus: function() {
        var msg = `
        <p style="font-size: 45px"> <b> What kind of bug is this? </b></p>
        `
        return msg
    },
    choices: ['Non-Poisonous', 'Poisonous'],
    button_html: [
        '<button class="jspsych-btn" style="font-size: 30px; color: black; margin: 30px">%choice%</button>',
        '<button class="jspsych-btn" style="font-size: 30px; color: blue; margin: 30px">%choice%</button>'
    ]
}

//ptps report confidence in choice, between 50 and 100.
//possibility to put this trial on the choice trial somehow?
//(would involve taking the html trial and modifying its plugin code)
var confidence_trial = {
    type: jsPsychHtmlSliderResponse,
    stimulus: function () {
        var msg = `
        <p style="font-size: 30px; margin-bottom: 35px"> <b> How confident are you? </b> </p>
        `
        return msg
    },
    labels: ["50%", "75%", "100%"],
    min: 50,
    slider_start: 50, //start slider at baseline confidence (50)
    step: 5, //steps of 5%
    slider_width: 400,
    require_movement: true, //may need change button to arrowkeys/spacebar?
    
    //Add in a moving value indicator
    //Thank you ChatGPT :(
    on_load: function() {
    // Find the slider element
    const slider = document.querySelector('input[type="range"]');

    // Create a container for the tooltip
    const tooltip = document.createElement('div');
    tooltip.id = 'slider-tooltip';
    tooltip.textContent = `${slider.value}%`;
    tooltip.style.position = 'absolute';
    tooltip.style.top = '-30px';
    tooltip.style.transform = 'translateX(-50%)';

    //color options
    tooltip.style.background = '#0077cc';
    tooltip.style.color = 'white';
    //tooltip.style.background = "white";
    //tooltip.style.color = "black";

    tooltip.style.padding = '2px 6px';
    tooltip.style.borderRadius = '6px';
    tooltip.style.fontSize = '14px';
    tooltip.style.whiteSpace = 'nowrap';
    tooltip.style.pointerEvents = 'none'; // don’t block slider clicks

    // Make the slider's parent relatively positioned (so tooltip can move within)
    slider.parentNode.style.position = 'relative';
    slider.parentNode.appendChild(tooltip);

    // Function to position the tooltip above the slider thumb
    const updateTooltip = () => {
      const sliderRect = slider.getBoundingClientRect();
      const tooltipRect = tooltip.getBoundingClientRect();
      const percent = (slider.value - slider.min) / (slider.max - slider.min);
      const offset = percent * (sliderRect.width - 16) + 8; // 16 ~ handle width
      tooltip.style.left = `${offset+2}px`;
      tooltip.textContent = slider.value;
    };

    // Initial position
    updateTooltip();

    // Update tooltip when the slider moves
    slider.addEventListener('input', updateTooltip);
  }
}

//screen displays type of bug and whether ptp was correct.
var answer_report = {
    type: jsPsychHtmlKeyboardResponse,
    stimulus: function() {
        var data = jsPsych.data.get().last(3).values();
        var response = data[1].response;
        var pt = data[0].poison;

        if (pt == 0) {
            var text = `<p><b> NOT POISONOUS</b></p>`
        } else if (pt == 1) {
            var text = `<p style="color:blue"><b> POISONOUS</b<</p>`
        }

        if (pt == response) {
            var text2 = `<p><b> CORRECT </b></p>`
        } else {
            var text2 = `<p style="color:red"><b> INCORRECT </b></p>`
        }

        var msg = `
        <p> ${text2} <p>
        <p> The Bug was ${text} <p>

        <p id="footer"> The next trial will begin shortly. </p>
        `
        return msg
    },
    choices: "NO_KEYS",
    trial_duration: 3000, //3s feedback screen
    data: function(data) { //fix data (not working) 
        var data = jsPsych.data.get().last(3).values();
        var pt = data[0].poison;
        var answer = data[1].response; //with buttons, response is 0 or 1
        var confidence = data[2].response;

        if (pt == answer) {
            var correct = true
        } else {
            var correct = false
        }

        //add data for bug number, trial type (report), etc.
        return {trial_subtype: "answer_report", trial_num: trial_num, truth_poison: pt, 
            lightness: lightness, num_spots: num_spots, num_legs: num_legs,
            subj_answer: answer, correct: correct, confidence: confidence}
    },
    on_finish: function() {
        trial_num += 1
    }
}

//A single trial, consisting of the four components above.
var single_trial_loop = {
    timeline: [bug_trial, choice_trial, confidence_trial, answer_report],
    timeline_variables: binary_stim,
    randomize_order: true, //can also set to false and generate our own set of random stim
}


/// TESTING FUNCTIONS

//allows us to generate a bug with whatever specific features we wish.
var test_stimulus = {
    type: jsPsychCanvasKeyboardResponse,
    stimulus: function(c) {
        drawSampleBug(canvas = c, x = x, y = y, 
        lightness_percent = 80, num_spots = 17, num_legs = 8)
    },
    canvas_size: canvas_size,
    choices: ['c'], //c for continue
}

var test_stimulus_2 = {
    type: jsPsychCanvasKeyboardResponse,
    stimulus: function(c) {
        drawSpots(canvas = c, num_spots = 1)
    },
    canvas_size: canvas_size,
    choices: ['c'], //c for continue
}

//rather than taking the stim from timeline function, randomly generate stim
//(for use in endless test loop)
var random_bug_trial = {
    type: jsPsychCanvasKeyboardResponse,
    stimulus: function(c) {
        //var value = jsPsych.timelineVariable()
        poison_type = randomPoisonType(); //poison type; random
        drawWholeBug(canvas = c, x = x, y = y, poison = poison_type)
    },
    canvas_size: canvas_size,
    choices: "NO_KEYS",
    trial_duration: bug_duration,
    data: function() {
        //return {poison: poison_type} 
    },
    on_finish: function(data) {
        data.poison = poison_type; //update on finish rather than immediately
    }
}

//endless repeating test loop, with the random bug trial above.
var repeat_test_loop = {
    timeline: [random_bug_trial, choice_trial, confidence_trial, answer_report],
    loop_function: function(data) {
        var repeat_choice = jsPsych.data.get().last(1).values()[0].response
        if (repeat_choice == ' ') { //repeat
            return true
        } else if (repeat_choice == 'o') {
            return false
        }
    },
}

console.log("experiment trials finished")