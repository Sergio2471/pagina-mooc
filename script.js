const evidenceData = [
  {
    file: "assets/1.png",
    title: "Configuracion del perfil",
    description: "Ingrese a Coursera y verifique mi perfil. Confirme que mi nombre es Sergio Luis Guzman Barragan y mi correo institucional es sergio.guzman@cecar.edu.co. Ajuste la zona horaria a Los Angeles, deje el idioma por definir y se asigno la letra S como foto de perfil."
  },
  {
    file: "assets/2.png",
    title: "Panel principal de Coursera",
    description: "En el dashboard revise mi especializacion Exito Profesional, compuesta por 10 cursos. El curso Finanzas para profesionales no financieros aparecia como el tercero y aun estaba sin empezar. Tambien revise el calendario de objetivos diarios."
  },
  {
    file: "assets/3.png",
    title: "Inicio del curso - Modulo 1",
    description: "Abri el Modulo 1: Aspectos esenciales sobre finanzas y contabilidad. Revise las lecturas obligatorias, la encuesta inicial, la guia de referencia rapida, los videos introductorios y las diapositivas del modulo."
  },
  {
    file: "assets/4.png",
    title: "Lectura Acerca de este curso",
    description: "Lei la presentacion del curso y entendi que su proposito era ayudarme a tomar decisiones financieras y comprender su impacto en la rentabilidad. Revise temas como analisis financiero, planificacion, presupuestos, flujo de efectivo y financiamiento estrategico."
  },
  {
    file: "assets/5.png",
    title: "Video de introduccion",
    description: "Reproduje el video de introduccion, que fue mi primer contacto con el contenido del curso. Use la opcion Profundiza en este tema para reforzar la comprension de los conceptos generales."
  },
  {
    file: "assets/6.png",
    title: "Menu lateral del Modulo 1",
    description: "Navegue por el menu del Modulo 1 y confirme que todos los videos y la lectura de diapositivas estaban disponibles. Al finalizar cada elemento lo marque como completado y deje retroalimentacion con Me gusta."
  },
  {
    file: "assets/7.png",
    title: "Resultados del cuestionario del Modulo 1",
    description: "Realice el primer cuestionario calificable y obtuve 80%, el minimo para aprobar. Revise que falle la pregunta sobre los pilares basicos de la contabilidad, por lo que anote repasar ese tema."
  },
  {
    file: "assets/8.png",
    title: "Progreso despues del Modulo 1",
    description: "Al terminar el modulo observe mi resumen: complete 4 lecturas, 5 videos y 1 hora de contenido. Mi progreso general del curso llego al 33% y el sistema me indico iniciar el Modulo 2: Determinacion de costos."
  },
  {
    file: "assets/9.png",
    title: "Inicio del Modulo 2",
    description: "Empece el Modulo 2 con el video Metodos de determinacion de costos. Use la herramienta Explica este tema de forma sencilla para comprender mejor las diferencias entre costeo por ordenes, por procesos y basado en actividades."
  },
  {
    file: "assets/10.png",
    title: "Contenido completo del Modulo 2",
    description: "Revise la estructura del Modulo 2: determinacion de costos, asignacion de costos, analisis del punto de equilibrio y fijacion de precios, junto con las diapositivas. Marque cada elemento como completado al terminar."
  },
  {
    file: "assets/11.png",
    title: "Resultados del cuestionario del Modulo 2",
    description: "Presente el segundo cuestionario y obtuve nuevamente 80%. Falle la pregunta sobre costos directos y costos generales, revise las respuestas correctas y anote estudiar con mas detalle ese tema."
  },
  {
    file: "assets/12.png",
    title: "Progreso despues del Modulo 2",
    description: "Mi avance subio al 53%. Complete 1 lectura, 4 videos y mantuve 80% en el cuestionario. El curso me mostro el Modulo 3: Indices financieros, iniciando con Indices de liquidez."
  },
  {
    file: "assets/13.png",
    title: "Inicio del Modulo 3",
    description: "Reproduje el video 3.1 Indices de liquidez. Use la opcion Quiero preguntas de practica para reforzar el concepto de liquidez y la capacidad de pago a corto plazo."
  },
  {
    file: "assets/14.png",
    title: "Contenido completo del Modulo 3",
    description: "Revise los cuatro videos del Modulo 3: indices de liquidez, activos y rentabilidad, piramide de DuPont, y ganancias y dividendos. Tambien descargue las diapositivas y me prepare para el cuestionario."
  },
  {
    file: "assets/15.png",
    title: "Preguntas sobre la Piramide de DuPont",
    description: "Durante el cuestionario respondi preguntas sobre la Piramide de DuPont. Aprendi que la eficiencia operativa se mide por el margen de ganancias, la eficiencia de uso de activos por la rotacion total de activos, y el apalancamiento financiero por el multiplicador del patrimonio."
  },
  {
    file: "assets/16.png",
    title: "Resultados del cuestionario del Modulo 3",
    description: "Recibi mi calificacion de 85.71%. Acerte todas las preguntas de completar espacios sobre indices de liquidez, deuda, rentabilidad y rotacion de activos."
  },
  {
    file: "assets/17.png",
    title: "Progreso despues del Modulo 3",
    description: "Mi progreso total llego al 73%. Complete 1 lectura, 4 videos y 1 hora de contenido. La calificacion mas alta del modulo fue 85.71% y el curso me introdujo al Modulo 4: Valoracion."
  },
  {
    file: "assets/18.png",
    title: "Inicio del Modulo 4",
    description: "Empece el Modulo 4 con el video Metodos de valoracion. Use la funcion Dame ejemplos de la vida real para entender como valorar una empresa mediante metodos de mercado y flujo de efectivo descontado."
  },
  {
    file: "assets/19.png",
    title: "Diapositivas del Modulo 4",
    description: "Revise las diapositivas del Modulo 4. Los temas cubiertos fueron metodos del mercado, metodos multiples, VPN, TIR y tasas de descuento. Al finalizar, marque el elemento como completado."
  },
  {
    file: "assets/20.png",
    title: "Resultados del cuestionario del Modulo 4",
    description: "Presente el ultimo cuestionario y obtuve 100%. Respondi correctamente sobre la forma mas simple de valoracion, el metodo de mercado, el uso de indicadores comunes y el flujo de efectivo descontado."
  },
  {
    file: "assets/21.png",
    title: "Resumen del curso y felicitaciones",
    description: "Recibi un mensaje de felicitacion por completar el curso. La plataforma indico que estaba mas cerca de terminar la especializacion Exito Profesional y recomendo continuar con Comunicacion en el lugar de trabajo en el siglo XXI."
  },
  {
    file: "assets/22.png",
    title: "Confirmacion de finalizacion",
    description: "Confirme que habia completado el Modulo 4 con 100%, lei el resumen del curso y quede listo para la encuesta final. Despues avance al siguiente elemento."
  },
  {
    file: "assets/23.png",
    title: "Encuesta final del curso",
    description: "Accedi a la encuesta final a traves de SurveyMonkey. Comparti mi experiencia de forma anonima para ayudar a mejorar el curso y marque la actividad como completada."
  },
  {
    file: "assets/24.png",
    title: "Panel final de especializacion",
    description: "Regrese al dashboard de Coursera y el curso Finanzas para profesionales no financieros aparecio como completado. Tambien revise que el certificado estaria disponible el 7 de junio de 2026, al finalizar el periodo de prueba gratuita, y observe los siguientes cursos de la especializacion."
  }
];

