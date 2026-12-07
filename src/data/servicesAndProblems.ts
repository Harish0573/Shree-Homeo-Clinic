import { CLINIC_ASSETS, type ServiceId } from '../types/clinic';

export type ProblemCategory =
  | 'Chronic & Organ Care'
  | 'Skin, Allergy & Immunity'
  | 'Women, Child & Endocrine'
  | 'Mind & Emotional Care';

export type ProblemSlug =
  | 'digestive-disorders'
  | 'piles-fissure-fistula'
  | 'allergic-conditions'
  | 'skin-hair-disorders'
  | 'respiratory-disorders'
  | 'womens-health-infertility'
  | 'pediatric-child-health'
  | 'bone-joint-disorders'
  | 'kidney-stones-urinary'
  | 'thyroid-disorders'
  | 'mental-health-stress';

export type ProblemSvgVisualKey = 'thyroid' | 'kidney';

export interface ServiceDetail {
  id: ServiceId;
  number: string;
  title: string;
  marathiTitle: string;
  tagline: string;
  duration: string;
  mode: string;
  image: string;
  imageAlt: string;
  accentTone: 'teal' | 'crimson';
  summary: string;
  overview: string[];
  whoIsItFor: string[];
  sessionStages: {
    step: string;
    title: string;
    detail: string;
  }[];
  keyBenefits: string[];
  relatedProblemSlugs: ProblemSlug[];
  faqs: {
    question: string;
    answer: string;
  }[];
}

export interface HealthProblemDetail {
  slug: ProblemSlug;
  number: string;
  title: string;
  marathiTitle: string;
  category: ProblemCategory;
  accentTone: 'teal' | 'crimson';
  image?: string;
  imageAlt: string;
  svgVisualKey?: ProblemSvgVisualKey;
  shortSummary: string;
  marathiSymptoms: string;
  overview: string[];
  symptomsCovered: {
    name: string;
    marathi?: string;
    note: string;
  }[];
  rootCausePerspective: string;
  homeopathicApproach: {
    step: string;
    title: string;
    detail: string;
  }[];
  selfCareGuidance: string[];
  recommendedServiceId: ServiceId;
  faqs: {
    question: string;
    answer: string;
  }[];
}

