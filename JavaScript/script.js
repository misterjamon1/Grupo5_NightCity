const imagen = document.getElementById('logo');
        imagen.addEventListener('mouseenter', () =>{
            imagen.style.transition = '0.3s'
            imagen.style.transform = 'scale(1.2)';
        });

    imagen.addEventListener('mouseleave', () => {
        imagen.style.transform = 'scale(1)';
    })

const links = document.querySelectorAll('.nav-item'); 
    links.forEach((links) => {
        links.addEventListener('mouseenter', () =>{
            links.style.transition = '0.3s'
            links.style.transform = 'scale(1.2) translateX(10px)';

        });
    });
    links.forEach((links) =>{
        links.addEventListener('mouseleave', () => {
        links.style.transform = 'scale(1) translateX(0px)';
    })
});
const imagenesLugares = document.querySelectorAll('#lugares figure img, #barrios figure img');

const visor = document.createElement('div');
visor.id = 'visor-imagen';

const imagenGrande = document.createElement('img');

const botonCerrar = document.createElement('button');
botonCerrar.id = 'cerrar-visor';
botonCerrar.textContent = 'x';

visor.appendChild(botonCerrar);
visor.appendChild(imagenGrande);

document.body.appendChild(visor);

imagenesLugares.forEach((imagen) => {
    imagen.style.cursor = 'pointer';

    imagen.addEventListener('click', () => {
        imagenGrande.src = imagen.src;
        imagenGrande.alt = imagen.alt;

        visor.style.display = 'flex';
    });
});

botonCerrar.addEventListener('click', () => {
    visor.style.display = 'none';
});

visor.addEventListener('click', (evento) => {
    if (evento.target === visor) {
        visor.style.display = 'none';
    }
});

document.addEventListener('keydown', (evento) => {
    if (evento.key === 'Escape') {
        visor.style.display = 'none';
    }
});

/* VALIDACIÓN DEL FORMULARIO */
const formulario = document.getElementById("formulario");
const mensaje = document.getElementById("mensaje-formulario");
const desplegableCupos = document.getElementById("desplegableCupos");
let tiempoMensaje;
let tiempoDesaparicion;
if (formulario) {
    formulario.addEventListener("submit", function(event) {
        event.preventDefault();
        clearTimeout(tiempoMensaje);
        clearTimeout(tiempoDesaparicion);
        if (formulario.checkValidity()) {
            mensaje.innerHTML = '<i class="bi bi-check-circle-fill"></i> ¡Solicitud completada correctamente!';
            mensaje.style.color = "#55ead4";
            requestAnimationFrame(function() {
                mensaje.classList.add("mensaje-visible");
            });
            formulario.reset();
            campos.forEach(function(campo) {
                campo.classList.remove("campo-completo");
            });
            tiempoMensaje = setTimeout(function() {
                mensaje.classList.remove("mensaje-visible");
                tiempoDesaparicion = setTimeout(function() {
                    mensaje.textContent = "";
                }, 500);
            }, 5000);
        } else {
            mensaje.innerHTML = '<i class="bi bi-exclamation-triangle-fill"></i> Revisá los campos obligatorios.';
            mensaje.style.color = "#ff6b6b";
            requestAnimationFrame(function() {
                mensaje.classList.add("mensaje-visible");
            });
            if (!desplegableCupos.classList.contains("show")) {
                desplegableCupos.addEventListener(
                    "shown.bs.collapse",
                    function() {
                        formulario.reportValidity();
                    },
                    { once: true }
                );
                const abrirCupos = bootstrap.Collapse.getOrCreateInstance(
                    desplegableCupos,
                    { toggle: false }
                );
                abrirCupos.show();
            } else {
                formulario.reportValidity();
            }
        }
    });
}

/* CAMBIO DE COLOR DE LOS CAMPOS */
const campos = document.querySelectorAll(
    '#formulario input, #formulario textarea, #formulario select'
);
campos.forEach(function(campo) {
    function actualizarColor() { if (campo.value.trim() !== "") { campo.classList.add("campo-completo"); } else { campo.classList.remove("campo-completo"); } }
    campo.addEventListener("input", actualizarColor);
    campo.addEventListener("change", actualizarColor);
    actualizarColor();
});
const imagenesContacto = document.querySelectorAll('#medios-contacto figure img');

/* AMPLIACIÓN DE IMÁGENES DE CONTACTO */
imagenesContacto.forEach((imagen) => {
    imagen.style.cursor = 'pointer';
    imagen.addEventListener('click', () => {
        imagenGrande.src = imagen.src;
        imagenGrande.alt = imagen.alt;
        visor.style.display = 'flex';
    });
});

/* PUBLICIDAD EMERGENTE */

const publicidadOverlay = document.getElementById('publicidad-overlay');
const publicidadImg = document.getElementById('publicidad-img');
const cerrarPublicidad = document.getElementById('cerrar-publicidad');
const publicidadTitulo = document.getElementById('publicidad-titulo');
const publicidadEslogan = document.getElementById('publicidad-eslogan');
const publicidadJugar = document.getElementById('publicidad-jugar');

