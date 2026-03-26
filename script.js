/*************** Humburger ***************/
document.addEventListener("DOMContentLoaded", function () {
  let links = document.querySelector(".links");
  let hamburger = document.querySelector(".hamburger");

  hamburger.addEventListener("click", function () {
    links.classList.toggle("active");
  });
});


/*************** Skills ***************/
 let skills = [
  {
    name: "HTML",
    img: "imgs\\html5-brands-solid-full.svg",
    message: "HTML is the foundation of every webpage. it defines the structure of a page using elements like headings, paragraphs, forms, images, and semantic tags such as header, section, and footer",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 96L162.9 491.8L319.5 544L477.1 491.8L512 96L128 96zM436.2 223.9L252.4 223.9L256.5 273.3L432.1 273.3L418.5 421.7L320.6 448.7L320.6 449L319.5 449L220.8 421.7L214.8 345.9L262.5 345.9L266 384L319.5 398.5L373.2 384L379.2 321.8L212.3 321.8L199.5 176.2L440.6 176.2L436.2 223.9z"/></svg>`
  },

  {
    name: "CSS",
    img: "imgs\\css3-brands-solid-full.svg",
    message: "CSS is used to style websites. It controls colors, layouts, spacing, and makes everything look beautiful and responsive.",
    svg: `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 96L162.9 491.8L320 544L477.1 491.8L512 96L128 96zM441.1 176L436.3 223.3L321 272.6L320.7 272.7L432.2 272.7L419.4 419.3L321.2 448L222.4 418.8L216 344.9L264.9 344.9L268.1 383.2L320.7 396.5L375.4 381.1L379.1 319.5L212.8 319L212.8 318.9L212.6 319L209 272.7L321.1 226L327.6 223.3L204.7 223.3L198.9 176L441.1 176z"/></svg>`
  },

  {
    name: "JavaScript",
    img: "imgs\\js-brands-solid-full.svg",
    message: "JavaScript adds interactivity to websites. It makes buttons clickable, animations work, and pages dynamic.",
    svg: `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 96L96 544L544 544L544 96L96 96zM339.8 445.4C339.8 489 314.2 508.9 276.9 508.9C243.2 508.9 223.7 491.5 213.7 470.4L248 449.7C254.6 461.4 260.6 471.3 275.1 471.3C288.9 471.3 297.7 465.9 297.7 444.8L297.7 301.7L339.8 301.7L339.8 445.4zM439.4 508.9C400.3 508.9 375 490.3 362.7 465.9L397 446.1C406 460.8 417.8 471.7 438.5 471.7C455.9 471.7 467.1 463 467.1 450.9C467.1 436.5 455.7 431.4 436.4 422.9L425.9 418.4C395.5 405.5 375.4 389.2 375.4 354.9C375.4 323.3 399.5 299.3 437 299.3C463.8 299.3 483 308.6 496.8 333L464 354C456.8 341.1 449 336 436.9 336C424.6 336 416.8 343.8 416.8 354C416.8 366.6 424.6 371.7 442.7 379.6L453.2 384.1C489 399.4 509.1 415.1 509.1 450.3C509.1 488.1 479.3 508.9 439.4 508.9z"/></svg>`
  },

  {
    name: "Git",
    img: "imgs\\git-alt-brands-solid-full.svg",
    message: "Git is a version control system. It helps developers track changes and collaborate on projects ",
    svg: `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M535.6 300.1L340 104.5C334.6 99 327.2 96 319.6 96C312 96 304.6 99 299.2 104.4L258.5 145L310 196.5C337.1 187.4 362.7 213.3 353.4 240.2L403.1 289.9C437.3 278.1 464.3 320.9 438.6 346.6C412.1 373.1 368.4 343.7 382.6 309.3L336.3 263L336.3 384.9C361.6 397.4 358.6 426.7 345.4 439.9C339 446.3 330.2 450 321.1 450C312 450 303.3 446.4 296.8 439.9C279.2 422.3 285.7 393 308 383.9L308 260.9C287.2 252.4 283.4 230.2 289.4 215.9L238.6 165L104.5 299.1C99 304.6 96 311.9 96 319.5C96 327.1 99 334.5 104.5 339.9L300.1 535.6C305.5 541 312.8 544 320.5 544C328.2 544 335.5 541 340.9 535.6L535.6 340.9C541 335.5 544 328.1 544 320.5C544 312.9 541 305.5 535.6 300.1z"/></svg>`
  },

  {
    name: "Responsive",
    img: "imgs\\mobile-screen-solid-full.svg",
    message: "esponsive design ensures that websites look good on all devices, including desktops, tablets, and mobile phones.",
    svg: `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M144 128C144 92.7 172.7 64 208 64L432 64C467.3 64 496 92.7 496 128L496 512C496 547.3 467.3 576 432 576L208 576C172.7 576 144 547.3 144 512L144 128zM256 504C256 517.3 266.7 528 280 528L360 528C373.3 528 384 517.3 384 504C384 490.7 373.3 480 360 480L280 480C266.7 480 256 490.7 256 504zM432 128L208 128L208 432L432 432L432 128z"/></svg>`
  },
  {
    name: "Flexbox",
    img: "imgs\\bezier-curve-solid-full.svg",
    message: "Flexbox is a CSS layout module that makes it easier to design flexible and responsive layouts. It aligns items horizontally or vertically.",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M296 200L296 152L344 152L344 200L296 200zM288 96C261.5 96 240 117.5 240 144L240 148L121.6 148C111.2 126.7 89.3 112 64 112C28.7 112 0 140.7 0 176C0 211.3 28.7 240 64 240C89.3 240 111.2 225.3 121.6 204L188.5 204C129.6 243.6 89.6 309 84.5 384L80 384C53.5 384 32 405.5 32 432L32 496C32 522.5 53.5 544 80 544L144 544C170.5 544 192 522.5 192 496L192 432C192 405.5 170.5 384 144 384L140.7 384C146.6 317 189.2 260.6 248.2 234.9C256.8 247.6 271.4 256 288 256L352 256C368.6 256 383.1 247.6 391.8 234.9C450.8 260.6 493.4 317 499.3 384L496 384C469.5 384 448 405.5 448 432L448 496C448 522.5 469.5 544 496 544L560 544C586.5 544 608 522.5 608 496L608 432C608 405.5 586.5 384 560 384L555.5 384C550.5 309 510.4 243.6 451.5 204L518.4 204C528.8 225.3 550.7 240 576 240C611.3 240 640 211.3 640 176C640 140.7 611.3 112 576 112C550.7 112 528.8 126.7 518.4 148L400 148L400 144C400 117.5 378.5 96 352 96L288 96zM88 440L136 440L136 488L88 488L88 440zM504 488L504 440L552 440L552 488L504 488z"/></svg>`
  },

  {
    name: "DOM Mainpulation",
    img: "imgs\\code-solid-full.svg",
    message: "esponsive design ensures that websites look good on all devices, including desktops, tablets, and mobile phones.",
    svg: `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M392.8 65.2C375.8 60.3 358.1 70.2 353.2 87.2L225.2 535.2C220.3 552.2 230.2 569.9 247.2 574.8C264.2 579.7 281.9 569.8 286.8 552.8L414.8 104.8C419.7 87.8 409.8 70.1 392.8 65.2zM457.4 201.3C444.9 213.8 444.9 234.1 457.4 246.6L530.8 320L457.4 393.4C444.9 405.9 444.9 426.2 457.4 438.7C469.9 451.2 490.2 451.2 502.7 438.7L598.7 342.7C611.2 330.2 611.2 309.9 598.7 297.4L502.7 201.4C490.2 188.9 469.9 188.9 457.4 201.4zM182.7 201.3C170.2 188.8 149.9 188.8 137.4 201.3L41.4 297.3C28.9 309.8 28.9 330.1 41.4 342.6L137.4 438.6C149.9 451.1 170.2 451.1 182.7 438.6C195.2 426.1 195.2 405.8 182.7 393.3L109.3 320L182.6 246.6C195.1 234.1 195.1 213.8 182.6 201.3z"/></svg>`
  }
];

