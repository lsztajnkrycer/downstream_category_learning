/*
Downstream learning (Group Learning of Birds) Experiment 1 (11/11/2026)

EXPERIMENT (and testing/debugging) TRIALS
*/

/// GLOBAL VARIABLES
// Adjust things like starting block/trial numbers, number of trials per block, number of blocks, etc.
var learn_duration = 40 * 1000; //or can have uncapped duration but ask ptps to answer more quickly if they take too long
var test_duration = 10 * 1000; //5 seconds feels too difficult, but maybe 10 seconds is too easy?
var feedback_duration = 3 * 1000;
var test_trial_gap = 1 * 1000; //delay between each test question

// To adjust button aesthetics, as needed.
var button_font_size = 20;
var button_font_spacing = 10;

// EXPERIMENT TRIALS

// learning trial - noninteraction
// I think we should not have this, but with 6 categories, maybe we need this

// stimulus trial - interaction
var interaction_trial = {
    type: jsPsychHtmlButtonResponse,
    css_classes: ['top-anchored'],
    stimulus: function () {
        var msg = 
        `
        <img src="${jsPsych.timelineVariable('image')}">

        <p style="font-size: 30px; margin-bottom: 35px"> What kind of bird is this? </p>
        `
        return msg
    }, //something like this, adjust as needed
    choices: bird_categories, //may need to adjust box shape/size
    trial_duration: learn_duration,
    data: {
        subtype: "learn",
        image: jsPsych.timelineVariable('image'),
        species: jsPsych.timelineVariable('species')
    },
    button_html: `<button class="jspsych-btn" style="
    font-size: ${button_font_size}px; 
    color: black; 
    margin: ${button_font_spacing}px;
    border: 1px solid #000000;
    ">%choice%</button>`,
    on_finish: function(data) {
        //note: data.response returns the index of the response, not the value of it
        //so need to index bird_categories and compare to data.species.
        data.correct = bird_categories[data.response] === data.species
    }
}

// feedback trial (learn only)
var feedback_trial = {
    type: jsPsychHtmlButtonResponse,
    css_classes: ['top-anchored'],
    stimulus: function () {
        var data = jsPsych.data.get().last(1).values(); //last(2) if including a conf trial
        var truth = data[0].species; //make category label for the data
        var correct = data[0].correct;

        if (correct == 1) {
            var text1 = `<p style="font-size: 30px; margin-bottom: 35px; color: blue"> <b> CORRECT. </b> </p>`
        } else {
            var text1 = `<p style="font-size: 30px; margin-bottom: 35px; color: red"> <b> INCORRECT. </b> </p>`
        }

        var text2 = `<p style="font-size: 30px"> This bird is a <b>${truth}</b>. </p>`


        var msg = 
        `
        <img src="${jsPsych.timelineVariable('image')}">
        ${text1} 
        ${text2}
        `
        return msg
    }, //something like this, adjust as needed
    choices: [],
    trial_duration: feedback_duration,
    data: {subtype: "feedback"},
}

// stimulus trial - test
var test_trial = {
    type: jsPsychHtmlButtonResponse,
    css_classes: ['top-anchored'],
    stimulus: function () {
        var msg = 
        `
        <img src="${jsPsych.timelineVariable('image')}">

        <p style="font-size: 30px; margin-bottom: 35px"> What kind of bird is this? </p>
        `
        return msg
    }, //something like this, adjust as needed
    choices: bird_categories,
    trial_duration: test_duration,
    post_trial_gap: test_trial_gap,
    data: {
        subtype: "test",
        image: jsPsych.timelineVariable('image'),
        species: jsPsych.timelineVariable('species'),
        status: jsPsych.timelineVariable('status')
    },
    button_html: `<button class="jspsych-btn" style="
    font-size: ${button_font_size}px; 
    color: black; 
    margin: ${button_font_spacing}px;
    border: 1px solid #000000;
    ">%choice%</button>`,
    on_finish: function(data) {
        //note: data.response returns the index of the response, not the value of it
        //so need to index bird_categories and compare to data.species.
        data.correct = bird_categories[data.response] === data.species
    }
}


// confidence/recognition trial
// QUESTION: DO WE WANT CONFIDENCE TRIAL DURING TRAIN, OR ONLY TEST
// no conf during training -> can't measure group performance
// conf is also different than recognition, so not sure what the better option is
var recognition_trial = {
    type: jsPsychHtmlButtonResponse,
    stimulus: function () {
        var msg = 
        `
        <img src="${jsPsych.timelineVariable('image')}">

        <p style="font-size: 30px; margin-bottom: 35px"> Did you see this bird during study? </p>
        `
        return msg
    },
    choices: ["I'm sure it's new", " It's probably new", 
        "I probably saw it before", "I'm sure I saw it before"], //or could split into 2 questions, more conf categories
    trial_duration: test_duration,
    data: {
        subtype: "recognition",
        image: jsPsych.timelineVariable('image'),
        species: jsPsych.timelineVariable('species'),
        status: jsPsych.timelineVariable('status')
    },
    button_html: `<button class="jspsych-btn" style="
    font-size: ${button_font_size}px; 
    color: black; 
    margin: ${button_font_spacing}px;
    border: 1px solid #000000;
    ">%choice%</button>`,
    on_finish: function(data) {
        // add response and correctness from previous trial
        var prev_data = jsPsych.data.get().last(2).values();
        data.prev_response = prev_data[0].response;
        data.corr_classify = prev_data[0].correct;

        // add current recognition data
        data.recog_response = data.response + 1; //range 1-4 instead of 0-3
        data.recog_type = data.response > 1 ? 'old' : 'new'; //old if 2 or 3, new else
        data.corr_recog = data.recog_type === data.status;
    }
}

/*
PRACTICE VS LEARN

Generally I think practice should be synonymous with demo and come before the start of exp.
however, if we have a learning-only trial, that should be the learn stim
and thus interaction with the stim would be practice rather than learning,
in the traditional sense
*/


var practice_loop = {
    timeline: [interaction_trial, feedback_trial],
    timeline_variables: debug_practice, //figure this out
    randomize_order: false
}

var test_loop = {
    timeline: [test_trial], // no more recognition trials
    timeline_variables: debug_test,
    randomize_order: false
}

// FOR TESTING
var blank_slide = {
    type:jsPsychHtmlButtonResponse,
    stimulus: "blank slide",
    choices: ["end"]
}

//testing use of image button response instead
//but seems to provide less control than html button response;
//I can simply render an image inside the latter
/*
var interaction_trial_alt = {
    type: jsPsychImageButtonResponse,
    stimulus: "../static/stim/c 1.jpg",
    prompt: `<p style="font-size: 30px"> What kind of bird is this? </p>`,
    choices: bird_categories, //may need to adjust box shape/size
    //trial_duration: learn_duration,
    data: {subtype: "learn"},
    button_html: `<button class="jspsych-btn" style="
    font-size: ${button_font_size}px; 
    color: black; 
    margin: ${button_font_spacing}px;
    border: 1px solid #000000;
    ">%choice%</button>`
}
*/