export const SERVICE_DETAILS: ServiceDetail[] = [
  {
    id: 'homeopathic-consultation',
    number: '01',
    title: 'Homeopathic Consultation',
    marathiTitle: 'होमिओपॅथिक उपचार व सल्लामसलत',
    tagline: 'Classical constitutional prescribing that addresses the root cause gently',
    duration: '45 min initial · 20 min follow-up',
    mode: 'In-Clinic (Amravati), Call & WhatsApp',
    image: CLINIC_ASSETS.aboutConsultation,
    imageAlt:
      'Classical homeopathic consultation desk with remedy vials and constitutional case notebook',
    accentTone: 'teal',
    summary:
      'Classical constitutional case-taking designed to identify the underlying cause behind recurring acute and chronic conditions using gentle, individualized remedies.',
    overview: [
      'At Shree Homeo Care, a Homeopathic Consultation is never a hurried checklist visit. Dr. Rani Chaudhary (BHMS) invests a full 45 minutes during your initial session to map your symptoms in context—how they started, what triggers flare-ups, your sleep quality, digestion, thermal sensitivity, and family tendencies.',
      'Based on classical Hahnemannian principles, one individualized remedy and calibrated potency is selected for your unique constitution. Remedies are sweet, gentle, non-habit-forming, and free from harsh chemical suppression—making them suitable for infants, working adults, expectant mothers, and senior family members alike.',
    ],
    whoIsItFor: [
      'Patients managing long-standing chronic conditions such as allergies, asthma, migraines, eczema, thyroid imbalance, or digestive troubles',
      'Families seeking gentle, steroid-free pediatric immunity and recurrent illness support for children',
      'Individuals looking to reduce recurring flare-ups rather than relying on temporary symptom masking',
      'Patients taking ongoing conventional medicines who want safe, coordinated constitutional support',
    ],
    sessionStages: [
      {
        step: '01',
        title: 'Comprehensive Case-Taking',
        detail:
          'We listen thoroughly to your primary complaint, medical history, reports, food preferences, and weather or emotional modalities.',
      },
      {
        step: '02',
        title: 'Constitutional Analysis',
        detail:
          'Dr. Rani evaluates physical generals and emotional patterns together to pinpoint why your body keeps reacting.',
      },
      {
        step: '03',
        title: 'Individualized Remedy Dispensing',
        detail:
          'A single matched classical remedy is prepared in gentle globules or dilutions with clear written dosage instructions.',
      },
      {
        step: '04',
        title: 'Measured Follow-Up Reviews',
        detail:
          'Scheduled 20-minute reviews track sleep, energy, and symptom reduction so potencies evolve steadily toward lasting recovery.',
      },
    ],
    keyBenefits: [
      'Addresses whole-person susceptibility rather than a single isolated symptom',
      'Minimal-dose, gentle remedies free from drowsiness or habit formation',
      'Safe alongside ongoing thyroid, blood pressure, or diabetic prescriptions',
      'Available both at our Kathora Rd, Amravati clinic and via phone call or WhatsApp appointments',
    ],
    relatedProblemSlugs: [
      'digestive-disorders',
      'respiratory-disorders',
      'skin-hair-disorders',
      'allergic-conditions',
      'thyroid-disorders',
      'pediatric-child-health',
    ],
    faqs: [
      {
        question: 'How long does the first Homeopathic Consultation take?',
        answer:
          'Please allow 45 minutes for your first constitutional consultation so Dr. Rani can review your complete physical history, lab reports, and lifestyle triggers without rushing.',
      },
      {
        question: 'Can I continue my current prescribed allopathic medicines?',
        answer:
          'Yes. Essential medications are never stopped abruptly. Classical homeopathy works gently alongside your existing prescriptions, and any long-term adjustments are coordinated responsibly.',
      },
      {
        question: 'Are the remedies safe for young children and elderly parents?',
        answer:
          'Yes. Homeopathic potencies are mild, sweet, non-toxic, and carefully tailored to the patient’s age and sensitivity.',
      },
    ],
  },
  {
    id: 'personal-counselling',
    number: '02',
    title: 'Personal Counselling',
    marathiTitle: 'वैयक्तिक समुपदेशन',
    tagline: 'Confidential, empathetic one-on-one space for clarity and steady personal growth',
    duration: '45 min private session',
    mode: 'Private Room (Amravati), Call & WhatsApp',
    image: CLINIC_ASSETS.galleryCounsellingSpace,
    imageAlt: 'Quiet sunlit private counselling room at Shree Homeo Care',
    accentTone: 'crimson',
    summary:
      'Confidential, empathetic one-on-one counselling sessions that create a calm, judgment-free space to navigate personal dilemmas, relationships, and life transitions.',
    overview: [
      'Life transitions, family expectations, unspoken grief, career crossroads, or relationship strain can gradually drain your clarity and peace of mind. Personal Counselling at Shree Homeo Care offers a warm, private, and completely confidential setting where you are heard without judgment or interruption.',
      'Dr. Rani Chaudhary combines empathetic active listening with grounded practical guidance in English, Hindi, or Marathi. Whether you choose Personal Counselling on its own or alongside gentle homeopathic support, every session focuses on helping you regain perspective, healthy boundaries, and everyday emotional stability.',
    ],
    whoIsItFor: [
      'Adults navigating major life transitions, work pressure, or personal decision fatigue',
      'Students and young professionals facing academic expectations, self-doubt, or career uncertainty',
      'Individuals working through family communication challenges, caregiving fatigue, or grief',
      'Anyone seeking a dignified, confidential conversation in English, Hindi, or Marathi',
    ],
    sessionStages: [
      {
        step: '01',
        title: 'Safe, Unhurried Opening',
        detail:
          'Share what is weighing on you at your own pace in our sound-sheltered private room or scheduled phone call / WhatsApp session.',
      },
      {
        step: '02',
        title: 'Mapping Patterns & Triggers',
        detail:
          'Together, we gently identify recurring thought loops, boundary strains, or unspoken stressors draining your energy.',
      },
      {
        step: '03',
        title: 'Practical Grounding Tools',
        detail:
          'Leave with realistic, culturally grounded communication habits and daily mental clarity practices.',
      },
      {
        step: '04',
        title: 'Continuity at Your Pace',
        detail:
          'Optional follow-up sessions allow you to reflect on progress and strengthen long-term emotional resilience.',
      },
    ],
    keyBenefits: [
      '100% strict medical confidentiality and respectful one-on-one privacy',
      'Comfortable conversation in English, Hindi, or Marathi',
      'Practical, grounded clarity without clinical jargon or stigma',
      'Seamless option to integrate gentle constitutional homeopathy if stress affects sleep or health',
    ],
    relatedProblemSlugs: ['mental-health-stress', 'womens-health-infertility', 'digestive-disorders'],
    faqs: [
      {
        question: 'Is everything discussed during Personal Counselling kept confidential?',
        answer:
          'Yes. Every conversation and personal note is handled with strict clinical privacy and is never shared with family members or third parties without your explicit consent.',
      },
      {
        question: 'Do I have to take homeopathic medicines if I book Personal Counselling?',
        answer:
          'Not at all. Personal Counselling can be booked completely independently. Homeopathic remedies are only discussed if you also wish to address physical or sleep symptoms naturally.',
      },
      {
        question: 'Can I take counselling sessions online from home?',
        answer:
          'Yes. Private one-on-one phone call and WhatsApp counselling sessions are available by appointment for patients in Amravati and across India.',
      },
    ],
  },
  {
    id: 'stress-emotional-wellbeing',
    number: '03',
    title: 'Stress & Emotional Well-being',
    marathiTitle: 'ताणतणाव व भावनिक आरोग्य',
    tagline: 'Integrated mind–body recovery for anxiety, burnout, sleeplessness, and emotional fatigue',
    duration: '45 min integrated session',
    mode: 'In-Clinic, Phone Call & WhatsApp',
    image: CLINIC_ASSETS.galleryClinicReception,
    imageAlt: 'Calm sunlit sanctuary space with natural wood and indoor greenery for stress relief',
    accentTone: 'teal',
    summary:
      'Combined constitutional homeopathic remedy support and emotional guidance to calm chronic stress, overthinking, anxiety patterns, sleep disruption, and burnout.',
    overview: [
      'Chronic emotional stress rarely stays only in the mind—it frequently appears as tight shoulders, recurring headaches, acidity, palpitations, restless 3 AM waking, hair fall, or irritability. Our Stress & Emotional Well-being service treats the mind–body link as one unified whole.',
      'By pairing compassionate stress counselling with gentle, non-sedating constitutional homeopathic remedies, Dr. Rani helps calm an overtaxed nervous system without dependency, daytime grogginess, or emotional numbness.',
    ],
    whoIsItFor: [
      'Individuals experiencing persistent anxiety, overthinking, restlessness, or racing thoughts',
      'Professionals and homemakers dealing with emotional burnout, irritability, or low mood',
      'Patients struggling with insomnia, difficulty falling asleep, or unrefreshing rest',
      'People whose stress repeatedly triggers migraines, gastric acidity, IBS, or skin flares',
    ],
    sessionStages: [
      {
        step: '01',
        title: 'Stress & Nervous-System Check-In',
        detail:
          'We look closely at your sleep cycle, daily load, emotional triggers, and physical stress responses.',
      },
      {
        step: '02',
        title: 'Mind–Body Counselling Guidance',
        detail:
          'Learn simple, sustainable nervous-system calming practices that fit naturally into busy household or workdays.',
      },
      {
        step: '03',
        title: 'Non-Habit-Forming Remedy Support',
        detail:
          'A constitutional homeopathic remedy is matched to your emotional temperament and sleep pattern to ease tension naturally.',
      },
      {
        step: '04',
        title: 'Restorative Rhythm Follow-Up',
        detail:
          'Track improvements in sleep depth, emotional steadiness, and reduced psychosomatic flare-ups over scheduled check-ins.',
      },
    ],
    keyBenefits: [
      'Gentle relief from anxiety and sleep disruption without sedative dependency',
      'Addresses psychosomatic stomach, headache, and skin flare-ups simultaneously',
      'Restores calm energy and emotional resilience step by step',
      'Respectful, stigma-free care tailored to your personal life context',
    ],
    relatedProblemSlugs: [
      'mental-health-stress',
      'digestive-disorders',
      'thyroid-disorders',
      'skin-hair-disorders',
    ],
    faqs: [
      {
        question: 'Will homeopathic remedies for stress or sleep make me drowsy during the day?',
        answer:
          'No. Classical homeopathic remedies are non-sedating and non-habit-forming—they work by helping your nervous system settle naturally rather than artificially sedating you.',
      },
      {
        question: 'How soon can I expect better sleep or calmer mornings?',
        answer:
          'Every individual responds at their own pace, though many patients notice gentler sleep onset and reduced physical tension within the first few weeks of consistent care and rhythm adjustments.',
      },
    ],
  },
  {
    id: 'individual-health-guidance',
    number: '04',
    title: 'Individual Health Guidance',
    marathiTitle: 'वैयक्तिक आरोग्य व जीवनशैली मार्गदर्शन',
    tagline: 'Personalized daily rhythm, nutrition, and preventive wellness aligned to your constitution',
    duration: '30 min wellness review',
    mode: 'In-Clinic & Online Follow-Up',
    image: CLINIC_ASSETS.galleryBotanicalHerbarium,
    imageAlt: 'Botanical herbs, apothecary bottles, and holistic preventive wellness preparations',
    accentTone: 'crimson',
    summary:
      'Personalized nutrition, seasonal immunity, sleep hygiene, and preventive lifestyle guidance shaped around your homeopathic constitution and family health goals.',
    overview: [
      'True healing is sustained between clinic visits by the small daily rhythms of food, hydration, movement, rest, and seasonal care. Individual Health Guidance translates your constitutional profile into clear, realistic daily habits—without extreme diets or complicated routines.',
      'Whether you are strengthening a child’s seasonal immunity, supporting thyroid or PCOS balance through meal timing, managing acidity and uric acid naturally, or planning graceful midlife wellness, Dr. Rani builds a simple roadmap tailored to Indian home cooking and your everyday schedule.',
    ],
    whoIsItFor: [
      'Families looking to build natural seasonal immunity against recurring colds and allergies',
      'Women seeking supportive nutrition and lifestyle rhythm for PCOS, thyroid, or perimenopause',
      'Adults managing acidity, sluggish digestion, bone/calcium wellness, or recurring kidney stones',
      'Existing homeopathy patients who want a structured preventive wellness plan after recovery',
    ],
    sessionStages: [
      {
        step: '01',
        title: 'Daily Routine & Habit Review',
        detail:
          'Evaluate meal timings, hydration, sleep schedule, thermal sensitivity, and recurring seasonal weak points.',
      },
      {
        step: '02',
        title: 'Constitutional Nutrition Plan',
        detail:
          'Practical guidance around everyday Indian home meals—what nourishes your digestion and what quietly triggers flares.',
      },
      {
        step: '03',
        title: 'Preventive Seasonal Strategy',
        detail:
          'Prepare ahead for summer heat, monsoon allergies, and winter respiratory or joint stiffness.',
      },
      {
        step: '04',
        title: 'Clear Actionable Summary',
        detail:
          'Receive simple written guidance you can realistically follow alongside your homeopathic care.',
      },
    ],
    keyBenefits: [
      'Grounded in practical Indian home foods—no unrealistic fad diets',
      'Accelerates and protects results achieved through homeopathic remedies',
      'Tailored for children, working professionals, women, and senior citizens',
      'Focuses on long-term disease prevention and sustainable daily energy',
    ],
    relatedProblemSlugs: [
      'digestive-disorders',
      'bone-joint-disorders',
      'kidney-stones-urinary',
      'thyroid-disorders',
      'pediatric-child-health',
      'womens-health-infertility',
    ],
    faqs: [
      {
        question: 'Does Individual Health Guidance require strict or expensive diet plans?',
        answer:
          'Never. Our guidance is designed around normal, wholesome Indian home-cooked food, practical hydration, and realistic sleep and movement habits.',
      },
      {
        question: 'Can I book this session even if I do not have a severe illness right now?',
        answer:
          'Yes. Many families book an Individual Health Guidance review for preventive immunity, child growth support, digestive reset, or sustainable energy.',
      },
    ],
  },
];