const container = document.getElementById("cards-container");

container.innerHTML = "";

for (const skill of skills) {
  container.innerHTML += `
    <div class="card">
      ${skill.svg}
      <h3>${skill.name}</h3>
      <p>${skill.message}</p>
    </div>
  `;
}


/*************** Popup ***************/
let popup = document.getElementById("popup");
let popupTitle = document.getElementById("popup-title");
let popupText = document.getElementById("popup-text");
let closeBtn = document.getElementById("close");
let skillCard = document.querySelectorAll(".cards-container .card");

skillCard.forEach((card, index) => {
  card.addEventListener("click", () => {
    popup.style.display = "flex";
    popupTitle.innerHTML = skills[index].name;

    popupText.innerHTML = `
      <div class="popup-icon">${skills[index].svg}</div>
      <p>${skills[index].message}</p>
    `;

    let svg = popup.querySelector(".popup-icon svg");
    let path = svg.querySelector("path");

    svg.style.width = "80px";
    svg.style.height = "80px";
  });
});

closeBtn.addEventListener("click", () => {
  popup.style.display = "none";
});

popup.addEventListener("click", (e) => {
  if (e.target === popup) {
    popup.style.display = "none";
  }
});


/*************** Projects ***************/
let projects = [
  {
    title: "Portfolio Website",
    desc: "A fully responsive personal portfolio website built with HTML, CSS",
    img: "imgs/portfolio.png",
    link: "projects/IEEE4",
  },
  {
    title: "Bakery Landing Page",
    desc: "A modern bakery website with multiple sections and clean layout.",
    img: "imgs/bekary.png",
    link: "projects/bakery-1"
  },
  {
    title: "Food Landing Page",
    desc: "A responsive food landing page with interactive gallery and modern UI.",
    img: "imgs/resturant.png",
    link: "projects/Day4GDG"
  }
]

