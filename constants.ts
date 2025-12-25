
import { StudyLevel, ScholarshipStatus, Scholarship, University } from './types';

export const PLATFORM_NAME = "Inter Search brasil";

export const COUNTRIES = [
  // AMÉRICAS (8)
  { name: 'Estados Unidos', code: 'us', trending: true },
  { name: 'Canadá', code: 'ca', trending: true },
  { name: 'Brasil', code: 'br', trending: true },
  { name: 'México', code: 'mx' },
  { name: 'Argentina', code: 'ar' },
  { name: 'Chile', code: 'cl' },
  { name: 'Colômbia', code: 'co' },
  { name: 'Peru', code: 'pe' },
  
  // EUROPA (18)
  { name: 'Reino Unido', code: 'gb', trending: true },
  { name: 'Portugal', code: 'pt', trending: true },
  { name: 'França', code: 'fr', trending: true },
  { name: 'Espanha', code: 'es', trending: true },
  { name: 'Alemanha', code: 'de', trending: true },
  { name: 'Irlanda', code: 'ie', trending: true },
  { name: 'Itália', code: 'it', trending: true },
  { name: 'Holanda', code: 'nl' },
  { name: 'Suíça', code: 'ch' },
  { name: 'Suécia', code: 'se' },
  { name: 'Noruega', code: 'no' },
  { name: 'Dinamarca', code: 'dk' },
  { name: 'Finlândia', code: 'fi' },
  { name: 'Áustria', code: 'at' },
  { name: 'Bélgica', code: 'be' },
  { name: 'Polônia', code: 'pl' },
  { name: 'República Tcheca', code: 'cz' },
  { name: 'Hungria', code: 'hu' },

  // ÁSIA (11)
  { name: 'Japão', code: 'jp', trending: true },
  { name: 'Coreia do Sul', code: 'kr', trending: true },
  { name: 'China', code: 'cn' },
  { name: 'Singapura', code: 'sg' },
  { name: 'Índia', code: 'in' },
  { name: 'Malásia', code: 'my' },
  { name: 'Tailândia', code: 'th' },
  { name: 'Vietnã', code: 'vn' },
  { name: 'Indonésia', code: 'id' },
  { name: 'Israel', code: 'il' },
  { name: 'Turquia', code: 'tr' },

  // OCEANIA (2)
  { name: 'Austrália', code: 'au', trending: true },
  { name: 'Nova Zelândia', code: 'nz' },

  // MÉDIO ORIENTE & ÁFRICA (6)
  { name: 'Emirados Árabes Unidos', code: 'ae' },
  { name: 'Arábia Saudita', code: 'sa' },
  { name: 'Catar', code: 'qa' },
  { name: 'África do Sul', code: 'za' },
  { name: 'Egito', code: 'eg' },
  { name: 'Grécia', code: 'gr' }
];

