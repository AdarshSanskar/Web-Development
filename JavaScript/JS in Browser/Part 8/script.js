// Example 1: Access the Paragraph and change its content

document
  .getElementById("changeTextButton")
  .addEventListener("click", function () {
    let paragraph = document.getElementById("myParagraph");
    paragraph.textContent = "The Text has Changed";
  });

// Example 2: Accessing the first element of the list and adding CSS Class to it.

document
  .getElementById("highlightFirstCity")
  .addEventListener("click", function () {
    let citiesList = document.getElementById("citiesList");
    citiesList.firstElementChild.classList.add("highlight");
  });

// Example 3: Manipulating DOM Elements

document.getElementById("changeOrder").addEventListener("click", function () {
  let coffeeType = document.getElementById("coffeeType");
  coffeeType.textContent = "Espresso";
  coffeeType.style.backgroundColor = "brown";
  coffeeType.style.padding = "5px  ";
});

// Example 4: Creating and Inserting Elements

document.getElementById("addNewItem").addEventListener("click", function () {
  let newItem = document.createElement("li");
  newItem.textContent = "Butter";
  document.getElementById("shoppingList").appendChild(newItem);
});

// Example 5: Removing a DOM Element
document
  .getElementById("removeLastTask")
  .addEventListener("click", function () {
    let taskList = document.getElementById("taskList");
    taskList.lastElementChild.remove();
  });

// Example 6: Event Handeling in DOM
document
  .getElementById("clickMeButton")
  .addEventListener("dblclick", function () {
    alert("Hello World");
  });

// Example 7: Event Delegation
document.getElementById("teaList").addEventListener("click", function (event) {
  if (event.target && event.target.matches(".teaItem")) {
    alert("You Selected: " + event.target.textContent);
  }
});

// Example 8: Form Handeling
document
  .getElementById("feedbackForm")
  .addEventListener("submit", function (event) {
    event.preventDefault();
    let feedback = document.getElementById("feedbackInput").value;
    console.log(document.getElementById("feedbackInput").accessKeyLabel);
    document.getElementById("feedbackDisplay").textContent =
      `Feedback is: ${feedback}`;
  });

// Example 9: DOM Content Loaded
document.addEventListener("DOMContentLoaded", function () {
  document.getElementById("domStatus").textContent = `DOM Fully Loaded`;
});

// Example 10: CSS Class Manipulation
document
  .getElementById("toggleHighlight")
  .addEventListener("click", function () {
    let descriptionText = document.getElementById("descriptionText");
    descriptionText.classList.toggle("highlight");
  });
