$(function() {
  // Requirement: show the pet's starting name, weight, and happiness.
  checkAndUpdatePetInfoInHtml();
  logDevToolsExamples();

  // Requirement: connect each action button to its click behavior.
  $('.treat-button').click(clickedTreatButton);
  $('.play-button').click(clickedPlayButton);
  $('.exercise-button').click(clickedExerciseButton);
  $('.cuddle-button').click(clickedCuddleButton);
  $('.missing-file-button').click(requestMissingImage);
  $('.type-error-button').click(triggerTypeErrorDemo);
  $('.violation-button').click(triggerLongHandlerViolation);

  // Unique jQuery method #2: .hover() runs one function when the pointer
  // enters the image and another when it leaves, applying/removing its animation class.
  $('.pet-image').hover(
    function() {
      $(this).addClass('pet-hover');
    },
    function() {
      $(this).removeClass('pet-hover');
    }
  );
});

// Load a message from data.json with the Fetch API.
document.querySelector('#load-data').addEventListener('click', async () => {
  const output = document.querySelector('#data-output');

  try {
    const response = await fetch('data.json');
    const data = await response.json();
    output.textContent = data.author
      ? data.message + ' - ' + data.author
      : data.message;
  } catch (error) {
    output.textContent = 'Sorry, the data could not be loaded.';
  }
});

// Requirement: keep the pet's name, weight, and happiness in an object.
var pet_info = {
  name: 'Maximus',
  weight: 12,
  happiness: 70
};

// Arrays provide a few different pet comments for each action.
var pet_comments = {
  treat: ['Yum! That was delicious!', 'Best snack ever!', 'Thanks for the treat!'],
  play: ['That was so much fun!', 'I could play all day!', 'Throw it again!'],
  exercise: ['Whew, I needed that!', 'Look at me go!', 'I feel healthier already!'],
  cuddle: ['You give the best hugs!', 'I feel so loved!', 'Cuddle time is the best!']
};

function clickedTreatButton() {
  // Requirement: a treat increases both happiness and weight.
  pet_info.happiness += 8;
  pet_info.weight += 1;
  finishAction(pet_comments.treat, 'Treat');
}

function clickedPlayButton() {
  // Requirement: playing increases happiness and reduces weight.
  pet_info.happiness += 6;
  pet_info.weight -= 1;
  finishAction(pet_comments.play, 'Play');
}

function clickedExerciseButton() {
  // Requirement: exercise reduces both happiness and weight.
  pet_info.happiness -= 5;
  pet_info.weight -= 2;
  finishAction(pet_comments.exercise, 'Exercise');
}

function clickedCuddleButton() {
  // Requirement: the added Cuddle action gives happiness without changing weight.
  pet_info.happiness += 10;
  finishAction(pet_comments.cuddle, 'Cuddle');
}

function finishAction(comments, action) {
  console.log('[User action] ' + action + ' clicked.');
  checkAndUpdatePetInfoInHtml();
  showPetComment(comments);
}

function checkAndUpdatePetInfoInHtml() {
  checkWeightAndHappinessBeforeUpdating();
  updatePetInfoInHtml();
}

function checkWeightAndHappinessBeforeUpdating() {
  // Requirement: keep either stat from ever dropping below zero.
  if (pet_info.weight < 0) {
    pet_info.weight = 0;
  }
  if (pet_info.happiness < 0) {
    pet_info.happiness = 0;
  }
}

function showPetComment(comments) {
  var commentIndex = Math.floor(Math.random() * comments.length);
  var comment = '<p class="pet-note">' + comments[commentIndex] + '</p>';

  // Requirement: show a visible pet comment after every button press.
  // Unique jQuery method #1: .prepend() inserts the newest comment at the
  // beginning of the message area, so recent feedback appears above older comments.
  $('.pet-comments').prepend(comment);
}

// Requirement: update the page with the current values stored in pet_info.
function updatePetInfoInHtml() {
  $('.name').text(pet_info.name);
  $('.weight').text(pet_info.weight);
  $('.happiness').text(pet_info.happiness);
}

function logDevToolsExamples() {
  // FILTER BY LOG LEVEL: These console methods create messages with
  // different levels (Info, Log, Warning, and Error). In DevTools,
  // use the log-level selector to show or hide a specific level.
  console.info('Maximus is ready for a visit.');
  console.log('Starting pet status:', pet_info);
  console.warn('Demo warning: Maximus may need more exercise.');
  console.error('Demo error: this message demonstrates console.error().');

  // The remaining output provides searchable text for Console filtering.
  // In the DevTools Console, enter a word such as "Maximus" or "Pet status"
  // in the search box to show only messages containing that text.
  console.table([
    { action: 'Treat', happiness: '+8', weight: '+1' },
    { action: 'Play', happiness: '+6', weight: '-1' },
    { action: 'Exercise', happiness: '-5', weight: '-2' },
    { action: 'Cuddle', happiness: '+10', weight: 'no change' }
  ]);
  console.group('Maximus status details');
  console.log('Name:', pet_info.name);
  console.log('Weight:', pet_info.weight);
  console.log('Happiness:', pet_info.happiness);
  console.groupEnd();
  console.log('%cMaximus says hello!', 'color: #315746; font-size: 16px; font-weight: bold;');
}

function requestMissingImage() {
  var missingImage = new Image();
  missingImage.src = 'images/missing-devtools-demo.png';
}

function triggerTypeErrorDemo() {
  var missingPetDetails;
  missingPetDetails.name.toUpperCase();
}

function triggerLongHandlerViolation() {
  // CAUSE VIOLATION: performance.now() times a deliberately busy loop.
  // Keeping JavaScript occupied for approximately 150 ms blocks page
  // updates and can cause Chrome DevTools to report a "long task" or
  // "function call took" violation.
  var startedAt = performance.now();
  while (performance.now() - startedAt < 150) {
    // The busy loop intentionally keeps this click handler running for the demo.
  }
}
