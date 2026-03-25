const notes = document.querySelectorAll(".js-note");

function notes_ready() {
  for (let i = 0; i < notes.length; i++) {
    notes[i].addEventListener("click", function () {

      notes.forEach(n => {
        n.classList.remove("active");
        gsap.set(n, { height: "30%" });
      });

      this.classList.add("active");
      gsap.to(this, { height: "70%" });
    });
  }
}

function set_up_paper() {
  gsap.set(".js-up-paper", {
    bottom: "97%",
    rotation: 180,
    onComplete: notes_ready
  });
}

function envelop_transition() {
  gsap.to(".js-up-paper", {
    bottom: "0%",
    duration: 0.3,
    onComplete: set_up_paper
  });
}

function sticker() {
  gsap.to(".js-sticker", {
    x: -200,
    duration: 0.5
  });

  document.querySelector(".js-sticker").removeEventListener("click", sticker);

  document
    .querySelector(".js-up-paper")
    .addEventListener("click", envelop_transition);
}

document.querySelector(".js-sticker").addEventListener("click", sticker);