// Actividad 4: Promises
// Agregar una descripción de Promises y luego implementar la siguiente función utilizando Promises:

// * Crear una promesa que reciba una cadena y si esta finaliza en vocal devolver con el resolve la vocal, 
// en caso contrario en el reject retornar ‘el caracter no es una vocal’. Se deben tener encuenta las vocales en minúsculas y en mayúsculas.
//  */
let vocales = ["a", "e", "i", "o", "u", "A", "E", "I", "O", "U"];

function promesa(){

    let miPromesa = new Promise((resolve, reject) => {

        let vocal = document.getElementById("vocal").value;
        let ultimaLetra = vocal.slice(-1);

        if(vocales.includes(ultimaLetra)){
            resolve("Tu palabra finaliza en vocal: " + ultimaLetra);
        }else{
            reject("Tu palabra no finaliza en vocal");
        }
    });

    miPromesa
        .then(resultado => alert(resultado))
        .catch(error => alert(error));
}




