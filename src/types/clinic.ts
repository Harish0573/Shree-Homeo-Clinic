import shreeLogoCard from '../assets/images/shree_logo_card.jpeg';
import shreeLogoTransparent from '../assets/images/shree_logo_transparent.png';
import heroMainCircleImg from '../assets/images/hero_homeo_main_1796378414581.jpg';
import heroInsetCircleImg from '../assets/images/hero_homeo_inset_1796378415407.jpg';
import heroBgTextureImg from '../assets/images/hero_bg_clinic_1796378415089.jpg';
import consultantPortraitImg from '../assets/images/dr_rani_polished.jpg';
import aboutConsultationImg from '../assets/images/about_clinic_care_1796378417750.jpg';
import galleryRemedyPrepImg from '../assets/images/gallery_remedy_prep_1796388534597.jpg';
import galleryCounsellingSpaceImg from '../assets/images/gallery_counselling_space_1796388536130.jpg';
import galleryBotanicalHerbariumImg from '../assets/images/gallery_botanical_herbarium_1796388535289.jpg';
import galleryClinicReceptionImg from '../assets/images/gallery_clinic_reception_1796388536879.jpg';
import clinicPosterMarathiImg from '../assets/images/clinic_poster_marathi.jpeg';
import problemDigestiveImg from '../assets/images/problem_digestive_care_1796629873920.jpg';
import problemRespiratoryImg from '../assets/images/problem_respiratory_care_1796629874098.jpg';
import problemSkinHairImg from '../assets/images/problem_skin_hair_care_1796629874310.jpg';
import problemWomensHealthImg from '../assets/images/problem_womens_health_1796629876003.jpg';
import problemPediatricImg from '../assets/images/problem_pediatric_care_1796629876856.jpg';
import problemBoneJointImg from '../assets/images/problem_bone_joint_care_1796629875930.jpg';

export const CLINIC_INFO = {
  brandName: 'Shree Homeo Care',
  fullBrandTitle: 'Shree Homeo Care & Counselling Centre',
  tagline: 'Healthy Life... Happy Life...',
  clinicName: 'Shree Homeo Clinic',
  consultantName: 'Dr. Rani Chaudhary',
  designation: 'Chief Homeopathic Physician & Personal Wellness Counsellor',
  qualification: 'BHMS (Bachelor of Homeopathic Medicine & Surgery)',
  registration: 'Maharashtra Council of Homoeopathy — Registered Practitioner',
  location: 'Amravati, Maharashtra',
  fullAddress:
    'Shree Homeo Clinic, Kathora Rd, near Shree Gajannan Temple, Siddhivinayak Nagar, Amravati, Maharashtra 444604',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Shree+Homeo+Clinic+Kathora+Rd+near+Shree+Gajannan+Temple+Siddhivinayak+Nagar+Amravati+Maharashtra+444604',
  googleMapsDirectionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=Shree+Homeo+Clinic+Kathora+Rd+near+Shree+Gajannan+Temple+Siddhivinayak+Nagar+Amravati+Maharashtra+444604',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=Shree%20Homeo%20Clinic,%20Kathora%20Rd,%20Siddhivinayak%20Nagar,%20Amravati,%20Maharashtra%20444604&t=&z=16&ie=UTF8&iwloc=&output=embed',
  phoneRaw: '8308344133',
  phoneDisplay: '+91 8308344133',
  whatsappNumber: '918308344133',
  email: 'shreehomeoclinic26@gmail.com',
  social: {
    instagramHandle: '@shreehomeoclinic_',
    instagramUrl: 'https://www.instagram.com/shreehomeoclinic_?dmpr=MTBwZnk4amh5anQ4eQ==',
    facebookUrl: 'https://www.facebook.com/share/1dMu5p1JbG/',
    whatsappUrl:
      'https://wa.me/918308344133?text=Hello%20Dr.%20Rani%20Chaudhary%20(Shree%20Homeo%20Clinic%2C%20Amravati)%2C%20I%20would%20like%20to%20enquire%20about%20booking%20an%20appointment.',
    googleUrl:
      'https://www.google.com/maps/search/?api=1&query=Shree+Homeo+Clinic+Kathora+Rd+near+Shree+Gajannan+Temple+Siddhivinayak+Nagar+Amravati+Maharashtra+444604',
  },
  timings: [
    { day: 'Monday – Saturday (Morning)', hours: '10:00 AM – 01:30 PM' },
    { day: 'Monday – Saturday (Evening)', hours: '05:00 PM – 08:30 PM' },
    { day: 'Sunday', hours: 'Prior Appointments Only' },
  ],
} as const;

