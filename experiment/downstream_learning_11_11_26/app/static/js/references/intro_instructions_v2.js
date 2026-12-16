/*
Poisonous Bugs Classification and Signal Detection experiment 1 (10/05/2025)

CONSENT, INSTRUCTIONS, AND END SURVEY

v1 10/05/2025
- Group and Individual Experimental Instructions
- Post-experiment survey (ripped from consequentialism)
- old/test versions of a newer post-exp survey

v2 10/26/2025
- Modifications to instructions for both groups 
- Consent Form
- Includes a (cleaned-up) new, functioning post-experiment survey
*/


/// PRE-EXPERIMENT
console.log("instruction trials loaded")

//preload images
var preload = { //preload images used in the instructions
    type: jsPsychPreload,
    images: ["../static/img/bug_example.png",
             "../static/img/slider_crop.png",
             "../static/img/dark_red.png",
             "../static/img/light_pink.png",
             "../static/img/many_spots.png",
             "../static/img/no_spots.png",
             "../static/img/no_legs.png",
            ]
}

var ID_screen = {
    type: jsPsychSurveyText,
    preamble: `<p style="color:blue">Classification Experiment </p>`,
    questions: [
        {prompt: '<strong> Enter participant ID </strong>', name: "subj_id", required: true}
    ],
    on_finish: function(data) {
        subj_num = data.response["subj_id"];
        jsPsych.data.addProperties({
            subj_num: subj_num,
            grp_num: stim_num, //has to be registered for indiv study, or can use a conditional
            param_order: param_order
        })
    }
}

var confirm_fullscreen = {
    type: jsPsychFullscreen,
    message: function() {
        var subj_num = jsPsych.data.get().values()[0].subj_num

        var msg = `
        <h1 style="font-size:20px; color:blue; text-align:center"> Experiment Loaded </h1>
            <h1 style="font-size:20px; color:blue; text-align:center"> ID = ${subj_num} </h1>
        `
        return msg
    },
    fullscreen_mode: true
}

