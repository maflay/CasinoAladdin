(() => {
  if (document.getElementById("ubicacion-seccion")) {
    fetch("/components/ubicaciones/slider-ubicaciones/slider-ubicaciones.html")
      .then((res) => res.text())
      .then((html) => {
        const contenedor = document.getElementById("ubicacion-seccion");
        contenedor.innerHTML = html;

        const estilo = document.createElement("link");
        estilo.rel = "stylesheet";
        estilo.href =
          "/components/ubicaciones/slider-ubicaciones/slider-ubicaciones.css";
        document.head.appendChild(estilo);

        const script = document.createElement("script");
        script.src =
          "/components/ubicaciones/slider-ubicaciones/slider-ubicaciones.js";
        script.onload = () => {
          if (typeof window.inicializarSliderUbicaciones === "function") {
            window.inicializarSliderUbicaciones();
          }
        };
        document.body.appendChild(script);
      });
  }
})();

(() => {
  if (document.getElementById("content-banner-membresia")) {
    fetch("/components/membresia/bannerMembresia/bannerMembresia.html")
      .then((res) => res.text())
      .then((html) => {
        const contenedor = document.getElementById("content-banner-membresia");
        contenedor.innerHTML = html;

        const estilo = document.createElement("link");
        estilo.rel = "stylesheet";
        estilo.href =
          "/components/membresia/bannerMembresia/bannerMembresia.css";
        document.head.appendChild(estilo);
        // Cargar script dinámicamente
        const script = document.createElement("script");
        script.src = "/components/membresia/bannerMembresia/bannerMembresia.js";
        script.onload = () => {
          if (typeof window.inicializarSliderUbicaciones === "function") {
            window.inicializarSliderUbicaciones();
          }
        };
        document.body.appendChild(script);
      });
  }
})();

(() => {
  if (document.getElementById("juegos-view-seccion")) {
    fetch("/components/juegos/juegos-view/juegos-view.html")
      .then((res) => res.text())
      .then((html) => {
        const contenedor = document.getElementById("juegos-view-seccion");
        contenedor.innerHTML = html;

        // Cargar CSS dinámicamente
        const estilo = document.createElement("link");
        estilo.rel = "stylesheet";
        estilo.href = "/components/juegos/juegos-view/juegos-view.css";
        document.head.appendChild(estilo);

        // Cargar script dinámicamente
        const script = document.createElement("script");
        script.src = "/components/juegos/juegos-view/juegos-view.js";
        script.onload = () => {
          if (typeof window.inicializarSliderUbicaciones === "function") {
            window.inicializarSliderUbicaciones();
          }
        };
        document.body.appendChild(script);
      });
  }
})();

(() => {
  if (document.getElementById("promocion-seccion")) {
    fetch("/components/promociones/promocion-view/promocion-view.html")
      .then((res) => res.text())
      .then((html) => {
        const contenedor = document.getElementById("promocion-seccion");
        contenedor.innerHTML = html;

        const estilo = document.createElement("link");
        estilo.rel = "stylesheet";
        estilo.href =
          "/components/promociones/promocion-view/promocion-view.css";
        document.head.appendChild(estilo);
        // Cargar script dinámicamente
        const script = document.createElement("script");
        script.src = "/components/promociones/promocion-view/promocion-view.js";
        document.body.appendChild(script);
      });
  }
})();

(() => {
  if (document.getElementById("promocion-seccion")) {
    fetch("/components/promociones/promocion-view/promocion-view.html")
      .then((res) => res.text())
      .then((html) => {
        const contenedor = document.getElementById("promocion-seccion");
        contenedor.innerHTML = html;

        const estilo = document.createElement("link");
        estilo.rel = "stylesheet";
        estilo.href =
          "/components/promociones/promocion-view/promocion-view.css";
        document.head.appendChild(estilo);
        // Cargar script dinámicamente
        const script = document.createElement("script");
        script.src = "/components/promociones/promocion-view/promocion-view.js";
        document.body.appendChild(script);
      });
  }
})();

(() => {
  const hoy = new Date();
  const anio = hoy.getFullYear();
  const mes = hoy.getMonth(); // 0 a 11

  const primerDia = new Date(anio, mes, 1);
  const ultimoDia = new Date(anio, mes + 1, 0);

  const fechaFormateadaini = new Date(primerDia).toLocaleDateString("es-CO", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });

  const fechaFormateadafin = new Date(ultimoDia).toLocaleDateString("es-CO", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });

  document.getElementById("_fecha_promo_ini_")
    ? (document.getElementById("_fecha_promo_ini_").textContent =
        fechaFormateadaini)
    : "";
  document.getElementById("_fecha_promo_fin_")
    ? (document.getElementById("_fecha_promo_fin_").textContent =
        fechaFormateadafin)
    : "";

  document.querySelector(".date-vigencia")
    ? (document.querySelector(".date-vigencia").innerHTML =
        `<div class="section-vigencia">
                                <h3>Vigencia</h3>
                            </div>
                            <div class="section-vigencia">
                                <h3>INICIA</h3>
                                <h3>${fechaFormateadaini}</h3>
                            </div>
                            <div class="section-vigencia">
                                <h3>FINALIZA</h3>
                                <h3>${fechaFormateadafin}</h3>
                            </div>
    `)
    : "";
})();
