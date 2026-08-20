import { descriptions } from "./descriptions.js";

// shared flashcard data
/*let flashcards = [
  { question: "question 1", answer: "answer 1" },
  { question: "question 2", answer: "answer 2" },
  { question: "question 3", answer: "answer 3" },
  { question: "question 4", answer: "answer 4" },
  { question: "question 5", answer: "answer 5" },
  { question: "question 6", answer: "answer 6" },
  { question: "question 7", answer: "answer 7" },
  { question: "question 8", answer: "answer 8" },
  { question: "question 9", answer: "answer 9" },
  { question: "question 10", answer: "answer 10" },
  { question: "question 11", answer: "answer 11" },
  { question: "question 12", answer: "answer 12" },
  { question: "question 13", answer: "answer 13" },
  { question: "question 14", answer: "answer 14" },
  { question: "question 15", answer: "answer 15" },
  { question: "question 16", answer: "answer 16" },
  { question: "question 17", answer: "answer 17" },
  { question: "question 18", answer: "answer 18" },
  { question: "question 19", answer: "answer 19" },
  { question: "question 20", answer: "answer 20" },
]; */// to be editied in real time from the browser/user
let flashcards = [];

let correct = 0;
let incorrect = 0;

// #descriptions_box
document.getElementById("description_button").addEventListener("click", renderDescription);


// #input_box (Add New Flashcards)
document.getElementById("expand_flashcard_addition").addEventListener("click", expandFlashcardAddition);
document.getElementById("finish_flashcard_addition").addEventListener("click", flashcardTestingReveal);
document.getElementById("export_flashcards_json").addEventListener("click", exportFlashcardsJson);
// #uploadCards
document.getElementById("fileUploadInput").addEventListener("change", async (event) => {
  const file = event.target.files[0];
  const text = await file.text();
  const data = JSON.parse(text);
  flashcards = data;
  console.log(flashcards);
})

let formInputFace = 0;
document.querySelector(".flip-card").addEventListener("keypress", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();

    document.querySelector(".flip-card").classList.toggle("is-flipped");
    formInputFace++;
    if (formInputFace === 2) {
      newFlipCard();
      formInputFace = 0;
    }
  }
});

function exportFlashcardsJson() {
  console.log(flashcards);
  const flashcardsJson = JSON.stringify(flashcards, null, 2);
  console.log(flashcardsJson);
  const blob = new Blob([flashcardsJson], { type: "application/json" });
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = "flashcards.json";
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);

  console.log("Flashcards exported to flashcards.json");
}


// #post-flashcards
let flipCardFace = 0;
let flashcardIndex = 0;
document.getElementById("flashcard-flip-card").addEventListener("click", (event) => {
  document.querySelector(".flip-card").classList.toggle("is-flipped");
  flipCardFace++; // increment for each flip of the card (q<--->a)
  console.log("flipCardFace: " + flipCardFace);

  if (flipCardFace % 2 === 1) {
    // if even thus showing question
    document.getElementById("flashcard-question").innerHTML = flashcards[flashcardIndex].question;
    //flashcardIndex += 0.5;
  }
  if (flipCardFace % 2 === 0) {
    // if odd thus showing answer
    document.getElementById("flashcard-answer").innerHTML = flashcards[flashcardIndex].answer;

    const buttonsDiv = document.createElement("div");
    buttonsDiv.id = "buttons";
    document.getElementById("flashcard-answer").appendChild(buttonsDiv);

    const correctButton = document.createElement("button");
    correctButton.textContent = "Correct";
    correctButton.id = "correct";
    correctButton.addEventListener("click", increaseCorrect);
    document.getElementById("buttons").appendChild(correctButton);

    const incorrectButton = document.createElement("button");
    incorrectButton.textContent = "Incorrect";
    incorrectButton.id = "incorrect";
    incorrectButton.addEventListener("click", increaseIncorrect);
    document.getElementById("buttons").appendChild(incorrectButton);
    flashcardIndex += 1;
  }
  //flashcardIndex++;
  console.log(flashcardIndex);
  if (flashcardIndex === flashcards.length) {
    flashcardIndex = 0;
  }
});


// #descriptions_box

// renderDescription with data from export file ./descriptions.js
let index = 0;
function renderDescription() {
  console.log("renderDescription with index: " + index);
  //if(index < descriptions.length+1){
  try {
    // clear div
    document.getElementById("description_box_body").innerHTML = "";
    document.getElementById("description_box_button").innerHTML = "";
    // render items inside div id="box"
    let description = descriptions[index];
    document.getElementById("description_box_body").innerHTML = description.body;

    const button = document.createElement("button");
    button.textContent = description.button;
    button.id = "description_button";
    button.onclick = renderDescription;
    document.getElementById("description_box_button").appendChild(button);

    index++;
  } catch {
    loadHomePage();
    document.getElementById("descriptions_box").outerHTML = "";
  }
}

function loadHomePage() {
  document.getElementById("home_page_options").style.visibility = "visible";
  document.getElementById("input_box").style.visibility = "visible";
  // add new questions etc
  //populate_form();
}


// #input_box (Add New Flashcards)

function expandFlashcardAddition() {
  document.getElementById("flip-card").style.visibility = "visible";
  document.getElementById("expand_flashcard_addition").remove();
}

function getQuestionInput() {
  return document.getElementById("questionInput").value;
}

function getAnswerInput() {
  return document.getElementById("answerInput").value;
}

// write to flashcards variable
function addFlashcard(question, answer) {
  flashcards.push({ question: question, answer: answer });
}

function newFlipCard() {
  // either add new or clear current
  // take current data as new flashcard data
  addFlashcard(getQuestionInput(), getAnswerInput());
  // clear current:
  document.getElementById("questionInput").innerHTML = "";
  document.getElementById("answerInput").innerHTML = "";
  console.log(flashcards);
}

function populate_form() {
  const form = document.getElementById("flashcard_addition_form");
  // clear form
  form.innerHTML = "";

  // question input
  const question = document.createElement("input");
  question.type = "text";
  question.id = "question";
  question.placeholder = "Question";
  // question body
  const question_body = document.createElement("p");
  question_body.textContent = "Question:";

  // answer input
  const answer = document.createElement("input");
  answer.type = "text";
  answer.id = "answer";
  answer.placeholder = "Answer";
  // answer body
  const answer_body = document.createElement("p");
  answer_body.textContent = "Answer:";

  // add to form
  form.appendChild(question_body);
  form.appendChild(question);
  form.appendChild(answer_body);
  form.appendChild(answer);
}


// #post-flashcards

function flashcardTestingReveal() {
  console.log("Reveal flashcards testing")
  document.getElementById("flashcard-heading").innerHTML = "Flashcards Testing";
  document.getElementById("flip-card").remove();
  //document.getElementById("finish_flashcard_addition").remove();
  document.getElementById("post-flashcards").classList.add("visible");
}

function increaseCorrect() {
  correct += 1;
  console.log(correct);

  document.getElementById("scoreCorrect").innerHTML = "Correct: " + correct;
  document.getElementById("scoreIncorrect").innerHTML = "Incorrect: " + incorrect;
}

function increaseIncorrect() {
  incorrect += 1;
  console.log(incorrect);

  document.getElementById("scoreCorrect").innerHTML = "Correct: " + correct;
  document.getElementById("scoreIncorrect").innerHTML = "Incorrect: " + incorrect;
}

function revealReactionTest() {
  console.log("revealReactionTest");
  document.getElementById("box").remove();
  document.getElementById("description1").style.visibility = "visible";
}
