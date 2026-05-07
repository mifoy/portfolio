document.addEventListener('DOMContentLoaded', () => {
    const sidebar = document.getElementById('sidebar');
    const sections = document.querySelectorAll('main section');
    const homeLink = sidebar.querySelector('a[href="../index.html"]');

    // 1. Nettoyage de la sidebar (on garde seulement le lien Accueil)
    sidebar.innerHTML = '';
    if (homeLink) sidebar.appendChild(homeLink);

    // 2. Génération dynamique des liens à partir des sections
    sections.forEach((section) => {
        // On cherche le titre à l'intérieur de la section (h1 ou h2)
        const titleElement = section.querySelector('h1, h2');
        
        if (titleElement) {
            const link = document.createElement('a');
            link.href = `#${section.id}`;
            link.textContent = titleElement.textContent;
            link.classList.add('nav-link');

            // Style différencié si c'est un h2 (sous-chapitre)
            if (titleElement.tagName === 'H2') {
                link.style.paddingLeft = "20px";
                link.style.fontSize = "0.9em";
                link.style.opacity = "0.8";
            }

            sidebar.appendChild(link);
        }
    });

    // 3. Gestion de l'espion de navigation (Intersection Observer)
    const navLinks = document.querySelectorAll('.nav-link');

    const observerOptions = {
        root: null,
        threshold: 0.4, // S'active quand 40% de la section est visible
        rootMargin: "-10% 0px -30% 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, observerOptions);

    sections.forEach(section => observer.observe(section));
});