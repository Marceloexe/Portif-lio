document.addEventListener('DOMContentLoaded', () => {
    console.log('Portfólio de Marcelo Ferreira carregado!');

    // Efeito de Header ao Rolar
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.backgroundColor = 'rgba(15, 23, 42, 0.95)';
            header.style.padding = '10px 0';
        } else {
            header.style.backgroundColor = 'rgba(15, 23, 42, 0.8)';
            header.style.padding = '0';
        }
    });

    // Integração com API do GitHub (Apenas repositórios com estrelas)
    const githubUsername = 'Marceloexe';
    const projectsContainer = document.getElementById('github-projects');

    async function fetchGitHubProjects() {
        try {
            const response = await fetch(`https://api.github.com/users/${githubUsername}/repos`);
            const repos = await response.json();

            if (response.ok) {
                projectsContainer.innerHTML = ''; // Limpa o loading

                // Filtra apenas os repositórios que possuem estrelas (stargazers_count > 0)
                const filteredRepos = repos.filter(repo => repo.stargazers_count > 0);

                if (filteredRepos.length === 0) {
                    projectsContainer.innerHTML = '<p class="loading">Nenhum repositório com estrelas encontrado no momento.</p>';
                    return;
                }

                renderRepos(filteredRepos);
            } else {
                throw new Error('Falha ao carregar projetos');
            }
        } catch (error) {
            console.error('Erro:', error);
            projectsContainer.innerHTML = '<p class="loading">Não foi possível carregar os projetos do GitHub no momento. Confira direto no meu perfil!</p>';
        }
    }

    function renderRepos(reposToRender) {
        projectsContainer.innerHTML = '';
        reposToRender.forEach(repo => {
            const card = document.createElement('div');
            card.className = 'card project-card';
            
            let displayName = repo.name;
            if (repo.name.toLowerCase().includes('portif') || repo.name.toLowerCase().includes('portfolio')) {
                displayName = 'Meu Portfólio Profissional';
            } else {
                displayName = repo.name
                    .replace(/[-_]/g, ' ')
                    .replace(/\b\w/g, l => l.toUpperCase());
            }

            card.innerHTML = `
                <div class="card-content">
                    <span class="project-tag">${repo.language || 'Code'}</span>
                    <h3>${displayName}</h3>
                    <p>${repo.description || 'Repositório oficial no GitHub.'}</p>
                    <div class="card-footer" style="margin-top: 1.5rem; display: flex; justify-content: space-between; align-items: center;">
                        <a href="${repo.html_url}" target="_blank" class="link-btn">
                            Ver Repositório <i class="fas fa-arrow-right"></i>
                        </a>
                        <span style="font-size: 0.8rem; color: var(--text-muted);">
                            <i class="far fa-star"></i> ${repo.stargazers_count}
                        </span>
                    </div>
                </div>
            `;
            projectsContainer.appendChild(card);
        });
    }

    fetchGitHubProjects();

    // Cálculo dinâmico do tempo de experiência
    function calculateExperienceDuration() {
        const startDate = new Date(2026, 7, 3); // Mês 7 = Agosto (0-indexado)
        const currentDate = new Date();

        let years = currentDate.getFullYear() - startDate.getFullYear();
        let months = currentDate.getMonth() - startDate.getMonth();

        if (months < 0 || (months === 0 && currentDate.getDate() < startDate.getDate())) {
            years--;
            months += 12;
        }

        if (currentDate.getDate() < startDate.getDate()) {
            months--;
        }

        let durationText = '';
        if (years > 0) {
            durationText += `${years} ${years === 1 ? 'ano' : 'anos'} `;
        }
        if (months > 0 || years === 0) {
            durationText += `${months} ${months === 1 ? 'mês' : 'meses'}`;
        }

        const durationElement = document.getElementById('experience-duration');
        if (durationElement) {
            durationElement.textContent = durationText.trim();
        }
    }

    calculateExperienceDuration();

    // Envio do Formulário via WhatsApp
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = document.getElementById('contact-name').value.trim();
            const email = document.getElementById('contact-email').value.trim();
            const message = document.getElementById('contact-message').value.trim();

            const phoneNumber = '5565992012221';
            const text = `Olá, meu nome é *${name}* (${email}).\n\n${message}`;
            const encodedText = encodeURIComponent(text);

            const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedText}`;
            window.open(whatsappUrl, '_blank');
        });
    }

    const yearElement = document.getElementById('current-year');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

    // Scroll Reveal Animações
    const sr = ScrollReveal({
        origin: 'top',
        distance: '60px',
        duration: 2000,
        delay: 200,
        reset: false
    });

    sr.reveal('.hero-text', { delay: 300, origin: 'left' });
    sr.reveal('.hero-image', { delay: 300, origin: 'right' });
    sr.reveal('.section-title', {});
    sr.reveal('.about-content', { delay: 400 });
    sr.reveal('.timeline-item', { interval: 200 });
    sr.reveal('.skill-item', { interval: 100 });
    sr.reveal('.project-card', { interval: 200 });
    sr.reveal('.certificate-card', { interval: 200 });
    sr.reveal('.contact-wrapper', { delay: 300 });
});
