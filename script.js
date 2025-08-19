const question1 = document.querySelector(".question-1");
const question2 = document.querySelector(".question-2");
const question3 = document.querySelector(".question-3");
const question4 = document.querySelector(".question-4");

const plus1 = document.querySelector(".plus-1");
const plus2 = document.querySelector(".plus-2");
const plus3 = document.querySelector(".plus-3");
const plus4 = document.querySelector(".plus-4");

const answer1 = document.querySelector(".answer-1");
const answer2 = document.querySelector(".answer-2");
const answer3 = document.querySelector(".answer-3");
const answer4 = document.querySelector(".answer-4");

const break1 = document.querySelector(".break-1");
const break2 = document.querySelector(".break-2");
const break3 = document.querySelector(".break-3");
const break4 = document.querySelector(".break-4");

question1.addEventListener("click", (event) => {
  if (answer1.style.display === "none") {
    answer1.style.display = "block";
    plus1.src = "./assets/images/icon-minus.svg";
    break1.style.display = "block";
  } else {
    answer1.style.display = "none";
    plus1.src = "./assets/images/icon-plus.svg";
    break1.style.display = "none";
  }
});

question2.addEventListener("click", (event) => {
  if (answer2.style.display === "none") {
    answer2.style.display = "block";
    plus2.src = "./assets/images/icon-minus.svg";
    break2.style.display = "block";
  } else {
    answer2.style.display = "none";
    plus2.src = "./assets/images/icon-plus.svg";
    break2.style.display = "none";
  }
});

question3.addEventListener("click", (event) => {
  if (answer3.style.display === "none") {
    answer3.style.display = "block";
    plus3.src = "./assets/images/icon-minus.svg";
    break3.style.display = "block";
  } else {
    answer3.style.display = "none";
    plus3.src = "./assets/images/icon-plus.svg";
    break3.style.display = "none";
  }
});

question4.addEventListener("click", (event) => {
  if (answer4.style.display === "none") {
    answer4.style.display = "block";
    plus4.src = "./assets/images/icon-minus.svg";
    break4.style.display = "block";
  } else {
    answer4.style.display = "none";
    plus4.src = "./assets/images/icon-plus.svg";
    break4.style.display = "none";
  }
});
