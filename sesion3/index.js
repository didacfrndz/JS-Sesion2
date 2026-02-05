console.log("Hola Arrays");
let divNoticia = "";

const arrayNoticias = [
  [
    "Titulo1",
    "Contenido1",
    "https://upload.wikimedia.org/wikipedia/commons/f/f9/LaMelo_Ball_%28cropped%29.jpg",
  ],
  [
    "TItulo2",
    "Contenido2",
    "https://upload.wikimedia.org/wikipedia/commons/f/f9/LaMelo_Ball_%28cropped%29.jpg",
  ],
  [
    "Titulo3",
    "Contenido3",
    "https://upload.wikimedia.org/wikipedia/commons/f/f9/LaMelo_Ball_%28cropped%29.jpg",
  ],
];
const btnEnviar = document.querySelector("#btnEnviar");

console.log(arrayNoticias);
for (let i = 0; i < arrayNoticias.length; i++) {
  divNoticia += `
      <div class="noticia">
        <div class="noticia-titulo">${arrayNoticias[i][0]}</div>
        <div class="noticia-contenido">${arrayNoticias[i][1]}</div>
        <img src="${arrayNoticias[i][2]}" alt="Imagen de la noticia" />
      </div>
    `;
}
console.log(divNoticia);
document.querySelector("#noticias").innerHTML = divNoticia;
btnEnviar.addEventListener("click", function (e) {
  e.preventDefault();
  let titulo = document.querySelector("#titulo").value;
  let contenido = document.querySelector("#contenido").value;
  let imagen = document.querySelector("#imagen").value;
  arrayNoticias.push([titulo, contenido, imagen]);
  console.log(arrayNoticias);
  divNoticia = "";
  for (let i = 0; i < arrayNoticias.length; i++) {
    divNoticia += `
      <div class="noticia">
        <div class="noticiaTitulo">${arrayNoticias[i][0]}</div>
        <div class="noticiaContenido">${arrayNoticias[i][1]}</div>
        <img src="${arrayNoticias[i][2]}" alt="Imagen de la noticia" />
      </div>
    `;
  }
  document.querySelector("#noticias").innerHTML = divNoticia;
});
