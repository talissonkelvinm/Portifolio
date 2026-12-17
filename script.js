const portfolioLinks = {
  github: "https://github.com/talissonkelvinm",
  linkedin: "https://www.linkedin.com/in/talissonkelvinm",
  certificates: "https://drive.google.com/drive/folders/128mq_GhvFamwf42FoKXMCjgHF5brsHEm",
  projects: [
    "https://github.com/talissonkelvinm/nexus-segundo-cerebro",
    "https://github.com/talissonkelvinm/Autodesk",
    "https://github.com/talissonkelvinm/Desafio-HTML---casa-virtual",
    "https://github.com/talissonkelvinm/Sistema-gerenciador-de-games",
    "https://github.com/talissonkelvinm/projeto-login",
    "https://github.com/talissonkelvinm/Portifolio"
  ]
};

document.querySelectorAll("[data-link]").forEach((element) => {
  const url = portfolioLinks[element.dataset.link];
  if (url && url !== "#") {
    element.href = url;
  } else {
    element.href = "#";
    element.addEventListener("click", (event) => {
      event.preventDefault();
      alert("Link em atualização! Acesse o GitHub para conferir os últimos repositórios.");
    });
  }
});

document.querySelectorAll("[data-project]").forEach((element) => {
  const url = portfolioLinks.projects[Number(element.dataset.project)];
  if (url) {
    element.href = url;
    element.target = "_blank";
    element.rel = "noopener noreferrer";
  } else {
    element.href = "#";
    element.addEventListener("click", (event) => event.preventDefault());
  }
});
