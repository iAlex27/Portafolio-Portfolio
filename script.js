const botonTema = document.getElementById("switch-tema");
const temaGuardado = localStorage.getItem("tema-preferido");

if(temaGuardado === "claro") {
    botonTema.checked = true;
}

botonTema.addEventListener("change", () => { 
    if (botonTema.checked) {
        localStorage.setItem("tema-preferido", "claro");
    } else {
        localStorage.setItem("tema-preferido", "oscuro");
    }
});

let idiomaActual = "ES";

const traducciones = {
    ES: {
        sobremi: "Sobre mí",
        estudios: "Estudios",
        habilidades: "Habilidades",
        proyectos: "Proyectos",
        contacto: "Contacto",
        sobremi_txt: "Estudiante de Ciencias de la Computación en la UCV, dispuesto y apasionado en aprender cosas nuevas, sobretodo entender la estructura y lógica de cualquier sistema. Aspiro en unos años ser un licenciado en Computación, con mención en Ing. en Software y desarrollador profesional.",
        ucv: "Universidad Central de Venezuela",
        licenciado_compu: "Licenciatura en Computación",
        certificado_py: "Certificado en Python",
        estadoUCV: "2025 - En curso",
        estadoAlgth: "2026 - En curso",
        tagAprendiendo: "Aprendiendo más habilidades...",
        titulo_prox: "Proximamente...",
        titulo_proyecto1: "Portafolio Web Personal",
        proyectosProx_txt: "¡Tu pana Alejandro está trabajando en más proyectos! Dame tiempo, poco a poco iré publicando más proyectos en esta sección que seguramente te impresionaran y te llamaran la atención. Gracias por tu paciencia y tiempo.",
        proyecto1_txt: "¡En este momento estás viendo mi primer proyecto personal! Fue el motor principal para sumergirme y entender de verdad la estructura de HTML5, los estilos modernos con CSS, y el encargado de la magia de cualquier web con JavaScript.",
        tag_desarrollando: "Desarrollando más proyectos",
        contacto_txt: "¿Tienes un proyecto en mente? ¡Hablemos! Y totalmente abierto a colaborar en proyectos.",
        escribeme: "Escríbeme",
        correo: "Correo",
        correo_txt: "Enviar correo",
        verPerfil: "Ver Perfil",
        footer: "©2026 - Desarrollado por Alejandro Carruyo",
        boton: "EN"
    },

    EN: {
        sobremi: "About me",
        estudios: "Education",
        habilidades: "Skills",
        proyectos: "Projects",
        contacto: "Contact",
        sobremi_txt: "Computer Science Student at Central University of Venezuela (UCV), willing and passionate about learning new stuff, specially understand the structure and logic of any system. I hope in a few years be a Bachelor of Science in Computer Science, with mention of Software Engineering and Professional developer.",
        ucv: "Central University of Venezuela (UCV)",
        licenciado_compu: "Bachelor of Science in Computer Science",
        certificado_py: "Python Certificate",
        estadoUCV: "2025 - Present",
        estadoAlgth: "2026 - Present",
        tagAprendiendo: "Learning more skills...",
        titulo_prox: "Coming soon...",
        titulo_proyecto1: "Personal Web Portfolio",
        proyectosProx_txt: "¡Your pal Alejandro is working in more projects! Give me some time, little by little I'll be publishing more projects in this section which surely will impress you or catch your attention. Thanks for your patience and time.",
        proyecto1_txt: "¡In this moment you're watching my first personal project! This was the main engine to dive in and understand truly the structure of HTML5, the modern styles with CSS, and the responsible of magic of any web with JavaScript.",
        tag_desarrollando: "Developing more projects",
        contacto_txt: "¿Have a project in mind? ¡Let's talk! And totally open to collaborate in projects.",
        escribeme: "Message me",
        correo: "Mail",
        correo_txt: "Send an email",
        verPerfil: "View Profile",
        footer: "©2026 - Developed by Alejandro Carruyo",
        boton: "ES"
    },
}

const botonIdioma = document.getElementById("cambiar-idioma");
const elementosTraducibles = document.querySelectorAll("[data-trad]");
function cambiarTexto(nuevoIdioma) {
    idiomaActual = nuevoIdioma;
    botonIdioma.textContent = traducciones[idiomaActual].boton;

    elementosTraducibles.forEach((elemento) => {
    const clave = elemento.dataset.trad;
    if (traducciones[idiomaActual][clave]) {
    elemento.textContent = traducciones[idiomaActual][clave];
    }
    });
}
    
    const IdiomaGuardado = localStorage.getItem("idioma-preferido");
    if (IdiomaGuardado === "EN") {
        cambiarTexto("EN");
    }

botonIdioma.addEventListener("click", () => {
    if(idiomaActual === "ES") {
        cambiarTexto("EN");
        localStorage.setItem("idioma-preferido", "EN");
    } else {
        cambiarTexto("ES");
        localStorage.setItem("idioma-preferido", "ES");
    }
});
