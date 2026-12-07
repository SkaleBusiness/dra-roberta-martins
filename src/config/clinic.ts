export interface ClinicConfig {
  brandName: string;
  professionalName: string;
  specialtySubtitle: string;
  city: string;
  state: string;
  /**
   * Substitua pelo número oficial de WhatsApp da clínica no formato internacional sem símbolos (ex: "5564999999999").
   */
  whatsappNumber: string;
  whatsappDisplay: string;
  /**
   * Preencha com o número oficial após confirmação da profissional (ex: "CRO-GO 12345 · Implantodontia").
   */
  croRegistry: string;
  /**
   * Preencha com o endereço oficial completo do consultório em Rio Verde – GO.
   */
  addressLine: string;
  /**
   * Preencha com o @ oficial do Instagram da clínica.
   */
  instagramHandle: string;
  instagramUrl: string;
  messages: {
    general: string;
    implants: string;
    veneers: string;
    clinicalCases: string;
    about: string;
    finalCta: string;
  };
  tracking: {
    gtmId: string;
    ga4Id: string;
    googleAdsId: string;
    metaPixelId: string;
  };
}

export const CLINIC_CONFIG: ClinicConfig = {
  brandName: 'Roberta Martins Odontologia',
  professionalName: 'Dra. Roberta Martins',
  specialtySubtitle: 'Implantes dentários e odontologia estética',
  city: 'Rio Verde',
  state: 'Goiás',
  whatsappNumber: '5564999999999', // Campo editável: inserir WhatsApp oficial da clínica
  whatsappDisplay: '(64) 99999-9999 (A confirmar)',
  croRegistry: 'CRO-GO · Especialidade em Implantodontia (em confirmação oficial)',
  addressLine: 'Consultório em Rio Verde – Goiás (endereço oficial a confirmar)',
  instagramHandle: '@drarobertamartins',
  instagramUrl: 'https://instagram.com/',
  messages: {
    general:
      'Olá! Vim pelo site da Dra. Roberta Martins e gostaria de agendar uma avaliação odontológica.',
    implants:
      'Olá! Vim pelo site da Dra. Roberta Martins e gostaria de saber mais sobre implantes dentários.',
    veneers:
      'Olá! Vim pelo site da Dra. Roberta Martins e gostaria de saber mais sobre facetas em resina.',
    clinicalCases:
      'Olá! Vi os tratamentos no site da Dra. Roberta Martins e gostaria de agendar uma avaliação personalizada.',
    about:
      'Olá, Dra. Roberta! Gostaria de agendar uma avaliação odontológica no consultório em Rio Verde.',
    finalCta:
      'Olá! Gostaria de dar o primeiro passo e agendar minha avaliação com a Dra. Roberta Martins.',
  },
  tracking: {
    gtmId: import.meta.env.VITE_GTM_ID ?? '',
    ga4Id: import.meta.env.VITE_GA4_ID ?? '',
    googleAdsId: import.meta.env.VITE_GOOGLE_ADS_ID ?? '',
    metaPixelId: import.meta.env.VITE_META_PIXEL_ID ?? '',
  },
};

export const CLINIC_IMAGES = {
  officialLogo: '/assets/aistudio/logo_a81621e5.png',
  heroPortrait: '/assets/aistudio/IMG_9507_a82ac601.jpg',
  implantsEditorial: '/src/assets/images/implantes_editorial_1795628406492.jpg',
  veneersSmile: '/src/assets/images/facetas_sorriso_1795628407101.jpg',
  aboutPortrait: '/assets/aistudio/IMG_9553_ec27cb89.jpg',
  finalCtaPortrait: '/assets/aistudio/IMG_9561_b27d72de.jpg',
  cases: {
    facetas01: '/assets/aistudio/1_f48a79cb.png',
    facetas02: '/assets/aistudio/3_63b54301.png',
    facetas03: '/assets/aistudio/2_66abac80.png',
    implantes01: '/assets/aistudio/5_d8c81bc0.png',
    implantes02: '/assets/aistudio/6_42c09be2.png',
    implantes03: '/assets/aistudio/4_fb52d0e8.png',
  },
};

export type CaseCategory = 'implantes' | 'facetas';

