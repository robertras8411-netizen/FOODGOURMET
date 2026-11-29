/* =========================================
1. CONFIGURACIÓN GSAP
========================================= */

gsap.registerPlugin(ScrollTrigger);

const movimientoReducido = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

const esMovil = window.matchMedia(
    "(max-width: 700px)"
).matches;


/* =========================================
2. ANIMACIÓN DE BIENVENIDA
========================================= */

function animarHero() {

    const timeline = gsap.timeline({
        defaults: {
            ease: "power3.out"
        }
    });

    timeline

        .from(".hero-label", {
            opacity: 0,
            y: 25,
            duration: 1
        })

        .from(".hero-title", {
            opacity: 0,
            y: 70,
            duration: 1.3
        }, "-=0.5")

        .from(".hero-description", {
            opacity: 0,
            y: 25,
            duration: 1
        }, "-=0.7")

        .from(".hero-link", {
            opacity: 0,
            y: 20,
            duration: 0.8
        }, "-=0.5")

        .from(".hero-footer", {
            opacity: 0,
            duration: 1
        }, "-=0.4");

}


/* =========================================
3. ANIMACIÓN DE INTRODUCCIÓN
========================================= */

function animarIntroduccion() {

    gsap.from(".introduction .section-label", {

        opacity: 0,
        y: 30,
        duration: 1,

        scrollTrigger: {
            trigger: ".introduction",
            start: "top 75%"
        }

    });


    gsap.from(".introduction h2", {

        opacity: 0,
        y: 60,
        duration: 1.2,
        ease: "power3.out",

        scrollTrigger: {
            trigger: ".introduction",
            start: "top 70%"
        }

    });


    gsap.from(".introduction p", {

        opacity: 0,
        y: 30,
        duration: 1,
        stagger: 0.2,

        scrollTrigger: {
            trigger: ".introduction",
            start: "top 65%"
        }

    });

}


/* =========================================
4. EXPERIENCIA GASTRONÓMICA
========================================= */