export const UNIVERSITIES_BY_COUNTRY: Record<string, {name: string, logo: string}[]> = {
  'Estados Unidos': [
    { name: 'Harvard University', logo: 'https://logo.clearbit.com/harvard.edu' },
    { name: 'Stanford University', logo: 'https://logo.clearbit.com/stanford.edu' },
    { name: 'MIT', logo: 'https://logo.clearbit.com/mit.edu' },
    { name: 'UCLA', logo: 'https://logo.clearbit.com/ucla.edu' },
    { name: 'Columbia University', logo: 'https://logo.clearbit.com/columbia.edu' }
  ],
  'Reino Unido': [
    { name: 'University of Oxford', logo: 'https://logo.clearbit.com/ox.ac.uk' },
    { name: 'University of Cambridge', logo: 'https://logo.clearbit.com/cam.ac.uk' },
    { name: 'Imperial College London', logo: 'https://logo.clearbit.com/imperial.ac.uk' }
  ],
  'Canadá': [
    { name: 'University of Toronto', logo: 'https://logo.clearbit.com/utoronto.ca' },
    { name: 'McGill University', logo: 'https://logo.clearbit.com/mcgill.ca' }
  ],
  'Brasil': [
    { name: 'USP', logo: 'https://logo.clearbit.com/usp.br' },
    { name: 'UNICAMP', logo: 'https://logo.clearbit.com/unicamp.br' },
    { name: 'FGV', logo: 'https://logo.clearbit.com/fgv.br' }
  ],
  'Japão': [
    { name: 'University of Tokyo', logo: 'https://logo.clearbit.com/u-tokyo.ac.jp' },
    { name: 'Kyoto University', logo: 'https://logo.clearbit.com/kyoto-u.ac.jp' }
  ],
  'Egito': [
    { name: 'Cairo University', logo: 'https://logo.clearbit.com/cu.edu.eg' },
    { name: 'American University in Cairo', logo: 'https://logo.clearbit.com/aucegypt.edu' }
  ],
  'Alemanha': [
    { name: 'Technical University of Munich', logo: 'https://logo.clearbit.com/tum.de' },
    { name: 'Heidelberg University', logo: 'https://logo.clearbit.com/uni-heidelberg.de' }
  ],
  'Austrália': [
    { name: 'University of Melbourne', logo: 'https://logo.clearbit.com/unimelb.edu.au' },
    { name: 'University of Sydney', logo: 'https://logo.clearbit.com/sydney.edu.au' }
  ]
};

export const AIRPORTS_BY_COUNTRY: Record<string, {name: string, code: string}[]> = {
  'Brasil': [{ name: 'Guarulhos (SP)', code: 'GRU' }, { name: 'Galeão (RJ)', code: 'GIG' }],
  'Estados Unidos': [{ name: 'JFK (NY)', code: 'JFK' }, { name: 'LAX (LA)', code: 'LAX' }],
  'Egito': [{ name: 'Cairo International', code: 'CAI' }],
  'México': [{ name: 'Benito Juárez (CDMX)', code: 'MEX' }],
  'Portugal': [{ name: 'Lisboa', code: 'LIS' }, { name: 'Porto', code: 'OPO' }]
};

export const SCHOLARSHIPS: Scholarship[] = [
  {
    id: 's1',
    title: 'Bolsa de Excelência Global',
    universityId: 'u1',
    universityName: 'Harvard University',
    country: 'Estados Unidos',
    level: StudyLevel.Masters,
    description: 'Cobertura total de mensalidades para estudantes internacionais excepcionais.',
    deadline: '2025-05-15',
    status: ScholarshipStatus.Open,
    fundingType: 'Integral',
    coveragePercentage: 100,
    applicationFee: 0,
    participationCost: 0,
    isApplicationFree: true,
    benefits: ['Acomodação', 'Alimentação', 'Passagens', 'Seguro Saúde'],
    requirements: ['GPA 3.8+', 'IELTS 7.5', 'Carta de Motivação'],
    duration: '2 anos',
    applicationUrl: 'https://college.harvard.edu/admissions/financial-aid'
  }
];

export const BENEFIT_MAP: Record<string, { label: string; icon: string }> = {
  housing: { label: 'Acomodação', icon: 'fa-house' },
  meals: { label: 'Alimentação', icon: 'fa-utensils' },
  airfare_round: { label: 'Passagens', icon: 'fa-plane' },
  health_insurance: { label: 'Seguro Saúde', icon: 'fa-heart-pulse' },
  stipend: { label: 'Estipêndio', icon: 'fa-wallet' }
};

export const DURATIONS = [
  { label: '3 Meses', value: '3 meses' },
  { label: '6 Meses', value: '6 meses' },
  { label: '1 Ano', value: '1 ano' },
  { label: '2 Anos', value: '2 anos' },
  { label: '3+ Anos', value: '3+ anos' },
  { label: 'Qualquer Período', value: 'Qualquer' }
];

export const getFlagUrl = (code: string) => `https://flagcdn.com/w80/${code.toLowerCase()}.png`;