/* CONFIGURACIÓN DE LOS ANUNCIOS */
const anuncios = [
    {
        imagen: './img/publicidad/VelvetKingdom.jpg',
        titulo: 'Velvet <span>Kingdom</span>',
        eslogan: 'Every wish has a price.',
        tema: 'velvet-kingdom'
    },

    {
        imagen: './img/publicidad/IdolFever.jpg',
        titulo: 'Idol <span>Fever</span>',
        eslogan: 'Become their favorite.',
        tema: 'idol-fever'
    },

    {
        imagen: './img/publicidad/SummerSecrets.jpg',
        titulo: 'Summer <span>Secrets</span>',
        eslogan: 'Some memories stay forever.',
        tema: 'summer-secrets'
    },

    {
        imagen: './img/publicidad/PrivateConnection.jpg',
        titulo: 'Private <span>Connection</span>',
        eslogan: "You're her favorite notification.",
        tema: 'private-connection'
    },

    {
        imagen: './img/publicidad/NeonPulse.jpg',
        titulo: 'Neon <span>Pulse</span>',
        eslogan: 'Unlock a new sensation.',
        tema: 'neon-pulse'
    }
];

let ultimoAnuncio = -1;
let modalPendiente = null;

if (publicidadOverlay) {

    /* SELECCIONAR PUBLICIDAD ALEATORIA */
    function mostrarPublicidad() {
        let numeroAleatorio;

        do {
            numeroAleatorio = Math.floor(
                Math.random() * anuncios.length
            );
        } while (numeroAleatorio === ultimoAnuncio && anuncios.length > 1);

        ultimoAnuncio = numeroAleatorio;
        
        const anuncios = [
            {
                imagen: './img/Publicidad/VelvetKingdom.jpg',
                titulo: 'Velvet <span>Kingdom</span>',
                eslogan: 'Every wish has a price.',
                tema: 'velvet-kingdom'
            },
            {
                imagen: './img/Publicidad/IdolFever.jpg',
                titulo: 'Idol <span>Fever</span>',
                eslogan: 'Become their favorite.',
                tema: 'idol-fever'
            },
            {
                imagen: './img/Publicidad/SummerSecrets.jpg',
                titulo: 'Summer <span>Secrets</span>',
                eslogan: 'Some memories stay forever.',
                tema: 'summer-secrets'
            },
            {
                imagen: './img/Publicidad/PrivateConnection.jpg',
                titulo: 'Private <span>Connection</span>',
                eslogan: "You're her favorite notification.",
                tema: 'private-connection'
            },
            {
                imagen: './img/Publicidad/NeonPulse.jpg',
                titulo: 'Neon <span>Pulse</span>',
                eslogan: 'Unlock a new sensation.',
                tema: 'neon-pulse'
            }
        ];

        publicidadTitulo.innerHTML = anuncio.titulo;
        publicidadEslogan.textContent = anuncio.eslogan;

        /* ASIGNAR TEMA DE LA PUBLICIDAD */
        anuncios.forEach(function(anuncio) {
            publicidadOverlay.classList.remove(anuncio.tema);
        });
        publicidadOverlay.classList.add(anuncio.tema);

        /* CARGAR IMAGEN */
        publicidadImg.onload = function() {
            if (!publicidadOverlay.open) {
                publicidadOverlay.showModal();
            }
        };
        publicidadImg.onerror = function() {
            abrirModalPendiente();
        };
        publicidadImg.src = anuncio.imagen;
    }

    /* ABRIR EL POP-UP SOLICITADO */
    function abrirModalPendiente() {
        if (modalPendiente) {
            const modal = bootstrap.Modal.getOrCreateInstance(
                modalPendiente
            );
            modalPendiente = null;
            modal.show();
        }
    }

    /* INTERCEPTAR LOS BOTONES DE CONTACTO */
    const botonesPublicidad = document.querySelectorAll(
        '[data-bs-target="#modalEmergencias"], ' +
        '[data-bs-target="#modalTurismo"]'
    );
    botonesPublicidad.forEach(function(boton) {
        boton.addEventListener('click', function(evento) {
            evento.preventDefault();
            evento.stopPropagation();
            if (modalPendiente || publicidadOverlay.open) {
                return;
            }
            modalPendiente = document.querySelector(
                boton.getAttribute('data-bs-target')
            );
            mostrarPublicidad();
        });
    });

    /* CERRAR PUBLICIDAD */
    cerrarPublicidad.addEventListener('click', function() {
        publicidadOverlay.close();
    });

    /* ABRIR POP-UP DESPUÉS DE CERRAR LA PUBLICIDAD */
    publicidadOverlay.addEventListener('close', function() {
        abrirModalPendiente();
    });

    /* BOTÓN FREE TO PLAY */
    publicidadJugar.addEventListener('click', function() {
        publicidadOverlay.close();
    });
}