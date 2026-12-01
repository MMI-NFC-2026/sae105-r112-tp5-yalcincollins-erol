// *** LIGHTBOX ***

const lightBox = document.querySelector("#lightbox");
const lightBoxImage = lightBox?.querySelector("img");

lightBox?.addEventListener("click", () => lightBox.close());

document.body.addEventListener("click", (evt) => {
  if (!(evt.target instanceof HTMLElement)) return;
  if (!evt.target.matches("[data-full-img]")) return;

  if (lightBoxImage) {
    lightBoxImage.src = evt.target.dataset.fullImg;
    lightBoxImage.alt = evt.target.alt;
  }

  lightBox?.showModal();
});
