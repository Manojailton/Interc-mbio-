
export enum UserStatus {
  Pending = 'PENDING',
  Active = 'ACTIVE',
  Blocked = 'BLOCKED'
}

export enum UserRole {
  User = 'USER',
  Admin = 'ADMIN'
}

export interface UserAccount {
  id: string;
  name: string;
  nickname: string;
  email: string;
  status: UserStatus;
  role: UserRole;
  createdAt: Date;
  avatar?: string;
  bio?: string;
  xp?: number;
  source_lang?: string;
  target_lang?: string;
  /* Senha do usuário para fins de autenticação local/fallback */
  password?: string;
}

export enum StudyLevel {
  English = 'Programa de Inglês',
  Undergraduate = 'Graduação',
  Masters = 'Mestrado',
  PhD = 'Doutorado',
  Technical = 'Curso Técnico',
  ScientificResearch = 'Pesquisa Científica'
}

export type FundingCoverage = '100% (Integral)' | 'Parcial (50-80%)' | 'Auxílio Taxas' | 'Grátis (Tudo Incluso)';

export interface UserProfile {
  name: string;
  nickname: string;
  avatar: string;
  bio: string;
  followers: number;
  following: number;
  connections: number;
  coverImage?: string;
  role: UserRole;
}

export type ViewType = 'home' | 'search' | 'university' | 'dashboard' | 'flights' | 'gpi' | 'chat' | 'admin';

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export interface WebUniversityResult {
  name: string;
  website: string;
  description: string;
  logo?: string;
}

export interface Flight {
  id: string;
  agency: string;
  agencyLogo: string;
  airline: string;
  airlineLogo: string;
  departureTime: string;
  arrivalTime: string;
  price: number;
  currency: string;
  duration: string;
  stops: number;
  stopsDetail: string;
  bookingUrl: string;
  baggage: string;
  cabinClass: string;
  flightNumber: string;
  aircraft: string;
}

export enum ScholarshipStatus {
  Open = 'Inscrições Abertas',
  ClosingSoon = 'Encerrando em Breve',
  Upcoming = 'Em Breve',
  Closed = 'Encerrada'
}

export interface University {
  id: string;
  name: string;
  country: string;
  city: string;
  logo: string;
  description: string;
  courses: string[];
  website: string;
}

export interface Scholarship {
  id: string;
  title: string;
  universityId: string;
  universityName: string;
  country: string;
  level: StudyLevel;
  description: string;
  deadline: string;
  status: ScholarshipStatus;
  fundingType: 'Integral' | 'Parcial';
  coveragePercentage: number; // 0 a 100
  applicationFee: number; // 0 para gratuito
  participationCost: number; // 0 para gratuito
  isApplicationFree: boolean;
  benefits: string[];
  requirements: string[];
  duration: string;
  applicationUrl: string;
}

export interface GPASubject {
  originalName: string;
  normalizedName: string;
  originalGrade: number;
  gpaGrade: number;
  credits?: number;
}

export interface GPAYear {
  gradeLevel: string;
  subjects: GPASubject[];
  yearGPA: number;
}

export interface GPAAnalysisResult {
  years: GPAYear[];
  cumulativeGPA: number;
  methodology: string;
  studentName?: string;
  country: string;
}
