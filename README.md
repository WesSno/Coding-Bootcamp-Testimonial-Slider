# Frontend Mentor - Coding bootcamp testimonials slider solution

This is my solution to the [Coding bootcamp testimonials slider challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/coding-bootcamp-testimonials-slider-4FNyLA8JL). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
  - [AI Collaboration](#ai-collaboration)
- [Author](#author)

## Overview

### The challenge

Users are be able to:

- View the optimal layout for the component depending on their device's screen size
- Navigate the slider using either their mouse/trackpad or keyboard

### Screenshot

![](./screenshot/screenshot.png)

### Links

- Solution URL: [GitHub](https://github.com/WesSno/Coding-Bootcamp-Testimonial-Slider)
- Live Site URL: [Netlify](https://kbk-coding-testimonial-slider.netlify.app/)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- Mobile-first workflow

### What I learned

This project strengthened my understanding of building interactive UI components with vanilla JavaScript. I learned how to separate data from the HTML by storing testimonials in an array of objects and dynamically updating the DOM based on the current state. I also gained practical experience with event listeners, DOM manipulation, and creating reusable functions to keep the code clean and maintainable.

One concept I found particularly valuable was using a single function to update the UI whenever the testimonial changed, rather than repeating code in multiple places.

```js
function showTestimonial() {
  const testimonial = testimonials[currentIndex];

  image.src = testimonial.image;
  quote.textContent = testimonial.quote;
  personName.textContent = testimonial.name;
  job.textContent = testimonial.job;
}
```

I also learned how to implement seamless navigation by wrapping the current index when the user reaches the beginning or end of the testimonials.

```js
currentIndex = (currentIndex + 1) % testimonials.length;
```

Finally, I gained a better understanding of mobile-first development and using Flexbox and media queries to create responsive layouts that adapt from mobile to desktop.

### Continued development

In future projects, I want to continue improving my JavaScript skills by building more interactive components such as image carousels, tabs, accordions, and modals. I also plan to deepen my understanding of CSS animations and transitions to create smoother user experiences.

Additionally, I want to become more comfortable organizing JavaScript into reusable, modular code and continue writing cleaner, more maintainable solutions as my projects become more complex.

### Useful resources

- [Frontend Mentor](https://www.frontendmentor.io/challenges/coding-bootcamp-testimonials-slider-4FNyLA8JL) - Provided a realistic UI challenge that helped me practice translating a design into a responsive, interactive webpage.

### AI Collaboration

I used ChatGPT as a learning assistant throughout the project. Rather than generating the entire solution, I used it to better understand the reasoning behind different implementation choices.

Specifically, I used ChatGPT to:

- Break down the slider logic into manageable steps.
- Explain JavaScript concepts such as arrays, objects, functions, event listeners, and DOM manipulation.
- Understand CSS positioning, Flexbox, and responsive design principles.
- Review implementation decisions and discuss best practices for writing clean, reusable code.
- Generate concise documentation and improve the project's README.

The most valuable aspect was receiving explanations of why a solution worked instead of simply copying code, which helped reinforce my understanding and confidence in building similar components independently.

## Author

- Website - [Kofi Baafi Kwatia](https://github.com/WesSno)
- Frontend Mentor - [@WesSno](https://www.frontendmentor.io/profile/WesSno)
