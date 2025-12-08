let value1 = "";
let value2 = "";
let operator = "";
let temp = "";
let result = "";
let show = "";

function addValue(temp) {
  if (temp === "+" || temp === "-" || temp === "x" || temp === "/") {
    operator = temp;
    show += operator;
    document.getElementById("display").value = show;
  } else {
    if (operator === "") {
      value1 += temp;
      show += temp;
      document.getElementById("display").value = show;
    } else {
      value2 += temp;
      show += temp;
      document.getElementById("display").value = show;
    }
  }
}

function calculation() {
  let num1 = parseFloat(value1);
  let num2 = parseFloat(value2);
  switch (operator) {
    case "+":
      result = num1 + num2;
      break;
    case "-":
      result = num1 - num2;
      break;
    case "x":
      result = num1 * num2;
      break;
    case "/":
      result = num1 / num2;
      break;
    default:
      result = "Error";
      console.log(operator);
      break;
  }
  let res = result.toString();
  show += " = " + res;
  document.getElementById("display").value = show;
}
function clearAll() {
  value1 = "";
  value2 = "";
  operator = "";
  result = "";
  show = "";
  document.getElementById("display").value = "";
}

const buttons = document.querySelectorAll("button");

buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const value = btn.textContent;
    if (value === "=") {
      calculation(value);
      return;
    } else if (value === "C") {
      clearAll();
      return;
    }
    addValue(value);
  });
});