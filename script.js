/* SCRIPT.JS - Funcionalidades para a Landing Page
  Autor: Você
*/

// --- FUNCIONALIDADE 1: Ano Automático no Footer ---
// Pega o elemento pelo ID e insere o ano atual.
// Isso evita que o site pareça abandonado em 2026.
const yearSpan = document.getElementById('current-year');
if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
}


// --- FUNCIONALIDADE 2: Animação ao Rolar (Scroll Animation) ---
// Seleciona todos os elementos que têm a classe .animate-up no HTML
const elementsToAnimate = document.querySelectorAll('.animate-up');

// Configurações do Observador
// threshold: 0.2 significa "ative quando 20% do elemento estiver visível na tela"
const options = {
    root: null, // usa a viewport do navegador
    threshold: 0.2, 
    rootMargin: '0px'
};

// Cria o observador que vai vigiar os elementos
const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        // Se o elemento entrou na tela (isIntersecting é true)
        if(entry.isIntersecting) {
            // Adiciona a classe CSS 'active' que faz ele aparecer suavemente
            entry.target.classList.add('active');
            // Para de observar o elemento depois que ele já animou uma vez (opcional)
            observer.unobserve(entry.target);
        }
    });
}, options);

// Manda o observador vigiar cada um dos elementos selecionados
elementsToAnimate.forEach(element => {
    observer.observe(element);
});


// --- FUNCIONALIDADE 3: Scroll Suave para Links Internos ---
// Embora o CSS `scroll-behavior: smooth` já ajude, fazer via JS garante
// compatibilidade e permite controle mais fino se precisar no futuro.
const scrollLinks = document.querySelectorAll('.js-scroll');

scrollLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        // Previne o pulo padrão do navegador
        e.preventDefault();

        // Pega o ID do alvo (ex: #contato)
        const href = this.getAttribute('href');
        const targetSection = document.querySelector(href);

        if (targetSection) {
            // Rola suavemente até o topo do elemento alvo
            targetSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});