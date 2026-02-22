const claveApi = "f5330a4d74d2c367efa266f615f0ac1f"; 
const urlBase = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const cajaTexto = document.querySelector("#entradaCiudad");
const boton = document.querySelector("#botonBuscar");
const mensajeError = document.querySelector("#CiuError");
const panelClima = document.querySelector("#contenedorClima");
const imagenEstado = document.querySelector("#iconoClima");

const buscarClima = (nombreCiudad) => {
    const urlFinal = `${urlBase}${nombreCiudad}&appid=${claveApi}`;

    fetch(urlFinal)
        .then(respuesta => {
            if (respuesta.status === 404) {
                mensajeError.style.display = "block";
                panelClima.style.display = "none";
                return null;
            }
            return respuesta.json(); 
        })
        .then(datos => {
            if (datos) {
                document.querySelector("#ciudad").textContent = datos.name;
                document.querySelector("#temp").textContent = Math.round(datos.main.temp) + "ºC";
                document.querySelector("#humedad").textContent = datos.main.humidity + "%";
                document.querySelector("#velocidadViento").textContent = datos.wind.speed + " Km/h";

                const climaActual = datos.weather[0].main;
                if (climaActual === "Clouds") {
                    imagenEstado.src = "./img/nubes.jpg";
                } else if (climaActual === "Clear") {
                    imagenEstado.src = "./img/despejado.jpg";
                } else if (climaActual === "Rain") {
                    imagenEstado.src = "./img/lluvia.jpeg";
                } else {
                    imagenEstado.src = "./img/nubes.jpg";
                }

                panelClima.style.display = "block";
                mensajeError.style.display = "none";
            }
        });
};

boton.addEventListener("click", () => {
    buscarClima(cajaTexto.value);
});

cajaTexto.addEventListener("keydown", (evento) => {
    if (evento.key === "Enter") {
        buscarClima(cajaTexto.value);
    }
});