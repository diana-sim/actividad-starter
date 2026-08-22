// 1. Escribí tu nombre dentro de una variable.
const miNombre = "Diana";

// 2. Seleccioná la descripción y los tres botones.
const mensajePresentacion = document.querySelector("#descripcion");
const botonPresentar = document.querySelector("#boton-presentar");
const botonEstilo = document.querySelector("#boton-estilo");
const botonLike = document.querySelector("#boton-like");
const botonOcultar = document.querySelector("#boton-ocultar");
const miTarjeta = document.querySelector("#tarjeta")
let numeroDeLikes = 0;
let meGusta = false;


// 3. Al hacer clic en "Presentarme", cambiá el texto de la descripción.
botonPresentar.addEventListener("click", function(){
mensajePresentacion.textContent = `Hola! Soy ${miNombre} :)`;
});

// 4. Al hacer clic en "Cambiar estilo", agregá o quitá la clase "destacada".
botonEstilo.addEventListener("click", function(){
miTarjeta.classList.toggle("destacada");
});

// 5. Creá un contador y actualizá el botón "Me gusta" con cada clic.
botonLike.addEventListener("click", function(){

    meGusta=!meGusta;

    if (meGusta) {
    botonLike.textContent = "♥";
    botonLike.classList.add("boton-likeado");
    } else {
    botonLike.textContent = "♡";
    botonLike.classList.remove("boton-likeado");
    }
});


// DESAFIOS OPCIONALES
const titulo = document.querySelector("#titulo");

// Cambiar el título
titulo.textContent = "Actividad Clase 3";

// Agregar un botón que oculte y vuelva a mostrar la descripción.
botonOcultar.addEventListener("click", function(){
descripcion.classList.toggle("oculta");
});
