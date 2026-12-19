let indice = 0;

const diapositivas =
    document.querySelectorAll(".diapositiva");

const indicadores =
    document.getElementById("indicadores");

function mostrarImagen(numero) {

    indice = (numero + diapositivas.length)
             % diapositivas.length;

    diapositivas.forEach((imagen, i) => {
        imagen.classList.toggle(
            "activa",
            i === indice
        );
    });

    indicadores.innerHTML = "";

    diapositivas.forEach((imagen, i) => {

        const punto = document.createElement("button");

        punto.className = i === indice
            ? "punto seleccionado"
            : "punto";

        punto.onclick = () => mostrarImagen(i);

        indicadores.appendChild(punto);
    });
}

function cambiar(direccion) {
    mostrarImagen(indice + direccion);
}

mostrarImagen(0);

setInterval(() => {
    cambiar(1);
}, 5000);