let projectContainer = document.querySelector(".project-container");

projects.forEach(project => {
  let card = document.createElement("div");
  card.className = "card";

  card.innerHTML = `
  <img src="${project.img}" alt="">
  <h3>${project.title}</h3>
  <p>${project.desc}</p>
  <a href="${project.link}" target="_blank" class="btn">View Project</a>
`;

  projectContainer.appendChild(card);
});


/*************** Form ***************/
const contactForm = document.querySelector("form");
const inputs = document.querySelectorAll("#name, #email, #message");

const errorMsg = document.getElementById("error-msg");
const messageError = document.createElement("div");
messageError.id = "message-error";
document.getElementById("message").after(messageError);


inputs.forEach(input => {
  input.addEventListener("focus", () => {
    input.style.border = "2px solid var(--coler)";
    input.style.boxShadow = "0 4px 10px rgba(57, 100, 174, 0.5)";
    errorMsg.style.display = "none";
    messageError.style.display = "none";
  });

  input.addEventListener("blur", () => {
    input.style.border = "1px solid rgb(181, 178, 178)";
    input.style.boxShadow = "0 4px 10px rgba(0, 0, 0, 0.2)";
  });
});

contactForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  let hasError = false;

  if (!name || !email || !message) {
    errorMsg.textContent = "Please fill all fields!";
    errorMsg.style.display = "block";
    hasError = true;
  }

  if (message.length < 10) {
    messageError.textContent = "Please enter at least 10 characters!";
    messageError.style.display = "block";
    hasError = true;
  }

  if (!hasError) {
    alert("Message sent successfully!");

    contactForm.reset();
  }
});