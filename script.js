// Select elements
var colorBox = document.getElementById("color-box");
var changeColorBtn = document.getElementById("change-color-btn");

// Function to generate a random color
function getRandomColor() {
  var letters = "0123456789ABCDEF";
  var color = "#";
  var i;

  for (i = 0; i < 6; i++) {
    color = color + letters[Math.floor(Math.random() * 16)];
  }

  return color;
}

// Button click event
changeColorBtn.onclick = function () {
  colorBox.style.backgroundColor = getRandomColor();
};
