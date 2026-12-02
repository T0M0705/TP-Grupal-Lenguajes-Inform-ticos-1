const buscador = document.getElementById("buscador");
const tarjetas = document.querySelectorAll(".lugar-card");
const sinResultados = document.getElementById("sinResultados");

if (buscador) {

    buscador.addEventListener("input", () => {
        const texto = buscador.value.trim().toLowerCase();
        let hayResultados = false;

        tarjetas.forEach(tarjeta => {

            const titulo = tarjeta.querySelector(".card-title").textContent.trim().toLowerCase();
            const coincide = titulo.includes(texto);

            tarjeta.style.display = coincide ? "" : "none";

            if (coincide) {
                hayResultados = true;
            }

        });

        if (sinResultados) {
            sinResultados.hidden = hayResultados;
        }
    });

}


document.addEventListener('DOMContentLoaded', () => {
  const btnTema = document.getElementById('btn-tema');
  if (!btnTema) return;

  const htmlElement = document.documentElement;

  if (htmlElement.classList.contains('modo-claro')) {
    btnTema.textContent = '🌙 Modo Oscuro';
  }

  btnTema.addEventListener('click', () => {
    htmlElement.classList.toggle('modo-claro');

    if (htmlElement.classList.contains('modo-claro')) {
      localStorage.setItem('tema', 'claro');
      btnTema.textContent = '🌙 Modo Oscuro';
    } else {
      localStorage.setItem('tema', 'oscuro');
      btnTema.textContent = '☀️ Modo Claro';
    }
  });
});

const formDenuncia = document.getElementById("form-denuncia");
const mensajeDenuncia = document.getElementById("mensaje-denuncia");

if (formDenuncia) {
    formDenuncia.addEventListener("submit", (event) => {
        event.preventDefault();

        const nombre = document.getElementById("nombre").value.trim();
        const email = document.getElementById("email").value.trim();
        const detalles = document.getElementById("detalles").value.trim();

        if (!nombre || !email.includes("@")) {
            mensajeDenuncia.textContent = "Completá un nombre y un correo válido.";
            mensajeDenuncia.style.color = "#ef4444";
            return;
        }

        const textoCompleto = `${nombre} ${detalles}`.toLowerCase();

        if (textoCompleto.includes("guason")) {
            mensajeDenuncia.textContent = "🚨 YA FUISTE UBICADO POR LA POLICIA DE GOTHAM VAMOS POR TI.";
            mensajeDenuncia.style.color = "#f3ca15";
        } else {
            mensajeDenuncia.textContent = `Denuncia registrada de forma anónima. Gracias, ${nombre}.`;
            mensajeDenuncia.style.color = "#22c55e";
        }

        formDenuncia.reset();
    });
}