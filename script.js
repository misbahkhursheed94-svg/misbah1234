
// Product Button Function

function buy(product) {
    alert("Thank you for choosing " + product + "!");
}

// Contact Form Function

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = contactForm.querySelector(
        'input[type="text"]'
    ).value;

    alert("Thank you " + name + "! Your message has been received.");

    contactForm.reset();
});

// Navbar Smooth Scrolling

document.querySelectorAll('nav a').forEach(link => {

    link.addEventListener('click', function(event) {

        const target = document.querySelector(
            this.getAttribute('href')
        );

        if (target) {
            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth"
            });
        }

    });

});

// Welcome Message

console.log("Welcome to GlowCare Skincare Website!");