export interface ClinicalCaseItem {
  id: string;
  category: CaseCategory;
  categoryLabel: string;
  caseNumber: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

export const CLINICAL_CASES: ClinicalCaseItem[] = [
  {
    id: 'facetas-resina-01',
    category: 'facetas',
    categoryLabel: 'Facetas em resina',
    caseNumber: 'Caso 01',
    title: 'Facetas em resina',
    description:
      'Harmonização do formato, alinhamento estético e renovação do sorriso com acabamento natural.',
    image: '/assets/aistudio/1_f48a79cb.png',
    imageAlt: 'Resultado clínico de facetas em resina — antes e depois',
  },
  {
    id: 'facetas-resina-02',
    category: 'facetas',
    categoryLabel: 'Facetas em resina',
    caseNumber: 'Caso 02',
    title: 'Facetas em resina para harmonização do sorriso',
    description:
      'Correção de proporções dentárias e luminosidade respeitando as características individuais.',
    image: '/assets/aistudio/3_63b54301.png',
    imageAlt: 'Resultado clínico de harmonização do sorriso com facetas em resina',
  },
  {
    id: 'facetas-resina-03',
    category: 'facetas',
    categoryLabel: 'Facetas em resina',
    caseNumber: 'Caso 03',
    title: 'Reabilitação estética com facetas em resina',
    description:
      'Refinamento de contornos e uniformidade estética preservando a naturalidade do sorriso.',
    image: '/assets/aistudio/2_66abac80.png',
    imageAlt: 'Resultado clínico de reabilitação estética com facetas em resina',
  },
  {
    id: 'implantes-01',
    category: 'implantes',
    categoryLabel: 'Implantes e reabilitação oral',
    caseNumber: 'Caso 04',
    title: 'Prótese protocolo sobre implantes',
    description:
      'Reabilitação fixa sobre implantes para recuperação da função mastigatória e segurança ao sorrir.',
    image: '/assets/aistudio/5_d8c81bc0.png',
    imageAlt: 'Resultado clínico de reabilitação total com prótese sobre implantes',
  },
  {
    id: 'implantes-02',
    category: 'implantes',
    categoryLabel: 'Implantes e reabilitação oral',
    caseNumber: 'Caso 05',
    title: 'Reabilitação com múltiplos implantes',
    description:
      'Restabelecimento funcional e estético da região anterior devolvendo naturalidade ao sorriso.',
    image: '/assets/aistudio/6_42c09be2.png',
    imageAlt: 'Resultado clínico de reabilitação com múltiplos implantes dentários',
  },
  {
    id: 'implantes-03',
    category: 'implantes',
    categoryLabel: 'Implantes e reabilitação oral',
    caseNumber: 'Caso 06',
    title: 'Reabilitação oral sobre implantes',
    description:
      'Planejamento individualizado para devolver estabilidade, conforto ao mastigar e harmonia.',
    image: '/assets/aistudio/4_fb52d0e8.png',
    imageAlt: 'Resultado clínico de reabilitação oral com implantes dentários',
  },
];

export const FAQ_ITEMS = [
  {
    id: 'faq-dor',
    question: 'Fazer implante dentário dói?',
    answer:
      'O procedimento é realizado com anestesia e planejamento individualizado. O desconforto e a recuperação podem variar de acordo com cada caso.',
  },
  {
    id: 'faq-quem-pode',
    question: 'Quem pode fazer implantes dentários?',
    answer:
      'A indicação depende de uma avaliação odontológica, considerando a saúde bucal, a estrutura óssea e as condições gerais de saúde do paciente.',
  },
  {
    id: 'faq-duracao',
    question: 'Quanto tempo dura o tratamento com implantes?',
    answer:
      'O prazo varia conforme a complexidade do caso e as etapas necessárias para a reabilitação.',
  },
  {
    id: 'faq-desgaste',
    question: 'As facetas em resina desgastam os dentes?',
    answer:
      'Dependendo do caso, o tratamento pode exigir pouco ou nenhum desgaste. A necessidade de preparo deve ser avaliada individualmente.',
  },
  {
    id: 'faq-agendar',
    question: 'Como faço para agendar uma avaliação?',
    answer:
      'Basta clicar em um dos botões de WhatsApp disponíveis nesta página e conversar com nossa equipe.',
  },
];
