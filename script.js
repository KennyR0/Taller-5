const formulario = document.getElementById("formEstudiante");
const tabla = document.getElementById("tablaEstudiantes");

// Expresiones regulares
const expresiones = {
    cedula: /^\d{10}$/,
    nombres: /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]{2,50}$/,
    direccion: /^.{5,100}$/,
    telefono: /^\d{10}$/,
    correo: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    paralelo: /^[A-Z]{1}$/
};

// Cargar datos al iniciar
document.addEventListener("DOMContentLoaded", mostrarEstudiantes);

formulario.addEventListener("submit", function(e){
    e.preventDefault();

    if(validarFormulario()){
        guardarEstudiante();
        formulario.reset();
        limpiarEstilos();
    }
});

function validarFormulario(){

    let valido = true;

    const cedula = document.getElementById("cedula");
    const apellidos = document.getElementById("apellidos");
    const nombres = document.getElementById("nombres");
    const direccion = document.getElementById("direccion");
    const telefono = document.getElementById("telefono");
    const correo = document.getElementById("correo");
    const facultad = document.getElementById("facultad");
    const nivel = document.getElementById("nivel");
    const paralelo = document.getElementById("paralelo");

    valido &= validarCampo(
        cedula,
        expresiones.cedula,
        "La cédula debe tener 10 dígitos"
    );

    valido &= validarCampo(
        apellidos,
        expresiones.nombres,
        "Ingrese apellidos válidos"
    );

    valido &= validarCampo(
        nombres,
        expresiones.nombres,
        "Ingrese nombres válidos"
    );

    valido &= validarCampo(
        direccion,
        expresiones.direccion,
        "La dirección debe contener al menos 5 caracteres"
    );

    valido &= validarCampo(
        telefono,
        expresiones.telefono,
        "El teléfono debe tener 10 dígitos"
    );

    valido &= validarCampo(
        correo,
        expresiones.correo,
        "Correo electrónico inválido"
    );

    valido &= validarCampo(
        paralelo,
        expresiones.paralelo,
        "Ingrese una letra mayúscula (A-Z)"
    );

    if(facultad.value === ""){
        mostrarError(facultad,"Seleccione una facultad");
        valido = false;
    }else{
        mostrarCorrecto(facultad);
    }

    if(nivel.value === ""){
        mostrarError(nivel,"Seleccione un nivel");
        valido = false;
    }else{
        mostrarCorrecto(nivel);
    }

    return Boolean(valido);
}

function validarCampo(campo, expresion, mensaje){

    if(expresion.test(campo.value.trim())){
        mostrarCorrecto(campo);
        return true;
    }else{
        mostrarError(campo,mensaje);
        return false;
    }
}

function mostrarError(campo,mensaje){
    campo.classList.add("error");
    campo.classList.remove("correcto");
    campo.parentElement.querySelector("small").textContent = mensaje;
}

function mostrarCorrecto(campo){
    campo.classList.remove("error");
    campo.classList.add("correcto");
    campo.parentElement.querySelector("small").textContent = "";
}

function limpiarEstilos(){
    document
    .querySelectorAll("input, select")
    .forEach(campo=>{
        campo.classList.remove("correcto");
    });
}

function guardarEstudiante(){

    const estudiante = {
        cedula: document.getElementById("cedula").value.trim(),
        apellidos: document.getElementById("apellidos").value.trim(),
        nombres: document.getElementById("nombres").value.trim(),
        direccion: document.getElementById("direccion").value.trim(),
        telefono: document.getElementById("telefono").value.trim(),
        correo: document.getElementById("correo").value.trim(),
        facultad: document.getElementById("facultad").value,
        nivel: document.getElementById("nivel").value,
        paralelo: document.getElementById("paralelo").value.trim()
    };

    let estudiantes =
        JSON.parse(localStorage.getItem("estudiantes")) || [];

    const existe = estudiantes.some(
        est => est.cedula === estudiante.cedula
    );

    if(existe){
        alert("Ya existe un estudiante con esa cédula");
        return;
    }

    estudiantes.push(estudiante);

    localStorage.setItem(
        "estudiantes",
        JSON.stringify(estudiantes)
    );

    mostrarEstudiantes();

    alert("Estudiante guardado correctamente");
}

function mostrarEstudiantes(){

    let estudiantes =
        JSON.parse(localStorage.getItem("estudiantes")) || [];

    tabla.innerHTML = "";

    estudiantes.forEach((estudiante,index)=>{

        tabla.innerHTML += `
            <tr>
                <td>${estudiante.cedula}</td>
                <td>${estudiante.apellidos}</td>
                <td>${estudiante.nombres}</td>
                <td>${estudiante.telefono}</td>
                <td>${estudiante.correo}</td>
                <td>${estudiante.facultad}</td>
                <td>${estudiante.nivel}</td>
                <td>${estudiante.paralelo}</td>
                <td>
                    <button class="btnEliminar"
                    onclick="eliminarEstudiante(${index})">
                    Eliminar
                    </button>
                </td>
            </tr>
        `;
    });
}

function eliminarEstudiante(index){

    let estudiantes =
        JSON.parse(localStorage.getItem("estudiantes")) || [];

    if(confirm("¿Desea eliminar este estudiante?")){

        estudiantes.splice(index,1);

        localStorage.setItem(
            "estudiantes",
            JSON.stringify(estudiantes)
        );

        mostrarEstudiantes();
    }
}