var consent_form = {
    type: jsPsychSurveyHtmlForm,
    preamble: `
    <h1 style="font-size:45px; text-align:center;"> University of Illinois at Urbana Champaign </h1>
    <h1 style="font-size:20px; text-align:center;"> Department of Psychology </h1>
    <p style="margin-bottom: 25px"> 603 East Daniel Street. Champaign, IL, 61820

    <h1 style="font-size:30px; text-align:center; margin-bottom:25px"> Bug Classification Study </h1>
    <p><b> Principle Investigator: Aaron Benjamin </b></p>
    <p style="margin-bottom: 50px"><b> Informed Consent </b></p>

    <p style="text-align: left"><b> Key Information: </b></p>
    <p style="margin-bottom:50px; text-align: left"> You are being asked to participate in a voluntary research study. 
        You are being asked to participate in a voluntary research study. 
        The purpose of this study is to compare the abilities of individuals and teams to classify different types of images. 
        We are studying what information people use to make inferences about complex objects, 
        as well as how effectively they communicate these inferences. 
        Your participation will last up to 50 minutes. 
        There are no associated risks involved with participating in this study, other than those encountered in daily life. 
        There are no direct benefits involved with participating in this study, other than the credit you will earn. 
        The alternative to participating in this study is to earn credit through other research participation options.  </p>

    <p style="text-align: left"><strong> What you will do in this study: </strong></p>
    <p style="margin-bottom:50px; text-align: left"> You are being asked to be a participant in a research study about classification. 
        In this study, you will be presented with various line drawings of insects, 
        and you will be asked to determine whether each insect is poisonous or not. 
        The features of the insect will vary from trial to trial, and you can use these features to help make your decision. 
        You will either make your decisions alone or come to your decisions jointly alongside a randomly assigned partner. 
        Partner pairs may have their conversations transcribed for future analysis; all transcripts will be completely deidentified. 
        Prior to the start of the experiment, you will be given instructions and some practice to familiarize you with the task. </p>

    <p style="text-align: left"><strong> Voluntary Withdrawal </strong> </p>
    <p style="margin-bottom:50px; text-align: left"> You must be 18 years or older to participate. 
        Participation in this research is voluntary. 
        Your decision whether to participate will not affect your current or future dealings with the University of Illinois at Urbana-Champaign. 
        If you decide to participate, you are free to withdraw at any time without affecting that relationship. </p>


    <p style="text-align: left"><strong> Risks and Benefits: </strong></p>
    <p style="margin-bottom:50px; text-align: left"> There are no anticipated risks, 
        beyond those encountered in daily life, associated with participating in this study. 
        By participating in this study, you will help to contribute to the advancement of cognitive psychological research. </p>

    <p style="text-align: left"><strong> Compensation: </strong> </p>
    <p style="margin-bottom:50px; text-align: left"> This experiment takes no longer than <b>50 minutes</b>, 
        and you will receive <b>1.0 credits</b> for your participation. 
        If you withdraw before completing the experiment, you may not receive credit. </p>

    <p style="text-align: left"><strong> Research Records: </strong> </p>
    <p style="margin-bottom:50px; text-align: left"> In general, all collected data are kept in strict confidence and are only available 
        to researchers immediately involved with this study for the duration that the study takes place. 
        After the experiment is completed, we will analyze your results along with the results of many other participants, 
        and not in terms of your individual performance. 
        We will record your name only to make sure that you don't take part in the same experiment twice. 
        Your de-identified information and data could be used for future research without additional informed consent, 
        such as by being accessed through the Open Science Framework. 
        Because there is no way to link de-identified data back to specific participants, 
        we cannot withdraw or withhold any individual&#39s data once it has been de-identified. </p>

    <p style="text-align: left"><strong> Confidentiality of study-related information : </strong> </p>
    <p style="margin-bottom:50px; text-align: left"> We will use all reasonable efforts to keep your personal information confidential, 
        but we cannot guarantee absolute confidentiality. 
        When applicable, all transcripts created during this experiment will be deidentified, 
        such that there are no names or other identifiable information associated with the data. 
        The experiment will not require discussion or use of any sensitive information. 
        When this research is discussed or published, all data will be deidentified. 
        But, when required by law or university policy, identifying information (including your signed consent form) may be seen or copied by: 
        a) The Institutional Review Board that approves research studies; 
        b) The Office for Protection of Research Subjects and other university departments that oversee human subjects research; 
        or c) University and state auditors responsible for oversight of research. </p>

    <p style="text-align: left"><strong> Further Information: </strong></p>
    <p style="margin-bottom:50px; text-align: left"> You may request a copy of this consent form to keep for your records. 
        For further information you may contact Dr. Aaron Benjamin at asbenjam@illinois.edu or at 217-333-6822. 
        If you have any questions about your rights as a participant in this study, please contact the University of Illinois at 
        Urbana-Champaign Office for the Protection of Research Subjects at 217-333-2670 or irb@illinois.edu. </p>

    <p style="margin-bottom:100px;"> <strong> If you consent to take part in this experiment, 
        please <strong> check the box below.
        If you choose not to consent, please notify the Research Assistant. </strong> </p>
    `,
    html: `
    <input type="checkbox" id="consent_check" name="consent_check" value="consent">
    <label for="consent_check" style="color:blue"> I understand the preceding information
        and agree to participate in this study. </label><br><br>
    `
}

var consent_form_loop = { //loops consent form with alert unless (until) subject checks the checkbox
    timeline: [consent_form],
    loop_function: function(data) {
        var data = jsPsych.data.get().last(1).values()[0]
        if (data.response['consent_check'] != "consent") {
            alert('You attempted to continue to the experiment without checking the consent form. \n\n' +
            'Please read the blue text and then check the box to the left prior to clicking on the continue button.')
            return true
        } else {
            console.log('checked consent form')
            return false
        }
    }
}



/// DURING EXPERIMENT

var welcome_trial = {
    type: jsPsychHtmlKeyboardResponse,
    stimulus: `<h1 style="font-size:20px; color:blue; text-align:center"> Welcome to the experiment! </h1>
        <p> The next few pages contain instructions as well as an example of the task you
            will be completing. Please make sure you understand them before continuing to the next section.</p>
        <p id="footer">Press any key to continue.</p>
        `,
    on_finish: function() {
        console.log(subj_num, 'Pass welcome trial')
    }
};