function crearExperiencia() {

    const tarjetas = gsap.utils.toArray(".story-card");

    const ingredientes = gsap.utils.toArray(".ingredient");

    const imagen = document.querySelector(".dish-image");

    const progreso = document.querySelector(".progress-line");

    const etiquetaPaso = document.querySelector(".progress-label");

    const pasos = ["01", "02", "03", "04"];


    // Comprobar que existen los elementos.

    if (
        tarjetas.length < 4 ||
        !imagen ||
        !progreso
    ) {

        console.warn(
            "No se encontraron todos los elementos de la experiencia gastronómica."
        );

        return;

    }


    // En móviles mostramos las escenas sin pin ni animación por scroll.

    if (esMovil) {

        gsap.set(tarjetas, {
            clearProps: "all",
            autoAlpha: 1,
            y: 0
        });

        gsap.set(ingredientes, {
            clearProps: "all",
            autoAlpha: 1,
            scale: 1,
            y: 0
        });

        gsap.set(".story-progress", {
            display: "none"
        });

        gsap.set(".scroll-indicator", {
            display: "none"
        });

        return;

    }


    // Estado inicial de las tarjetas.

    gsap.set(tarjetas, {

        autoAlpha: 0,
        y: 35

    });


    gsap.set(tarjetas[0], {

        autoAlpha: 1,
        y: 0

    });


    // Estado inicial de los ingredientes.

    gsap.set(ingredientes, {

        autoAlpha: 0,
        y: 25,
        scale: 0.8

    });


    // Estado inicial de la fotografía.

    gsap.set(imagen, {

        scale: 1.15,
        rotation: -5,
        opacity: 0.65

    });


    // Línea de progreso.

    gsap.set(progreso, {

        scaleX: 0,
        transformOrigin: "left center"

    });


    // Timeline principal.

    const timeline = gsap.timeline({

        scrollTrigger: {

            trigger: ".experience",

            start: "top top",

            end: "+=3000",

            pin: ".experience-stage",

            scrub: 1,

            anticipatePin: 1,

            invalidateOnRefresh: true,

            onUpdate: function(self) {

                gsap.set(progreso, {

                    scaleX: self.progress

                });

                if (etiquetaPaso) {
                    const idx = Math.min(
                        pasos.length - 1,
                        Math.floor(self.progress * pasos.length)
                    );
                    etiquetaPaso.textContent = pasos[idx];
                }

            }

        }

    });


    // -------------------------------------
    // ESCENA 1: EL COMIENZO
    // -------------------------------------

    timeline.to(imagen, {

        scale: 1,

        rotation: 0,

        opacity: 1,

        duration: 1.5,

        ease: "power2.out"

    }, 0);


    // -------------------------------------
    // ESCENA 2: LOS INGREDIENTES
    // -------------------------------------

    timeline.to(tarjetas[0], {

        autoAlpha: 0,

        y: -35,

        duration: 0.6

    }, 1.2);


    timeline.to(ingredientes, {

        autoAlpha: 1,

        y: 0,

        scale: 1,

        stagger: 0.2,

        duration: 0.8,

        ease: "back.out(1.5)"

    }, 1.6);


    timeline.fromTo(tarjetas[1], {

        autoAlpha: 0,

        y: 35

    }, {

        autoAlpha: 1,

        y: 0,

        duration: 0.7

    }, 1.8);


    // -------------------------------------
    // ESCENA 3: LA TÉCNICA
    // -------------------------------------

    timeline.to(tarjetas[1], {

        autoAlpha: 0,

        y: -35,

        duration: 0.6

    }, 3.5);


    timeline.fromTo(tarjetas[2], {

        autoAlpha: 0,

        y: 35

    }, {

        autoAlpha: 1,

        y: 0,

        duration: 0.7

    }, 3.9);


    // Movimiento de la fotografía.

    timeline.to(imagen, {

        scale: 1.08,

        duration: 1,

        ease: "power1.inOut"

    }, 4);


    // -------------------------------------
    // ESCENA 4: EL TOQUE FINAL
    // -------------------------------------

    timeline.to(tarjetas[2], {

        autoAlpha: 0,

        y: -35,

        duration: 0.6

    }, 5.5);


    timeline.fromTo(tarjetas[3], {

        autoAlpha: 0,

        y: 35

    }, {

        autoAlpha: 1,

        y: 0,

        duration: 0.7

    }, 5.9);


    // -------------------------------------
    // RETIRAR INGREDIENTES
    // -------------------------------------

    timeline.to(ingredientes, {

        autoAlpha: 0,

        scale: 0.85,

        y: -15,

        stagger: 0.08,

        duration: 0.6

    }, 6.8);


    // -------------------------------------
    // FINAL DE LA EXPERIENCIA
    // -------------------------------------

    timeline.to(imagen, {

        scale: 1,

        rotation: 0,

        duration: 1,

        ease: "power2.out"

    }, 7.1);

}


/* =========================================
5. ANIMACIÓN AMBIENTAL DEL PLATILLO
========================================= */

