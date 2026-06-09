
const cards =
 document.querySelectorAll(".card");

const dotsContainer =
 document.querySelector(".dots");

const prevBtn =
 document.querySelector(".prev");

const nextBtn =
 document.querySelector(".next");

let current = 0;

cards.forEach((_, index)=>{

 const dot =
 document.createElement("span");

 dot.classList.add("dot");

 dot.addEventListener(
  "click",
  ()=>{

   current=index;

   updateSlider();

  }
 );

 dotsContainer.appendChild(dot);

});

const dots =
 document.querySelectorAll(".dot");

function updateSlider(){

 cards.forEach(card=>{
  card.className="card";
 });

 dots.forEach(dot=>{
  dot.classList.remove("active");
 });

 cards[current]
   .classList.add("active");

 cards[
   (current-1+cards.length)%cards.length
 ]
   .classList.add("prev");

 cards[
   (current+1)%cards.length
 ]
   .classList.add("next");

 dots[current]
   .classList.add("active");
}

nextBtn.addEventListener(
 "click",
 ()=>{

  current =
  (current+1)%cards.length;

  updateSlider();

 }
);

prevBtn.addEventListener(
 "click",
 ()=>{

  current =
  (current-1+cards.length)%cards.length;

  updateSlider();

 }
);

setInterval(()=>{

 current =
 (current+1)%cards.length;

 updateSlider();

},5000);

updateSlider();