var instructions_indiv = { //for individuals
    type: jsPsychInstructions,
    pages: [`
        <h1> Instructions </h1>
        <p>In this experiment, you will see many different bugs. </p>
        <p>Your goal is to figure out which bugs are poisonous. </p>
        <p style="margin-bottom:25px;">At the beginning of the experiment, you'll be guessing,
            but you'll learn more about the bugs through trial and error. </p>
    `,
    `
        <p> When the experiment begins, you will see a bug that looks like the one below: </p>
        <img src="../static/img/bug_example.png"></img>
    `,
    `
        <p> You will have <b>5</b> seconds to view the bug. </p>
        <p> Then, you must decide whether you believe this bug is <b>poisonous</b> or <b>non-poisonous</b> 
            by pressing a button like the one shown below: </p>
        <img src="../static/img/button_crop.png"></img>
        <p> After making a decision, you will be presented a slider (like the one shown below)
            to submit your confidence in the choice you just made. </p>
        <img src="../static/img/slider_crop.png"></img>
        <p> Your confidence should indicate how likely you are to be correct in your judgment. </p>
    `,
    `
        <p> To decide whether or not a bug is poisonous, you should
            pay attention to the features each bug possesses. </p>
        <p id="margin-bottom:25px;"> To view the list of features that can vary,
            proceed to the next page. </p>
    `,
    `
        <h1> The following features can vary: </h1>
        <p><b> 1. Color (from light to dark red) </b></p>
        <p><b> 2. Number of Spots </b></p>
        <p><b> 3. Number of Legs </b></p>
    `,
    `
        <p> After each trial, you will receive feedback on whether you were correct or not.
            This task will be challenging, so just try your best! </p>
        <p> Feel free to reread the instructions until you understand them,
            or ask the research assistant if you have any questions. </p>
        <p> <b> When you understand all the instructions</b>, press "Next" to proceed to the 
            <b>main experiment</b>. You will see your first bug, and decide whether or not
            it is poisonous. </p>
    `
],
    show_clickable_nav: true,
    post_trial_gap: 0
};  


/// POST-EXPERIMENT

var survey_prelim = {
    type: jsPsychHtmlKeyboardResponse,
    stimulus: `<p style="font-size: 30px; color: blue"> Thank you for taking the time to complete this experiment! </p>
        <p> On the next 2 pages, we would like to ask you a few questions about your experience. </p>
        <p> Please each question answer honestly; <strong>your answers will not impact your credit for this experiment.</strong></p>
        <p id="footer">Press any key to continue.</p>
        `,
    on_finish: function() {
        console.log(subj_num, 'Enter end survey')
    }
};

// prompt associated with relationship between each feature and bug (buttons for positively or negatively related)
//other feature survey variants (other, possibly better ideas that didn't seem to work) can be found on the v1 file
var feature_survey = {
  type: jsPsychSurveyLikert,
  preamble: `<p style="font-size: 45px"><b> What attributes do you think make a bug poisonous? </p>`,
  questions: [
    {
      prompt: `
        <p>What <b>COLOR</b> makes a bug more likely to be poisonous?</p>
        <div style="display:flex; justify-content:space-between; width:80%; margin:auto;">
          <div style="text-align:center;">
            <img src="../static/img/dark_red.png" width="100"><br>
          </div>
          <div style="text-align:center;">
            <img src="../static/img/light_pink.png" width="100"><br>
          </div>
        </div>
      `,
      labels: [
        'Darker Red',
        'Does not matter',
        'Lighter Red',
      ],
      required: true
    },
    {
    prompt: `
        <p>When do <b>SPOTS</b> signify that a bug is more likely to be poisonous?</p>
        <div style="display:flex; justify-content:space-between; width:80%; margin:auto;">
        <div style="text-align:center;">
            <img src="../static/img/no_spots.png" width="100"><br>
        </div>
        <div style="text-align:center;">
            <img src="../static/img/many_spots.png" width="100"><br>
        </div>
        </div>
    `,
    labels: [
        'Few Spots',
        'Does not matter',
        'Many Spots'
    ],
    required: true
    },
    {
        prompt: `
        <p>When do <b>LEGS</b> signify that a bug is more likely to be poisonous?</p>
        <div style="display:flex; justify-content:space-between; width:80%; margin:auto;">
          <div style="text-align:center;">
            <img src="../static/img/no_legs.png" width="100"><br>
          </div>
          <div style="text-align:center;">
            <img src="../static/img/no_spots.png" width="100"><br>
          </div>
        </div>
      `,
      labels: [
        'Few Legs',
        'Does not matter',
        'Many Legs'
      ],
      required: true
    }
  ],
  data: {trial_subtype: 'survey'},
  on_finish: function(data) {
    data.Qcolor = data.response['Q0']
    data.Qspots = data.response['Q1']
    data.Qlegs = data.response['Q2']
  }
};



