/*
Poisonous Bugs Classification and Signal Detection experiment 1 (10/05/2025)

CONSENT, INSTRUCTIONS, AND END SURVEY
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
            subj_num: subj_num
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
    <h1 style="font-size:20px; text-align:center; margin-bottom:25px"> Cognitive Processes in Decision Making </h1>
    <p> You are being asked to participate in a voluntary research study. 
        The purpose of this study is to investigate how people make decisions. 
        Participating in this study will involve judging stimuli and making choices between alternatives. 
        Your participation will last up to 50 minutes. 
        There are no risks related to this research, other than those encountered in daily life. 
        There are no direct benefits related to participating in this research, except for the credit you will earn. 
        The alternative to participating in this study is to earn credit 
        through other research participation or by alternative assignments. </p>


    <p style="margin-bottom:50px;"> This research is conducted by the Psychology Department at the 
        University of Illinois under the direction of Dr. Jared Hotaling. </p>


    <p><strong> Why am I being asked? </strong></p>
    <p> You are being asked to be a participant in a research study about decision making. 
        The purpose of this research is to investigate how people make decisions. 
        Approximately 1,000 participants will be involved in this 
        research at the University of Illinois at Urbana-Champaign. </p>
    <p style="margin-bottom:50px;"> Your participation in this research is voluntary. 
        Your decision whether or not to participate will not affect your current or future 
        dealings with the University of Illinois at Urbana-Champaign. If you decide to participate, 
        you are free to withdraw at any time without affecting that relationship. </p>


    <p><strong> What procedures are involved? </strong> </p>
    <p style="margin-bottom:50px;"> You will view a series of stimuli representing choice alternatives. 
        These stimuli may be accompanied by text describing their features and/or outcomes. 
        You will be asked to indicate your feelings and preferences about the alternatives by 
        making a choice or providing a preference rating. </p>


    <p><strong> What are the potential risks and discomforts? </strong></p>
    <p style="margin-bottom:50px;"> There are no risks, beyond those encountered in daily life, 
        associated with participating in this study. </p>


    <p><strong> Are there benefits to participating in the research? </strong> </p>
    <p style="margin-bottom:50px;"> By participating in this study, you will contribute to the 
        advancement of cognitive science research. </p>

    <p><strong> What other options are there? </strong> </p>
    <p style="margin-bottom:50px;"> You have the option to not participate in this study. 
        You also have the option to earn credit through other 
        research participation or by alternative assignments. </p>


    <p><strong> Will my study-related information be kept confidential? </strong> </p>
    <p style="margin-bottom:50px;"> We will use all reasonable efforts to keep your personal 
        information confidential, but we cannot guarantee absolute confidentiality. 
        When this research is discussed or published, no one will know that you were in the study. 
        But, when required by law or university policy, identifying information 
        (including your signed consent form) may be seen or copied by: 
        a) The Institutional Review Board that approves research studies; 
        b) The Office for Protection of Research Subjects and other university departments that 
        oversee human subjects research; 
        c) University and state auditors responsible for oversight of research. </p>

    
    <p><strong> Compensation </strong></p>
    <p style="margin-bottom:50px;"> You will receive 0.5 credits for participating in this study.
        If you withdraw before completing the experiment, you may not receive credit. </p>


    <p><strong> Will I be paid for my participation in this research? </strong></p>
    <p style="margin-bottom:50px;"> You may receive a small payment, up to $5, 
        depending on your performance in the experiment. There is no guarantee that you
        will receive this payment. </p>

    
    <p><strong> Can I withdraw or be removed from the study? </strong> </p>
    <p style="margin-bottom:50px;"> If you decide to participate, you are 
        free to withdraw your consent and discontinue participation at any time. 
        The researchers also have the right to stop your participation in this 
        study without your consent if they believe it is in your best interests.
        If you choose to withdraw, you will not receive credit for this study. </p>


    <p><strong> Will data collected from me be used for any other research? </strong> </p>
    <p style="margin-bottom:50px;"> Your de-identified information 
        could be used for future research without additional informed consent. </p>


    <p><strong> Who should I contact if I have questions? </strong></p>
    <p style="margin-bottom:50px;"> Contact Dr. Jared Hotaling at 217-333-5178 
        or hotaling@illinois.edu if you have any questions about this study or your part in it, 
        or if you have concerns or complaints about the research. </p>


    <p><strong> What are my rights as a research subject? </strong></p>
    <p style="margin-bottom:50px;"> If you have any questions about your rights as a research subject, 
        including concerns, complaints, or to offer input, 
        you may call the Office for the Protection of Research Subjects (OPRS) at 217-333-2670 or 
        e-mail OPRS at irb@illinois.edu. 
        If you would like to complete a brief survey to provide OPRS feedback about your 
        experiences as a research participant, please follow the link here or through a 
        link on the OPRS website: https://oprs.research.illinois.edu/. 
        You will have the option to provide feedback or concerns anonymously or 
        you may provide your name and contact information for follow-up purposes. </p>


    <p style="margin-bottom:100px;"> <strong> If you consent to take part in this experiment, 
        please <strong> check the box below </strong> and notify the RA that you would like to
        continue to the main experiment. </strong> </p>
    `,
    html: `
    <input type="checkbox" id="consent_check" name="consent_check" value="consent">
    <label for="consent_check" style="color:blue"> I have read the above information. 
        I have been given an opportunity to ask questions and my questions have been answered to my satisfaction. 
        I agree to participate in this research. 
        I will be given a copy of this signed and dated form. </label><br><br>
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
        <p>In this experiment, you will see 40 different bugs. </p>
        <p>Your goal is to correctly label as many bugs as possible. </p>
        <p>The next page includes some information about bugs and how to label them. </p>
        <p style="margin-bottom:25px;"> You can switch between pages with the left and right 
            arrow keys or by clicking on the arrows below. </p>
    `,
    `
        <p> When the experiment begins, you will see a bug that looks like the one below: </p>
        <img src="../static/img/bug_example.png"></img>
    `,
    `
        <p> You will have <b>10</b> seconds to view the bug </p>
        <p> Then, you must decide whether you believe this bug is
            <b>poisonous</b> or <b>non-poisonous</b>. </p>
        <p> After making a decision, you will be presented a slider (like the one shown below)
            to submit your confidence in the choice you just made. </p>
        <img src="../static/img/slider_crop.png"></img>
    `,
    `
        <p> There is an <b>equal number</b> of poisonous and non-poisonous bugs. </p>
        <p> To effectively decide whether or not a bug is poisonous, you should
            pay attention to the different features each bug possesses. </p>
        <p> There is no definitive rule, however, on average, 
            bugs of the same type will look more like each other than 
            bugs of the other type. </p>
        <p id="margin-bottom:25px;"> To view the list of features that might change,
            proceed to the next page. </p>
    `,
    `
        <h1> The following features can change: </h1>
        <p><b> 1. Color (from light to dark red) </b></p>
        <p><b> 2. Number of Spots </b></p>
        <p><b> 3. Number of Legs </b></p>
        <p><b> 4. Shape of Antennae (triangular, square, or circular) </b></p>
        <p><b> 5. Size of the entire bug </b></p>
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

//prompt associated with relationship between each feature and bug (buttons for positively or negatively related)
var feature_survey_1 = {
  type: jsPsychSurveyLikert,
  preamble: `<p style="font-size: 45px"><b> What attributes do you think make a bug poisonous? </p>`,
  questions: [
    {
      prompt: `<p>What <b>COLOR</b> makes a bug more likely to be poisonous? </p>
               `,
      labels: [
        '<img src="../static/img/dark_red.png"></img> Darker Red',
        'Does not matter',
        '<img src="../static/img/light_pink.png"></img> Lighter Red',
      ],
      required: true
    }
  ],
  data: {trial_subtype: 'survey'}
};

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
  data: {trial_subtype: 'survey'}
};

var feature_survey_3 = {
  type: jsPsychSurveyLikert,
  preamble: `<p style="font-size: 45px"><b>What attributes do you think make a bug poisonous?</b></p>`,
  questions: [
    {
      prompt: `<p>What <b>COLOR</b> makes a bug more likely to be poisonous?</p>`,
      labels: ['More likely', 'Does not matter', 'Less likely'],
      required: true
    }
  ],
  data: { trial_subtype: 'survey' },

  on_load: function() {
    setTimeout(() => {
        // select the question block
        const display = jsPsych.getDisplayElement(); // container for current trial
        if (!display) return;
        const q = display.querySelector('.jspsych-survey-likert-question');
        const likert = q.querySelector('ul.jspsych-survey-likert-opts');

        // wrap the entire Likert in a flex container
        const container = document.createElement('div');
        container.style.display = 'flex';
        container.style.alignItems = 'center';
        container.style.justifyContent = 'space-between';
        container.style.width = '80%';
        container.style.margin = 'auto';

        // create image elements
        const imgLeft = document.createElement('img');
        imgLeft.src = '../static/img/dark_red.png';
        imgLeft.style.width = '60px';

        const imgRight = document.createElement('img');
        imgRight.src = '../static/img/light_pink.png';
        imgRight.style.width = '60px';

        // insert elements: left image + likert + right image
        q.insertBefore(container, likert);
        container.appendChild(imgLeft);
        container.appendChild(likert);
        container.appendChild(imgRight);

        // stretch the likert to fill space between images
        likert.style.flexGrow = '1';
        likert.style.margin = '0 20px';
    }, 0);
  }
};

var feature_survey_4 = {
  type: jsPsychSurveyLikert,
  preamble: `<p style="font-size: 45px"><b>What attributes do you think make a bug poisonous?</b></p>`,
  questions: [
    {
      prompt: `<p>What <b>COLOR</b> makes a bug more likely to be poisonous?</p>`,
      labels: ['More likely', 'Does not matter', 'Less likely'],
      required: true
    }
  ],
  data: { trial_subtype: 'survey' },

  on_load: function() {
    const display = jsPsych.getDisplayElement();

    // Helper: wait until the survey question exists
    const waitForElement = (selector, callback) => {
      const el = display.querySelector(selector);
      if (el) return callback(el);
      const observer = new MutationObserver(() => {
        const elNow = display.querySelector(selector);
        if (elNow) {
          observer.disconnect();
          callback(elNow);
        }
      });
      observer.observe(display, { childList: true, subtree: true });
    };

    // When the likert question is ready, run this
    waitForElement('.jspsych-survey-likert-question', q => {
      const likert = q.querySelector('ul.jspsych-survey-likert-opts');
      if (!likert) return;

      // Build flex container
      const container = document.createElement('div');
      container.style.display = 'flex';
      container.style.alignItems = 'center';
      container.style.justifyContent = 'space-between';
      container.style.width = '80%';
      container.style.margin = 'auto';

      // Create images
      const imgLeft = document.createElement('img');
      imgLeft.src = '../static/img/dark_red.png';
      imgLeft.style.width = '60px';

      const imgRight = document.createElement('img');
      imgRight.src = '../static/img/light_pink.png';
      imgRight.style.width = '60px';

      // Insert structure
      q.insertBefore(container, likert);
      container.appendChild(imgLeft);
      container.appendChild(likert);
      container.appendChild(imgRight);

      likert.style.flexGrow = '1';
      likert.style.margin = '0 20px';
    });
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

//3 and 4 do not appear to work... just settle for 2
var survey_timeline = {
    timeline: [survey_prelim, feature_survey, end_survey],
}


//// GROUP CONDITION
var instructions_group = { //for groups
    type: jsPsychInstructions,
    pages: [`
        <h1> Instructions </h1>
        <p>In this experiment, you will see 40 different bugs. </p>
        <p>Your goal is to correctly label as many bugs as possible. </p>
        <p>The next page includes some information about bugs and how to label them. </p>
        <p style="margin-bottom:25px;"> You can switch between pages with the left and right 
            arrow keys or by clicking on the arrows below. </p>
    `,
    `
        <p> When the experiment begins, you will see a bug that looks like the one below: </p>
        <img src="../static/img/bug_example.png"></img>
    `,
    `
        <p> You will have <b>10</b> seconds to view the bug </p>
        <p> Then, you must decide whether you believe this bug is
            <b>poisonous</b> or <b>non-poisonous</b>. </p>
        <p> After making a decision, you will be presented a slider (like the one shown below)
            to submit your confidence in the choice you just made. </p>
        <img src="../static/img/slider_crop.png"></img>
    `,
    `
        <p> There is an <b>equal number</b> of poisonous and non-poisonous bugs. </p>
        <p> To effectively decide whether or not a bug is poisonous, you should
            pay attention to the different features each bug possesses. </p>
        <p> There is no definitive rule, however, on average, 
            bugs of the same type will look more like each other than 
            bugs of the other type. </p>
        <p id="margin-bottom:25px;"> To view the list of features that might change,
            proceed to the next page. </p>
    `,
    `
        <h1> The following features can change: </h1>
        <p><b> 1. Color (from light to dark red) </b></p>
        <p><b> 2. Number of Spots </b></p>
        <p><b> 3. Number of Legs </b></p>
        <p><b> 4. Shape of Antennae (triangular, square, or circular) </b></p>
        <p><b> 5. Size of the entire bug </b></p>
    `,
    `
        <p> Note that you and your partner will view 2 different bugs from the same category.
            I.e., both are either poisonous or non-poisonous. </p>
        <p> After making your judgment about the type of bug, you will have
            up to 30 seconds to converse with your partner.
            You can use this time to reason about your answers together. </p>
        <p> After you have finished discussing, you will both make a final
        judgment about the bug as a group.
    `,
    `
        <p> After each trial, you will receive feedback on whether you were correct or not.
            This task will be challenging, so just try your best! </p>
        <p> Feel free to reread the instructions until you understand them,
            or ask the research assistant if you have any questions. </p>
        <p> When you understand all the instructions, press "Next" to proceed to the 
            main experiment. <b> Do not proceed until you both are ready to continue. </b>
            You will see your first bug, and decide whether or not it is poisonous. </p>
    `
],
    show_clickable_nav: true,
    post_trial_gap: 0
};  

console.log("instruction trials finished")