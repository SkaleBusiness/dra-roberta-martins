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
    implantBefore: '/src/assets/images/caso_implante_antes_1795628425447.jpg',
    implantAfter: '/src/assets/images/caso_implante_depois_1795628409560.jpg',
    veneerBefore: '/src/assets/images/caso_faceta_antes_1795628409913.jpg',
    veneerAfter: '/src/assets/images/caso_faceta_depois_1795628410432.jpg',
    aestheticBefore: '/src/assets/images/caso_estetica_antes_1795628425614.jpg',
    aestheticAfter: '/src/assets/images/caso_estetica_depois_1795628427043.jpg',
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
  beforeImage: string;
  afterImage: string;
  beforeAlt: string;
  afterAlt: string;
  imageClassBefore?: string;
  imageClassAfter?: string;
  isIllustrativeSimulation: boolean;
}

/**
 * Espaços preparados para substituição pelas fotografias clínicas reais,
 * devidamente autorizadas pelos pacientes antes da publicação oficial.
 */
export const CLINICAL_CASES: ClinicalCaseItem[] = [
  {
    id: 'implante-unitario',
    category: 'implantes',
    categoryLabel: 'Implantes e reabilitação oral',
    caseNumber: 'Caso 01',
    title: 'Implante dentário unitário',
    description:
      'Reabilitação unitária com coroa cerâmica planejada para integrar-se com naturalidade à arcada.',
    beforeImage: CLINIC_IMAGES.cases.implantBefore,
    afterImage: CLINIC_IMAGES.cases.implantAfter,
    beforeAlt: 'Simulação ilustrativa antes do implante dentário unitário',
    afterAlt: 'Simulação ilustrativa após coroa sobre implante dentário unitário',
    isIllustrativeSimulation: true,
  },
  {
    id: 'multiplos-implantes',
    category: 'implantes',
    categoryLabel: 'Implantes e reabilitação oral',
    caseNumber: 'Caso 02',
    title: 'Reabilitação com múltiplos implantes',
    description:
      'Restabelecimento do equilíbrio mastigatório e harmonia estética em múltiplos elementos dentários.',
    beforeImage: CLINIC_IMAGES.cases.implantBefore,
    afterImage: CLINIC_IMAGES.cases.implantAfter,
    beforeAlt: 'Simulação ilustrativa antes de reabilitação com múltiplos implantes',
    afterAlt: 'Simulação ilustrativa após reabilitação com múltiplos implantes',
    imageClassBefore: 'scale-[1.08] object-[65%_50%]',
    imageClassAfter: 'scale-[1.08] object-[65%_50%]',
    isIllustrativeSimulation: true,
  },
  {
    id: 'protese-protocolo',
    category: 'implantes',
    categoryLabel: 'Implantes e reabilitação oral',
    caseNumber: 'Caso 03',
    title: 'Prótese protocolo sobre implantes',
    description:
      'Solução fixa sobre implantes voltada à recuperação funcional, estabilidade ao mastigar e naturalidade.',
    beforeImage: CLINIC_IMAGES.cases.aestheticBefore,
    afterImage: CLINIC_IMAGES.cases.aestheticAfter,
    beforeAlt: 'Simulação ilustrativa antes de reabilitação com prótese sobre implantes',
    afterAlt: 'Simulação ilustrativa após reabilitação com prótese protocolo sobre implantes',
    isIllustrativeSimulation: true,
  },
  {
    id: 'facetas-resina-01',
    category: 'facetas',
    categoryLabel: 'Facetas e estética dentária',
    caseNumber: 'Caso 01',
    title: 'Facetas em resina',
    description:
      'Fechamento conservador de diastema central e refinamento de proporções com textura natural.',
    beforeImage: CLINIC_IMAGES.cases.veneerBefore,
    afterImage: CLINIC_IMAGES.cases.veneerAfter,
    beforeAlt: 'Simulação ilustrativa antes das facetas em resina com espaço entre incisivos',
    afterAlt: 'Simulação ilustrativa após facetas em resina com fechamento harmônico',
    isIllustrativeSimulation: true,
  },
  {
    id: 'facetas-resina-02',
    category: 'facetas',
    categoryLabel: 'Facetas e estética dentária',
    caseNumber: 'Caso 02',
    title: 'Facetas em resina para harmonização do sorriso',
    description:
      'Ajuste de contornos incisais e alinhamento visual preservando a identidade natural do sorriso.',
    beforeImage: CLINIC_IMAGES.cases.aestheticBefore,
    afterImage: CLINIC_IMAGES.cases.aestheticAfter,
    beforeAlt: 'Simulação ilustrativa antes da harmonização com facetas em resina',
    afterAlt: 'Simulação ilustrativa após harmonização do sorriso com facetas em resina',
    isIllustrativeSimulation: true,
  },
  {
    id: 'reabilitacao-porcelana-03',
    category: 'facetas',
    categoryLabel: 'Facetas e estética dentária',
    caseNumber: 'Caso 03',
    title: 'Reabilitação estética com facetas ou próteses em porcelana',
    description:
      'Planejamento estético e funcional com cerâmicas odontológicas de alta naturalidade e translucidez.',
    beforeImage: CLINIC_IMAGES.cases.veneerBefore,
    afterImage: CLINIC_IMAGES.cases.veneerAfter,
    beforeAlt: 'Simulação ilustrativa antes da reabilitação estética em porcelana',
    afterAlt: 'Simulação ilustrativa após reabilitação estética com facetas em porcelana',
    imageClassBefore: 'scale-[1.06] object-center',
    imageClassAfter: 'scale-[1.06] object-center',
    isIllustrativeSimulation: true,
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
