// Quiz Data with correct answers and justifications
const quizData = [
    {
        number: 1,
        question: "¿Cuál es la diferencia principal entre los elementos &lt;canvas&gt; y &lt;svg&gt; en HTML5?",
        options: [
            "Canvas es vectorial y SVG se basa en píxeles.",
            "Canvas se renderiza mediante scripts (píxel a píxel) y SVG es un formato basado en XML (vectorial).",
            "SVG no permite interactividad, mientras que Canvas sí.",
            "No hay diferencia, ambos se usan solo para imágenes estáticas."
        ],
        correct: 1,
        justification: "Canvas utiliza JavaScript para dibujar gráficos píxel por píxel, ideal para animaciones complejas y juegos. SVG es vectorial y escalable, perfecto para gráficos que necesitan mantener calidad en diferentes tamaños."
    },
    {
        number: 2,
        question: "Para asegurar que un contenido multimedia (como un video) sea responsivo y mantenga su relación de aspecto en CSS moderno, ¿qué propiedad es la más eficiente?",
        options: [
            "aspect-ratio",
            "width: 100% únicamente.",
            "float: left",
            "display: block"
        ],
        correct: 0,
        justification: "La propiedad CSS aspect-ratio permite mantener proporciones sin cálculos complicados, siendo la solución más moderna y eficiente."
    },
    {
        number: 3,
        question: "¿Qué atributo es indispensable en una etiqueta &lt;img&gt; para cumplir con los estándares de accesibilidad (WCAG)?",
        options: [
            "title",
            "id",
            "alt",
            'loading="lazy"'
        ],
        correct: 2,
        justification: "El atributo 'alt' es obligatorio según WCAG para describir imágenes a usuarios con lectores de pantalla, mejorando la accesibilidad web."
    },
    {
        number: 4,
        question: "Si necesitas realizar una animación compleja que requiere un control preciso de tiempos y estados intermedios, ¿cuál es la sintaxis correcta en CSS?",
        options: [
            "transition: all 2s;",
            "transform: rotate(90deg);",
            "Usar la etiqueta &lt;marquee&gt;.",
            "Definir un @keyframes y aplicarlo con animation."
        ],
        correct: 3,
        justification: "@keyframes permite definir estados intermedios de animación con control total sobre timing, easing y secuencias complejas."
    },
    {
        number: 5,
        question: "¿Cuál de los siguientes formatos de imagen es preferible para la web actualmente debido a su alta compresión y soporte de transparencia?",
        options: [
            "TIFF",
            "BMP",
            "WebP",
            "GIF de alta resolución"
        ],
        correct: 2,
        justification: "WebP ofrece mejor compresión que JPEG/PNG (hasta 30% menor tamaño), soporta transparencia y es ampliamente compatible con navegadores modernos."
    },
    {
        number: 6,
        question: "En el modelo de caja de CSS (Box Model), ¿qué propiedad define el espacio entre el contenido del elemento y su borde?",
        options: [
            "Margin",
            "Padding",
            "Border-spacing",
            "Outline"
        ],
        correct: 1,
        justification: "Padding es el espacio interno entre el contenido y el borde. Margin es el espacio externo fuera del borde."
    },
    {
        number: 7,
        question: "Al integrar video en una web mediante la etiqueta &lt;video&gt;, ¿qué atributo se utiliza para mostrar una imagen previa antes de que se reproduzca el video?",
        options: [
            "src",
            "preload",
            "poster",
            "thumbnail"
        ],
        correct: 2,
        justification: "El atributo 'poster' especifica la imagen que se muestra antes de reproducir el video, mejorando la experiencia de usuario."
    },
    {
        number: 8,
        question: "¿Para qué se utiliza el elemento &lt;picture&gt; en HTML5?",
        options: [
            "Para crear galerías de fotos automáticas.",
            "Para ofrecer diferentes versiones de una imagen según el tamaño de pantalla o soporte de formato (Diseño de Imágenes Adaptables).",
            "Para insertar pies de foto a las imágenes.",
            "Es el reemplazo obligatorio de la etiqueta &lt;img&gt;."
        ],
        correct: 1,
        justification: "&lt;picture&gt; permite responsive images con múltiples fuentes según viewport, densidad de píxeles o formato soportado (WebP, AVIF)."
    },
    {
        number: 9,
        question: "¿Qué unidad de medida en CSS se adapta mejor a la creación de tipografía fluida y accesible?",
        options: [
            "px (píxeles)",
            "pt (puntos)",
            "rem / em",
            "cm (centímetros)"
        ],
        correct: 2,
        justification: "rem/em son relativas y respetan preferencias de tamaño de fuente del usuario, mejorando accesibilidad. rem se basa en root, em en elemento padre."
    },
    {
        number: 10,
        question: "¿Cuál es la función principal de las \"Media Queries\" en el desarrollo multimedia?",
        options: [
            "Optimizar el SEO de los videos.",
            "Conectar la web con redes sociales.",
            "Aplicar diferentes estilos CSS dependiendo de las características del dispositivo (ancho, resolución, orientación).",
            "Medir el tiempo que un usuario ve un video."
        ],
        correct: 2,
        justification: "Media queries son fundamentales para responsive design, permitiendo adaptar diseño según viewport, orientación, densidad de pantalla, etc."
    }
];

