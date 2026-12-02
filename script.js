
const welcome = document.getElementById("welcome");
const garden = document.getElementById("garden");

// Entrar al jardín
document.getElementById("startBtn").addEventListener("click", () => {
  welcome.classList.add("hidden");
  garden.classList.remove("hidden");

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

  createPetals();
});

// Flores interactivas
const flowers = document.querySelectorAll(".flower");
const flowerMessage = document.getElementById("flowerMessage");

flowers.forEach((flower) => {
  flower.addEventListener("click", () => {
    flowerMessage.style.opacity = "0";

    setTimeout(() => {
      flowerMessage.textContent = flower.dataset.message;
      flowerMessage.style.opacity = "1";
    }, 200);

    flower.style.transform = "scale(1.12)";

    setTimeout(() => {
      flower.style.transform = "";
    }, 300);
  });
});

// Abrir la carta
const letterBtn = document.getElementById("letterBtn");
const letter = document.getElementById("letter");

letterBtn.addEventListener("click", () => {
  const isHidden = letter.classList.contains("hidden");

  letter.classList.toggle("hidden");

  letterBtn.querySelector("span").textContent =
    isHidden ? "Cerrar mi carta" : "Abrir mi carta";

  if (isHidden) {
    setTimeout(() => {
      letter.scrollIntoView({
        behavior: "smooth",
        block: "center"
      });
    }, 100);
  }
});

// Sorpresa final
const surpriseBtn = document.getElementById("surpriseBtn");
const finalMessage = document.getElementById("finalMessage");

surpriseBtn.addEventListener("click", () => {
  finalMessage.classList.remove("hidden");
  surpriseBtn.classList.add("hidden");

  createPetals(35);

  setTimeout(() => {
    finalMessage.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });
  }, 150);
});

// Lluvia de pétalos
function createPetals(amount = 18) {
  const container = document.getElementById("petals");

  for (let i = 0; i < amount; i++) {
    const petal = document.createElement("span");

    petal.className = "petal";
    petal.textContent = ["🌸", "🌷", "💗"][Math.floor(Math.random() * 3)];

    petal.style.left = Math.random() * 100 + "vw";
    petal.style.fontSize = (12 + Math.random() * 17) + "px";
    petal.style.animationDuration = (5 + Math.random() * 6) + "s";
    petal.style.animationDelay = (Math.random() * 2) + "s";

    container.appendChild(petal);

    setTimeout(() => {
      petal.remove();
    }, 13000);
  }
}