console.log("hola sesion 2");
//creamos una constante
const Cuadrado1 = document.querySelector("#c1");
const circulo= `<div class='circulo'></div>`;
const Cuadrado2 = document.querySelector("#c2").innerHTML= circulo;
const Cuadrado3 = document.querySelector("#c3") ;
const miInput = document.querySelector("#nombre");


console.log(Cuadrado1.innerHTML);
Cuadrado1.innerHTML = "Hola";
console.log(Cuadrado1.classList);
Cuadrado1.classList.remove("sombra");
Cuadrado1.classList.add("fondoRojo");

console.log(miInput.value);

Cuadrado3.innerHTML= miInput.value;

Cuadrado3.addEventListener("click", controlClick);
function controlClick(){
    Cuadrado3.innerHTML= miInput.value;
}