let nombre="";
let apellido="";

function nombrar(){
    //nombre=prompt("Indique su nombre aquí");
   // apellido = prompt("Indique su apellido aquí");

    nombre= document.getElementById("nombre").value;
    apellido=document.getElementById("apellido").value;
    let presentacion = (`Bienvenido/a, ${nombre} ${apellido} a mi Curriculum`);
    console.log(presentacion);
    document.getElementById("saludo").innerHTML = presentacion; //con innerHTML= indicamos que sustituya la linea escrita por la nueva
    start();
}


let img ;

function start() {
    img = document.getElementById("start");
    img.style.animationPlayState = "running";
    console.log("funciona");
}

document.addEventListener("DOMContentLoaded", function () {
    document.getElementById("start").addEventListener("click", start);
});


//Crear un buscador interno
let boton=document.getElementById("boton");

//Con este codigo no hace falta modificar el HTML para meter funciones a los botones o eventos
boton.addEventListener("click", function(){ 
    alert("Has hecho click en el botón")
});


let boton2=document.getElementById("boton2");
boton2.addEventListener("click", function() {
    boton2.textContent="Texto cambiado";
});

boton3.addEventListener("click",function(){
    if (boton3.textContent == "Texto original"){
        boton3.textContent="Texto cambiado";
    }
    else{
        boton3.textContent = "Texto original";
    }
});

//querySelector()

const titulo=document.querySelector("titulo");
const parrafo = document.querySelector(".importante");
const boton4 = document.querySelector("button");

//querySelectorAll()
let boton5 = document.getElementById("boton5");
let parrafo1=document.querySelector("#p1");
boton5.addEventListener("click", function(){
    parrafo1.style.backgroundColor="yellow";
});

let boton6 = document.getElementById("boton6");

boton6.addEventListener("click", function(){
    let parrafos= document.querySelectorAll("p");
    parrafos.forEach(function(parrafos){
        parrafos.style.backgroundColor ="blue";
    });
});

