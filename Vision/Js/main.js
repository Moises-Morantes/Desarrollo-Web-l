import { obtenerSeries } from "./Servicios/api.js";
import { crearTarjeta } from "./Componentes/Card.js";
import { configurarPaginacion } from "./Componentes/pagination.js";

const catalogo = document.getElementById("catalogo");

async function cargarPagina(pagina) {

    const series = await obtenerSeries(pagina);

    if (series === null) {
        return false;
    }

    catalogo.innerHTML = "";

    series.forEach(serie => {

        const tarjeta = crearTarjeta(serie);

        catalogo.appendChild(tarjeta);

    });

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    return true;
}

cargarPagina(0);

configurarPaginacion(cargarPagina);