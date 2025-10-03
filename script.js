/* cspell:disable */
// Smooth scrolling para navegação
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        const targetSection = document.getElementById(targetId);

        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }

        // Fechar sidebar no mobile após navegação
        if (window.innerWidth <= 768) {
            sidebar.classList.remove('active');
        }
    });
});

// Carrosséis automáticos
class Carousel {
    constructor(carouselId) {
        this.carousel = document.getElementById(carouselId);
        this.inner = this.carousel.querySelector('.carousel-inner');
        this.prevBtn = this.carousel.querySelector('.prev');
        this.nextBtn = this.carousel.querySelector('.next');
        this.currentIndex = 0;
        this.autoPlayInterval = null;

        this.init();
    }

    init() {
        this.updateCarousel();
        this.startAutoPlay();

        this.prevBtn.addEventListener('click', () => {
            this.prev();
            this.resetAutoPlay();
        });

        this.nextBtn.addEventListener('click', () => {
            this.next();
            this.resetAutoPlay();
        });

        // Pausar autoplay no hover
        this.carousel.addEventListener('mouseenter', () => this.stopAutoPlay());
        this.carousel.addEventListener('mouseleave', () => this.startAutoPlay());
    }

    updateCarousel() {
        const translateX = -this.currentIndex * 100;
        this.inner.style.transform = `translateX(${translateX}%)`;
    }

    next() {
        this.currentIndex = (this.currentIndex + 1) % 3; // 3 imagens por carrossel
        this.updateCarousel();
    }

    prev() {
        this.currentIndex = (this.currentIndex - 1 + 3) % 3;
        this.updateCarousel();
    }

    startAutoPlay() {
        this.autoPlayInterval = setInterval(() => {
            this.next();
        }, 3000); // Muda a cada 3 segundos
    }

    stopAutoPlay() {
        clearInterval(this.autoPlayInterval);
    }

    resetAutoPlay() {
        this.stopAutoPlay();
        this.startAutoPlay();
    }
}

// Inicializar carrosséis
const carousel1 = new Carousel('carousel1');
const carousel2 = new Carousel('carousel2');
const carousel3 = new Carousel('carousel3');

// Animação de entrada das seções
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
        }
    });
}, observerOptions);

// Observar todas as seções
document.querySelectorAll('section').forEach(section => {
    observer.observe(section);
});

// Sidebar e Hamburger Menu
const sidebar = document.getElementById('sidebar');
let sidebarVisible = false;

// Criar hamburger menu para mobile
if (window.innerWidth <= 768) {
    const hamburgerMenu = document.createElement('div');
    hamburgerMenu.className = 'hamburger';
    hamburgerMenu.innerHTML = `
        <span></span>
        <span></span>
        <span></span>
    `;
    hamburgerMenu.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        z-index: 1001;
        display: flex;
        flex-direction: column;
        cursor: pointer;
        padding: 10px;
    `;
    document.body.appendChild(hamburgerMenu);

    hamburgerMenu.addEventListener('click', toggleSidebar);
}

function toggleSidebar() {
    if (window.innerWidth <= 768) {
        sidebar.classList.toggle('active');
    } else {
        sidebarVisible = !sidebarVisible;
        if (sidebarVisible) {
            sidebar.style.transform = 'translateY(-50%) translateX(0)';
        } else {
            sidebar.style.transform = 'translateY(-50%) translateX(100px)';
        }
    }
}

// Mostrar sidebar ao rolar (apenas desktop)
let lastScrollTop = 0;
window.addEventListener('scroll', () => {
    if (window.innerWidth > 768) {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

        if (scrollTop > lastScrollTop && scrollTop > 200) {
            // Rolando para baixo
            sidebar.style.transform = 'translateY(-50%) translateX(100px)';
            sidebarVisible = false;
        } else if (scrollTop < lastScrollTop) {
            // Rolando para cima
            sidebar.style.transform = 'translateY(-50%) translateX(0)';
            sidebarVisible = true;
        }

        lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
    }
});

// Formulário de contato
const contactForm = document.getElementById('contact-form');
contactForm.addEventListener('submit', function(e) {
    e.preventDefault();

    const formData = new FormData(this);
    const data = Object.fromEntries(formData);

    // Simulação de envio (em produção, isso seria enviado para um servidor)
    console.log('Dados do formulário:', data);

    // Feedback visual
    const submitBtn = this.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Enviado!';
    submitBtn.style.background = '#52E19F';

    setTimeout(() => {
        submitBtn.textContent = originalText;
        submitBtn.style.background = '';
        this.reset();
    }, 2000);
});

// Animação das cartas de oficina (flip já está no CSS, mas podemos adicionar mais interatividade)
document.querySelectorAll('.card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.05) rotateY(5deg)';
    });

    card.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1) rotateY(0deg)';
    });
});

// Botão de rolagem suave para o topo
const scrollToTopBtn = document.createElement('button');
scrollToTopBtn.innerHTML = '↑';
scrollToTopBtn.className = 'scroll-to-top';
scrollToTopBtn.style.cssText = `
    position: fixed;
    bottom: 20px;
    left: 20px;
    background: var(--accent-red);
    color: white;
    border: none;
    border-radius: 50%;
    width: 50px;
    height: 50px;
    font-size: 1.5rem;
    cursor: pointer;
    opacity: 0;
    transition: all 0.3s ease;
    z-index: 1000;
`;

document.body.appendChild(scrollToTopBtn);

scrollToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollToTopBtn.style.opacity = '1';
    } else {
        scrollToTopBtn.style.opacity = '0';
    }
});

// Animação de fade-in para elementos
const fadeElements = document.querySelectorAll('.card, .evento, .carousel');

const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, {
    threshold: 0.1
});

fadeElements.forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(50px)';
    element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    fadeObserver.observe(element);
});

// Preloader (opcional)
window.addEventListener('load', () => {
    const preloader = document.createElement('div');
    preloader.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: var(--primary-bg);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 9999;
        transition: opacity 0.5s ease;
    `;
    preloader.innerHTML = '<div style="color: var(--accent-red); font-size: 2rem;">Casa do Hip Hop</div>';

    document.body.appendChild(preloader);

    setTimeout(() => {
        preloader.style.opacity = '0';
        setTimeout(() => {
            preloader.remove();
        }, 500);
    }, 1000);
});

// Responsividade adicional
function handleResize() {
    const width = window.innerWidth;

    if (width <= 768) {
        // Ajustes para mobile
        document.querySelectorAll('.card').forEach(card => {
            card.style.width = '100%';
        });
    } else {
        // Ajustes para desktop
        document.querySelectorAll('.card').forEach(card => {
            card.style.width = '';
        });
    }
}

window.addEventListener('resize', handleResize);
handleResize();

// Inicialização
document.addEventListener('DOMContentLoaded', () => {
    console.log('Casa do Hip Hop Brazlândia - Site carregado com sucesso!');

    // Adicionar classe para animações iniciais
    setTimeout(() => {
        document.body.classList.add('loaded');
    }, 100);
});