function validateForm(){
    let nombre = document.getElementById("nombre").value;
    let documento = document.getElementById("documento").value;
    let email = document.getElementById("email").value;

    if (nombre === "" || documento === "" || email === "") {
        alert("porfavor, complete todos los campos");
        return false;
    }

    if (!email.includes("@")) {
        alert("porfavor ingrese un correo")
        return false;
    }
    return true;
}

function showData(){
    let listaData;
    if (localStorage.getItem("listaData") == null) {
        listaData = [];
    } else {
        listaData = JSON.parse(localStorage.getItem("listaData"));
    }
    let html = "";
    listaData.forEach(function (element, index) {
        html += "<tr>";
        html += "<td>" + element.email + "</td>";
        html += "<td>" + element.nombre + "</td>";
        html += "<td>" + element.documento + "</td>";
        html += "<td><button onclick='deleteData(" +
            index + ")'class='btn btn-danger'>Eliminar</button><button onclick='updateData(" +
            index + ")'class='btn btn-warning'>editar</button></td>";
        html += "</tr>";
    });
    document.querySelector("#tableData tbody").innerHTML = html;
}
document.onload = showData();

document.getElementById("formData").onsubmit = function (e) {
    e.preventDefault();
    addData();
};

function addData() {
    if (validateForm() == true) {
        let nombre = document.getElementById("nombre").value;
        let documento = document.getElementById("documento").value;
        let email = document.getElementById("email").value;

        let listaData;
        if (localStorage.getItem("listaData") == null) {
            listaData = [];
        } else {
            listaData = JSON.parse(localStorage.getItem("listaData"));
        }
        let index = document.getElementById("index").value;

        if (index === "") {
            listaData.push({
                email: email,
                nombre: nombre,
                documento: documento
            });
        } else {
            listaData[index] = {
                email: email,
                nombre: nombre,
                documento: documento
            };
            document.getElementById("index").value = "";
        }
        localStorage.setItem("listaData", JSON.stringify(listaData));
        showData();
        document.getElementById("nombre").value = "";
        document.getElementById("documento").value = "";
        document.getElementById("email").value = "";
    }
}

function deleteData(index) {
  let listData;
  if (localStorage.getItem("listaData") == null) {
    listData = [];
  } else {
    listData = JSON.parse(localStorage.getItem("listData"));
  }
    let listaData = JSON.parse(localStorage.getItem("listaData"));
    listaData.splice(index, 1);
    localStorage.setItem("listaData", JSON.stringify(listaData));
    showData();
}

function updateData(index) {
    let listaData = JSON.parse(localStorage.getItem("listaData"));

    document.getElementById("email").value = listaData[index].email;
    document.getElementById("nombre").value = listaData[index].nombre;
    document.getElementById("documento").value = listaData[index].documento;
    document.getElementById("index").value = index;
}