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

let boton2 = document.getElementById ("boton2");
//Boton que cambia el texto y el color de fondo durante un tiempo determinado

boton2.addEventListener("click", ejemploSetTimeout);

function ejemploSetTimeout(){
    let texto = document.getElementById("demo-settimeout");
    texto.textContent = "Este texto ha cambiado de color";
    texto.style.backgroundColor ="red";

    setTimeout(function(){
        texto.textContent="Este texto cambiará de color durante 3 segundos, luego cambiará de nuevo";
        texto.style.backgroundColor ="white";
    }, 3000);
}

//innerHTML

let boton3 = document.getElementById ("boton3");

boton3.addEventListener("click", function(){
    boton3.innerHTML = '<button id="boton3" disabled>Buenos días</button>'
    
});

let boton7 = document.getElementById ("boton7");

boton7.addEventListener("click",function(){
   boton3.innerHTML = '<img src="https://tse2.mm.bing.net/th/id/OIP.JnrmVJ7tEgeAqF9ZQl_yIQHaHQ?cb=12&rs=1&pid=ImgDetMain&o=7&rm=3" alt="">'

} );

let largo = document.getElementById("largo");

largo.addEventListener("mouseover",function(){
    largo.style.backgroundColor="blue";
    largo.classList.remove("largo3");
    largo.classList.add("largo2");
   
});

//Llama al estilo de css y lo aplica
largo.addEventListener("mouseout", function() {
    largo.style.backgroundColor = "white";
    largo.classList.remove("largo2");
    largo.classList.add("largo3");
    
});

document.getElementById("nombre-usuario").addEventListener("input",function(casilla){
    const nombre = casilla.target.value.trim();
    document.getElementById("saludo-usuario").textContent = nombre
    ? `Hola, bienvenido/a ${nombre}`
    :'Aquí aparecerá el saludo';
});

