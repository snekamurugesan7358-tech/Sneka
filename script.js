document.addEventListener("DOMContentLoaded", function() {

  alert("Welcome to my CodePen project!");

  let button = document.createElement("button");

  button.textContent = "what do you say!";

  document.body.appendChild(button);

  button.addEventListener("click", function() {

    alert("You clicked the button!");

  });

});