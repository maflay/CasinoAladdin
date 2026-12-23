document.getElementById("btn_send_reclu").addEventListener("click", () => {
  loadInfo();
});

const boton = document.querySelectorAll(".btn-ir");
const destino = document.getElementById("postulacion");

boton.forEach((item) => {
  item.addEventListener("click", () => {
    destino.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  });
});

function compressImage(
  file,
  { maxWidth = 800, maxHeight = 800, quality = 0.7 } = {},
) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onerror = () => reject(reader.error);
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        let width = img.width;
        let height = img.height;

        const ratio = Math.min(maxWidth / width, maxHeight / height, 1);
        width = width * ratio;
        height = height * ratio;

        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");

        ctx.drawImage(img, 0, 0, width, height);

        const dataUrl = canvas.toDataURL("image/jpeg", quality);
        resolve(dataUrl);
      };
      img.onerror = (err) => reject(err);
      img.src = e.target.result;
    };

    reader.readAsDataURL(file);
  });
}

actionFoto();
function actionFoto() {
  var fotoInput = document.getElementById("foto-input");
  var fotoFilename = document.getElementById("foto-filename");
  var fotoPreviewWrap = document.getElementById("foto-preview-wrap");
  var fotoPreviewImg = document.getElementById("foto-preview-img");
  var fotoClearBtn = document.getElementById("foto-clear-btn");

  if (fotoInput) {
    fotoInput.addEventListener("change", function () {
      var file = fotoInput.files && fotoInput.files[0];
      if (!file) return;
      fotoFilename.textContent = file.name;
      var reader = new FileReader();
      reader.onload = function (e) {
        fotoPreviewImg.src = e.target.result;
        fotoPreviewWrap.hidden = false;
      };
      reader.readAsDataURL(file);
    });
  }

  if (fotoClearBtn) {
    fotoClearBtn.addEventListener("click", function () {
      fotoInput.value = "";
      fotoFilename.textContent = "Sube una foto de rostro o cuerpo entero";
      fotoPreviewImg.src = "";
      fotoPreviewWrap.hidden = true;
    });
  }
}

function calcularEdad(fechaNacStr, fechaActualStr) {
  if (!fechaNacStr) return "";

  let nacDate;
  if (/^\d{4}-\d{2}-\d{2}$/.test(fechaNacStr)) {
    const [y, m, d] = fechaNacStr.split("-").map(Number);
    nacDate = new Date(y, m - 1, d);
  } else if (/^\d{2}\/\d{2}\/\d{4}$/.test(fechaNacStr)) {
    const [d, m, y] = fechaNacStr.split("/").map(Number);
    nacDate = new Date(y, m - 1, d);
  } else {
    return NaN;
  }

  let refDate = new Date();
  if (fechaActualStr && /^\d{2}\/\d{2}\/\d{4}$/.test(fechaActualStr)) {
    const [d, m, y] = fechaActualStr.split("/").map(Number);
    refDate = new Date(y, m - 1, d);
  }

  let edad = refDate.getFullYear() - nacDate.getFullYear();
  const mesDiff = refDate.getMonth() - nacDate.getMonth();

  if (mesDiff < 0 || (mesDiff === 0 && refDate.getDate() < nacDate.getDate())) {
    edad--;
  }

  return edad;
}

async function loadInfo() {
  let nombre_reclu = document.getElementById("nombre_reclu");
  let apellido_reclu = document.getElementById("apellido_reclu");
  let whatsapp_reclu = document.getElementById("whatsapp_reclu");
  let instagram_reclu = document.getElementById("instagram_reclu");
  let ciudad_reclu = document.getElementById("ciudad_reclu");
  let fec_nac_reclu = document.getElementById("fec_nac_reclu");
  let estatura_reclu = document.getElementById("estatura_reclu");
  let foto_input = document.getElementById("foto-input");
  var fotoFilename = document.getElementById("foto-filename");
  var fotoPreviewWrap = document.getElementById("foto-preview-wrap");
  var fotoPreviewImg = document.getElementById("foto-preview-img");

  if (
    !nombre_reclu.value ||
    !apellido_reclu.value ||
    !whatsapp_reclu.value ||
    !instagram_reclu.value ||
    !ciudad_reclu.value ||
    !fec_nac_reclu.value ||
    !estatura_reclu.value ||
    !foto_input.files.length
  ) {
    Swal.fire({
      icon: "warning",
      title: "Campos en Blanco",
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
    hour12: false,
  });
  const [fecha, hora] = fechaCompleta.split(", ");

  let url =
    "https://script.google.com/macros/s/AKfycbxQ9XBZrSZO4zBf-TCygZMIpzCo889crF_B1hP1taO7snF5ufrM56LaF3S_hZEgiv3E_Q/exec";

  let correo_emi = "pruebajfdm@gmail.com";

  // let correo_emi = "seleccion@vivealaddin.com";

  const edad_reclu = calcularEdad(fec_nac_reclu.value, fecha);

  let nombre_comp_reclu = nombre_reclu.value + " " + apellido_reclu.value;

  let foto_entre_val = foto_input.files?.[0];

  const base64 = await compressImage(foto_entre_val, {
    maxWidth: 800,
    maxHeight: 800,
    quality: 0.9,
  });

  let data_reclu = {
    tipo: "reclutamiento",
    Url_folder: "1T9F3hci9FJgZm0M_PmM4AudNV-L_ggZ_",
    Hora: hora,
    Fecha: fecha,
    Nombre_compl_reclu: nombre_comp_reclu,
    Celular_recl: whatsapp_reclu.value,
    Whatsapp_reclu: whatsapp_reclu.value,
    Insta_reclu: instagram_reclu.value,
    Ciudad_reclu: ciudad_reclu.value,
    Fecha_naci_reclu: fec_nac_reclu.value,
    Estatur_reclu: estatura_reclu.value,
    Foto_file: base64,
    Correo_emi: correo_emi,
    Edad_reclu: edad_reclu + " Años",
  };

  Swal.fire({
    title: "Estas Segur@?",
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
      document.getElementById("loading").style.display = "flex";

      fetch(url, {
        method: "POST",
        mode: "no-cors",
        body: JSON.stringify(data_reclu),
      })
        .then((res) => res.text())
        .then(() => {
          document.getElementById("loading").style.display = "none";
          nombre_reclu.value = "";
          apellido_reclu.value = "";
          whatsapp_reclu.value = "";
          instagram_reclu.value = "";
          ciudad_reclu.value = "";
          fec_nac_reclu.value = "";
          estatura_reclu.value = "";
          foto_input.value = "";
          fotoFilename.textContent = "Sube una foto de rostro o cuerpo entero";
          fotoPreviewImg.src = "";
          fotoPreviewWrap.hidden = true;
          Swal.fire({
            icon: "success",
            title: "Su solicitud ha sido enviada con exíto",
          });
        })
        .catch((err) => {
          document.getElementById("loading").style.display = "none";
          Swal.fire({
            title: "Error en el envio!",
            html: `No se pudo enviar el registro por favor intentalo mas tarde.`,
            icon: "success",
            allowOutsideClick: false,
            customClass: {
              popup: "mi-popup",
              title: "mi-titulo",
            },
          });
        });
    }
  });
}
