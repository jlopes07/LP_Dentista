// script.js
document.addEventListener('DOMContentLoaded', function () {
  // ============================================
  // FUNÇÃO PARA PREENCHER O CONTEÚDO
  // ============================================
  function renderContent() {
    // --- SEO / Título da Página ---
    document.title = SITE_CONFIG.seoPageTitle;
    document.getElementById('pageTitle').textContent = SITE_CONFIG.seoPageTitle;

    // --- Header ---
    const fullName = getProfessionalFullName();
    document.getElementById('headerTitle').textContent = fullName;
    document.getElementById('headerSubtitle').textContent = SITE_CONFIG.headerSubtitle;

    // --- Hero ---
    document.getElementById('heroTag').textContent = SITE_CONFIG.heroTag;
    document.getElementById('heroTitle').innerHTML = SITE_CONFIG.heroTitle;
    document.getElementById('heroDescription').textContent = SITE_CONFIG.heroDescription;
    document.getElementById('heroButton').textContent = SITE_CONFIG.heroButtonText;

    // --- Sobre ---
    document.getElementById('aboutTag').textContent = SITE_CONFIG.professionalTag;
    document.getElementById('aboutName').textContent = getProfessionalFullName();

    // Preenche a descrição com placeholders (incluindo título com gênero)
    const placeholderData = getPlaceholderData();
    const aboutText = replaceTextPlaceholders(SITE_CONFIG.aboutDescription, placeholderData);
    document.getElementById('aboutDescription').textContent = aboutText;

    // --- Diferenciais ---
    const differentialsContainer = document.getElementById('differentialsContainer');
    differentialsContainer.innerHTML = '';
    SITE_CONFIG.differentialsList.forEach(item => {
      const card = document.createElement('div');
      card.className = 'diferencial-card';
      card.innerHTML = `
                <span class="diferencial-icon"><i class="fas ${item.icon}"></i></span>
                <h3>${item.title}</h3>
                <p>${item.description}</p>
            `;
      differentialsContainer.appendChild(card);
    });

    // --- Especialidades ---
    document.getElementById('specialtiesTitle').textContent = SITE_CONFIG.specialtiesTitle;

    const specialtiesContainer = document.getElementById('specialtiesContainer');
    specialtiesContainer.innerHTML = '';
    SITE_CONFIG.specialtiesList.forEach(item => {
      const card = document.createElement('div');
      card.className = 'card';
      card.innerHTML = `
                <div class="card-icon"><i class="fas ${item.icon}"></i></div>
                <h3>${item.title}</h3>
                <p>${item.description}</p>
            `;
      specialtiesContainer.appendChild(card);
    });

    // --- Contato ---
    document.getElementById('contactTitle').textContent = SITE_CONFIG.contactTitle;
    document.getElementById('contactDescription').textContent = SITE_CONFIG.contactDescription;
    document.getElementById('contactCity').textContent = SITE_CONFIG.clinicCity;
    document.getElementById('contactPhone').textContent = SITE_CONFIG.clinicPhone;
    document.getElementById('contactEmail').textContent = SITE_CONFIG.clinicEmail;
    document.getElementById('formButton').textContent = SITE_CONFIG.contactButtonText;

    // Placeholders do formulário
    document.getElementById('formName').placeholder = SITE_CONFIG.contactFormNamePlaceholder;
    document.getElementById('formEmail').placeholder = SITE_CONFIG.contactFormEmailPlaceholder;
    document.getElementById('formPhone').placeholder = SITE_CONFIG.contactFormPhonePlaceholder;
    document.getElementById('formMessage').placeholder = SITE_CONFIG.contactFormMessagePlaceholder;

    // --- Footer ---
    document.getElementById('footerYear').textContent = SITE_CONFIG.clinicYear;
    document.getElementById('footerClinic').textContent = SITE_CONFIG.clinicName;
    document.getElementById('footerCopyright').textContent = SITE_CONFIG.footerCopyright;
    document.getElementById('footerCredits').textContent = SITE_CONFIG.footerCredits;
  }

  // ============================================
  // FORMULÁRIO DE CONTATO
  // ============================================
  const form = document.getElementById('formContato');
  const feedback = document.getElementById('formFeedback');

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      // Busca a cor diretamente da variável CSS
      const successColor = getComputedStyle(document.documentElement)
        .getPropertyValue('--color-success').trim();

      feedback.textContent = '✅ ' + SITE_CONFIG.contactFeedbackSuccess;
      feedback.style.color = successColor;

      form.reset();

      setTimeout(() => {
        feedback.textContent = '';
        feedback.style.color = '';
      }, 5000);
    });
  }

  // ============================================
  // NAVEGAÇÃO SUAVE
  // ============================================
  const navLinks = document.querySelectorAll('nav a, .btn-primary[href^="#"]');
  navLinks.forEach(link => {
    link.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId && targetId.startsWith('#')) {
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          e.preventDefault();
          targetElement.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      }
    });
  });

  // ============================================
  // ANIMAÇÃO DOS CARDS AO ROLAR
  // ============================================
  const cards = document.querySelectorAll('.card, .diferencial-card');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.2 });

  cards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
  });

  // ============================================
  // INICIALIZAÇÃO
  // ============================================
  renderContent();
});