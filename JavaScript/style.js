// catch the elements from the Documennt...
let dark = document.getElementById("dark");
let light = document.getElementById("light");
let refresh = document.getElementById("refresh");
let toggle = document.getElementById("toggle");
let slideTop = document.getElementById("slideTop");
let slideBottom = document.getElementById("slideBottom");
let fadeIn = document.getElementById("fadeIn");
let fadeOut = document.getElementById("fadeOut");
let deleteBtn = document.getElementById("deleteBtn");
let confirm = document.getElementById("confirm");
let deleteTitle = document.getElementById("deleteTitle");
let deleteS = document.getElementById("deleteS");

//use for changing the background color of the body dark
dark.addEventListener("click", () => {
  document.body.style.backgroundColor = "#05070b";
});

// use for changing the background color of the body white
light.addEventListener("click", () => {
  document.body.style.backgroundColor = "#fffffffa";
});

// use for refreshing the page
refresh.addEventListener("click", () => {
  location.reload();
});

// use for slide top
slideTop.addEventListener("click", () => {
  $("#cardToggle").slideUp(2000);
  $("#formToggle").slideUp(2000);
});

// use for slide bottom
slideBottom.addEventListener("click", () => {
  $("#cardToggle").slideDown(2000);
  $("#formToggle").slideDown(2000);
});

// use for fade in
fadeIn.addEventListener("click", () => {
  $("#cardToggle").fadeIn(2000);
  $("#formToggle").fadeIn(2000);
});

// use for fade out
fadeOut.addEventListener("click", () => {
  $("#cardToggle").fadeOut(2000);
  $("#formToggle").fadeOut(2000);
});

// use for toggling ussing jQuery...

$(document).ready(function () {
  $("#toggle").click(function () {
    // container.style.backgroundColor = "#a58f68";
    $("#cardToggle").toggle(2000);
    $("#formToggle").toggle(2000);
  });
});

// how to make delete form

confirm.addEventListener("keyup", () => {
  //   console.log(confirm.value);
  if (confirm.value == "Delete") {
    deleteBtn.removeAttribute("disabled");
  } else {
    deleteBtn.setAttribute("disabled", true);
  }

  deleteBtn.addEventListener("click", () => {
    deleteTitle.style.display = "none";
    deleteS.style.display = "block";
    deleteS.style.color = "green";
    deleteBtn.innerText = "2026 Is Gone";
  });
});

// Now Working on the login form validation using JS

let email = document.getElementById("inputEmail");
let emailError = document.getElementById("emailError");
let inputPassword = document.getElementById("inputPassword");
let passwordError = document.getElementById("passwordError");
let loginBtn = document.getElementById("loginBtn");
let wrongInfo = document.getElementById("wrongInfo");
let remember = document.getElementById("remember");
let mustChecked = document.getElementById("mustChecked");

// I want to show type Your Information message if usser not fill up the form without click the login button

loginBtn.addEventListener("click", () => {
  if (!email.value || !inputPassword.value) {
    or.style.display = "block";
    return;
  } else {
    or.style.display = "none";
  }

  // I want to show wrong information message if the user enters incorrect format like @gmail.com and password 8 characters.

  if (
    email.value.endsWith("@gmail.com") &&
    inputPassword.value.length >= 8 &&
    remember.checked 
  ){
    successInfo.style.display = "block";
  }

    else {
    wrongInfo.style.display = "block";

  }



  if (!remember.checked) {
    mustChecked.style.display = "block";
    mustChecked.style.color = "red";
  }
  
  else {
    mustChecked.style.display = "none";

    return;
  }
});
