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
    end: "On s’en fout, mais vas-y.",
    description: "Ton problème est noté quelque part. Probablement dans le vide.",
    gif: "jpPZo8ScZenZ7yQK3v",
    source: "https://giphy.com/gifs/nasa-nasareactions-jpPZo8ScZenZ7yQK3v",
  },
  {
    start: "Bien reçu.",
    end: "Et donc ?",
    description: "C’est sûrement grave pour toi. Pour nous, c’est une anecdote.",
    gif: "IedrY2VP5IO5ivDQAD",
    source: "https://giphy.com/gifs/nasa-nasareactions-IedrY2VP5IO5ivDQAD",
  },
  {
    start: "C’est noté.",
    end: "Dans le dossier « peu importe ».",
    description: "Archivé. Pas lu. Tout va bien.",
    gif: "RJmSy22xIakH1jJ2o0",
    source: "https://giphy.com/gifs/nasa-nasareactions-RJmSy22xIakH1jJ2o0",
  },
  {
    start: "On compatit.",
    end: "À notre manière.",
    description: "On t’envoie une pensée. Elle sera là une seconde, pas plus.",
    gif: "J1WyRIJrTeKs6R6VHL",
    source: "https://giphy.com/gifs/nasa-nasareactions-J1WyRIJrTeKs6R6VHL",
  },
  {
    start: "Pas de souci.",
    end: "Enfin, pas notre souci.",
    description: "Tu peux vider ton sac. Nous, on fera semblant de tenir.",
    gif: "S99cgkURVO62qemEKM",
    source: "https://giphy.com/gifs/nasa-nasareactions-S99cgkURVO62qemEKM",
  },
  {
    start: "Bon.",
    end: "Et alors ?",
    description: "L’univers est énorme. Ce truc est petit, même si ça t’emmerde.",
    gif: "IlvYWImyaZIdHHUCBn",
    source: "https://giphy.com/gifs/nasa-dance-astronaut-nasa-artemis-IlvYWImyaZIdHHUCBn",
  },
  {
    start: "Bravo.",
    end: "Tu as survécu.",
    description: "Ce n’est pas une médaille, mais on te laisse apprécier.",
    gif: "MAzunB1Ru6zAYlYgPD",
    source: "https://giphy.com/gifs/nasa-reactions-astronaut-nasareactions-MAzunB1Ru6zAYlYgPD",
  },
  {
    start: "Excellent.",
    end: "Très peu pour nous.",
    description: "On valide avec le minimum d’enthousiasme requis.",
    gif: "H1YWpySI6Gm8UiZTAb",
    source: "https://giphy.com/stickers/nasa-transparent-reactions-H1YWpySI6Gm8UiZTAb",
  },
  {
    start: "D’accord.",
    end: "Si tu le dis.",
    description: "Ton histoire tient debout. Enfin, elle tient quelque chose.",
    gif: "JdkHWzd2r6h6q9Nzn0",
    source: "https://giphy.com/gifs/nasa-launchamerica-crew3-marshburn-JdkHWzd2r6h6q9Nzn0",
  },
  {
    start: "À ton avis.",
    end: "On s’en fout aussi.",
    description: "On a réfléchi. Bref, pas vraiment.",
    gif: "XThyiVqwq6wlSlVRIa",
    source: "https://giphy.com/gifs/VeVe-Digital-airport-no-idea-wheres-my-bag-XThyiVqwq6wlSlVRIa",
  },
  {
    start: "Demain.",
    end: "Ou dans dix ans.",
    description: "Ça passera peut-être. Ou pas. Vas-y tranquille.",
    gif: "dE6IGjIS18MglahBoL",
    source: "https://giphy.com/gifs/dE6IGjIS18MglahBoL",
  },
  {
    start: "Ok.",
    end: "On a compris.",
    description: "Ta plainte est enregistrée. On ne garantit aucun intérêt.",
    gif: "uzRaUDAmTttz5jOWI8",
    source: "https://giphy.com/gifs/nasa-party-nasa-orion-uzRaUDAmTttz5jOWI8",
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
  dialogGif.hidden = false;
  dialogStill.srcset = `https://media.giphy.com/media/${response.gif}/200_s.gif`;
  dialogGif.src = `https://media.giphy.com/media/${response.gif}/giphy.gif`;
  gifCredit.href = response.source;
  dialog.showModal();
  form.reset();
});

closeDialog.addEventListener("click", () => dialog.close());

dialogGif.addEventListener("error", () => {
  dialogGif.hidden = true;
});

if ("serviceWorker" in navigator) {
  const hadController = Boolean(navigator.serviceWorker.controller);
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (hadController) window.location.reload();
  });
  navigator.serviceWorker.register("./service-worker.js").catch((error) => {
    console.error("Impossible d’activer le mode hors ligne :", error);
  });
}
