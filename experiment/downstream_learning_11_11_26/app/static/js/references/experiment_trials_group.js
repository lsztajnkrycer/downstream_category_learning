/*
Poisonous Bugs Classification and Signal Detection experiment 1 (10/05/2025)

GROUP EXPERIMENT (and testing/debugging) TRIALS

V1: 10/??/2025
- Add in most everything (from individual script)

Additional changes 11/10/2025
- Add in evals for group stimulus, param order
- Add in datatags for grp number (based on grp stimulus), param order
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

//ptps report confidence in choice, between 50 and 100.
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


//// GROUP TRIALS
//extra trials designed/modified for the group
var solo_choice_trial = { //choice trial specifying that they should answer by themselves. Clear enough?
    type: jsPsychHtmlButtonResponse,
    stimulus: function() {
        var msg = `
        <p style="font-size: 45px"> <b> What kind of bug is this? </b></p>
        <p style="font-size: 30px; margin-bottom: 35px"> <b> Answer by yourself </b>
            (no talking!): </p>
        `
        return msg
    },
    choices: ['Non-Poisonous', 'Poisonous'],
    button_html: [
        '<button class="jspsych-btn" style="font-size: 30px; color: black; margin: 30px">%choice%</button>',
        '<button class="jspsych-btn" style="font-size: 30px; color: blue; margin: 30px">%choice%</button>'
    ]
}

var interval_array = [] //to collect intervals for later cancelling
var discussion_countdown = { //countdown trial for discussion time
    type: jsPsychHtmlKeyboardResponse,
    stimulus: 
    `
        <p> Now that you have made your personal choice,
        take some time to chat with your partner about the bugs you saw. </p>
        <p> When the timer runs out, or when you have finished discussing,
        you will both have to agree on whether the bug is poisonous or not. </p>
        <p> Discussion Time Remaining: <b><span id="clock">30</span> seconds. </b></p>
        <p id="footer"> Press any key to continue if you finish early. </p>
    `,
    choices: "ALL_KEYS",
    trial_duration: discussion_time + 900,
    on_load: function(){
        var start_time = performance.now();
        var interval = setInterval(function(){
            interval_array.push(interval) //push interval to global array so it can be cleared after trial ends.
            var time_left = discussion_time - (performance.now() - start_time);
            var seconds = Math.floor(time_left/1000);
            var seconds_str = seconds.toString();
            document.querySelector('#clock').innerHTML = seconds_str
            if (time_left <= 0 ) {
                clearInterval(interval)
                document.querySelector('#clock').innerHTML = '0';
            }               
        }, 250)
    },
    on_finish: function() { //clear interval as trials ends
        interval_array.map((a) => {
        clearInterval(a);
        interval_array = [];
        })
    }
}

var group_choice_trial = { //choice trial specifying that they should answer by themselves. Clear enough?
    type: jsPsychHtmlButtonResponse,
    stimulus: function() {
        var msg = `
        <p style="font-size: 45px"> <b> What kind of bug is this? </b></p>
        <p style="font-size: 30px; margin-bottom: 35px"> <b> Answer as a group </b>
        (both of you select the same option): </p>
        `
        return msg
    },
    choices: ['Non-Poisonous', 'Poisonous'],
    button_html: [
        '<button class="jspsych-btn" style="font-size: 30px; color: black; margin: 30px">%choice%</button>',
        '<button class="jspsych-btn" style="font-size: 30px; color: blue; margin: 30px">%choice%</button>'
    ]
}

var final_confidence_trial = {
    type: jsPsychHtmlSliderResponse,
    stimulus: function () {
        var msg = `
        <p style="font-size: 30px; margin-bottom: 35px"> 
        <b> How confident are YOU about the previous group decision? </b> </p>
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

var answer_report_group = { //answer report, but collects the group responses as well as individuals
    type: jsPsychHtmlKeyboardResponse,
    stimulus: function() {
        var data = jsPsych.data.get().last(6).values();
        /*
        [0]: bug trial, to get poison
        [1]: individual response trial
        [2]: individual confidence trial
        [3]: discussion countdown trial (just waiting)
        [4]: final group response trial
        [5]: final group confidence trial
        */
        var response = data[4].response;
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
        <p> Your group was ${text2} <p>
        <p> The Bug was ${text} <p>

        <p id="footer"> The next trial will begin shortly. </p>
        `
        return msg
    },
    choices: "NO_KEYS",
    trial_duration: 3000, //3s feedback screen
    data: function(data) { //fix data (not working) 
        var data = jsPsych.data.get().last(6).values();
        var pt = data[0].poison;
        var indiv_answer = data[1].response;
        var indiv_confidence = data[2].response; //no grp confidence; always individual
        var group_answer = data[4].response;
        var group_confidence = data[5].response;

        if (pt == indiv_answer) { //individual correctness
            var indiv_correct = true
        } else {
            var indiv_correct = false
        }

        if (pt == group_answer) { //group correctness
            var group_correct = true
        } else {
            var group_correct = false
        }

        //add data for bug number, trial type (report), etc.
        return {trial_subtype: "answer_report", trial_num: trial_num, truth_poison: pt,
            lightness: lightness, num_spots: num_spots, num_legs: num_legs, 
            indiv_answer: indiv_answer, indiv_confidence: indiv_confidence, indiv_correct: indiv_correct, 
            group_answer: group_answer, group_correct: group_correct, group_confidence: group_confidence}
    },
    on_finish: function() {
        trial_num += 1
    }
}

//to keep consistent btwn computers, 
// will have to pair grp number with pre-randomized stim sets
var trial_loop_group = {
    timeline: [bug_trial, solo_choice_trial, confidence_trial,
        discussion_countdown, group_choice_trial, final_confidence_trial, 
        answer_report_group],
    timeline_variables: subj_stim,
    randomize_order: false
}



/// TESTING FUNCTIONS

//allows us to generate a bug with whatever specific features we wish.
var test_stimulus = {
    type: jsPsychCanvasKeyboardResponse,
    stimulus: function(c) {
        drawSampleBug(canvas = c, x = x, y = y, 
        lightness_percent = 50, num_spots = 8, num_legs = 8, bulb_type = 2)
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
    timeline: [random_bug_trial, solo_choice_trial, confidence_trial, answer_report_group],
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