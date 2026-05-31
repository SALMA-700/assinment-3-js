let dark = document.querySelector("#switch");
let html = document.querySelector("#html");
let prevbtn = document.getElementById("prev-testimonial");
let nextbtn = document.getElementById("next-testimonial");
let testmonial_card = Array.from(
  document.querySelectorAll(".testimonial-card"),
);
let indicators = document.querySelectorAll(".carousel-indicator");
let testimonials_carousel = document.getElementById("testimonials-carousel");
let settings_toggle = document.getElementById("settings-toggle");
let close_toggle = document.getElementById("close-toggle");
let settings_sidebar = document.getElementById("settings-sidebar");
let scrollBtn = document.getElementById("scroll-to-top");
let alexandria = document.getElementById("alexandria");
let tajawal = document.getElementById("tajawal");
let cairo = document.getElementById("cairo");

// console.log(prevbtn, testmonial_card , nextbtn);
var index = 0;
function updateIndicators() {
  for (var i = 0; i < indicators.length; i++) {
    indicators[i].classList.remove("bg-accent");
    indicators[i].classList.add("bg-slate-400");
    indicators[i].classList.add("dark:bg-slate-600");
  }
  indicators[index].classList.remove("bg-slate-400");
  indicators[index].classList.remove("dark:bg-slate-600");
  indicators[index].classList.add("bg-accent");
}
updateIndicators();
nextbtn.addEventListener("click", function () {
  var firstCard = testimonials_carousel.firstElementChild;
  testimonials_carousel.appendChild(firstCard);
  index++;
  if (index >= indicators.length) {
    index = 0;
  }

  updateIndicators();
});
prevbtn.addEventListener("click", function () {
  var lastCard = testimonials_carousel.lastElementChild;
  testimonials_carousel.prepend(lastCard);
  index--;
  if (index < 0) {
    index = indicators.length - 1;
  }
  updateIndicators();
});
//console.log(dark);
dark.addEventListener("click", function () {
  html.classList.toggle("dark");
});
var sections = document.getElementsByTagName("section");
var navLinks = document.getElementsByClassName("nav-link");
window.onscroll = function () {
  var current = "";
  for (var i = 0; i < sections.length; i++) {
    var sectionTop = sections[i].offsetTop;

    if (window.pageYOffset >= sectionTop - 100) {
      current = sections[i].id;
    }
  }

  for (var j = 0; j < navLinks.length; j++) {
    navLinks[j].className = navLinks[j].className.replace(" active", "");

    if (navLinks[j].getAttribute("href") === "#" + current) {
      navLinks[j].className += " active";
    }
  }
};
let tabs = document.getElementsByClassName("portfolio-filter");
let items = document.getElementsByClassName("portfolio-item");
for (let i = 0; i < tabs.length; i++) {
  tabs[i].addEventListener("click", function () {
    for (let k = 0; k < tabs.length; k++) {
      tabs[k].classList.remove(
        "bg-linear-to-r",
        "from-primary",
        "to-secondary",
        "text-white",
      );

      tabs[k].classList.add("bg-white", "dark:bg-slate-800");
    }

    tabs[i].classList.remove("bg-white", "dark:bg-slate-800");

    tabs[i].classList.add(
      "bg-linear-to-r",
      "from-primary",
      "to-secondary",
      "text-white",
    );

    let filter = tabs[i].getAttribute("data-filter");

    for (let j = 0; j < items.length; j++) {
      let category = items[j].getAttribute("data-category");

      if (filter === "all" || filter === category) {
        items[j].style.display = "block";
      } else {
        items[j].style.display = "none";
      }
    }
  });
}
settings_toggle.addEventListener("click", function () {
  settings_sidebar.classList.toggle("translate-x-full");

  if (settings_sidebar.classList.contains("translate-x-full")) {
    settings_toggle.style.transform = "translateY(-50%) translateX(0)";
  } else {
    settings_toggle.style.transform = "translateY(-50%) translateX(-320px)";
  }
});
close_toggle.addEventListener("click", function () {
  settings_sidebar.classList.add("translate-x-full");
  settings_toggle.style.transform = "translateY(-50%) translateX(0)";
});
window.addEventListener("scroll", function () {
  if (window.scrollY > window.innerHeight) {
    scrollBtn.classList.remove("opacity-0", "invisible");
    scrollBtn.classList.add("opacity-100", "visible");
  } else {
    scrollBtn.classList.add("opacity-0", "invisible");
    scrollBtn.classList.remove("opacity-100", "visible");
  }
});
scrollBtn.addEventListener("click", function () {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

alexandria.addEventListener("click", function () {
  document.body.style.fontFamily = "'Alexandria', sans-serif";
  document.body.classList.add("font-alexandria")
  document.body.classList.remove("font-tajawal")
  document.body.classList.add("font-cairo")


});
tajawal.addEventListener("click", function () {
  document.body.style.fontFamily = "'Tajawal', sans-serif";
  document.body.classList.add("font-tajawal")
   document.body.classList.remove("font-alexandria")
  document.body.classList.add("font-cairo")

});
cairo.addEventListener("click", function () {
  document.body.style.fontFamily = "'Cairo', sans-serif";});
   document.body.classList.remove("font-tajawal")
  document.body.classList.add("font-alexandria")

