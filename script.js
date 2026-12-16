// GrowthDesk site script
var EMAIL = "growthdesk.global@gmail.com"; // change your contact email here

document.addEventListener("DOMContentLoaded", function () {
  var menu = document.querySelector(".menu");
  var nav = document.getElementById("nav");

  menu.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    menu.setAttribute("aria-expanded", open);
  });
  nav.addEventListener("click", function (e) {
    if (e.target.tagName === "A") {
      nav.classList.remove("open");
      menu.setAttribute("aria-expanded", "false");
    }
  });

  document.getElementById("year").textContent = new Date().getFullYear();

  // Opens the visitor's email app with the inquiry filled in
  document.getElementById("inquiry").addEventListener("submit", function (e) {
    e.preventDefault();
    var f = e.target;
    var body =
      "Name: " + f.name.value +
      "\nEmail: " + f.email.value +
      "\nBusiness: " + f.business.value +
      "\nService: " + f.service.value +
      "\n\n" + f.message.value;
    window.location.href =
      "mailto:" + EMAIL +
      "?subject=" + encodeURIComponent("GrowthDesk inquiry from " + f.name.value) +
      "&body=" + encodeURIComponent(body);
  });
});