export const PROBLEM_CATEGORIES: ('All' | ProblemCategory)[] = [
  'All',
  'Chronic & Organ Care',
  'Skin, Allergy & Immunity',
  'Women, Child & Endocrine',
  'Mind & Emotional Care',
];

export const HEALTH_PROBLEMS: HealthProblemDetail[] = [
  {
    slug: 'digestive-disorders',
    number: '01',
    title: 'Digestive Disorders',
    marathiTitle: 'पचनाचे विकार',
    category: 'Chronic & Organ Care',
    accentTone: 'teal',
    image: CLINIC_ASSETS.problemDigestive,
    imageAlt: 'Medical editorial illustration of digestive system wellness with chamomile and mint leaves',
    shortSummary:
      'Gentle constitutional homeopathy for acidity, gas, indigestion, chronic constipation, diarrhea, stomach pain, loss of appetite, and GERD.',
    marathiSymptoms: 'अ‍ॅसिडिटी, गॅस, अपचन, बद्धकोष्ठता, अतिसार, पोटदुखी, भूक न लागणे, GERD',
    overview: [
      'Recurring acidity, bloating after simple meals, chronic constipation, or acid reflux (GERD) can quietly disrupt your work focus, appetite, and sleep. Over-the-counter antacids may silence burning for a few hours, yet the underlying digestive sensitivity returns again and again.',
      'At Shree Homeo Care, classical homeopathy treats the root digestive constitution—evaluating your meal triggers, stress-gut connection, hydration, and bowel pattern to restore comfortable, natural digestion without long-term antacid dependence.',
    ],
    symptomsCovered: [
      { name: 'Hyperacidity & Heartburn', marathi: 'अ‍ॅसिडिटी', note: 'Sour belching, chest burning, and upper abdominal discomfort after meals' },
      { name: 'Gas, Bloating & Indigestion', marathi: 'गॅस व अपचन', note: 'Heaviness, flatulence, and sluggish stomach emptying' },
      { name: 'Chronic Constipation', marathi: 'बद्धकोष्ठता', note: 'Hard, infrequent stools or incomplete bowel evacuation' },
      { name: 'Recurrent Diarrhea & IBS', marathi: 'अतिसार', note: 'Sensitive gut motility triggered by food changes or stress' },
      { name: 'Abdominal Pain & Cramps', marathi: 'पोटदुखी', note: 'Spasmodic or recurring stomach pain in adults and children' },
      { name: 'Loss of Appetite & GERD', marathi: 'भूक न लागणे / GERD', note: 'Acid reflux, nausea, and weak digestive fire' },
    ],
    rootCausePerspective:
      'Homeopathy recognizes that the gut responds closely to meal timing, food sensitivities, liver sluggishness, and nervous tension. Matching the remedy to both physical modalities and emotional stress restores lasting digestive rhythm.',
    homeopathicApproach: [
      { step: '01', title: 'Trigger & Modality Mapping', detail: 'Identify which foods, fasting gaps, or stress states worsen your acidity, bloating, or bowel irregularity.' },
      { step: '02', title: 'Constitutional Gut Remedy', detail: 'Select a gentle individualized remedy to soothe mucosal irritation and strengthen natural digestive motility.' },
      { step: '03', title: 'Realistic Meal-Rhythm Guidance', detail: 'Simple, practical adjustments to meal timing, warm hydration, and dinner intervals suited to home routines.' },
    ],
    selfCareGuidance: [
      'Keep steady meal intervals rather than skipping breakfast or eating heavy late-night dinners',
      'Sip lukewarm water through the day and limit excess tea/coffee on an empty stomach',
      'Notice if work stress or late sleep triggers morning acidity—addressing rest heals the gut faster',
    ],
    recommendedServiceId: 'homeopathic-consultation',
    faqs: [
      {
        question: 'Can homeopathy help long-standing GERD and daily acidity?',
        answer:
          'Yes. Constitutional homeopathy works to calm gastric hypersensitivity and normalize digestive rhythm so patients can gradually move away from recurring flare-ups.',
      },
      {
        question: 'Is treatment safe for children with stomach ache and poor appetite?',
        answer:
          'Yes. Sweet homeopathic globules are very gentle on young stomachs and help improve appetite and digestion naturally.',
      },
    ],
  },
  {
    slug: 'piles-fissure-fistula',
    number: '02',
    title: 'Piles, Fissure & Fistula',
    marathiTitle: 'मूळव्याध, फिशर, भगंदर',
    category: 'Chronic & Organ Care',
    accentTone: 'crimson',
    image: CLINIC_ASSETS.galleryRemedyPrep,
    imageAlt: 'Gentle classical homeopathic remedies prepared cleanly for non-surgical relief',
    shortSummary:
      'Effective, dignified, non-surgical homeopathic care for bleeding piles, anal pain, itching, fissures, and recurrent fistula discomfort.',
    marathiSymptoms: 'रक्तस्राव, वेदना, खाज, फिशर, भगंदर यासाठी प्रभावी उपचार',
    overview: [
      'Piles (hemorrhoids), painful anal fissures, and fistula often cause silent suffering—patients delay care out of embarrassment or fear of surgery. While painkillers and creams only numb surface soreness briefly, the underlying venous congestion and chronic constipation keep the condition recurring.',
      'Shree Homeo Care provides completely confidential, non-surgical classical homeopathic treatment aimed at relieving bleeding, burning pain, and itching while simultaneously correcting chronic constipation and strengthening local tissue healing.',
    ],
    symptomsCovered: [
      { name: 'Bleeding & Non-Bleeding Piles', marathi: 'मूळव्याध व रक्तस्राव', note: 'Painless or painful bleeding during stool passage and venous swelling' },
      { name: 'Anal Fissure Pain & Burning', marathi: 'फिशर व वेदना', note: 'Sharp tearing pain or lingering burning sensation after bowel movements' },
      { name: 'Perianal Itching & Soreness', marathi: 'खाज व जळजळ', note: 'Persistent irritation, discomfort while sitting, and sensitivity' },
      { name: 'Fistula Discharge & Support', marathi: 'भगंदर', note: 'Constitutional support to calm recurring inflammation and improve healing resilience' },
    ],
    rootCausePerspective:
      'Portal venous pressure, sedentary sitting hours, dehydration, and straining during constipation are primary drivers. Classical homeopathy relieves acute bleeding and pain while resolving the root bowel tendency so recurrence drops dramatically.',
    homeopathicApproach: [
      { step: '01', title: 'Private, Dignified Assessment', detail: 'Understand stool consistency, bleeding nature, sitting posture, and digestive history in complete privacy.' },
      { step: '02', title: 'Targeted Vascular & Tissue Support', detail: 'Gentle remedies calm acute bleeding, stinging pain, and fissure spasm without harsh laxatives.' },
      { step: '03', title: 'Long-Term Bowel Regularity', detail: 'Fiber, hydration, and constitutional treatment prevent hard stools from re-injuring healing tissue.' },
    ],
    selfCareGuidance: [
      'Avoid straining during bowel movements and include natural seasonal fruits, leafy vegetables, and adequate water daily',
      'Take brief standing or walking breaks every hour if your work requires long desk sitting',
      'Avoid excess spicy, deep-fried, or overly dry foods during active flare-ups',
    ],
    recommendedServiceId: 'homeopathic-consultation',
    faqs: [
      {
        question: 'Can early-stage piles and fissures be managed without surgery?',
        answer:
          'Many Grade 1–2 hemorrhoids and acute or chronic fissures respond very well to timely classical homeopathy paired with bowel-softening dietary habits. We also give honest medical advice if surgical evaluation is ever required.',
      },
      {
        question: 'Are consultations for piles and fissures completely private?',
        answer:
          'Yes. Every consultation is conducted one-on-one with Dr. Rani Chaudhary in complete confidentiality.',
      },
    ],
  },
  {
    slug: 'allergic-conditions',
    number: '03',
    title: 'Allergic Conditions',
    marathiTitle: 'अ‍ॅलर्जीक समस्या',
    category: 'Skin, Allergy & Immunity',
    accentTone: 'teal',
    image: CLINIC_ASSETS.heroInsetCircle,
    imageAlt: 'Natural homeopathic globules, chamomile, calendula petals, and tincture vials for allergy relief',
    shortSummary:
      'Natural immune-balancing homeopathic care for recurring cold, sneezing spells, itchy watery eyes, skin allergies, and food sensitivities.',
    marathiSymptoms: 'सर्दी, शिंक, डोळ्यांची खाज, त्वचेची अ‍ॅलर्जी, अन्नाची अ‍ॅलर्जी',
    overview: [
      'Morning sneezing bouts, dust sensitivity, itchy red eyes, sudden hives, or reacting to everyday foods can leave you constantly relying on drowsy antihistamines. Yet suppressing the histamine reaction for a day does not retrain an oversensitive immune system.',
      'Classical homeopathy works gently at the constitutional level to lower immune hyper-reactivity—helping your body respond calmly to seasonal pollen, dust, weather shifts, and dietary triggers without daytime sleepiness.',
    ],
    symptomsCovered: [
      { name: 'Allergic Rhinitis & Sneezing', marathi: 'सर्दी व शिंका', note: 'Early-morning sneezing spells, watery nose, and dust or pollen sensitivity' },
      { name: 'Itchy & Watery Eyes', marathi: 'डोळ्यांची खाज', note: 'Seasonal allergic conjunctivitis, redness, and irritation' },
      { name: 'Skin Allergies & Urticaria', marathi: 'त्वचेची अ‍ॅलर्जी', note: 'Sudden hives, red welts, rashes, and contact hypersensitivity' },
      { name: 'Food Sensitivities', marathi: 'अन्नाची अ‍ॅलर्जी', note: 'Digestive or skin reactions triggered by specific foods or cold beverages' },
    ],
    rootCausePerspective:
      'Allergies represent an over-alert immune response rather than simple weakness. By assessing inherited allergic tendencies, thermal preference, and seasonal modalities, constitutional remedies gently build steady immune tolerance.',
    homeopathicApproach: [
      { step: '01', title: 'Allergen & Seasonal Pattern Review', detail: 'Track whether dust, weather transitions, humidity, or certain foods set off your symptoms.' },
      { step: '02', title: 'Non-Drowsy Acute & Constitutional Care', detail: 'Ease current sneezing, itching, or hives while working deeply on long-term immune balance.' },
      { step: '03', title: 'Pre-Seasonal Strengthening', detail: 'Scheduled follow-ups ahead of monsoon and winter transitions reduce flare intensity year over year.' },
    ],
    selfCareGuidance: [
      'Wash pillowcases in warm water weekly and minimize damp dust accumulation in bedrooms',
      'Keep a brief symptom diary noting foods or weather shifts preceding skin or nasal flares',
      'Avoid abrupt shifts between chilled air conditioning and warm outdoor air when sensitive',
    ],
    recommendedServiceId: 'homeopathic-consultation',
    faqs: [
      {
        question: 'Do homeopathic allergy medicines cause drowsiness like antihistamines?',
        answer:
          'No. Classical homeopathic remedies are completely non-drowsy and safe for students, drivers, and working professionals.',
      },
      {
        question: 'Can children with dust allergy and frequent sneezing take homeopathy?',
        answer:
          'Yes. Children typically respond wonderfully to gentle constitutional allergy remedies.',
      },
    ],
  },
  {
    slug: 'skin-hair-disorders',
    number: '04',
    title: 'Skin & Hair Disorders',
    marathiTitle: 'त्वचेचे विकार / केसांच्या समस्या',
    category: 'Skin, Allergy & Immunity',
    accentTone: 'crimson',
    image: CLINIC_ASSETS.problemSkinHair,
    imageAlt: 'Clear healthy skin and hair botanical wellness editorial portrait with calendula and homeopathic bottle',
    shortSummary:
      'Internal, steroid-free constitutional healing for acne, eczema, psoriasis, chronic itching, skin eruptions, hair fall, and scalp dandruff.',
    marathiSymptoms: 'मुरूम, एक्झिमा, सोरायसिस, खाज, त्वचारोग आणि केस गळणे, कोंडा',
    overview: [
      'Skin and scalp conditions often reflect deeper hormonal, digestive, immune, or stress imbalances inside the body. Heavy steroid creams may flatten a rash for a week, only for it to rebound stronger once the ointment stops.',
      'At Shree Homeo Care, Dr. Rani treats skin and hair disorders from within—pairing individualized constitutional homeopathy with clean scalp/skin habits to promote steady, lasting clarity and stronger hair roots.',
    ],
    symptomsCovered: [
      { name: 'Acne & Hormonal Breakouts', marathi: 'मुरूम व पुटकुळ्या', note: 'Recurring facial or back acne, oil imbalance, and post-acne tenderness' },
      { name: 'Eczema & Dermatitis', marathi: 'एक्झिमा व खाज', note: 'Dry, itchy, inflamed, or weeping skin patches in children and adults' },
      { name: 'Psoriasis & Chronic Scaling', marathi: 'सोरायसिस', note: 'Silvery plaques, scalp scaling, and stress-linked skin flare-ups' },
      { name: 'Hair Fall & Alopecia', marathi: 'केस गळणे', note: 'Thinning hair, postpartum shedding, stress-induced hair loss, and weak roots' },
      { name: 'Dandruff & Scalp Itching', marathi: 'कोंडा', note: 'Persistent flaky scalp, seborrheic irritation, and fungal susceptibility' },
    ],
    rootCausePerspective:
      'In classical homeopathy, suppressing surface skin eruptions externally can drive inflammation deeper. Treating internal digestion, thyroid/hormonal harmony, and emotional stress clears skin and nourishes hair follicles sustainably.',
    homeopathicApproach: [
      { step: '01', title: 'Internal & External Trigger Review', detail: 'Evaluate itching timings, sweat or heat aggravation, hormones, gut health, and stress links.' },
      { step: '02', title: 'Steroid-Free Internal Remedy', detail: 'Prescribe gentle internal potencies that calm inflammation and reduce recurring flare cycles.' },
      { step: '03', title: 'Skin & Scalp Recovery Tracking', detail: 'Monitor gradual soothing of redness, scaling, and shedding across follow-up reviews.' },
    ],
    selfCareGuidance: [
      'Use mild, fragrance-free cleansers and avoid harsh chemical peels or unprescribed steroid creams',
      'Prioritize protein, iron-rich whole foods, hydration, and restorative sleep for hair follicle strength',
      'Keep nails short and moisturize dry eczema-prone skin gently right after lukewarm baths',
    ],
    recommendedServiceId: 'homeopathic-consultation',
    faqs: [
      {
        question: 'How long does constitutional homeopathy take for eczema, psoriasis, or hair fall?',
        answer:
          'Because internal healing works gently at the root rather than masking symptoms with steroids, acute itching often eases early while deeper chronic skin or hair regrowth improves steadily over 2 to 6 months.',
      },
      {
        question: 'Can teenagers with persistent acne take homeopathic treatment safely?',
        answer:
          'Yes. Homeopathy addresses teenage hormonal breakouts gently without harsh drying retinoids or antibiotic overuse.',
      },
    ],
  },
  {
    slug: 'respiratory-disorders',
    number: '05',
    title: 'Respiratory Disorders',
    marathiTitle: 'श्वसनाचे विकार',
    category: 'Skin, Allergy & Immunity',
    accentTone: 'teal',
    image: CLINIC_ASSETS.problemRespiratory,
    imageAlt: 'Medical editorial illustration of healthy human lungs and bronchial airways framed by eucalyptus leaves',
    shortSummary:
      'Root-cause respiratory and airway resilience care for recurrent colds, chronic cough, asthma, bronchitis, sinusitis, and frequent chest infections.',
    marathiSymptoms: 'सर्दी, खोकला, दमा, ब्रॉन्कायटिस, सायनसायटिस, वारंवार होणारे श्वसनाचे संसर्ग',
    overview: [
      'Recurrent sinus headaches, lingering coughs after every weather shift, wheezing nights, or frequent bronchitis leave both children and adults exhausted. Treating each episode in isolation rarely breaks the cycle of recurring respiratory infections.',
      'Classical homeopathy at Shree Homeo Care supports clear airways and stronger respiratory immunity—helping reduce the frequency, intensity, and duration of asthma, sinusitis, and bronchial flare-ups safely across all ages.',
    ],
    symptomsCovered: [
      { name: 'Recurrent Cold & Chronic Cough', marathi: 'सर्दी व खोकला', note: 'Dry tickling cough, chest congestion, and lingering post-viral coughs' },
      { name: 'Bronchial Asthma & Wheezing', marathi: 'दमा', note: 'Tightness in chest, nighttime wheezing, and weather-triggered breathlessness' },
      { name: 'Sinusitis & Nasal Congestion', marathi: 'सायनसायटिस', note: 'Facial heaviness, forehead sinus headache, and post-nasal drip' },
      { name: 'Bronchitis & Frequent Infections', marathi: 'ब्रॉन्कायटिस व वारंवार संसर्ग', note: 'Recurring lower airway inflammation and low seasonal chest resistance' },
    ],
    rootCausePerspective:
      'Airway hypersensitivity is strongly tied to thermal sensitivity (cold air, damp monsoon, fan drafts) and inherited allergic traits. Constitutional homeopathy gradually strengthens mucosal immunity so airways react less severely.',
    homeopathicApproach: [
      { step: '01', title: 'Airway & Weather Modality Study', detail: 'Analyze time of cough worsening, cold drink triggers, seasonal cycles, and family asthma history.' },
      { step: '02', title: 'Safe Coordinated Relief', detail: 'Provide gentle homeopathic remedies that work safely alongside any prescribed emergency inhalers.' },
      { step: '03', title: 'Long-Term Lung Resilience', detail: 'Build steadier resistance between episodes so recurrent infections become far less frequent.' },
    ],
    selfCareGuidance: [
      'Keep prescribed emergency inhalers available as advised while building constitutional immunity',
      'Practice gentle warm steam inhalation during sinus heaviness and stay hydrated with warm liquids',
      'Protect throat and chest from abrupt cold drafts or chilled beverages during seasonal transitions',
    ],
    recommendedServiceId: 'homeopathic-consultation',
    faqs: [
      {
        question: 'If I use an asthma inhaler, can I still start homeopathic treatment?',
        answer:
          'Yes. You should never abruptly stop an emergency inhaler. Homeopathy works safely alongside it to gradually lower episode frequency and improve breathing comfort.',
      },
      {
        question: 'Does homeopathy help chronic sinus headaches and blocked nose?',
        answer:
          'Yes. Individualized remedies help ease sinus drainage, facial pressure, and recurrent seasonal sinusitis naturally.',
      },
    ],
  },
  {
    slug: 'womens-health-infertility',
    number: '06',
    title: "Women's Menstrual Health & Infertility",
    marathiTitle: 'स्त्रियांचे पाळीसंबंधीत आजार, वंध्यत्व',
    category: 'Women, Child & Endocrine',
    accentTone: 'crimson',
    image: CLINIC_ASSETS.problemWomensHealth,
    imageAlt: 'Calm Indian woman relaxing comfortably with warm herbal tea in sunlit room',
    shortSummary:
      'Compassionate, hormone-balancing constitutional care for irregular periods, painful cycles, PMS, PCOS, menopause transitions, and fertility support.',
    marathiSymptoms: 'मासिक पाळीतील अनियमितता, वेदना, PMS, रजोनिवृत्तीतील त्रास, वंध्यत्व',
    overview: [
      'Hormonal health shapes a woman’s physical vitality, mood, sleep, skin, and reproductive well-being across every decade of life. Irregular cycles, painful cramps, PCOS, menopausal hot flashes, or fertility challenges deserve unhurried, empathetic medical attention rather than synthetic hormone suppression alone.',
      'Dr. Rani Chaudhary provides a comfortable, strictly confidential clinical space where women can speak openly about menstrual, hormonal, and emotional concerns—supported through gentle classical homeopathy and lifestyle alignment.',
    ],
    symptomsCovered: [
      { name: 'Irregular Cycles & PCOS / PCOD', marathi: 'मासिक पाळीतील अनियमितता', note: 'Delayed, scanty, or prolonged cycles and hormonal imbalance' },
      { name: 'Menstrual Pain & Cramps', marathi: 'पाळीतील वेदना', note: 'Dysmenorrhea, lower back ache, fatigue, and pelvic heaviness' },
      { name: 'PMS & Mood Fluctuations', marathi: 'PMS त्रास', note: 'Pre-menstrual irritability, bloating, headaches, and breast tenderness' },
      { name: 'Menopause & Perimenopause Care', marathi: 'रजोनिवृत्तीतील त्रास', note: 'Hot flashes, night sweats, sleep changes, and emotional shifts' },
      { name: 'Holistic Fertility Support', marathi: 'वंध्यत्व मार्गदर्शन', note: 'Gentle constitutional balance supporting natural ovulatory health and emotional calm' },
    ],
    rootCausePerspective:
      'The endocrine axis is finely sensitive to thyroid balance, metabolic health, sleep quality, and emotional stress. Constitutional homeopathy gently nudges your body’s own hormonal rhythm back into steadier balance without artificial hormones.',
    homeopathicApproach: [
      { step: '01', title: 'Complete Hormonal & Emotional Intake', detail: 'Review cycle history, ultrasound or hormone labs, sleep, and emotional stressors in complete privacy.' },
      { step: '02', title: 'Gentle Endocrine Constitutional Remedy', detail: 'Match a personalized remedy to regulate cycle regularity, ease cramps, and support reproductive wellness.' },
      { step: '03', title: 'Cycle-by-Cycle Progress Reviews', detail: 'Track natural cycle stabilization, mood ease, and energy improvements across consecutive months.' },
    ],
    selfCareGuidance: [
      'Maintain consistent sleep hours and balanced protein-rich breakfasts to stabilize insulin and hormones',
      'Gentle daily walking or stretching supports pelvic circulation and eases menstrual cramps',
      'Give emotional stress equal care—fertility and hormonal cycles respond strongly to inner calm',
    ],
    recommendedServiceId: 'homeopathic-consultation',
    faqs: [
      {
        question: 'Can classical homeopathy help regulate irregular periods in PCOS naturally?',
        answer:
          'Yes. Constitutional homeopathy paired with practical dietary and sleep guidance supports natural cycle regularity, hormonal skin clarity, and reduced PMS discomfort.',
      },
      {
        question: 'Is Dr. Rani available for private women’s consultations online as well?',
        answer:
          'Yes. Both private in-clinic sessions in Amravati and confidential phone call or WhatsApp consultations are available.',
      },
    ],
  },
  {
    slug: 'pediatric-child-health',
    number: '07',
    title: 'Pediatric & Child Health',
    marathiTitle: 'लहान मुलांचे आजार',
    category: 'Women, Child & Endocrine',
    accentTone: 'teal',
    image: CLINIC_ASSETS.problemPediatric,
    imageAlt: 'Happy healthy Indian toddler playing gently in a sunlit family clinic room',
    shortSummary:
      'Sweet, gentle, side-effect-free homeopathy for childhood colds, cough, fever, stomach ache, teething troubles, recurrent illness, and healthy growth.',
    marathiSymptoms: 'सर्दी, खोकला, ताप, पोटदुखी, दात येताना होणारे त्रास, वारंवार आजार होणे, वाढीतील अडचणी',
    overview: [
      'Parents naturally worry when a child catches a cold, tonsillitis, or stomach upset every few weeks and repeatedly needs antibiotics or bitter syrups. Childhood is the ideal time to strengthen natural immunity gently without harsh chemical load.',
      'At Shree Homeo Care, children love our sweet, easy-to-take homeopathic globules. Dr. Rani takes time to understand your child’s temperament, appetite, sleep, and recurrent triggers to build steady immunity and healthy developmental growth.',
    ],
    symptomsCovered: [
      { name: 'Recurrent Cold, Cough & Tonsils', marathi: 'सर्दी, खोकला व वारंवार आजार', note: 'Frequent upper respiratory infections, enlarged tonsils, and adenoids' },
      { name: 'Gentle Fever & Acute Support', marathi: 'ताप व हंगामी आजार', note: 'Calm supportive care alongside attentive monitoring for acute childhood episodes' },
      { name: 'Stomach Ache & Poor Appetite', marathi: 'पोटदुखी व पचन', note: 'Colic, gas, recurrent tummy pain, constipation, and fussy eating' },
      { name: 'Teething Troubles', marathi: 'दात येताना होणारे त्रास', note: 'Gum irritability, mild loose stools, and restless sleep during dentition' },
      { name: 'Growth, Immunity & Focus Support', marathi: 'वाढीतील अडचणी', note: 'Constitutional support for healthy weight gain, resilience, and calm concentration' },
    ],
    rootCausePerspective:
      'Every child has a distinct constitutional temperament and growth rhythm. Addressing recurrent susceptibility gently in early years helps children bounce back faster and stay healthier through school seasons.',
    homeopathicApproach: [
      { step: '01', title: 'Child-Friendly Consultation', detail: 'Unhurried, warm conversation with parents covering birth history, immunity patterns, sleep, and behavior.' },
      { step: '02', title: 'Sweet, Gentle Globules', detail: 'Easy-to-administer, non-bitter homeopathic doses calibrated specifically for infants and school-age kids.' },
      { step: '03', title: 'Parent Guidance & Growth Tracking', detail: 'Clear nutrition, hydration, and red-flag guidance so parents feel confident and supported.' },
    ],
    selfCareGuidance: [
      'Offer fresh home-cooked meals, seasonal fruits, and adequate rest—avoiding excess packaged sugary snacks',
      'Maintain regular bedtime routines to support natural growth hormones and stronger immunity',
      'Always seek prompt pediatric emergency care for very high persistent fever or breathing distress',
    ],
    recommendedServiceId: 'homeopathic-consultation',
    faqs: [
      {
        question: 'From what age can children safely take homeopathic medicines?',
        answer:
          'Classical homeopathic remedies are ultra-gentle and can be safely prescribed for infants (including teething support), toddlers, and older children under qualified supervision.',
      },
      {
        question: 'Will my child refuse the taste of the medicine?',
        answer:
          'No—homeopathic remedies are dispensed in mild, pleasant-tasting sweet globules or gentle drops that children take happily without struggle.',
      },
    ],
  },
  {
    slug: 'bone-joint-disorders',
    number: '08',
    title: 'Bone & Joint Disorders',
    marathiTitle: 'हाडांचे आजार',
    category: 'Chronic & Organ Care',
    accentTone: 'crimson',
    image: CLINIC_ASSETS.problemBoneJoint,
    imageAlt: 'Medical editorial illustration of healthy human knee joint and skeletal alignment with botanical leaves',
    shortSummary:
      'Long-term, stomach-safe homeopathic relief for knee pain, back pain, arthritis, lumbar stiffness, bone fragility, and calcium deficiency support.',
    marathiSymptoms: 'गुडघेदुखी, पाठदुखी, संधिवात, कंबरदुखी, हाडांची ठिसूळता, कॅल्शियमची कमतरता',
    overview: [
      'Knee stiffness on stairs, nagging lower back pain, arthritic joint swelling, or weakening bone strength can gradually restrict your independence and daily joy. Frequent reliance on chemical painkillers often causes gastric acidity or kidney strain without slowing joint wear.',
      'Classical homeopathy at Shree Homeo Care offers gentle, stomach-friendly relief that eases joint inflammation, morning stiffness, and nerve-related back discomfort while supporting overall musculoskeletal vitality and mineral assimilation.',
    ],
    symptomsCovered: [
      { name: 'Knee Pain & Osteoarthritis', marathi: 'गुडघेदुखी', note: 'Pain on climbing stairs, creaking joints, and stiffness after sitting' },
      { name: 'Back Pain & Lumbar Spondylosis', marathi: 'पाठदुखी व कंबरदुखी', note: 'Lower back ache, cervical neck stiffness, and postural strain' },
      { name: 'Arthritis & Joint Inflammation', marathi: 'संधिवात', note: 'Swollen, tender joints sensitive to damp or cold weather' },
      { name: 'Bone Fragility & Calcium Support', marathi: 'हाडांची ठिसूळता व कॅल्शियम कमतरता', note: 'Constitutional assimilation support alongside balanced nutrition and Vitamin D care' },
    ],
    rootCausePerspective:
      'Joint complaints vary markedly from person to person—some stiffen at rest and feel better moving, while others ache with exertion or cold damp weather. Matching these precise modalities allows gentle, lasting mobility relief.',
    homeopathicApproach: [
      { step: '01', title: 'Mobility & Pain-Modality Assessment', detail: 'Review X-rays or Vitamin D/calcium reports along with stiffness timing and weather triggers.' },
      { step: '02', title: 'Stomach-Safe Anti-Inflammatory Care', detail: 'Individualized remedies ease joint aching and swelling without irritating the stomach lining.' },
      { step: '03', title: 'Strength & Posture Support', detail: 'Pair remedies with gentle joint-friendly movement and calcium-rich daily dietary guidance.' },
    ],
    selfCareGuidance: [
      'Gentle low-impact walking and daily stretching keep synovial fluid nourishing your joints',
      'Ensure morning sunlight exposure and calcium-rich foods (sesame, ragi, dairy, leafy greens)',
      'Maintain ergonomic posture during prolonged desk work or household lifting',
    ],
    recommendedServiceId: 'homeopathic-consultation',
    faqs: [
      {
        question: 'Is homeopathic joint treatment safe for senior citizens with acidity or blood pressure?',
        answer:
          'Yes. Unlike NSAID painkillers, classical homeopathic remedies do not irritate the stomach or interfere with routine blood pressure medications.',
      },
      {
        question: 'Can homeopathy help weather-related arthritis stiffness?',
        answer:
          'Yes. Weather and movement modalities are a particular strength of classical homeopathic prescribing for arthritis and joint pain.',
      },
    ],
  },
  {
    slug: 'kidney-stones-urinary',
    number: '09',
    title: 'Kidney Stones & Urinary Disorders',
    marathiTitle: 'मुतखडा व मूत्रमार्गाच्या समस्या',
    category: 'Chronic & Organ Care',
    accentTone: 'teal',
    svgVisualKey: 'kidney',
    imageAlt: 'Medical editorial illustration of healthy kidneys and urinary tract balance',
    shortSummary:
      'Gentle, non-invasive homeopathic support for kidney stones, painful or burning urination, frequent urination, and recurrent bladder discomfort.',
    marathiSymptoms: 'मुतखडा, लघवीचा त्रास, जळजळ, वारंवार लघवी लागणे, मूत्राशयाचे विकार',
    overview: [
      'Kidney stones (renal calculi) and recurring urinary tract irritation bring sudden sharp pain, burning urination, and anxiety over repeat episodes—even after a stone is removed surgically, the body’s tendency to form new stones often remains.',
      'Classical homeopathy at Shree Homeo Care supports natural urinary flow, calms painful spasms and burning discomfort, helps manage small uncomplicated stones safely, and works constitutionally to reduce the long-term tendency for stone recurrence.',
    ],
    symptomsCovered: [
      { name: 'Kidney Stones (Renal Calculi)', marathi: 'मुतखडा', note: 'Supportive care for small stones and constitutional prevention of repeat stone formation' },
      { name: 'Burning & Painful Urination', marathi: 'लघवीला जळजळ व त्रास', note: 'Soothing urinary tract irritation, stinging discomfort, and lower flank heaviness' },
      { name: 'Frequent or Urgent Urination', marathi: 'वारंवार लघवी लागणे', note: 'Irritable bladder sensation and disturbed nighttime rest' },
      { name: 'Recurrent Bladder & UTI Tendency', marathi: 'मूत्राशयाचे विकार', note: 'Strengthening urinary tract resilience against recurring inflammation' },
    ],
    rootCausePerspective:
      'Stone formation and recurrent urinary burning are linked closely to metabolic mineral balance, hydration habits, and constitutional susceptibility. Treating both the acute discomfort and the underlying stone-forming tendency delivers deeper protection.',
    homeopathicApproach: [
      { step: '01', title: 'Ultrasound & Symptom Review', detail: 'Carefully inspect stone size, location, urine routine reports, and exact pain radiation.' },
      { step: '02', title: 'Targeted Urinary & Stone Support', detail: 'Prescribe gentle remedies to soothe burning, relax ureteric spasm, and aid natural clearance where safe.' },
      { step: '03', title: 'Anti-Recurrence Prevention Plan', detail: 'Constitutional remedies plus tailored hydration and dietary guidance reduce future stone risk.' },
    ],
    selfCareGuidance: [
      'Sip clean water consistently throughout the day so urine stays pale and clear—especially in Amravati summers',
      'Moderate excess salt, carbonated colas, and heavy oxalate foods if prone to calcium-oxalate stones',
      'Seek immediate urgent medical evaluation if you experience high fever with chills or complete urinary blockage',
    ],
    recommendedServiceId: 'homeopathic-consultation',
    faqs: [
      {
        question: 'Can homeopathy prevent kidney stones from coming back again?',
        answer:
          'Yes. One of the biggest strengths of classical constitutional homeopathy is addressing the metabolic tendency to form repeat stones alongside sensible hydration habits.',
      },
      {
        question: 'Should I bring my sonography (USG) report to the clinic?',
        answer:
          'Yes, please bring any recent ultrasound or urine test reports so Dr. Rani can review exact stone dimensions and advise you safely.',
      },
    ],
  },
  {
    slug: 'thyroid-disorders',
    number: '10',
    title: 'Thyroid Disorders',
    marathiTitle: 'थायरॉईड समस्या',
    category: 'Women, Child & Endocrine',
    accentTone: 'crimson',
    svgVisualKey: 'thyroid',
    imageAlt: 'Medical editorial illustration of balanced thyroid endocrine gland with botanical wellness accents',
    shortSummary:
      'Whole-body constitutional support for hypothyroidism and hyperthyroidism—easing fatigue, weight shifts, irritability, hair fall, and menstrual irregularity.',
    marathiSymptoms: 'थायरॉईड वाढणे किंवा कमी होणे, थकवा, वजनातील बदल, चिडचिड, मासिक पाळीतील तक्रारी',
    overview: [
      'Even when thyroid lab numbers look borderline or are managed with daily tablets, many patients continue to battle persistent tiredness, unexplained weight changes, hair thinning, feeling overly cold or warm, mood swings, and menstrual irregularity.',
      'At Shree Homeo Care, classical homeopathy supports the entire endocrine and stress axis safely alongside your monitored thyroid reports—aiming to improve daily energy, metabolism, emotional steadiness, and long-term thyroid resilience.',
    ],
    symptomsCovered: [
      { name: 'Hypothyroidism & Hyperthyroidism Support', marathi: 'थायरॉईड वाढणे किंवा कमी होणे', note: 'Constitutional endocrine support coordinated carefully with periodic TSH/T3/T4 monitoring' },
      { name: 'Persistent Fatigue & Brain Fog', marathi: 'थकवा व सुस्ती', note: 'Low morning energy, sluggishness, and poor concentration' },
      { name: 'Weight & Metabolic Fluctuations', marathi: 'वजनातील बदल', note: 'Stubborn weight gain, puffiness, or unexpected weight shifts' },
      { name: 'Irritability & Emotional Sensitivity', marathi: 'चिडचिड व तणाव', note: 'Mood swings, restlessness, and stress-linked hormonal imbalance' },
      { name: 'Thyroid-Related Menstrual & Hair Issues', marathi: 'मासिक पाळीतील तक्रारी', note: 'Irregular periods, dry skin, and diffuse scalp hair thinning' },
    ],
    rootCausePerspective:
      'The thyroid responds deeply to chronic emotional stress, autoimmune tendencies, sleep debt, and digestive health. Constitutional care looks at your whole metabolic and emotional state rather than treating a single lab number in isolation.',
    homeopathicApproach: [
      { step: '01', title: 'Endocrine & Lifestyle Profiling', detail: 'Review TSH/T3/T4 trends, energy highs/lows, thermal preference, sleep, and stress load.' },
      { step: '02', title: 'Coordinated Constitutional Remedy', detail: 'Work safely alongside your ongoing thyroid medication—never making abrupt unsafe stops.' },
      { step: '03', title: 'Periodic Lab & Symptom Tracking', detail: 'Review energy, mood, menstrual regularity, and follow-up blood work steadily over time.' },
    ],
    selfCareGuidance: [
      'Never abruptly stop prescribed thyroid tablets; keep periodic TSH blood monitoring consistent',
      'Prioritize steady sleep hours, daily brisk walking, and balanced protein-rich home meals',
      'Manage chronic emotional stress actively, as cortisol directly impacts thyroid conversion',
    ],
    recommendedServiceId: 'homeopathic-consultation',
    faqs: [
      {
        question: 'Can I take homeopathic treatment while already on daily thyroid medication?',
        answer:
          'Yes. Homeopathic remedies work gently alongside existing thyroid prescriptions to improve energy, hair, weight balance, and emotional well-being while you monitor labs regularly.',
      },
      {
        question: 'Does stress worsen thyroid symptoms?',
        answer:
          'Yes—emotional strain strongly influences endocrine balance, which is why our clinic combines constitutional homeopathy with supportive stress guidance.',
      },
    ],
  },
  {
    slug: 'mental-health-stress',
    number: '11',
    title: 'Mental Health & Stress Guidance',
    marathiTitle: 'मानसिक समस्या व ताणतणाव मार्गदर्शन',
    category: 'Mind & Emotional Care',
    accentTone: 'teal',
    image: CLINIC_ASSETS.galleryCounsellingSpace,
    imageAlt: 'Calm private counselling sanctuary at Shree Homeo Care for mental well-being and stress recovery',
    shortSummary:
      'Confidential personal counselling and non-habit-forming homeopathic care for chronic stress, anxiety, low mood, insomnia, irritability, and emotional instability.',
    marathiSymptoms: 'ताण, चिंता, नैराश्य, निद्रानाश, चिडचिड, भावनिक अस्थिरता यासाठी समुपदेशन व होमिओपॅथिक उपचार',
    overview: [
      'Emotional exhaustion, constant worry, heavy sadness, sleepless nights, or sudden irritability are not personal weaknesses—they are signals that your mind and nervous system need compassionate, skilled support.',
      'At Shree Homeo Care & Counselling Center, Dr. Rani Chaudhary offers a deeply respectful, completely private space that unites empathetic personal counselling with gentle, non-sedating homeopathic remedies—helping you regain calm sleep, emotional balance, and everyday peace of mind.',
    ],
    symptomsCovered: [
      { name: 'Chronic Stress & Burnout', marathi: 'ताणतणाव', note: 'Work overload, academic pressure, caregiving exhaustion, and mental fatigue' },
      { name: 'Anxiety & Overthinking', marathi: 'चिंता व अस्वस्थता', note: 'Restlessness, anticipatory worry, palpitations, and racing thoughts' },
      { name: 'Low Mood & Emotional Heaviness', marathi: 'नैराश्य', note: 'Loss of interest, lingering grief, feeling overwhelmed, and low motivation' },
      { name: 'Insomnia & Disturbed Sleep', marathi: 'निद्रानाश', note: 'Difficulty falling asleep, waking in the middle of the night, and unrefreshing sleep' },
      { name: 'Irritability & Emotional Instability', marathi: 'चिडचिड व भावनिक अस्थिरता', note: 'Short temper, mood swings, and feeling emotionally drained by minor triggers' },
    ],
    rootCausePerspective:
      'Mind and body communicate continuously. By listening deeply to your life story without stigma and matching a constitutional remedy to your unique emotional and sleep pattern, recovery becomes gentler, clearer, and free from sedative dependency.',
    homeopathicApproach: [
      { step: '01', title: 'Confidential One-on-One Listening', detail: 'Unhurried private session in English, Hindi, or Marathi—strictly confidential and judgment-free.' },
      { step: '02', title: 'Practical Emotional Counselling', detail: 'Grounded tools for calming overthinking, rebuilding boundaries, and restoring steady daily rhythm.' },
      { step: '03', title: 'Gentle Constitutional Homeopathy', detail: 'Non-habit-forming, non-drowsy remedies selected to support nervous-system calm and deeper sleep.' },
    ],
    selfCareGuidance: [
      'Step away from glowing screens 45 minutes before bedtime and keep a calm wind-down ritual',
      'Share feelings with a trusted counsellor rather than carrying silent stress until physical symptoms erupt',
      'Spend 15 minutes daily in morning sunlight and unhurried breathing to reset your nervous system',
    ],
    recommendedServiceId: 'stress-emotional-wellbeing',
    faqs: [
      {
        question: 'Will my counselling visit be kept completely private?',
        answer:
          'Yes. Strict medical confidentiality is guaranteed for every in-clinic and online counselling session.',
      },
      {
        question: 'Can I book counselling and homeopathy together in one visit?',
        answer:
          'Yes. Our integrated Stress & Emotional Well-being consultation combines both personal counselling and individualized homeopathic care seamlessly.',
      },
    ],
  },
];

export function getServiceById(id: string | undefined): ServiceDetail | undefined {
  return SERVICE_DETAILS.find((service) => service.id === id);
}

export function getProblemBySlug(slug: string | undefined): HealthProblemDetail | undefined {
  return HEALTH_PROBLEMS.find((problem) => problem.slug === slug);
}
