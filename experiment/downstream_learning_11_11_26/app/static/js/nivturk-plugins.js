// Pass message from jsPsych to NivTurk
function pass_message(msg) {

  $.ajax({
    url: "/experiment",
    method: 'POST',
    data: JSON.stringify(msg),
    contentType: "application/json; charset=utf-8",
  }).done(function(data, textStatus, jqXHR) {
    // do nothing on success
  }).fail(function(error) {
    console.log(error);
  });

}

// Save an incomplete dataset.
function incomplete_save() {

  $.ajax({
    url: "/incomplete_save",
    method: 'POST',
    data: JSON.stringify(jsPsych.data.get().json()),
    contentType: "application/json; charset=utf-8",
  }).done(function(data, textStatus, jqXHR) {
    // do nothing
  }).fail(function(error) {
    // do nothing
  });

}

// Successful completion of experiment: redirect with completion code. (replace workerID with sona_id)
function redirect_success(sona_id) {

  // Concatenate metadata into complete URL (returned on success).
  var url = "https://ucsd.sona-systems.com/webstudy_credit.aspx?experiment_id=2534&credit_token=1414ab9b0b1f4d26a283604b2bb84dee&survey_code="+sona_id;
  console.log(url)

  $.ajax({
    url: "/redirect_success",
    method: 'POST',
    data: JSON.stringify(jsPsych.data.get().json()),
    contentType: "application/json; charset=utf-8",
  }).done(function(data, textStatus, jqXHR) {
    window.location.replace(url);
  }).fail(function(error) {
    window.location.replace(url);
  });

}

// Unsuccessful completion of experiment: redirect with decoy code.
function redirect_reject(workerId, assignmentId, hitId, code_reject) {

  // Concatenate metadata into complete URL (returned on reject).
  var url = "https://app.prolific.co/submissions/complete?cc=" + code_reject;

  $.ajax({
    url: "/redirect_reject",
    method: 'POST',
    data: JSON.stringify(jsPsych.data.get().json()),
    contentType: "application/json; charset=utf-8",
  }).done(function(data, textStatus, jqXHR) {
    window.location.replace(url);
  }).fail(function(error) {
    window.location.replace(url);
  });
}

// Unsuccessful completion of experiment: redirect to error page.
function redirect_error(error) {

  // error is the error number to redirect to.
  var url = "/error/" + error;

  $.ajax({
    url: "/redirect_error",
    method: 'POST',
    data: JSON.stringify(jsPsych.data.get().json()),
    contentType: "application/json; charset=utf-8",
  }).done(function(data, textStatus, jqXHR) {
    window.location.replace(url);
  }).fail(function(error) {
    window.location.replace(url);
  });

}
