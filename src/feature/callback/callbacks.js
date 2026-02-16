// Actividad 3: Callback
// Agregar una descripción de Callbacks y luego implementar la siguiente función utilizando callbacks:
// 1. Dado los siquientes arrays:  
// baseDatos1=[‘Canada’, ‘EUA’, ‘Mexico’,‘Ecuador, ‘Brazil’, ‘Argentina’, ‘Uruguay’]
// baseDatos2 =[‘Japón’, ‘Irán’, ‘Corea del Sur’, ‘Alemania’, ‘Croacia’, ‘España’, ‘Inglaterra’]

// Implementar una función busquedaBaseDatos1 que busque en baseDatos1 un país, y si lo encuentra retorne con un call back a la función 
// encontrado la cual debe imprimir el mensaje ‘pais encontrado’.
// Si el dato NO se encontró en baseDatos1 deberá retornar con un callback a la función busquedaBaseDatos2, y si lo encuentra retornar 
// con un callback a la función encontrado la cual debe imprimir el mensaje ‘Pais encontrado’.
// Si el dato NO se encontró en baseDatos2 deberá mostrar el mensaje ‘Dato no encontrado’

let baseDatos1=["Canada", "EUA", "Mexico", "Ecuador", "Brazil", "Argentina", "Uruguay"]
let baseDatos2 =["Japón", "Irán", "Corea del Sur", "Alemania", "Croacia", "España", "Inglaterra"]

function busquedaBaseDatos1(){
    let pais = document.getElementById("pais").value;
    setTimeout(function(){    
    if(baseDatos1.includes(pais)){
        alert("pais encontrado");
        return true
    } else {
        busquedaBaseDatos2();
    }}, 3000)
}

function busquedaBaseDatos2(){
    let pais = document.getElementById("pais").value;
    if(baseDatos2.includes(pais)){
        alert("Pais encontrado");
        return true
    } else {
        alert("Dato no encontrado");
        return false
    }
}

busquedaBaseDatos1(busquedaBaseDatos2);