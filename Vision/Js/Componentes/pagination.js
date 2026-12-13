export function configurarPaginacion(cargarPagina) {

    let paginaActual = 0;
    let ultimaPagina = null;
    let cargando = false;

    const anterior = document.getElementById("anterior");
    const siguiente = document.getElementById("siguiente");
    const pagina = document.getElementById("pagina");

    function actualizarControles() {

        pagina.textContent = `Página ${paginaActual + 1}`;

        anterior.disabled = cargando || paginaActual === 0;

        siguiente.disabled = cargando || paginaActual === ultimaPagina;
    }

    anterior.addEventListener("click", async () => {

        if (paginaActual > 0) {

            cargando = true;
            actualizarControles();

            try {

                const existe = await cargarPagina(paginaActual - 1);

                if (existe) {
                    paginaActual--;
                }

            } catch (error) {

                console.error(error);

            } finally {

                cargando = false;
                actualizarControles();

            }
        }
    });

    siguiente.addEventListener("click", async () => {

        cargando = true;
        actualizarControles();

        try {

            const existe = await cargarPagina(paginaActual + 1);

            if (existe) {
                paginaActual++;
            } else {
                ultimaPagina = paginaActual;
            }

        } catch (error) {

            console.error(error);

        } finally {

            cargando = false;
            actualizarControles();

        }
    });

    actualizarControles();
}