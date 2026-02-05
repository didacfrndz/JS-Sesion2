const nombre = document.getElementById("nombre");
const dni = document.getElementById("dni");
const email = document.getElementById("email");
const telefono = document.getElementById("telefono");
const fechaNacimiento = document.getElementById("fecha-nacimineto");
const ciudad = document.getElementById("ciudad");
const direccion = document.getElementById("direccion");
const horarioPreferente = document.getElementById("horario-preferente");
const fotoCarnet = document.getElementById("fotoCarnet");
const turnoSeleccionado = document.querySelector('input[name="turno"]:checked');
const turno = turnoSeleccionado ? turnoSeleccionado.value : null;
const estudiosPrevios = document.getElementById("estudios-previos");
const btnEnviar = document.getElementById("btnEnviar");
const curriculum = document.getElementById("curriculum");
console.log("Nombre:", nombre.value);
console.log("DNI:", dni.value);
console.log("Email:", email.value);
console.log("Teléfono:", telefono.value);
console.log("Fecha de Nacimiento:", fechaNacimiento.value);
console.log("Ciudad:", ciudad.value);
console.log("Dirección:", direccion.value);
console.log("Horario Preferente:", horarioPreferente.value);
console.log("Foto Carnet:", fotoCarnet.value);
console.log("Turno Seleccionado:", turno);
console.log("Estudios Previos:", estudiosPrevios.value);

btnEnviar.addEventListener("click", function (e) {
  e.preventDefault();
  console.log("Formulario enviado");
  cargarCurriculum();
});
function cargarCurriculum() {
  curriculum.innerHTML = `<div class="zonaSuperior">
                    <div>
                        <img id="fotoCarnetCurriculum" src="${fotoCarnet.value}" alt="Foto carnet">
                    </div>
                    <div>
                        <p>Nombre: ${nombre.value}</p>
                    </div>
                </div>
                <div class="zonaInferior">
                    <div>
                        <p>DNI/NIE: ${dni.value}</p>
                        <p>Correo electrónico: ${email.value}</p>
                        <p>Teléfono de contacto: ${telefono.value}</p>
                        <p>Fecha de nacimiento: ${fechaNacimiento.value}</p>
                    </div>
                    <div>
                        <p>Ciudad: ${ciudad.value}</p>
                        <p>Dirección postal: ${direccion.value}</p>
                        <p>Turno preferente: ${turno}</p>
                        <p>Estudios previos: ${estudiosPrevios.value}</p>
                        <p>Franja horaria preferente de contacto: ${horarioPreferente.value}</p>
                    </div>
                    
                </div>`;
}
