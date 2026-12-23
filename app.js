const form = document.querySelector("#problem-form");
const problem = document.querySelector("#problem");
const problemError = document.querySelector("#problem-error");
const dialog = document.querySelector("#response-dialog");
const closeDialog = document.querySelector("#close-dialog");
const dialogTitleStart = document.querySelector("#dialog-title-start");
const dialogTitleEnd = document.querySelector("#dialog-title-end");
const dialogDescription = document.querySelector("#dialog-description");
const dialogGif = document.querySelector("#dialog-gif");

const responses = [
  {
    start: "Vu.",
    end: "On s’en fiche.",
    description: "C’est noté. Et ça ne change absolument rien.",
    gif: "./gifs/vu.gif",
  },
  {
    start: "Bien reçu.",
    end: "Et puis ?",
    description: "On allait justement prendre une pause café.",
    gif: "./gifs/cafe.gif",
  },
  {
    start: "C’est noté.",
    end: "Ou pas.",
    description: "Ton message a été classé dans le dossier imaginaire.",
    gif: "./gifs/courrier.gif",
  },
  {
    start: "On compatit.",
    end: "De loin.",
    description: "On t’envoie toutes nos pensées. Enfin, une ou deux.",
    gif: "./gifs/detente.gif",
  },
];
let previousResponse = -1;

problem.addEventListener("input", () => {
  problemError.hidden = true;
  problem.removeAttribute("aria-invalid");
  problem.removeAttribute("aria-describedby");
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!problem.value.trim()) {
    problemError.hidden = false;
    problem.setAttribute("aria-invalid", "true");
    problem.setAttribute("aria-describedby", "problem-error");
    problem.focus();
    return;
  }

  const choices = previousResponse === -1 ? responses.length : responses.length - 1;
  let responseIndex = Math.floor(Math.random() * choices);
  if (previousResponse !== -1 && responseIndex >= previousResponse) responseIndex += 1;
  previousResponse = responseIndex;
  const response = responses[responseIndex];
  dialogTitleStart.textContent = response.start;
  dialogTitleEnd.textContent = response.end;
  dialogDescription.textContent = response.description;
  dialogGif.src = response.gif;
  dialog.showModal();
  form.reset();
});

closeDialog.addEventListener("click", () => dialog.close());

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("./service-worker.js").catch((error) => {
    console.error("Impossible d’activer le mode hors ligne :", error);
  });
}
