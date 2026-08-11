// ==========================================
// MOBILE MENU
// ==========================================

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {
    navLinks.classList.toggle("active");
});


// Close mobile menu after clicking a link

document.querySelectorAll(".nav-links a").forEach(function (link) {

    link.addEventListener("click", function () {
        navLinks.classList.remove("active");
    });

});


// ==========================================
// SCROLL REVEAL ANIMATION
// ==========================================

const observer = new IntersectionObserver(
    function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

                observer.unobserve(entry.target);

            }

        });

    },
    {
        threshold: 0.12
    }
);


document.querySelectorAll(".reveal").forEach(function (element) {

    observer.observe(element);

});


// ==========================================
// AUTOMATIC COPYRIGHT YEAR
// ==========================================

document.getElementById("year").textContent =
    new Date().getFullYear();


// ==========================================
// CONTACT FORM
// ==========================================

const contactForm =
    document.getElementById("contactForm");

contactForm.addEventListener(
    "submit",
    function (event) {

        event.preventDefault();

        const name =
            document.getElementById("name").value.trim();

        const email =
            document.getElementById("email").value.trim();

        const message =
            document.getElementById("message").value.trim();


        const subject =
            encodeURIComponent(
                "Portfolio Contact — " + name
            );


        const body =
            encodeURIComponent(
`Hi Navadeep,

My name is ${name}.

Email: ${email}

Message:

${message}

Regards,
${name}`
            );


        window.location.href =
            "mailto:nava8deep@gmail.com" +
            "?subject=" +
            subject +
            "&body=" +
            body;

    }
);
