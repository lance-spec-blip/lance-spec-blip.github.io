const projectsData = [
    {
        title: "Single-Qubit Gate & Bloch Sphere Simulator (Sample)",
        description: "Interactive qubit model prototype demonstrating Pauli-X, Z, and Hadamard gate rotations on qubit state vectors.",
        image: "images/work-1.jpg",
        alt: "Abstract Bloch sphere superposition representation with various glowing blue dots on a spherical surface.",
        link: "https://github.com/lance-spec-blip",
        tag: "Quantum Computing · Python"
    },
    {
        title: "Spectroscopy Analyzer (Sample)",
        description: "Data processing script for calculating error, linear regressions, and spectral peak assignments from chemistry lab datasets.",
        image: "images/work-2.jpg",
        alt: "Prism splitting a beam of white light into its visible rainbow color components.",
        link: "https://github.com/lance-spec-blip",
        tag: "Physical Chemistry · Data Analysis"
    },
    {
        title: "Accessible Scientific Portfolio Website",
        description: "Mobile-first, keyboard-navigable portfolio built with accessible features.",
        image: "images/work-3.jpg",
        alt: "Light-blue, glass-material abstract model of a molecule.",
        link: "https://github.com/lance-spec-blip",
        tag: "HTML5 · CSS3 · JavaScript"
    }
];

function loadProjectsFromJSON(defaultProjects) {
    const serializedProjects = JSON.stringify(defaultProjects);
    localStorage.setItem("lancePortfolioProjects", serializedProjects);

    const storedJson = localStorage.getItem("lancePortfolioProjects");
    const parsedProjects = JSON.parse(storedJson);
    return parsedProjects;
}

function renderProjects(projectList) {
    const workListContainer = document.getElementById("work-list");
    if (!workListContainer) return;

    workListContainer.innerHTML = "";

    for (const project of projectList) {
        const card = document.createElement("article");
        card.className = "work";

        card.innerHTML = `
            <img src="${project.image}" width="650" height="100" alt="${project.alt}" loading="lazy">
            <div class="layer">
                <h3>${project.title}</h3>
                <p>${project.description}</p>
                <p><strong>${project.tag}</strong></p>
                <a href="${project.link}" target="_blank" rel="noopener noreferrer" aria-label="View ${project.title} on GitHub">
                    <i class="fa-solid fa-up-right-from-square" aria-hidden="true"></i>
                </a>
            </div>
        `;

        workListContainer.appendChild(card);
    }
}

/* ========================================================= About Me Tabs ========================================================= */
function opentab(event, tabname) {
    const tablinks = document.getElementsByClassName("tab-links");
    const tabcontents = document.getElementsByClassName("tab-contents");

    for (const tablink of tablinks) {
        tablink.classList.remove("active-link");
        tablink.setAttribute("aria-selected", "false");
    }
    for (const tabcontent of tabcontents) {
        tabcontent.classList.remove("active-tab");
    }

    event.currentTarget.classList.add("active-link");
    event.currentTarget.setAttribute("aria-selected", "true");
    document.getElementById(tabname).classList.add("active-tab");
}

/* ========================================================= Form Validation ========================================================= */
function showFieldError(inputEl, errorEl, message) {
    if (inputEl) {
        inputEl.classList.add("input-invalid");
        inputEl.setAttribute("aria-invalid", "true");
    }
    if (errorEl) {
        errorEl.textContent = message;
    }
}