const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
const timeline = document.querySelector("#timeline");
const gallery = document.querySelector("#gallery");
const prevEvidence = document.querySelector("#prevEvidence");
const nextEvidence = document.querySelector("#nextEvidence");
const carouselCounter = document.querySelector("#carouselCounter");
const carouselDots = document.querySelector("#carouselDots");
const lightbox = document.querySelector(".lightbox");
const lightboxImage = lightbox.querySelector("img");
const lightboxTitle = lightbox.querySelector(".lightbox-title");
const lightboxClose = lightbox.querySelector(".lightbox-close");

const createEvidenceCard = (evidence, index) => {
  const card = document.createElement("article");
  card.className = "evidence-card reveal";
  card.innerHTML = `
    <div class="timeline-marker">${index + 1}</div>
    <figure>
      <!-- Reemplaza esta captura en la carpeta assets o edita evidenceData en script.js. -->
      <img src="${evidence.file}" alt="Captura de ${evidence.title}">
    </figure>
    <div class="card-body">
      <p class="date">Evidencia ${index + 1}</p>
      <h3>${evidence.title}</h3>
      <p>${evidence.description}</p>
      <button class="btn btn-lightbox" type="button" data-lightbox="${evidence.file}" data-title="${evidence.title}">
        Ampliar imagen
      </button>
    </div>
  `;
  return card;
};

