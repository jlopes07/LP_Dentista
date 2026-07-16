// ============================================
// CONFIGURAÇÕES GERAIS DO SITE
// ============================================

// ==========================================
// DADOS DO PROFISSIONAL
// ==========================================
const DENTIST_DATA = {
    // Informações básicas
    name: 'Marília Silva',
    gender: 'feminino', // Opções: 'masculino' ou 'feminino'
    title: 'Cirurgião-Dentista',
    formation: 'Universidade de São Paulo - USP',
    specialty: 'Implantodontia e Estética Dental',
    experience: '8 anos',
    tag: 'Quem sou',
};

// ==========================================
// DADOS DA CLÍNICA
// ==========================================
const CLINIC_DATA = {
    name: 'Clínica Odontológica',
    slogan: 'Odontologia Humanizada',
    logoIcon: '🦷',
    year: '2026',
    city: 'Guarulhos - SP',
    phone: '(11) 99999-9999',
    email: 'contato@clinica.com.br',
};

// ==========================================
// CONFIGURAÇÃO PRINCIPAL
// ==========================================
const SITE_CONFIG = {
    // ==========================================
    // DADOS DO PROFISSIONAL
    // ==========================================
    professionalName: DENTIST_DATA.name,
    professionalGender: DENTIST_DATA.gender,
    professionalTitle: DENTIST_DATA.title,
    professionalFormation: DENTIST_DATA.formation,
    professionalSpecialty: DENTIST_DATA.specialty,
    professionalExperience: DENTIST_DATA.experience,
    professionalTag: DENTIST_DATA.tag,

    // ==========================================
    // DADOS DA CLÍNICA
    // ==========================================
    clinicName: CLINIC_DATA.name,
    clinicSlogan: CLINIC_DATA.slogan,
    clinicLogoIcon: CLINIC_DATA.logoIcon,
    clinicYear: CLINIC_DATA.year,
    clinicCity: CLINIC_DATA.city,
    clinicPhone: CLINIC_DATA.phone,
    clinicEmail: CLINIC_DATA.email,

    // ==========================================
    // SEO E HEADER
    // ==========================================
    seoPageTitle: `${CLINIC_DATA.name} | ${CLINIC_DATA.slogan}`,
    headerTitle: DENTIST_DATA.name,
    headerSubtitle: 'Odontologia',

    // ==========================================
    // CONTEÚDO DO HERO
    // ==========================================
    heroTag: CLINIC_DATA.slogan,
    heroTitle: 'Reabilitação oral com estética, função e tecnologia',
    heroDescription: 'Devolvemos o melhor sorriso para cada paciente de forma única, com atenção aos detalhes e acolhimento.',
    heroButtonText: 'Agende uma avaliação',

    // ==========================================
    // TEXTO SOBRE
    // ==========================================
    aboutDescription: `Olá, sou {{professionalName}}, {{professionalTitle}} formad{{genderSuffixo}} pela {{professionalFormation}} e especialista em {{professionalSpecialty}}. Há {{professionalExperience}} atuo oferecendo um atendimento humanizado, focado na prevenção, no diagnóstico e nos tratamentos mais adequados para cada paciente. Meu objetivo é proporcionar um atendimento de excelência, unindo conhecimento técnico, tecnologia e cuidado para que você tenha mais saúde, conforto e confiança ao sorrir. Será um prazer receber você em nossa clínica, localizada em {{clinicCity}}.`,

    // ==========================================
    // ESPECIALIDADES
    // ==========================================
    specialtiesTitle: 'Áreas de atuação',
    specialtiesList: [
        {
            icon: 'fa-tooth',
            title: 'Implante Dentário',
            description: 'Reabilitação com implantes de alta performance, devolvendo função e confiança ao sorriso.',
        },
        {
            icon: 'fa-smile',
            title: 'Estética Dental',
            description: 'Lentes de contato, facetas e clareamento para um sorriso harmônico e natural.',
        },
        {
            icon: 'fa-microscope',
            title: 'Cirurgia Oral',
            description: 'Procedimentos cirúrgicos com planejamento digital e mínimo trauma.',
        },
        {
            icon: 'fa-rotate',
            title: 'Reabilitação Oral',
            description: 'Tratamentos completos que integram estética, função e saúde bucal.',
        },
    ],

    // ==========================================
    // DIFERENCIAIS
    // ==========================================
    differentialsList: [
        {
            icon: 'fa-heart',
            title: 'Humanizada',
            description: 'Atendimento acolhedor, respeitando o tempo e as necessidades de cada paciente.',
        },
        {
            icon: 'fa-gear',
            title: 'Tecnologia Avançada',
            description: 'Equipamentos modernos para diagnósticos precisos e tratamentos eficientes.',
        },
        {
            icon: 'fa-star',
            title: 'Estética & Função',
            description: 'Resultados que unem beleza natural e saúde bucal duradoura.',
        },
    ],

    // ==========================================
    // CONTATO
    // ==========================================
    contactTitle: 'Vamos cuidar do seu sorriso?',
    contactDescription: 'Agende uma avaliação e descubra um novo padrão de cuidado odontológico.',
    contactButtonText: 'Enviar mensagem',
    contactFeedbackSuccess: 'Mensagem enviada! Em breve entraremos em contato.',
    contactFormNamePlaceholder: 'Seu nome',
    contactFormEmailPlaceholder: 'Seu e-mail',
    contactFormPhonePlaceholder: 'Telefone (opcional)',
    contactFormMessagePlaceholder: 'Como podemos ajudar?',

    // ==========================================
    // FOOTER
    // ==========================================
    footerCopyright: 'Todos os direitos reservados.',
    footerCredits: `${CLINIC_DATA.slogan} com tecnologia avançada.`,
};

