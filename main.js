
const users = [
  { username: "user1", password: "password1" },
  { username: "user2", password: "password2" },
  { username: "user3", password: "password3" }
];


const loginForm   = document.querySelector("#login-form");
const usernameBox = document.querySelector("#uname");
const passwordBox = document.querySelector("#pwd");
const modal       = document.querySelector(".modal");



// Show the error modal
function showModal() {
  modal.style.display = "block";
}


function dismissModal() {
  modal.style.display = "none";
}


if (modal) {
  dismissModal();
}


function checkcredentials(username, password) {
  return users.some((u) => u.username === username && u.password === password);
}


function validatelogin() {
  const username = usernameBox.value.trim();
  const password = passwordBox.value;

  if (checkcredentials(username, password)) {
    window.location.href = "index.html";
  } else {
    showModal();
    passwordBox.value = "";
    usernameBox.value = "";
  }
}


if (loginForm) {
  loginForm.addEventListener("submit", function (event) {
    event.preventDefault();               // stop the page from reloading
    validatelogin();
  });
}
const sidebar      = document.querySelector(".nav-sidebar");
const sidebarList  = document.querySelector(".nav-sidebar ul");
const sidebarItems = document.querySelectorAll(".nav-sidebar ul li a, .nav-sidebar ul li span");
const toggleButton = document.querySelector(".btn-toggle-nav");

let sidebarOpen = false;
let hideTimer = null;


sidebarItems.forEach((item) => {
  item.style.opacity = "0";
});


function toggleNav() {
  sidebarOpen = !sidebarOpen;
  clearTimeout(hideTimer);

  if (sidebarOpen) {
    sidebar.style.width = "272px";                    
    toggleButton.style.transform = "rotate(90deg)";  
    sidebarList.style.visibility = "visible";
    sidebarItems.forEach((item, index) => {
      setTimeout(() => {
        item.style.opacity = "1";                    
      }, index * 100);
    });
  } else {
    sidebar.style.width = "50px";                     
    toggleButton.style.transform = "rotate(0deg)";
    sidebarItems.forEach((item) => {
      item.style.opacity = "0";                       
    });
    hideTimer = setTimeout(() => {                   
      sidebarList.style.visibility = "hidden";
    }, 500);
  }
}