// Initialize quiz
let userAnswers = new Array(quizData.length).fill(null);
let quizSubmitted = false;

function initQuiz() {
    const quizContainer = document.getElementById('quizContainer');
    
    quizData.forEach((q, index) => {
        const questionDiv = document.createElement('div');
        questionDiv.className = 'quiz-question';
        questionDiv.innerHTML = `
            <div class="question-number">${q.number}</div>
            <div class="question-text">${q.question}</div>
            <div class="options" data-question="${index}">
                ${q.options.map((option, optIndex) => `
                    <div class="option" data-option="${optIndex}">
                        <input type="radio" id="q${index}_opt${optIndex}" name="q${index}" value="${optIndex}">
                        <label for="q${index}_opt${optIndex}">${option}</label>
                    </div>
                `).join('')}
            </div>
        `;
        
        quizContainer.appendChild(questionDiv);
    });
    
    // Add event listeners
    document.querySelectorAll('.options').forEach(optionsDiv => {
        optionsDiv.addEventListener('change', handleAnswer);
    });
    
    // Add submit button
    const submitButton = document.createElement('button');
    submitButton.className = 'submit-quiz-btn';
    submitButton.textContent = 'Evaluar Respuestas';
    submitButton.style.cssText = `
        display: block;
        margin: 2rem auto;
        padding: 1rem 3rem;
        background: var(--accent);
        color: var(--white);
        border: none;
        border-radius: 50px;
        font-size: 1.125rem;
        font-weight: 700;
        cursor: pointer;
        transition: all 0.3s ease;
        box-shadow: 0 4px 15px rgba(212, 175, 55, 0.3);
    `;
    submitButton.addEventListener('click', submitQuiz);
    submitButton.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.05)';
        this.style.boxShadow = '0 6px 20px rgba(212, 175, 55, 0.4)';
    });
    submitButton.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
        this.style.boxShadow = '0 4px 15px rgba(212, 175, 55, 0.3)';
    });
    
    quizContainer.appendChild(submitButton);
}

function handleAnswer(e) {
    if (quizSubmitted) return;
    
    const questionIndex = parseInt(e.target.closest('.options').dataset.question);
    const selectedOption = parseInt(e.target.value);
    
    userAnswers[questionIndex] = selectedOption;
}

