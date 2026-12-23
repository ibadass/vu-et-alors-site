const form = document.querySelector("#problem-form");
const problem = document.querySelector("#problem");
const problemError = document.querySelector("#problem-error");
const dialog = document.querySelector("#response-dialog");
const closeDialog = document.querySelector("#close-dialog");
const dialogTitleStart = document.querySelector("#dialog-title-start");
const dialogTitleEnd = document.querySelector("#dialog-title-end");
const dialogDescription = document.querySelector("#dialog-description");
const dialogGif = document.querySelector("#dialog-gif");
const dialogStill = document.querySelector("#dialog-still");
const gifCredit = document.querySelector("#gif-credit");

const responses = [
  {
    start: "Vu.",
    end: "On s’en fiche.",
    description: "C’est noté. Et ça ne change absolument rien.",
    gif: "nasa-shrug",
    source: "https://giphy.com/gifs/nasa-nasareactions-jpPZo8ScZenZ7yQK3v",
  },
  {
    start: "Bien reçu.",
    end: "Et puis ?",
    description: "On allait justement prendre une pause café.",
    gif: "nasa-think",
    source: "https://giphy.com/gifs/nasa-nasareactions-IedrY2VP5IO5ivDQAD",
  },
  {
    start: "C’est noté.",
    end: "Ou pas.",
    description: "Ton message a été classé dans le dossier imaginaire.",
    gif: "nasa-facepalm",
    source: "https://giphy.com/gifs/nasa-nasareactions-RJmSy22xIakH1jJ2o0",
  },
  {
    start: "On compatit.",
    end: "De loin.",
    description: "On t’envoie toutes nos pensées. Enfin, une ou deux.",
    gif: "nasa-dab",
    source: "https://giphy.com/gifs/nasa-nasareactions-J1WyRIJrTeKs6R6VHL",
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
  dialogStill.srcset = `./gifs/${response.gif}.png`;
  dialogGif.src = `./gifs/${response.gif}.gif`;
  gifCredit.href = response.source;
  dialog.showModal();
  form.reset();
});

closeDialog.addEventListener("click", () => dialog.close());

if ("serviceWorker" in navigator) {
  const hadController = Boolean(navigator.serviceWorker.controller);
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (hadController) window.location.reload();
  });
  navigator.serviceWorker.register("./service-worker.js").catch((error) => {
    console.error("Impossible d’activer le mode hors ligne :", error);
  });
}
