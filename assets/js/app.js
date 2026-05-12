import { obtenerInicio } from "./views/inicio.js";
import { obtenerPerfil } from "./views/perfil.js";

document.addEventListener("DOMContentLoaded", () => {
  const botonesNav = document.querySelectorAll(".nav-btn");
  const contenedor = document.getElementById("contenedor-dinamico");

  cambiarVista("inicio", contenedor);

  botonesNav.forEach((btn) => {
    if (btn.getAttribute("data-target") === "inicio") {
      btn.classList.add("activo");
    }
  });

  botonesNav.forEach((boton) => {
    boton.addEventListener("click", (e) => {
      botonesNav.forEach((btn) => btn.classList.remove("activo"));

      const botonClickeado = e.currentTarget;
      botonClickeado.classList.add("activo");

      const vistaDestino = botonClickeado.getAttribute("data-target");
      cambiarVista(vistaDestino, contenedor);
    });
  });
});

function cambiarVista(vista, contenedor) {
  contenedor.classList.add("oculto");

  setTimeout(() => {
    let contenidoHTML = "";
    switch (vista) {
      case "perfil":
        contenidoHTML = obtenerPerfil();
        break;
      case "inicio":
        contenidoHTML = obtenerInicio();
        break;
      default:
        contenidoHTML =
          '<h2 style="color: var(--color-error); text-align: center;">Error 404</h2><p>Directorio no encontrado.</p>';
    }
    contenedor.innerHTML = contenidoHTML;
    contenedor.classList.remove("oculto");
  }, 300);
}
