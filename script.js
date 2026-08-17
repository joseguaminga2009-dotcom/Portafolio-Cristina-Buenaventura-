/* =========================================
   PORTAFOLIO
   CRISTINA THAIS BUENAVENTURA
========================================= */


/* =========================================
   MENÚ RESPONSIVE
========================================= */

const menuBtn =
    document.getElementById("menuBtn");

const navMenu =
    document.getElementById("navMenu");


menuBtn.addEventListener("click", () => {

    navMenu.classList.toggle("active");

});


/* Cerrar menú */

const menuLinks =
    document.querySelectorAll(".nav-menu a");


menuLinks.forEach(link => {

    link.addEventListener("click", () => {

        navMenu.classList.remove("active");

    });

});


/* =========================================
   ANIMACIÓN AL HACER SCROLL
========================================= */

const elements =
    document.querySelectorAll(".reveal");


const observer =
    new IntersectionObserver(

        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("active");

                    observer.unobserve(
                        entry.target
                    );

                }

            });

        },

        {
            threshold: 0.15
        }

    );


elements.forEach(element => {

    observer.observe(element);

});


/* =========================================
   BARRAS DE HABILIDADES
========================================= */

const skillsSection =
    document.getElementById("habilidades");


const progressBars =
    document.querySelectorAll(".progress-bar");


const skillsObserver =
    new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    progressBars.forEach(bar => {

                        const progress =
                            bar.dataset.progress;

                        bar.style.width =
                            progress + "%";

                    });


                    skillsObserver.disconnect();

                }

            });

        },

        {
            threshold: 0.25
        }

    );


skillsObserver.observe(
    skillsSection
);


/* =========================================
   AÑO AUTOMÁTICO
========================================= */

const year =
    document.getElementById("year");


year.textContent =
    new Date().getFullYear();



/* =========================================
   EFECTO DE ESCRITURA
========================================= */

const typing =
    document.getElementById("typing");


const text =
    "Profesional de la Marina del Ecuador";


typing.textContent = "";


let position = 0;


function writeText() {

    if (position < text.length) {

        typing.textContent +=
            text.charAt(position);

        position++;

        setTimeout(
            writeText,
            50
        );

    }

}


setTimeout(
    writeText,
    700
);



/* =========================================
   EFECTO DEL HEADER
========================================= */

const header =
    document.querySelector(".header");


window.addEventListener(
    "scroll",
    () => {

        if (window.scrollY > 50) {

            header.style.boxShadow =
                "0 10px 30px rgba(0,0,0,.3)";

        } else {

            header.style.boxShadow =
                "none";

        }

    }
);



/* =========================================
   EFECTO PARALLAX DE TARJETA
========================================= */

const card =
    document.querySelector(".naval-card");


document.addEventListener(
    "mousemove",
    event => {

        if (window.innerWidth < 900) {
            return;
        }


        const x =
            (window.innerWidth / 2 -
             event.clientX) / 100;


        const y =
            (window.innerHeight / 2 -
             event.clientY) / 100;


        card.style.transform =
            `translate(${x}px, ${y}px)`;

    }
);



/* =========================================
   CONSOLA
========================================= */

console.log(
    "================================"
);

console.log(
    "PORTAFOLIO PROFESIONAL"
);

console.log(
    "Cristina Thais Buenaventura"
);

console.log(
    "Marina del Ecuador"
);

console.log(
    "Proyección profesional: 2036"
);

console.log(
    "Honor • Disciplina • Servicio"
);

console.log(
    "================================"
);