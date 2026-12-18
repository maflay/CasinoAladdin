(() => {
  document.getElementById("btn_send_invi").addEventListener("click", () => {
    handleSendInvi();
  });
  // (() => {
  //   let url_seccion = window.location.origin;
  //   if (!url_seccion.includes("http://127.0.0")) {
  //     document.addEventListener("DOMContentLoaded", () => {
  //       if (location.pathname.endsWith(".html")) {
  //         const cleanPath = location.pathname.replace(/\.html$/, "");
  //         history.replaceState(null, "", cleanPath);
  //       }
  //     });
  //   }
  // })();

  let loader = document.getElementById("loading");
  let logo_general_brand = document.getElementById("logo_general_brand");
  logo_general_brand.src = "/resources/Grand-aladdin-Prestige-Logo-otro.png";

  function handleSendInvi() {
    let nombre = document.getElementById("nombre");
    let telefono = document.getElementById("telefono");
    let indicativo_incre = document.getElementById("indicativo_incre");
    let condiciones = document.getElementById("condiciones");
    let indicativo_incre_name = document.getElementById(
      "indicativo_incre_name",
    );

    if (
      nombre.value == "" ||
      telefono.value == "" ||
      condiciones.checked == false
    ) {
      Swal.fire({
        icon: "warning",
        title: "Campos en Blanco",
        customClass: {
          popup: "mi-popup",
          title: "mi-titulo",
        },
      });
      return;
    }

    const fechaCompleta = new Date().toLocaleString("es-CO", {
      timeZone: "America/Bogota",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    });
    const [fecha, hora] = fechaCompleta.split(", ");

    let url =
      "https://script.google.com/macros/s/AKfycbzfsHxUw0MWY_858VLAxXB-q801n_2h_dhfAy87l2ty4HD0Z9DwFpabrExLlhgBda2C/exec?hoja=invitaciones";

    Swal.fire({
      title: "Estas Seguro de realizar esta reserva?",
      text: "Revisa tu información antes del envió!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#9e7a2dff",
      cancelButtonColor: "#d33",
      confirmButtonText: "Si, estoy de acuerdo!",
      heightAuto: false,
      allowOutsideClick: false,
      customClass: {
        popup: "mi-popup",
        title: "mi-titulo",
      },
    }).then((result) => {
      if (result.isConfirmed) {
        loader.style.display = "flex";
        fetch(`${url}&indicativo=${indicativo_incre.textContent}`)
          .then((res) => res.json())
          .then((data) => {
            let AUTOINCRE = data.length;
            if (AUTOINCRE == 100) {
              loader.style.display = "none";
              Swal.fire({
                icon: "info",
                title: "Límite alcanzado",
                html: "No puede hacer más reservas con esta invitación",
                customClass: {
                  popup: "mi-popup",
                  title: "mi-titulo",
                },
              });
              return;
            }

            let data_body = {
              tipo: "invitaciones",
              Hora: hora,
              Fecha: fecha,
              Nombre_invi: nombre.value,
              Celular_invi: telefono.value,
              Acepto_t_y_c: condiciones.checked,
              De_parte_de: indicativo_incre_name.textContent,
              Codigo_reserva: `${indicativo_incre.textContent}-${Number(AUTOINCRE) + 300}`,
              Indicativo: indicativo_incre.textContent,
              Id_unico: Date.now(),
            };

            fetch(url, {
              method: "POST",
              mode: "no-cors",
              body: JSON.stringify(data_body),
            })
              .then((res) => res.text)
              .then(() => {
                loader.style.display = "none";
                nombre.value = "";
                telefono.value = "";
                condiciones.checked = false;
                Swal.fire({
                  icon: "success",
                  title: "Reserva Enviada",
                  html: `Tu Número de reserva es ${indicativo_incre.textContent}-${Number(AUTOINCRE) + 300}`,
                  customClass: {
                    popup: "mi-popup",
                    title: "mi-titulo",
                  },
                });
              })
              .catch((erro) => {
                loader.style.display = "none";
                Swal.fire({
                  icon: "error",
                  title: "Error en el Envio de la Reserva",
                  customClass: {
                    popup: "mi-popup",
                    title: "mi-titulo",
                  },
                });
              });
          });
      }
    });
  }
})();
