// Script for defining and assigning identifiers to stimulus for the downstream learning task
// 11/11/26

//16 bird categories, 25 birds per category
//current usage: 16 for learn phase, 8 for test phase. 5 categories. Yields 80 training trials, 40 testing trials.
//If we want more trials, we need more categories. If we want more categories, we can also adjust the # of stim per category

/// GLOBAL PARAMETERS
var n_practice = 10; //number of practice images PER CATEGORY
var n_test = 5;
//var n_test_new = 4;
//var n_test_old = 4;


/// FUNCTIONS FOR ARRANGING STIMULUS
// (note: we can randomize everything for the individual condition.
//for the group condition, we will need to pre-save arrangements attached to
//subject number)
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

function MakePracTestSets(all_stim, nPractice = n_practice, nTest = n_test,
) {
    // sort into species
    var by_species = all_stim.reduce((groups, item) => {
    (groups[item.species] ??= []).push(item);
    return groups;
    }, {});

    //shuffle and split each species list
    var practice = [];
    var test = [];
    for (var imgs of Object.values(by_species)) {
        var shuffled = shuffleObject([...imgs]); //technically this shuffles twice, I think

        //first 10 objects: practice set
        var practice_set = shuffled.slice(0, nPractice);
        var unused = shuffled.slice(nPractice);

        //get old and new items for test
        var test_set = unused.slice(0, nTest);

        practice.push(...practice_set);
        test.push(...test_set);
    }

    // Finally: randomize everything again
    shuffleObject(practice);
    shuffleObject(test);

    return {practice, test}
}

/// STIMULUS

//just took the first 5 bird categories from Jessica's experiment arbitrarily
//if we want a different set, can adjust later
var bird_categories = ["Chickadee", "Finch", "Flycatcher", "Jay", "Lark", "Shrike", "Thrush", "Warbler"];
var bird_abbrevations = ["C", "Fin", "Fly", "J", "Lark", "Shrike", "Thrush", "W"];

//preload bird stimuli
var stim_paths = [];
for (var b of bird_abbrevations) {
    for (var i = 1; i <= 25; i++) {
        stim_paths.push(`../static/stim/${b} ${i}.jpg`);
    }
}

var preload_stim = {
    type: jsPsychPreload,
    images: stim_paths
};

// Declare all stimulus
var all_stimulus = [];
for (var b = 0; b < bird_categories.length; b++) {
    for (var i = 1; i <= 25; i++) {
        all_stimulus.push({image: `../static/stim/${bird_abbrevations[b]} ${i}.jpg`,
        species: bird_categories[b]})
    }
}

// Split into test and train and randomize
var {practice, test} = MakePracTestSets(all_stimulus);
var {practice: debug_practice, test: debug_test} = MakePracTestSets(all_stim = all_stimulus,
    2,
    1
)


// make trial data for shortened experiment


//from here, these can be generated if desired; for instance

// saved stimulus arrangements
//var practice_1 = 
//var test_1 = 

/// OLD FUNCTIONS
// function for making practice and test sets when we had old/new recognition trials
/*
function MakePracTestSets(all_stim, nPractice = n_practice, nNew = n_test_new,
    nOld = n_test_old
) {
    // sort into species
    var by_species = all_stim.reduce((groups, item) => {
    (groups[item.species] ??= []).push(item);
    return groups;
    }, {});

    //shuffle and split each species list
    var practice = [];
    var test = [];
    for (var imgs of Object.values(by_species)) {
        var shuffled = shuffleObject([...imgs]); //technically this shuffles twice, I think

        //first 16 objects: practice set
        var practice_set = shuffled.slice(0, nPractice);
        var unused = shuffled.slice(nPractice);

        //get old and new items for test
        var old_items = shuffleObject([...practice_set]).slice(0, nOld);
        var new_items = unused.slice(0, nNew);

        practice.push(...practice_set);
        test.push(
            ...old_items.map(item => ({...item, status: 'old'})),
            ...new_items.map(item => ({...item, status: 'new'}))
        );
    }

    // Finally: randomize everything again
    shuffleObject(practice);
    shuffleObject(test);

    return {practice, test}
}
*/