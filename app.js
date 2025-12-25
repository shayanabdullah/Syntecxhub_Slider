const left = document.querySelector(".left");
const right = document.querySelector(".right");
const slider = document.querySelector(".slider");
const img = document.querySelectorAll(".img");
let sliderNumber = 1;
let length = img.length;
let slideWidth = 100;
let delay = 2000

// start for dots
const dotBox = document.querySelector(".dot-container");

for (let i = 0; i < length; i++) {
  const div = document.createElement("div");
  div.className = "dot";
  dotBox.appendChild(div);
}

const dots = document.querySelectorAll(".dot");
dots[0].style.backgroundColor = "white";

const removeBg = () => {
  dots.forEach((dot) => {
    dot.style.backgroundColor = "transparent";
    dot.addEventListener("mouseover", stopSlide);
dot.addEventListener("mouseout", startSlideShow);  
  });
};

dots.forEach((dot, i) => {
  dot.addEventListener("click", () => {
    slider.style.transform = `translateX(-${i * slideWidth}%)`;
    sliderNumber = i + 1;
    removeBg();
    dots[i].style.backgroundColor = "white";
});
});

const dotActive = () => {
  removeBg();
  dots[sliderNumber - 1].style.backgroundColor = "white";
};

// end for dots

const nextSlide = () => {
  slider.style.transform = `translateX(-${sliderNumber * slideWidth}%)`;
  sliderNumber++;
};

const getFirstSlide = () => {
  slider.style.transform = `translateX(0px)`;
  sliderNumber = 1;
};

const getLastSlide = () => {
  slider.style.transform = `translateX(-${(length - 1) * slideWidth}%)`;
  sliderNumber = length;
};

const prevSlide = () => {
  if (length > 1) {
    slider.style.transform = `translateX(-${(sliderNumber - 2) * 1000}px)`;
    sliderNumber--;
  }
};

right.addEventListener("click", () => {
  sliderNumber < length ? nextSlide() : getFirstSlide();
  dotActive();
  console.log(sliderNumber);
});

left.addEventListener("click", () => {
  sliderNumber > 1 ? prevSlide() : getLastSlide();
  dotActive();
});

// autoplay

let sliderInterval;

const startSlideShow = () => {
  sliderInterval = setInterval(() => {
    sliderNumber < length ? nextSlide() : getFirstSlide();
    dotActive();
  }, delay);
};

startSlideShow();

// pause on hover
const stopSlide = () => {
  clearInterval(sliderInterval);
};

slider.addEventListener("mouseover", stopSlide);
slider.addEventListener("mouseout", startSlideShow);

right.addEventListener("mouseover", stopSlide);
right.addEventListener("mouseout", startSlideShow);

left.addEventListener("mouseover", stopSlide);
left.addEventListener("mouseout", startSlideShow);



