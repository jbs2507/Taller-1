function calcular(numero){
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(numero + numero);
        }, 1000);
    });
}

async function numero() {
    let valor = parseInt(document.getElementById("numero").value);
    let resultado = await calcular(valor);
    alert(resultado);
}