export const CLINIC_ASSETS = {
  logo: shreeLogoCard,
  logoTransparent: shreeLogoTransparent,
  heroMainCircle: heroMainCircleImg,
  heroInsetCircle: heroInsetCircleImg,
  heroBgTexture: heroBgTextureImg,
  consultantPortrait: consultantPortraitImg,
  aboutConsultation: aboutConsultationImg,
  galleryRemedyPrep: galleryRemedyPrepImg,
  galleryCounsellingSpace: galleryCounsellingSpaceImg,
  galleryBotanicalHerbarium: galleryBotanicalHerbariumImg,
  galleryClinicReception: galleryClinicReceptionImg,
  clinicPosterMarathi: clinicPosterMarathiImg,
  problemDigestive: problemDigestiveImg,
  problemRespiratory: problemRespiratoryImg,
  problemSkinHair: problemSkinHairImg,
  problemWomensHealth: problemWomensHealthImg,
  problemPediatric: problemPediatricImg,
  problemBoneJoint: problemBoneJointImg,
} as const;

export type ServiceId =
  | 'homeopathic-consultation'
  | 'personal-counselling'
  | 'stress-emotional-wellbeing'
  | 'individual-health-guidance';

export interface ClinicService {
  id: ServiceId;
  number: string;
  title: string;
  duration: string;
  summary: string;
  clinicalFocus: string[];
}

export const CORE_SERVICES: ClinicService[] = [
  {
    id: 'homeopathic-consultation',
    number: '01',
    title: 'Homeopathic Consultation',
    duration: '45 min initial · 20 min follow-up',
    summary:
      'Classical constitutional case-taking designed to identify the root cause behind recurring acute and chronic conditions using gentle, individualized remedies.',
    clinicalFocus: [
      'Detailed constitutional & miasmatic assessment',
      'Safe, non-habit-forming remedies for all ages',
      'Structured follow-up tracking for long-term recovery',
    ],
  },
  {
    id: 'personal-counselling',
    number: '02',
    title: 'Personal Counselling',
    duration: '45 min private session',
    summary:
      'Confidential, empathetic one-on-one counselling sessions that create a steady space to work through personal dilemmas, life transitions, and family dynamics.',
    clinicalFocus: [
      'Non-judgmental active listening and clarity',
      'Practical coping tools for everyday resilience',
      'Integrated with mind–body constitutional care',
    ],
  },
  {
    id: 'stress-emotional-wellbeing',
    number: '03',
    title: 'Stress & Emotional Well-being',
    duration: '45 min integrated session',
    summary:
      'Combined homeopathic remedy support and emotional guidance to address chronic stress, anxiety patterns, sleep disruption, and emotional fatigue.',
    clinicalFocus: [
      'Addressing psychosomatic triggers gently',
      'Restoring calm sleep rhythm and nervous balance',
      'Thoughtful guidance through grief or burnout',
    ],
  },
  {
    id: 'individual-health-guidance',
    number: '04',
    title: 'Individual Health Guidance',
    duration: '30 min wellness review',
    summary:
      'Personalized nutrition, daily rhythm, and preventive health guidance aligned with your unique homeopathic constitution and family health goals.',
    clinicalFocus: [
      'Practical dietary & lifestyle adjustments',
      'Seasonal immunity and preventive wellness plans',
      'Clear guidance alongside ongoing homeopathic care',
    ],
  },
];

export interface SpecializationCategory {
  id: string;
  label: string;
  headline: string;
  description: string;
  conditions: string[];
  approachNote: string;
}