function clearFieldError(inputEl, errorEl) {
    if (inputEl) {
        inputEl.classList.remove("input-invalid");
        inputEl.removeAttribute("aria-invalid");
    }
    if (errorEl) {
        errorEl.textContent = "";
    }
}
/* ========================================================= Interactive Features ========================================================= */
document.addEventListener("DOMContentLoaded", function () {
    // 1. Render Projects via JSON stringify/parse + loop
    const loadedProjects = loadProjectsFromJSON(projectsData);
    renderProjects(loadedProjects);

    // 2. Accessible Mobile Dropdown Menu
    const menuToggle = document.getElementById("menu-toggle");
    const sideMenu = document.getElementById("sidemenu");

    if (menuToggle && sideMenu) {
        menuToggle.addEventListener("click", function () {
            const isOpen = sideMenu.classList.toggle("open");
            menuToggle.setAttribute("aria-expanded", String(isOpen));
        });

        // Close mobile dropdown when a navigation link is clicked
        const navLinks = sideMenu.querySelectorAll("a");
        for (const link of navLinks) {
            link.addEventListener("click", function () {
                sideMenu.classList.remove("open");
                menuToggle.setAttribute("aria-expanded", "false");
            });
        }

        // Allow Escape key to close the mobile menu cleanly
        document.addEventListener("keydown", function (event) {
            if (event.key === "Escape" && sideMenu.classList.contains("open")) {
                sideMenu.classList.remove("open");
                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.focus();
            }
        });
    }

    // 3. Dark / Light Theme Toggle
    const themeToggle = document.getElementById("theme-toggle");
    let savedTheme = localStorage.getItem("portfolioTheme");

    function applyTheme(theme) {
        if (theme === "light") {
            document.body.classList.add("light-mode");
            themeToggle.innerHTML = '<i class="fa-solid fa-moon" aria-hidden="true"></i> Dark Mode';
            themeToggle.setAttribute("aria-label", "Switch to dark mode");
        } else {
            document.body.classList.remove("light-mode");
            themeToggle.innerHTML = '<i class="fa-solid fa-sun" aria-hidden="true"></i> Light Mode';
            themeToggle.setAttribute("aria-label", "Switch to light mode");
        }
    }

    if (themeToggle) {
        applyTheme(savedTheme || "dark");

        themeToggle.addEventListener("click", function () {
            const isLight = document.body.classList.contains("light-mode");
            const nextTheme = isLight ? "dark" : "light";
            localStorage.setItem("portfolioTheme", nextTheme);
            applyTheme(nextTheme);
        });
    }

    // 4. Contact Form Validation & Personalized Confirmation
    const contactForm = document.getElementById("contact-form");
    const formFeedback = document.getElementById("form-feedback");

    if (contactForm) {
        contactForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const nameInput = document.getElementById("full-name");
            const emailInput = document.getElementById("email");
            const topicSelect = document.getElementById("topic");
            const messageInput = document.getElementById("message");
            const consentCheckbox = document.getElementById("consent");

            const nameError = document.getElementById("name-error");
            const emailError = document.getElementById("email-error");
            const topicError = document.getElementById("topic-error");
            const messageError = document.getElementById("message-error");
            const consentError = document.getElementById("consent-error");

            let isValid = true;

            // Validate Name
            const nameVal = nameInput.value.trim();
            const nameRegex = /^[A-Za-z\s'-]{2,60}$/;
            if (nameVal === "") {
                showFieldError(nameInput, nameError, "Please enter your full name.");
                isValid = false;
            } else if (!nameRegex.test(nameVal)) {
                showFieldError(nameInput, nameError, "Name must be 2–60 characters using letters, spaces, hyphens, or apostrophes.");
                isValid = false;
            } else {
                clearFieldError(nameInput, nameError);
            }

            // Validate Email
            const emailVal = emailInput.value.trim();
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (emailVal === "") {
                showFieldError(emailInput, emailError, "Please enter your email address.");
                isValid = false;
            } else if (!emailRegex.test(emailVal)) {
                showFieldError(emailInput, emailError, "Please enter a valid email address (e.g., name@example.com).");
                isValid = false;
            } else {
                clearFieldError(emailInput, emailError);
            }

            // Validate Topic Dropdown
            if (topicSelect.value === "") {
                showFieldError(topicSelect, topicError, "Please select an inquiry topic from the list.");
                isValid = false;
            } else {
                clearFieldError(topicSelect, topicError);
            }

            // Validate Message
            const messageVal = messageInput.value.trim();
            if (messageVal.length < 15) {
                showFieldError(messageInput, messageError, "Please enter a message with at least 15 characters.");
                isValid = false;
            } else {
                clearFieldError(messageInput, messageError);
            }

            // Validate Consent Checkbox
            if (!consentCheckbox.checked) {
                showFieldError(consentCheckbox, consentError, "Please check the box confirming no sensitive personal data is included.");
                isValid = false;
            } else {
                clearFieldError(consentCheckbox, consentError);
            }

            // Display overall feedback
            if (!isValid) {
                formFeedback.className = "form-feedback error";
                formFeedback.textContent = "Please fix the highlighted errors above before submitting.";
                return;
            }

            const selectedReply = document.querySelector('input[name="replyMethod"]:checked').value;
            const topicLabel = topicSelect.options[topicSelect.selectedIndex].text;

            formFeedback.className = "form-feedback success";
            formFeedback.textContent = `Thank you, ${nameVal}! Your message regarding "${topicLabel}" has been validated. I will follow up via ${selectedReply} (${emailVal}) soon.`;

            contactForm.reset();
        });
    }
});