// ============================================
// CONFIGURAÇÕES DE GÊNERO
// ============================================
const GENDER_VARIANTS = {
    masculino: {
        // Sufixos
        genderSuffixo: 'o',

        // Pronomes
        genderPronounMeu: 'meu',
        genderPronounMinha: 'minha',
        genderPronounEle: 'ele',
        genderPronounDele: 'dele',

        // Tratamentos
        genderTitlePrefix: 'Dr.',

        // Títulos profissionais
        genderTitleCirurgiao: 'Cirurgião-Dentista',
        genderTitleClinico: 'Clínico Geral',
        genderTitleProtetico: 'Protético',
    },
    feminino: {
        // Sufixos
        genderSuffixo: 'a',

        // Pronomes
        genderPronounMeu: 'minha',
        genderPronounMinha: 'minha',
        genderPronounEle: 'ela',
        genderPronounDele: 'dela',

        // Tratamentos
        genderTitlePrefix: 'Dra.',

        // Títulos profissionais
        genderTitleCirurgiao: 'Cirurgiã-Dentista',
        genderTitleClinico: 'Clínica Geral',
        genderTitleProtetico: 'Protética',
    }
};

// ============================================
// FUNÇÕES AUXILIARES
// ============================================

function getGenderVariants() {
    const gender = SITE_CONFIG.professionalGender || 'masculino';
    return GENDER_VARIANTS[gender] || GENDER_VARIANTS.masculino;
}

function getProfessionalFullName() {
    const genderVariants = getGenderVariants();
    const name = SITE_CONFIG.professionalName;

    // Se já tiver Dr. ou Dra., mantém
    if (name.startsWith('Dr.') || name.startsWith('Dra.')) {
        return name;
    }

    // Adiciona o título automaticamente baseado no gênero
    return `${genderVariants.genderTitlePrefix} ${name}`;
}

function getProfessionalTitleWithGender() {
    const genderVariants = getGenderVariants();
    const title = SITE_CONFIG.professionalTitle;

    const titleMap = {
        'Cirurgião-Dentista': genderVariants.genderTitleCirurgiao,
        'Cirurgião Dentista': genderVariants.genderTitleCirurgiao,
        'Clínico': genderVariants.genderTitleClinico,
        'Protético': genderVariants.genderTitleProtetico,
    };

    if (titleMap[title]) {
        return titleMap[title];
    }

    let genderedTitle = title;
    if (SITE_CONFIG.professionalGender === 'feminino') {
        genderedTitle = genderedTitle
            .replace(/Cirurgião/g, 'Cirurgiã')
            .replace(/Dentista/g, 'Dentista')
            .replace(/Clínico/g, 'Clínica')
            .replace(/Protético/g, 'Protética');
    }

    return genderedTitle;
}

function replaceTextPlaceholders(text, data) {
    let result = text;

    Object.keys(data).forEach(key => {
        result = result.replace(new RegExp(`{{${key}}}`, 'g'), data[key]);
    });

    const genderVariants = getGenderVariants();
    Object.keys(genderVariants).forEach(key => {
        result = result.replace(new RegExp(`{{${key}}}`, 'g'), genderVariants[key]);
    });

    return result;
}

function getProfessionalFullName() {
    const genderVariants = getGenderVariants();
    const name = SITE_CONFIG.professionalName;

    if (name.startsWith('Dr.') || name.startsWith('Dra.')) {
        return name;
    }

    return `${genderVariants.genderTitlePrefix} ${name}`;
}

function getProfessionalNameOnly() {
    return SITE_CONFIG.professionalName.replace(/^(Dr\.|Dra\.)\s*/, '');
}

function getPlaceholderData() {
    return {
        clinicName: SITE_CONFIG.clinicName,
        clinicCity: SITE_CONFIG.clinicCity,
        clinicPhone: SITE_CONFIG.clinicPhone,
        clinicEmail: SITE_CONFIG.clinicEmail,
        clinicYear: SITE_CONFIG.clinicYear,
        professionalName: getProfessionalNameOnly(),
        professionalTitle: getProfessionalTitleWithGender(),
        professionalFormation: SITE_CONFIG.professionalFormation,
        professionalSpecialty: SITE_CONFIG.professionalSpecialty,
        professionalExperience: SITE_CONFIG.professionalExperience,
    };
}