export const SPECIALIZATION_CATEGORIES: SpecializationCategory[] = [
  {
    id: 'chronic-immunity',
    label: 'Chronic & Immunity',
    headline: 'Respiratory, Allergy & Constitutional Immunity Care',
    description:
      'Long-standing respiratory and immune sensitivities often respond best when treatment looks beyond flare-ups to strengthen overall constitutional resilience.',
    conditions: [
      'Allergic Rhinitis & Sinusitis',
      'Bronchial Asthma & Recurrent Cough',
      'Migraine & Chronic Headaches',
      'Digestive Disorders, Acidity & IBS',
      'Joint Pain & Musculoskeletal Stiffness',
      'Thyroid & Metabolic Imbalance Support',
    ],
    approachNote:
      'Evaluates thermal sensitivity, weather modalities, and trigger patterns before selecting a constitutional remedy.',
  },
  {
    id: 'mind-stress',
    label: 'Mind & Emotional Health',
    headline: 'Gentle Mind–Body Support for Stress & Burnout',
    description:
      'Homeopathy uniquely accounts for emotional state alongside physical symptoms. Pairing constitutional remedies with compassionate counselling supports steady inner calm.',
    conditions: [
      'Work & Academic Stress Overload',
      'Anxiety, Restlessness & Overthinking',
      'Sleep Disturbances & Early Waking',
      'Emotional Exhaustion & Low Mood',
      'Grief, Life Transitions & Adjustment',
      'Psychosomatic Gastric or Tension Symptoms',
    ],
    approachNote:
      'Combines confidential personal counselling with gentle constitutional support tailored to your temperament.',
  },
  {
    id: 'skin-hair',
    label: 'Skin & Hair Care',
    headline: 'Internal Constitutional Healing for Skin & Scalp',
    description:
      'Rather than suppressing surface eruptions temporarily, classical homeopathy works internally to restore clear skin and healthy hair follicles.',
    conditions: [
      'Eczema, Psoriasis & Dermatitis',
      'Chronic Urticaria (Hives) & Itching',
      'Acne & Hormonal Breakouts',
      'Hair Fall, Alopecia & Scalp Dandruff',
      'Warts, Corns & Fungal Susceptibility',
      'Pigmentation & Sensitive Skin Tendencies',
    ],
    approachNote:
      'Tracks skin flare modalities, stress links, and digestive health to promote lasting internal balance.',
  },
  {
    id: 'women-child',
    label: 'Women & Child Care',
    headline: 'Gentle, Safe Care Across Every Stage of Life',
    description:
      'Sweet globules and mild, side-effect-free prescriptions make classical homeopathy especially well-suited for children, adolescents, and women’s hormonal health.',
    conditions: [
      'PCOS / PCOD & Irregular Cycles',
      'Menstrual Discomfort & PMS Support',
      'Perimenopause & Hormonal Transitions',
      'Pediatric Recurrent Cold, Tonsils & Immunity',
      'Childhood Appetite, Growth & Concentration',
      'Postpartum Emotional & Physical Recovery',
    ],
    approachNote:
      'Prioritizes gentle potencies, comfortable pediatric administration, and attentive family guidance.',
  },
];

export type ConsultationMode = 'in-clinic' | 'phone-call' | 'whatsapp';

export interface AppointmentRecord {
  id: string;
  createdAt: string;
  patientName: string;
  phone: string;
  email: string;
  age: string;
  gender: string;
  mode: ConsultationMode;
  serviceTitle: string;
  dateISO: string;
  dateLabel: string;
  timeSlot: string;
  chiefConcern: string;
  linkedCaseId?: string;
}

export interface CaseHistoryRecord {
  id: string;
  createdAt: string;
  // Step 1: Patient Profile
  fullName: string;
  age: string;
  gender: string;
  maritalStatus: string;
  occupation: string;
  phone: string;
  city: string;
  visitType: 'New Constitutional Case' | 'Follow-up Review';
  // Step 2: Chief Complaints & Modalities
  chiefComplaint: string;
  duration: string;
  locationAndSensation: string;
  aggravations: string[];
  aggravationNotes: string;
  ameliorations: string[];
  ameliorationNotes: string;
  concomitants: string;
  // Step 3: Physical Generals
  thermalState: 'Chilly (Feels cold easily)' | 'Hot (Feels warm easily)' | 'Ambithermal (Balanced)';
  appetite: string;
  thirst: string;
  cravings: string;
  aversions: string;
  perspiration: string;
  sleepPattern: string;
  digestionAndBowel: string;
  // Step 4: Mind & Emotional Profile
  stressLevel: number;
  temperamentTraits: string[];
  emotionalTriggers: string;
  counsellingGoals: string;
  // Step 5: Medical & Family History
  pastIllnesses: string;
  familyHistory: string[];
  currentMedications: string;
  knownAllergies: string;
  consentAgreed: boolean;
}
