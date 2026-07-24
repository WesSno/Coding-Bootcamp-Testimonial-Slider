const testimonials = [
  {
    image: "/images/image-john.jpg",
    quote:
      "“ If you want to lay the best foundation possible I’d recommend taking this course. The depth the instructors go into is incredible. I now feel so confident about starting up as a professional developer. ”",
    name: "John Tarkpor",
    job: "Junior Front-end Developer",
  },
  {
    image: "/images/image-tanya.jpg",
    quote:
      "“ I’ve been interested in coding for a while but never taken the jump, until now. I couldn’t recommend this course enough. I’m now in the job of my dreams and so excited about the future. ”",
    name: "Tanya Sinclair",
    job: "UX Engineer",
  },
];

let currentIndex = 0;

const textContainer = document.querySelector(".text-container");
const image = document.querySelector(".testimonial-img");
const quote = document.querySelector(".quote");
const personName = document.querySelector(".name");
const job = document.querySelector(".job-title");
const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");

function showTestimonial() {
  const testimonial = testimonials[currentIndex];

  image.src = testimonial.image;
  quote.textContent = testimonial.quote;
  personName.textContent = testimonial.name;
  job.textContent = testimonial.job;
}

showTestimonial();

function changeTestimonial() {
  image.classList.add("fade-out");
  textContainer.classList.add("fade-out");

  setTimeout(() => {
    showTestimonial();
    image.classList.remove("fade-out");
    textContainer.classList.remove("fade-out");
  }, 200);
}

nextBtn.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % testimonials.length;
  changeTestimonial();
});

prevBtn.addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + testimonials.length) % testimonials.length;
  changeTestimonial();
});
