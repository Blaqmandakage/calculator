"use-strict";
let empty = document.querySelector(".js-on-empty");
function catchMe(input) {
  empty.value += input;
}
function clearButton() {
  empty.value = "";
}

function equated() {
  try {
    empty.value = eval(empty.value);
  } catch (error) {
    empty.value = "Error";
  }
}
