// Hamburger Menu Toggle
const hamburger = document.getElementById("hamburger");
const menuContainer = document.getElementById("menuContainer");

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");
  menuContainer.classList.toggle("show");
});

// Close menu when a link is clicked
const menuLinks = menuContainer.querySelectorAll("a");
menuLinks.forEach(link => {
  link.addEventListener("click", () => {
    hamburger.classList.remove("active");
    menuContainer.classList.remove("show");
  });
});

// Close menu when clicking outside
document.addEventListener("click", (e) => {
  if (!e.target.closest(".navbar") && !e.target.closest(".menu-container")) {
    hamburger.classList.remove("active");
    menuContainer.classList.remove("show");
  }
});

let slides = document.querySelectorAll(".slide");
// let dots = document.querySelectorAll(".dot");

let index = 0;

function showSlide(i){
  slides.forEach((slide)=>slide.classList.remove("active"));
  // dots.forEach((dot)=>dot.classList.remove("active"));

  slides[i].classList.add("active");
  // dots[i].classList.add("active");
}

// dots.forEach((dot,i)=>{
//   dot.addEventListener("click", ()=>{
//     index = i;
//     showSlide(index);
//   });
// });

setInterval(()=>{
  index++;
  if(index >= slides.length){
    index = 0;
  }
  showSlide(index);
},3000);
const buttons = document.querySelectorAll(".quick-btn");

buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    alert("Quick View Clicked!");
  });
});

const cards = document.querySelectorAll(".benefit-card");

cards.forEach(card => {
  card.addEventListener("click", () => {
    alert("Feature clicked!");
  });
});


// Banner buttons
document.querySelectorAll(".banner button").forEach(btn => {
  btn.addEventListener("click", () => {
    alert("Redirecting to shop...");
  });
});

// Category buttons
document.querySelectorAll(".cat button").forEach(btn => {
  btn.addEventListener("click", () => {
    alert("Explore category clicked!");
  });
});

document.querySelectorAll(".quick").forEach(btn => {
  btn.addEventListener("click", () => {
    alert("Quick View Product");
  });
});

// simple click effect
document.querySelectorAll("button").forEach(btn => {
  btn.addEventListener("click", () => {
    alert("Shop page coming soon 😎");
  });
});