const createGalleryItem = (evidence, index) => {
  const item = document.createElement("button");
  item.className = "gallery-item";
  item.type = "button";
  item.dataset.lightbox = evidence.file;
  item.dataset.title = evidence.title;
  item.innerHTML = `<img src="${evidence.file}" alt="Miniatura de evidencia ${index + 1}">`;
  return item;
};

evidenceData.forEach((evidence, index) => {
  timeline.appendChild(createEvidenceCard(evidence, index));
  gallery.appendChild(createGalleryItem(evidence, index));

  const dot = document.createElement("button");
  dot.className = "carousel-dot";
  dot.type = "button";
  dot.setAttribute("aria-label", `Ir a evidencia ${index + 1}`);
  dot.addEventListener("click", () => goToEvidence(index));
  carouselDots.appendChild(dot);
});

let activeEvidence = 0;

const updateCarousel = () => {
  const slideWidth = timeline.clientWidth;
  timeline.scrollTo({ left: slideWidth * activeEvidence, behavior: "smooth" });
  carouselCounter.textContent = `Evidencia ${activeEvidence + 1} de ${evidenceData.length}`;

  document.querySelectorAll(".carousel-dot").forEach((dot, index) => {
    dot.classList.toggle("active", index === activeEvidence);
    dot.setAttribute("aria-current", index === activeEvidence ? "true" : "false");
  });
};

function goToEvidence(index) {
  activeEvidence = (index + evidenceData.length) % evidenceData.length;
  updateCarousel();
}

prevEvidence.addEventListener("click", () => goToEvidence(activeEvidence - 1));
nextEvidence.addEventListener("click", () => goToEvidence(activeEvidence + 1));

timeline.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") {
    goToEvidence(activeEvidence - 1);
  }

  if (event.key === "ArrowRight") {
    goToEvidence(activeEvidence + 1);
  }
});

window.addEventListener("resize", updateCarousel);
updateCarousel();

const openLightbox = (src, title, alt) => {
  lightboxImage.src = src;
  lightboxImage.alt = alt || title || "Evidencia ampliada";
  lightboxTitle.textContent = title || "";
  lightbox.hidden = false;
  document.body.style.overflow = "hidden";
  lightboxClose.focus();
};

const closeLightbox = () => {
  lightbox.hidden = true;
  lightboxImage.src = "";
  document.body.style.overflow = "";
};

const revealItems = () => document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.16 }
);

revealItems().forEach((item) => observer.observe(item));

document.querySelectorAll("[data-lightbox]").forEach((trigger) => {
  trigger.addEventListener("click", () => {
    const image = trigger.querySelector("img");
    openLightbox(trigger.dataset.lightbox, trigger.dataset.title, image?.alt);
  });
});

navToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.addEventListener("click", (event) => {
  if (event.target.matches("a")) {
    navLinks.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  }
});

lightboxClose.addEventListener("click", closeLightbox);

lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) {
    closeLightbox();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !lightbox.hidden) {
    closeLightbox();
  }
});
