let Personas = {nombre: "Juliana Betancur",
     ciudad: "Medellín",
     profesion: "Estudiante",
     edad: 18};

let {nombre, profesion, edad} = Personas;

document.getElementById("demon").innerHTML =
 "Nombre: " + nombre + "<br/>"
  + " Edad: " + edad + "<br/>"
   + " Profesión: " + profesion + "<br/>"   ;