function animarPlatilloAmbiental() {

    const plato = document.querySelector(
        ".dish-image-wrapper"
    );

    const fotoPlato = document.querySelector(
        ".dish-image"
    );

    const vapor = gsap.utils.toArray(
        ".dish-steam span"
    );

    const reflejo = document.querySelector(
        ".dish-glow"
    );


    if (!plato) {
        return;
    }


    // 1. Respiración / flotación térmica suave del plato.

    gsap.to(plato, {

        y: -11,

        duration: 3.1,

        repeat: -1,

        yoyo: true,

        ease: "sine.inOut"

    });


    // 2. Micro-respiración cálida sobre la textura del risotto.

    if (fotoPlato) {

        gsap.to(fotoPlato, {

            scale: 1.03,

            duration: 4.2,

            repeat: -1,

            yoyo: true,

            ease: "sine.inOut"

        });

    }


    // 3. Vapor orgánico ascendente con deriva lateral suave.

    vapor.forEach((linea, indice) => {

        const derivaX = (indice % 2 === 0 ? -1 : 1) * (12 + indice * 4);
        const duracion = 3.2 + indice * 0.55;

        gsap.fromTo(linea, {

            opacity: 0,

            x: 0,

            y: 25,

            scale: 0.72

        }, {

            opacity: 0.75,

            x: derivaX,

            y: -95,

            scale: 1.45,

            duration: duracion,

            repeat: -1,

            delay: indice * 0.75,

            ease: "sine.out",

            repeatDelay: 0.2,

            onRepeat: function() {

                gsap.set(linea, {

                    x: 0,

                    y: 25,

                    opacity: 0,

                    scale: 0.72

                });

            }

        });

    });


    // 4. Un reflejo luminoso cálido recorre el plato.

    if (reflejo) {

        gsap.to(reflejo, {

            opacity: 0.8,

            backgroundPosition: "100% 100%",

            duration: 2.8,

            repeat: -1,

            repeatDelay: 1.6,

            ease: "sine.inOut",

            yoyo: true

        });

    }


    // 5. Movimiento interactivo con el ratón.

    if (
        window.matchMedia(
            "(hover: hover) and (pointer: fine)"
        ).matches
    ) {

        plato.addEventListener("mousemove", (evento) => {

            const rect = plato.getBoundingClientRect();

            const x = evento.clientX - rect.left;

            const y = evento.clientY - rect.top;

            const centroX = rect.width / 2;

            const centroY = rect.height / 2;

            const movimientoX =
                ((y - centroY) / centroY) * -5;

            const movimientoY =
                ((x - centroX) / centroX) * 5;


            gsap.to(plato, {

                rotationX: movimientoX,

                rotationY: movimientoY,

                duration: 0.45,

                ease: "power2.out"

            });

        });


        // Regresar a la posición normal.

        plato.addEventListener("mouseleave", () => {

            gsap.to(plato, {

                rotationX: 0,

                rotationY: 0,

                duration: 0.8,

                ease: "power2.out"

            });

        });

    }

}


/* =========================================
6. PRESENTACIÓN FINAL
========================================= */

function animarPresentacionFinal() {

    gsap.from(".final-image", {

        opacity: 0,

        x: -70,

        duration: 1.2,

        ease: "power3.out",

        scrollTrigger: {

            trigger: ".final-section",

            start: "top 70%"

        }

    });


    gsap.from(".final-content .section-label", {

        opacity: 0,

        y: 20,

        duration: 0.8,

        scrollTrigger: {

            trigger: ".final-content",

            start: "top 75%"

        }

    });


    gsap.from(".final-content h2", {

        opacity: 0,

        y: 50,

        duration: 1.1,

        scrollTrigger: {

            trigger: ".final-content",

            start: "top 70%"

        }

    });


    gsap.from(".final-description", {

        opacity: 0,

        y: 25,

        duration: 1,

        scrollTrigger: {

            trigger: ".final-content",

            start: "top 65%"

        }

    });


    gsap.from(".dish-details div", {

        opacity: 0,

        y: 25,

        stagger: 0.2,

        duration: 0.8,

        scrollTrigger: {

            trigger: ".dish-details",

            start: "top 85%"

        }

    });


    gsap.from(".reserve-button", {

        opacity: 0,

        y: 25,

        duration: 0.8,

        scrollTrigger: {

            trigger: ".reserve-button",

            start: "top 90%"

        }

    });

}


/* =========================================
7. MOVIMIENTO DEL INDICADOR
========================================= */

function animarIndicador() {

    const indicador = document.querySelector(
        ".scroll-indicator span"
    );

    if (!indicador) {
        return;
    }


    gsap.to(indicador, {

        y: 8,

        repeat: -1,

        yoyo: true,

        duration: 0.7,

        ease: "power1.inOut"

    });

}


/* =========================================
8. MENÚ RESPONSIVE
========================================= */