function submitQuiz() {
    if (quizSubmitted) return;
    
    // Check if all questions are answered
    const unanswered = userAnswers.filter(a => a === null).length;
    if (unanswered > 0) {
        alert(`Por favor responde todas las preguntas. Faltan ${unanswered} pregunta(s).`);
        return;
    }
    
    quizSubmitted = true;
    
    // Calculate score
    let score = 0;
    quizData.forEach((q, index) => {
        if (userAnswers[index] === q.correct) {
            score++;
        }
    });
    
    // Show correct/incorrect answers with justifications
    document.querySelectorAll('.options').forEach((optionsDiv, qIndex) => {
        const correctOption = quizData[qIndex].correct;
        const userOption = userAnswers[qIndex];
        
        optionsDiv.querySelectorAll('.option').forEach((optionDiv, optIndex) => {
            const input = optionDiv.querySelector('input');
            input.disabled = true;
            
            if (optIndex === correctOption) {
                optionDiv.classList.add('correct');
            } else if (optIndex === userOption && userOption !== correctOption) {
                optionDiv.classList.add('incorrect');
            }
        });
        
        // Add justification below the options
        const justificationDiv = document.createElement('div');
        justificationDiv.className = 'justification';
        justificationDiv.innerHTML = `
            <div class="justification-header">
                ${userOption === correctOption ? '✅ ¡Correcto!' : '❌ Respuesta incorrecta'}
            </div>
            <div class="justification-content">
                <strong>Justificación:</strong> ${quizData[qIndex].justification}
            </div>
        `;
        optionsDiv.parentElement.appendChild(justificationDiv);
    });
    
    // Hide submit button
    document.querySelector('.submit-quiz-btn').style.display = 'none';
    
    // Show results
    const resultsDiv = document.getElementById('quizResults');
    const scoreNumber = document.getElementById('scoreNumber');
    const resultsMessage = document.getElementById('resultsMessage');
    
    scoreNumber.textContent = score;
    
    let message = '';
    if (score === 10) {
        message = '¡Perfecto! Dominas completamente los fundamentos de HTML5, CSS3 y multimedia web. 🎉';
    } else if (score >= 8) {
        message = '¡Excelente trabajo! Tienes un conocimiento sólido de las tecnologías web modernas. 🌟';
    } else if (score >= 6) {
        message = 'Buen desempeño. Conoces las bases pero hay áreas que puedes reforzar. 💪';
    } else {
        message = 'Hay oportunidad de mejora. Te recomiendo repasar los conceptos fundamentales. 📚';
    }
    
    resultsMessage.textContent = message;
    resultsDiv.style.display = 'block';
    
    // Show answer key section
    setTimeout(() => {
        document.getElementById('answerKey').style.display = 'block';
    }, 500);
    
    // Scroll to results
    resultsDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

// Tab functionality
function initTabs() {
    const tabButtons = document.querySelectorAll('.tab-button');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const tabName = button.dataset.tab;
            
            // Remove active class from all buttons and contents
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            
            // Add active class to clicked button and corresponding content
            button.classList.add('active');
            document.getElementById(`${tabName}-tab`).classList.add('active');
        });
    });
}

// Smooth scroll for navigation
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offset = 80; // Navbar height
                const targetPosition = target.offsetTop - offset;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Navbar scroll effect
function initNavbar() {
    const nav = document.getElementById('nav');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });
}

// Scroll animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe elements that should animate on scroll
    document.querySelectorAll('.analysis-card, .proposal-card, .optimization-item').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease';
        observer.observe(el);
    });
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    initQuiz();
    initTabs();
    initSmoothScroll();
    initNavbar();
    initScrollAnimations();
    
    // Add scroll to top on scroll indicator click
    const scrollIndicator = document.querySelector('.scroll-indicator');
    if (scrollIndicator) {
        scrollIndicator.addEventListener('click', () => {
            document.querySelector('#quiz').scrollIntoView({ behavior: 'smooth' });
        });
    }
});

// Add some interactive particles effect on hero (optional)
function createParticles() {
    const hero = document.querySelector('.hero');
    const particlesCount = 20;
    
    for (let i = 0; i < particlesCount; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'absolute';
        particle.style.width = Math.random() * 4 + 2 + 'px';
        particle.style.height = particle.style.width;
        particle.style.background = 'rgba(212, 175, 55, 0.3)';
        particle.style.borderRadius = '50%';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animation = `float ${Math.random() * 10 + 10}s ease-in-out infinite`;
        particle.style.animationDelay = Math.random() * 5 + 's';
        
        hero.appendChild(particle);
    }
    
    // Add float animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes float {
            0%, 100% {
                transform: translate(0, 0);
            }
            25% {
                transform: translate(20px, -20px);
            }
            50% {
                transform: translate(-20px, 20px);
            }
            75% {
                transform: translate(20px, 20px);
            }
        }
    `;
    document.head.appendChild(style);
}

// Call createParticles after DOM is loaded
document.addEventListener('DOMContentLoaded', createParticles);