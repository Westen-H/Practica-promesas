// función que consultaría a una api

function conseguirDatosUsuario () {
    return new Promise((resolve, reject) => {
        // hacer retraso de 2 segundos
        setTimeout(() => {
            const usurario = {
                nombre: "Jhon Doe",
                email: "Jhon.Doe@gmail.com"
            };       

            // manejar posibles errores
            const mensajeErr = false

            if (mensajeErr) {
                reject("Error al obtener los datos");
            } else {
                // resolver la promesa
                resolve(usurario);
            }
        }, 2000)
        
    });
}

// La función para que se ejecute despues del click

    //primero conseguir elementos del DOM
const boton = document.getElementById("fetch-button");
const contenedor =  document.getElementById("user-container");
    // ponerlo a la escucha
boton.addEventListener("click", () => {
    // pequeño mensaje de aviso de carga
    contenedor.innerHTML = `Cargando...`
    
    // llamar a la función que devuelve la promesa 
    conseguirDatosUsuario()
        .then(usuario => {
            // Sila promesa se resuelve completamente se muestran los datos
            contenedor.innerHTML = `
                <h3>${usuario.nombre}</h3>
                <p>${usuario.email}</p>
            `;
        })
        .catch(error => {
            // mostrar erro si falla la promesa
            contenedor.innerHTML = `Error: ${error}`;
        });
});