export function crearTarjeta(serie) {

    const tarjeta = document.createElement("div");
    tarjeta.className = "card";

    const imagen = document.createElement("img");
    imagen.src = serie.image?.medium;
    imagen.alt = serie.name;

    const titulo = document.createElement("h3");
    titulo.textContent = serie.name;

    const anio = document.createElement("p");
    anio.textContent = serie.premiered?.substring(0, 4);

    const calificacion = document.createElement("p");
    calificacion.className = "calificacion";
    calificacion.textContent = `★ ${serie.rating?.average ?? "Sin calificar"}`;

    tarjeta.appendChild(imagen);
    tarjeta.appendChild(titulo);
    tarjeta.appendChild(anio);
    tarjeta.appendChild(calificacion);

    return tarjeta;
}