// Toggle menú móvil
function toggleMenu() {
  const navLinks = document.getElementById("navLinks");
  navLinks.classList.toggle("active");
}

function closeMenu() {
  const navLinks = document.getElementById("navLinks");
  navLinks.classList.remove("active");
}

// Filtro de menú
function filterMenu(category) {
  const items = document.querySelectorAll(".menu-item");
  const buttons = document.querySelectorAll(".filter-btn");

  // Actualizar botones activos
  buttons.forEach((btn) => btn.classList.remove("active"));
  event.target.classList.add("active");

  // Filtrar items
  items.forEach((item) => {
    if (category === "todos" || item.dataset.category === category) {
      item.style.display = "block";
    } else {
      item.style.display = "none";
    }
  });
}

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

// Animación al scroll
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -100px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, observerOptions);

document.querySelectorAll(".menu-item, .gallery-item").forEach((el) => {
  el.style.opacity = "0";
  el.style.transform = "translateY(20px)";
  el.style.transition = "all 0.6s ease";
  observer.observe(el);
});
// ============================================
// MANEJO DEL FORMULARIO DE RESERVA
// ============================================

document
  .getElementById("reservationForm")
  .addEventListener("submit", function (e) {
    e.preventDefault();

    const formData = {
      name: document.getElementById("name").value,
      email: document.getElementById("email").value,
      phone: document.getElementById("phone").value,
      date: document.getElementById("date").value,
      time: document.getElementById("time").value,
      guests: document.getElementById("guests").value,
      message: document.getElementById("message").value,
      timestamp: new Date().toISOString(), // Añadimos fecha/hora de envío
    };

    // ⚠️ IMPORTANTE: localStorage NO está disponible en artifacts de Claude
    // Este código funcionará cuando copies el HTML a tu propio servidor
    // ============================================
    // GUARDAR EN LOCALSTORAGE (deshabilitado en artifacts)
    // ============================================
    try {
      // Obtener reservas existentes o crear array vacío
      let reservations = JSON.parse(localStorage.getItem("reservations")) || [];

      // Agregar la nueva reserva
      reservations.push(formData);

      // Guardar en localStorage
      localStorage.setItem("reservations", JSON.stringify(reservations));

      console.log("✅ Reserva guardada:", formData);
      console.log("📋 Total de reservas guardadas:", reservations.length);
    } catch (error) {
      console.warn(
        "⚠️ localStorage no disponible en este entorno:",
        error.message
      );
    }
    // ============================================

    // Construir el cuerpo del correo
    const emailBody = `
Nueva Reserva de Mesa
===================

Nombre: ${formData.name}
Email: ${formData.email}
Teléfono: ${formData.phone}
Fecha: ${formData.date}
Hora: ${formData.time}
Número de personas: ${formData.guests}
Mensaje: ${formData.message || "N/A"}

===================
Este correo fue enviado desde el formulario de reservas del sitio web.
            `.trim();

    // Crear el enlace mailto
    const mailtoLink = `mailto:info@sabortradicion.com?subject=Nueva Reserva - ${
      formData.name
    }&body=${encodeURIComponent(emailBody)}`;

    // Abrir el cliente de correo
    window.location.href = mailtoLink;

    // Mostrar mensaje de éxito
    const formMessage = document.getElementById("formMessage");
    formMessage.className = "form-message success";
    formMessage.textContent =
      "¡Solicitud enviada! Se abrirá tu cliente de correo para confirmar el envío.";

    // Limpiar el formulario después de 3 segundos
    setTimeout(() => {
      document.getElementById("reservationForm").reset();
      formMessage.style.display = "none";
    }, 3000);
  });

// ============================================
// FUNCIÓN PARA VER RESERVAS GUARDADAS
// ============================================
// Puedes llamar esta función desde la consola del navegador
// escribiendo: verReservas()
window.verReservas = function () {
  try {
    const reservations = JSON.parse(localStorage.getItem("reservations")) || [];
    console.log("📋 Reservas guardadas:", reservations);
    console.table(reservations);
    return reservations;
  } catch (error) {
    console.warn("⚠️ No se pudieron cargar las reservas:", error.message);
    return [];
  }
};

// ============================================
// FUNCIÓN PARA LIMPIAR RESERVAS
// ============================================
window.limpiarReservas = function () {
  try {
    localStorage.removeItem("reservations");
    console.log("✅ Todas las reservas han sido eliminadas");
  } catch (error) {
    console.warn("⚠️ No se pudieron eliminar las reservas:", error.message);
  }
};

// Establecer fecha mínima como hoy
const today = new Date().toISOString().split("T")[0];
document.getElementById("date").setAttribute("min", today);
