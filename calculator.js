/*const percent = document.querySelector(".js-percent");
const root = document.querySelector(".js-root");
const off = document.querySelector(".js-off");
const onOff = document.querySelector(".js-on-off");
const seven = document.querySelector(".js-seven");
const eight = document.querySelector(".js-eight");
const nine = document.querySelector(".js-nine");
const division = document.querySelector(".js-division");
const four = document.querySelector(".js-four");
const five = document.querySelector(".js-five");
const six = document.querySelector(".js-six");
const multiply = document.querySelector(".js-multiply");
const one = document.querySelector(".js-one");
const two = document.querySelector(".js-two");
const three = document.querySelector(".js-three");
const minus = document.querySelector(".js-minus");
const zero = document.querySelector(".js-zero");
const decimal = document.querySelector(".js-decimal");
const equals = document.querySelector(".js-equals");
const addition = document.querySelector(".js-addition");
*/
/*
let calculator = "";

percent.addEventListener("click", () => {
  calculator += "(";
  console.log(String(calculator));
  display();
});
root.addEventListener("click", () => {
  calculator += ")";
  console.log(calculator);
  display();
});
off.addEventListener("click", () => {
  calculator += "**";
  console.log(calculator);

  const empty = document.querySelector(".js-on-empty");
  empty.innerHTML;
});
onOff.addEventListener("click", () => {
  calculator = "";
  document.querySelector(".js-on-empty").style.padding = "2.5rem";

  console.log(calculator);
  display();
});
seven.addEventListener("click", () => {
  calculator += "7";
  console.log(calculator);
  display();
});
eight.addEventListener("click", () => {
  calculator += "8";
  console.log(calculator);
  display();
});
nine.addEventListener("click", () => {
  calculator += "9";
  console.log(calculator);
  display();
});
division.addEventListener("click", () => {
  calculator += "/";
  console.log(calculator);
  display();
});
four.addEventListener("click", () => {
  calculator += "4";
  console.log(calculator);
  display();
});
five.addEventListener("click", () => {
  calculator += "5";
  console.log(calculator);
  display();
});
six.addEventListener("click", () => {
  calculator += "6";
  console.log(calculator);
  display();
});
multiply.addEventListener("click", () => {
  calculator += "*";
  console.log(calculator);
  display();
});
one.addEventListener("click", () => {
  calculator += "1";
  console.log(calculator);
  display();
});
two.addEventListener("click", () => {
  calculator += "2";
  console.log(calculator);
  display();
});
three.addEventListener("click", () => {
  calculator += "3";
  console.log(calculator);
  display();
});
minus.addEventListener("click", () => {
  calculator += "-";
  console.log(calculator);
  display();
});
zero.addEventListener("click", () => {
  calculator += "0";
  //   calculator += "0";
  console.log(calculator);
  display();
});
decimal.addEventListener("click", () => {
  calculator += ".";
  console.log(calculator);
  display();
});
equals.addEventListener("click", () => {
  calculator = eval(calculator);
  console.log(calculator);
  display();
});
addition.addEventListener("click", () => {
  calculator += "+";

  console.log(calculator);
  display();
});

// root.addEventListener("click", calculatorCall("Math.sqrt()"));
function display() {
  const empty = document.querySelector(".js-on-empty");
  empty.innerHTML = calculator;
  empty.style.color = "white";
}
*/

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
