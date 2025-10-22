const imagenes = document.querySelectorAll(".galeria img");
const lightbox = document.getElementById("lightbox");
const imgGrande = document.getElementById("imagenGrande");
const cerrar = document.getElementById("cerrar");

imagenes.forEach(img => {
  img.addEventListener("click", () => {
    lightbox.classList.remove("oculto");
    imgGrande.src = img.src;
  });
});

cerrar.addEventListener("click", () => {
  lightbox.classList.add("oculto");
});