function configurarMenu() {

    const boton = document.querySelector(
        ".menu-toggle"
    );

    const navegacion = document.querySelector(
        ".navigation"
    );


    if (!boton || !navegacion) {
        return;
    }


    // Abrir y cerrar el menú.

    boton.addEventListener("click", () => {

        const abierto = navegacion.classList.toggle(
            "active"
        );

        boton.setAttribute(
            "aria-expanded",
            String(abierto)
        );

    });


    // Cerrar el menú al seleccionar una opción.

    document.querySelectorAll(
        ".navigation a"
    ).forEach(enlace => {

        enlace.addEventListener("click", () => {

            navegacion.classList.remove("active");

            boton.setAttribute(
                "aria-expanded",
                "false"
            );

        });

    });

}


/* =========================================
9. MOVIMIENTO REDUCIDO
========================================= */

function configurarMovimientoReducido() {

    if (!movimientoReducido) {
        return;
    }


    // Mostrar los elementos sin animaciones.

    gsap.set([

        ".hero-label",
        ".hero-title",
        ".hero-description",
        ".hero-link",
        ".hero-footer",

        ".introduction .section-label",
        ".introduction h2",
        ".introduction p",

        ".final-image",
        ".final-content .section-label",
        ".final-content h2",
        ".final-description",

        ".dish-details div",
        ".reserve-button"

    ], {

        clearProps: "all"

    });


    // Eliminar el espacio reservado para el pin.

    gsap.set(".experience", {

        height: "auto"

    });


    // Mostrar todas las tarjetas narrativas.

    gsap.set(".experience-stage", {

        height: "auto",

        minHeight: "0",

        overflow: "visible"

    });


    gsap.set(".story-content", {

        width: "84%",

        height: "auto",

        margin: "0 auto",

        padding: "50px 0",

        clearProps: "transform"

    });


    gsap.set(".story-card", {

        position: "relative",

        top: "auto",

        bottom: "auto",

        left: "auto",

        width: "100%",

        height: "auto",

        margin: "0 0 65px",

        autoAlpha: 1,

        y: 0,

        display: "block"

    });


    // Mostrar los ingredientes.

    gsap.set(".ingredient", {

        autoAlpha: 1,

        clearProps: "transform"

    });


    // Evitar superposiciones de elementos decorativos.

    gsap.set(".ingredients", {

        position: "relative",

        top: "auto",

        right: "auto",

        width: "84%",

        height: "auto",

        margin: "0 auto",

        transform: "none"

    });


    // Mostrar la fotografía en el flujo normal.

    gsap.set(".dish-visual", {

        position: "relative",

        top: "auto",

        right: "auto",

        bottom: "auto",

        width: "75%",

        maxWidth: "450px",

        margin: "30px auto 70px",

        transform: "none"

    });


    // Ocultar indicadores que dependen del scroll.

    gsap.set(".story-progress", {

        display: "none"

    });


    gsap.set(".scroll-indicator", {

        display: "none"

    });


    // Dejar el plato sin transformaciones animadas.

    gsap.set(".dish-image-wrapper", {

        clearProps: "transform"

    });

}


/* =========================================
10. INICIALIZACIÓN
========================================= */

function iniciarExperiencia() {

    // Configurar el menú.

    configurarMenu();


    // Comprobar movimiento reducido.

    if (movimientoReducido) {

        configurarMovimientoReducido();

        return;

    }


    // Ejecutar animaciones.

    animarHero();

    animarIntroduccion();

    crearExperiencia();

    animarPlatilloAmbiental();

    animarPresentacionFinal();

    animarIndicador();


    // Actualizar posiciones de ScrollTrigger.

    ScrollTrigger.refresh();

}


/* =========================================
11. CARGA DEL DOCUMENTO
========================================= */

document.addEventListener(
    "DOMContentLoaded",
    iniciarExperiencia
);


window.addEventListener("load", () => {

    if (!movimientoReducido) {

        ScrollTrigger.refresh();

    }

});