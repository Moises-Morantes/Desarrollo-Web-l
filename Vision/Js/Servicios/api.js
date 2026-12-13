export async function obtenerSeries(pagina = 0) {

    const respuesta = await fetch(`https://api.tvmaze.com/shows?page=${pagina}`);

    if (respuesta.status === 404) {
        return null;
    }

    if (!respuesta.ok) {
        throw new Error("Error al obtener las series");
    }

    const datos = await respuesta.json();

    return datos;
}