var end_survey = { //end survey to collect subject thoughts. May not need if we survey this in person
    type: jsPsychSurveyText,
    preamble: `<p style="color:blue">
        After answering each of these questions, you may press "enter"
        or click on the continue button end the experiment. </p>
    <p> Please let the researcher know once you are finished. Thank you again! </p>
    `,
    questions: [
        {prompt: '<strong>What do you think this experiment was about? </strong>', name:'about', rows: 3, required: true},
        {prompt: '<strong>What strategies, did you use for identifying bugs during the experiment?</strong>', name:'strategy', rows: 3, required: true},
        {prompt: '<strong>(NOT REQUIRED) Were there any errors, glitches, or other strange things you encountered during the experiment?</strong>', name: 'bugs', rows: 3},
        {prompt: '<strong>(NOT REQUIRED) Do you have any comments, concerns, or suggestions for us?</strong>', name: 'comments', rows: 3}
    ],
    data: {trial_subtype: 'survey'}
}
 
var survey_timeline = {
    timeline: [survey_prelim, feature_survey, end_survey]
}


//// GROUP CONDITION
var instructions_group = { //for groups
    type: jsPsychInstructions,
    pages: [`
        <h1> Instructions </h1>
        <p>In this experiment, you will see many different bugs. </p>
        <p>Your goal is to figure out which bugs are poisonous. </p>
        <p style="margin-bottom:25px;">At the beginning of the experiment, you'll be guessing,
            but you'll learn more about the bugs through trial and error. </p>
    `,
    `
        <p> When the experiment begins, you will see a bug that looks like the one below: </p>
        <img src="../static/img/bug_example.png"></img>
    `,
    `
        <p> You will have <b>5</b> seconds to view the bug. </p>
        <p> Then, you must decide whether you believe this bug is <b>poisonous</b> or <b>non-poisonous</b> 
            by pressing a button like the one shown below: </p>
        <img src="../static/img/button_crop.png"></img>
        <p> After making a decision, you will be presented a slider (like the one shown below)
            to submit your confidence in the choice you just made. </p>
        <img src="../static/img/slider_crop.png"></img>
        <p> Your confidence should indicate how likely you are to be correct in your judgment. </p>
    `,
    `
        <p> To decide whether or not a bug is poisonous, you should
            pay attention to the features each bug possesses. </p>
        <p id="margin-bottom:25px;"> To view the list of features that can vary,
            proceed to the next page. </p>
    `,
    `
        <h1> The following features can vary: </h1>
        <p><b> 1. Color (from light to dark red) </b></p>
        <p><b> 2. Number of Spots </b></p>
        <p><b> 3. Number of Legs </b></p>
    `,
    `
        <p> Note that you and your partner will view 2 different bugs from the same category.
            I.e., both are either poisonous or non-poisonous. </p>
        <p> After making your individual judgment about the type of bug, you will have
            up to 30 seconds to converse with your partner.
            You can use this time to come up with an answer together. </p>
        <p> Then, you will both enter that answer, report your (individual)
            confidence in that answer, and move onto the next bug. </p>
    `,
    `
        <p> After each trial, you will receive feedback on whether you were correct or not.
            This task will be challenging, so just try your best! </p>
        <p> Feel free to reread the instructions until you understand them,
            or ask the research assistant if you have any questions. </p>
         <p> When you understand all the instructions, press "Next" to proceed to the 
            main experiment.<b> Do not proceed until the experimenter tells you to. </b>
            You will see your first bug, and decide whether or not it is poisonous. </p>
    `
],
    show_clickable_nav: true,
    post_trial_gap: 0
};  

console.log("instruction trials finished")