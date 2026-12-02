const viewer = document.querySelector(".photo-viewer");
const galleries = new Map();
let activeGallery = [];
let currentPhoto = 0;
let opener;

function showPhoto(index) {
  currentPhoto = (index + activeGallery.length) % activeGallery.length;
  const photo = activeGallery[currentPhoto];
  const image = viewer.querySelector(".viewer-stage img");
  image.src = photo.href;
  image.alt = photo.querySelector("img").alt;
  viewer.querySelector(".viewer-count").value = `${currentPhoto + 1} из ${activeGallery.length}`;
}

function setupViewer() {
  for (const shot of document.querySelectorAll("[data-gallery]")) {
    const name = shot.dataset.gallery;
    if (!galleries.has(name)) galleries.set(name, []);
    galleries.get(name).push(shot);

    shot.addEventListener("click", (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
      event.preventDefault();
      activeGallery = galleries.get(name);
      opener = shot;
      viewer.querySelector("#photo-viewer-title").textContent =
        name === "winter" ? "Зимние фотографии" : "Летние фотографии";
      showPhoto(activeGallery.indexOf(shot));
      viewer.showModal();
    });
  }

  viewer.querySelector(".viewer-close").addEventListener("click", () => viewer.close());
  viewer.querySelector(".viewer-prev").addEventListener("click", () => showPhoto(currentPhoto - 1));
  viewer.querySelector(".viewer-next").addEventListener("click", () => showPhoto(currentPhoto + 1));
  viewer.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      showPhoto(currentPhoto - 1);
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      showPhoto(currentPhoto + 1);
    }
  });
  viewer.addEventListener("close", () => {
    viewer.querySelector(".viewer-stage img").removeAttribute("src");
    opener?.focus();
  });
}

if (viewer && typeof viewer.showModal === "function") setupViewer();
