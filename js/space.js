document.getElementById("btnBuscar").addEventListener("click", () => {
    const query = document.getElementById("inputBuscar").value.trim();
    const contenedor = document.getElementById("contenedor");
    contenedor.innerHTML = "";

    if (query === "") {
        contenedor.innerHTML = "<p>Ingresa que buscar.</p>";
        return;
    }

    fetch(`https://images-api.nasa.gov/search?q=${encodeURIComponent(query)}&media_type=image`)
        .then(res => res.json())
        .then(data => {
            const items = data.collection?.items || [];

            if (items.length === 0) {
                contenedor.innerHTML = "<p>No se encontraron resultados.</p>";
                return;
            }

            items.forEach(item => {
                const info = item.data?.[0] || {};
                const img = item.links?.[0]?.href || "";

                const card = document.createElement("div");
                card.classList.add("card", "mb-3");
                card.style.maxWidth = "600px";

                card.innerHTML = `
                    <div class="row g-0">
                        <div class="col-md-4">
                            <img src="${img}" class="img-fluid rounded-start" alt="${info.title || 'Imagen NASA'}">
                        </div>
                        <div class="col-md-8">
                            <div class="card-body">
                                <h5 class="card-title">${info.title || "Sin título"}</h5>
                                <p class="card-text">${info.description || "Sin descripción disponible"}</p>
                                <p class="card-text">
                                    <small class="text-body-secondary">
                                        Fecha: ${info.date_created || "Sin fecha"}
                                    </small>
                                </p>
                            </div>
                        </div>
                    </div>
                `;

                contenedor.appendChild(card);
            });
        })
        .catch(err => {
            console.error(err);
            contenedor.innerHTML = "<p>Error NASA.</p>";
        });
});
