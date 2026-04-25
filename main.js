const limites = {
    calorias: 2200,
    azucarAñadidas: 30,
    grasasSaturadas: 20,
    sodio: 2300,
    colesterol: 300
}
//console.log(calorias)

const totales = {
    calorias: 0,
    azucarAñadidas: 0,
    grasasSaturadas: 0,
    sodio: 0,
    colesterol: 0
}


function calcularNutrientes(tipo) {
    const input = document.getElementById( `ingreso_${tipo}`);
    let mensaje = document.getElementById(`mensaje_${tipo}`);
    let valor = parseFloat(input.value);




    if (!isNaN(valor)) {
        totales[tipo] += valor;

        input.value = '';
        if (totales[tipo] <= limites[tipo]) {
            mensaje.innerHTML = `todo bien lo lograste hacer ${totales[tipo]}`;
            mensaje.style.backgroundColor = 'green';
        } else {
            mensaje.innerHTML = `te pasaste de ${tipo} hoy tuviste ${totales[tipo]}`;
            mensaje.style.backgroundColor = 'red';
        }
    }
   // console.log(totales[tipo]);
}


const borrar = document.getElementById("borrar");

borrar.addEventListener('click', () => {
    totales.calorias = 0;
    totales.azucarAñadidas = 0;
    totales.grasasSaturadas = 0;
    totales.sodio = 0;
    totales.colesterol = 0;

    let mensajeCalo = document.getElementById('mensaje_calorias');
    mensajeCalo.innerHTML = '';
    mensajeCalo.style.backgroundColor = 'coral';

    let mensajeAzu = document.getElementById('mensaje_azucarAñadidas');
    mensajeAzu.innerHTML = '';
    mensajeAzu.style.backgroundColor = 'coral';

    let mensajeGrasas = document.getElementById('mensaje_grasasSaturadas');
    mensajeGrasas.innerHTML = '';
    mensajeGrasas.style.backgroundColor = 'coral';

    let mensajeSodio = document.getElementById('mensaje_sodio');
    mensajeSodio.innerHTML = '';
    mensajeSodio.style.backgroundColor = 'coral';
    
    let mensajeColes = document.getElementById('mensaje_colesterol');
    mensajeColes.innerHTML = '';
    mensajeColes.style.backgroundColor = 'coral';
})

