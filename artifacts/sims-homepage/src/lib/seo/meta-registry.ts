/**
 * Background SEO / CTR copy. Visible page headings are not read from this file.
 * `lastUpdated` is the date a title was last tuned for search CTR tests.
 */

export const SEO_TUNED_AT = '2026-12-01';

export const FALLBACK_KEYWORDS = ['SIMS Dehradun', 'HNBUMU', 'Chakrata Road Dehradun'];

export const OG_TRUST_SUMMARY =
  'INC & HNBUMU approved campus on Chakrata Road, Dehradun. Clinical training and a secure campus for students and parents. Admissions open.';

export type SeoEntry = {
  path: string;
  seoTitle: string;
  seoDescription: string;
  ogTitle: string;
  ogDescription: string;
  keywords: string[];
  lastUpdated: string;
};

type SeoInput = {
  path: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  ogTitle?: string;
  ogDescription?: string;
  lastUpdated?: string;
};

export function contentSeo(input: SeoInput): SeoEntry {
  return {
    path: input.path,
    seoTitle: input.seoTitle,
    seoDescription: input.seoDescription,
    ogTitle: input.ogTitle ?? input.seoTitle,
    ogDescription: input.ogDescription ?? input.seoDescription,
    keywords: input.keywords,
    lastUpdated: input.lastUpdated ?? SEO_TUNED_AT,
  };
}

export function programSeo(program: {
  slug: string;
  name: string;
  metaDescription: string;
}): SeoEntry {
  return contentSeo({
    path: `/programs/${program.slug}`,
    seoTitle: `${program.name} in Dehradun | SIMS`,
    seoDescription: program.metaDescription,
    keywords: [
      `${program.name} Dehradun`,
      `${program.name} Uttarakhand`,
      'SIMS Dehradun',
      'HNBUMU affiliated college',
    ],
  });
}

export function blogPostSeo(post: {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
}): SeoEntry {
  return contentSeo({
    path: `/blog/${post.slug}`,
    seoTitle: post.metaTitle,
    seoDescription: post.metaDescription,
    ogTitle: post.metaTitle,
    ogDescription: post.metaDescription,
    keywords: post.keywords,
  });
}

const DEHRADUN_CORE = [
  'SIMS Dehradun',
  'nursing college Dehradun',
  'HNBUMU affiliated college',
  'paramedical college Uttarakhand',
  'Chakrata Road Dehradun',
];

const REGISTRY_LIST: SeoEntry[] = [
  contentSeo({
    path: '/',
    seoTitle: 'SIMS Dehradun: Nursing & Paramedical College (2027–28)',
    seoDescription:
      'Sushila Institute of Medical Sciences (SIMS), Dehradun — HNBUMU & INC approved B.Sc Nursing, GNM, BPT, BMLT & BMRIT. 2027–28 admissions open.',
    ogTitle: 'SIMS Dehradun: Nursing & Paramedical College (2027–28)',
    ogDescription:
      'Sushila Institute of Medical Sciences (SIMS), Dehradun — HNBUMU & INC approved B.Sc Nursing, GNM, BPT, BMLT & BMRIT. 2027–28 admissions open.',
    keywords: DEHRADUN_CORE,
  }),
  contentSeo({
    path: '/about',
    seoTitle: 'About SIMS Dehradun | INC & HNBUMU College',
    seoDescription:
      'Sushila Institute of Medical Sciences (SIMS), Dehradun — HNBUMU-affiliated nursing & paramedical institute with modern labs. Plan a visit.',
    ogTitle: 'About SIMS Dehradun for Students & Parents',
    keywords: [
      'about SIMS Dehradun',
      'Sushila Institute of Medical Sciences',
      'nursing institute Uttarakhand',
      'HNBUMU Dehradun',
      'medical college Chakrata Road',
    ],
  }),
  contentSeo({
    path: '/nursing',
    seoTitle: 'Nursing Courses in Dehradun | B.Sc, GNM | SIMS',
    seoDescription:
      'Compare B.Sc Nursing, GNM, Post Basic, and M.Sc Nursing at SIMS Dehradun. INC-aligned labs and HNBUMU affiliation. Talk to admissions today.',
    ogTitle: 'Nursing Courses at SIMS Dehradun',
    keywords: [
      'nursing courses Dehradun',
      'B.Sc Nursing Dehradun',
      'GNM college Dehradun',
      'M.Sc Nursing Uttarakhand',
      'SIMS nursing admissions',
    ],
  }),
  contentSeo({
    path: '/admissions',
    seoTitle: 'SIMS Dehradun Admissions 2027–28: Eligibility & Apply',
    seoDescription:
      'Apply for 2027–28 Nursing & Paramedical admissions at SIMS Dehradun. Check HNBUMU counselling dates, 12th PCB eligibility, documents & enquiry steps.',
    ogTitle: 'SIMS Dehradun Admissions 2027–28: Eligibility & Apply',
    keywords: [
      'SIMS admissions Dehradun',
      'nursing admission Uttarakhand',
      'HNBUMU counselling',
      'paramedical admission Dehradun',
      'apply SIMS college',
    ],
  }),
  contentSeo({
    path: '/facilities',
    seoTitle: 'SIMS Dehradun Campus | Labs, Hostel & Transport',
    seoDescription:
      'See SIMS Dehradun labs, hostel, library, and Chakrata Road transport. A supervised campus built for clinical training. Schedule a visit.',
    ogTitle: 'SIMS Campus — Labs, Hostel & Safe Transport',
    keywords: [
      'SIMS campus facilities',
      'nursing labs Dehradun',
      'medical college hostel Dehradun',
      'college bus Chakrata Road',
      'SIMS Dehradun infrastructure',
    ],
  }),
  contentSeo({
    path: '/contact-us',
    seoTitle: 'Contact SIMS Dehradun Admissions | Chakrata Road',
    seoDescription:
      'Call SIMS admissions on Chakrata Road, Dehradun for courses, fees, and campus visits. Open Monday to Saturday. Message the team today.',
    ogTitle: 'Contact SIMS Admissions on Chakrata Road',
    keywords: [
      'SIMS contact number',
      'SIMS Dehradun address',
      'Chakrata Road college admissions',
      'nursing college phone Dehradun',
      'SIMS campus visit',
    ],
  }),
  contentSeo({
    path: '/programs/bsc-nursing',
    seoTitle: 'B.Sc Nursing College in Dehradun | SIMS (Admissions 2027)',
    seoDescription:
      'Study 4-year B.Sc Nursing at SIMS Dehradun (HNBUMU & INC approved). Check 2027–28 eligibility, hospital postings, syllabus & apply online.',
    ogTitle: 'B.Sc Nursing College in Dehradun | SIMS (Admissions 2027)',
    keywords: [
      'B.Sc Nursing Dehradun',
      'B.Sc Nursing admission Uttarakhand',
      'INC nursing college Dehradun',
      'HNBUMU B.Sc Nursing',
      'SIMS B.Sc Nursing fees',
    ],
  }),
  contentSeo({
    path: '/programs/gnm',
    seoTitle: 'GNM Nursing College in Dehradun | SIMS (2027–28)',
    seoDescription:
      '3-year GNM diploma at SIMS Dehradun with hospital training & midwifery labs. INC & HNBUMU aligned program after 10+2. Apply for 2027–28.',
    ogTitle: 'GNM Nursing College in Dehradun | SIMS (2027–28)',
    keywords: [
      'GNM college Dehradun',
      'GNM admission Uttarakhand',
      'general nursing midwifery Dehradun',
      'SIMS GNM',
      'HNBUMU GNM',
    ],
  }),
  contentSeo({
    path: '/programs/post-basic-bsc-nursing',
    seoTitle: 'Post Basic B.Sc Nursing in Dehradun | SIMS (2027–28)',
    seoDescription:
      'Upgrade GNM to Post Basic B.Sc Nursing at SIMS Dehradun (HNBUMU & INC approved). 2-year degree with clinical postings. Apply for 2027–28 intake.',
    ogTitle: 'Post Basic B.Sc Nursing in Dehradun | SIMS (2027–28)',
    ogDescription:
      'Upgrade GNM to Post Basic B.Sc Nursing at SIMS Dehradun (HNBUMU & INC approved). 2-year degree with clinical postings. Apply for 2027–28 intake.',
    keywords: [
      'Post Basic B.Sc Nursing Dehradun',
      'GNM to B.Sc Nursing Uttarakhand',
      'Post Basic nursing admission',
      'SIMS Post Basic',
      'HNBUMU nursing upgrade',
    ],
  }),
  contentSeo({
    path: '/programs/msc-nursing',
    seoTitle: 'M.Sc Nursing College in Dehradun | SIMS (2027–28)',
    seoDescription:
      '2-year M.Sc Nursing at SIMS Dehradun for B.Sc & Post Basic nurses. HNBUMU & INC approved clinical specialisations & research. Apply for 2027–28.',
    ogTitle: 'M.Sc Nursing College in Dehradun | SIMS (2027–28)',
    ogDescription:
      '2-year M.Sc Nursing at SIMS Dehradun for B.Sc & Post Basic nurses. HNBUMU & INC approved clinical specialisations & research. Apply for 2027–28.',
    keywords: [
      'M.Sc Nursing Dehradun',
      'M.Sc Nursing colleges Uttarakhand',
      'SIMS M.Sc Nursing',
      'HNBUMU M.Sc Nursing',
    ],
  }),
  contentSeo({
    path: '/programs/bpt',
    seoTitle: 'BPT Physiotherapy College in Dehradun | SIMS (2027–28)',
    seoDescription:
      '4.5-year BPT + 6-month internship at SIMS Dehradun. HNBUMU-affiliated physiotherapy college with rehab labs for 12th PCB students. Apply 2027–28.',
    ogTitle: 'BPT Physiotherapy College in Dehradun | SIMS (2027–28)',
    ogDescription:
      '4.5-year BPT + 6-month internship at SIMS Dehradun. HNBUMU-affiliated physiotherapy college with rehab labs for 12th PCB students. Apply 2027–28.',
    keywords: [
      'BPT college Dehradun',
      'physiotherapy admission Uttarakhand',
      'Bachelor of Physiotherapy Dehradun',
      'SIMS BPT',
      'HNBUMU physiotherapy',
    ],
  }),
  contentSeo({
    path: '/programs/bmlt',
    seoTitle: 'BMLT College in Dehradun, Uttarakhand | SIMS (2027–28)',
    seoDescription:
      'Pursue 3-year BMLT at SIMS Dehradun with pathology, microbiology & phlebotomy labs. HNBUMU-affiliated degree for 12th PCB students.',
    ogTitle: 'BMLT College in Dehradun, Uttarakhand | SIMS (2027–28)',
    keywords: [
      'BMLT college Dehradun',
      'medical lab technology Uttarakhand',
      'BMLT admission Dehradun',
      'SIMS BMLT',
      'HNBUMU lab technology',
    ],
  }),
  contentSeo({
    path: '/programs/bmrit',
    seoTitle: 'BMRIT Radiology College in Dehradun | SIMS (2027–28)',
    seoDescription:
      'Enroll in BMRIT (Radiology & Imaging) at SIMS Dehradun. Hands-on X-ray, CT & imaging lab training under HNBUMU. Apply for 2027–28.',
    ogTitle: 'BMRIT Radiology College in Dehradun | SIMS (2027–28)',
    keywords: [
      'BMRIT Dehradun',
      'radiology course Uttarakhand',
      'medical imaging technology Dehradun',
      'SIMS BMRIT',
      'HNBUMU radiology',
    ],
  }),
  contentSeo({
    path: '/programs/b-optometry',
    seoTitle: 'B.Optometry College in Dehradun | SIMS (2027–28)',
    seoDescription:
      '4-year B.Optometry at SIMS Dehradun (HNBUMU affiliated). Eye care, visual optics & clinical optometry training for science students. Apply 2027–28.',
    ogTitle: 'B.Optometry College in Dehradun | SIMS (2027–28)',
    ogDescription:
      '4-year B.Optometry at SIMS Dehradun (HNBUMU affiliated). Eye care, visual optics & clinical optometry training for science students. Apply 2027–28.',
    keywords: [
      'B.Optometry Dehradun',
      'optometry college Uttarakhand',
      'SIMS B.Optometry',
      'HNBUMU optometry',
    ],
  }),
  contentSeo({
    path: '/programs/bott',
    seoTitle: 'BOTT Operation Theatre Course in Dehradun | SIMS (2027–28)',
    seoDescription:
      'Study BOTT (Operation Theatre Technology) at SIMS Dehradun. Surgical suite, anesthesia & OT clinical training under HNBUMU. Apply 2027–28.',
    ogTitle: 'BOTT Operation Theatre Course in Dehradun | SIMS (2027–28)',
    keywords: [
      'BOTT Dehradun',
      'Operation Theatre Technology Uttarakhand',
      'SIMS BOTT',
      'HNBUMU BOTT',
    ],
  }),
  contentSeo({
    path: '/programs/baslp',
    seoTitle: 'BASLP Audiology & Speech College Dehradun | SIMS',
    seoDescription:
      '4-year BASLP at SIMS Dehradun, Uttarakhand. Audiology & speech-language pathology training with clinical rehab exposure. Enquire for 2027–28 intake.',
    ogTitle: 'BASLP Audiology & Speech College Dehradun | SIMS',
    keywords: [
      'BASLP Dehradun',
      'BASLP college Uttarakhand',
      'audiology speech pathology SIMS',
      'HNBUMU BASLP',
    ],
  }),
  contentSeo({
    path: '/programs/msc-microbiology',
    seoTitle: 'M.Sc Medical Microbiology in Dehradun | SIMS (2027–28)',
    seoDescription:
      '2-year M.Sc Medical Microbiology at SIMS Dehradun (Uttarakhand). Advanced bacteriology, virology & diagnostic lab training. Apply for 2027–28.',
    ogTitle: 'M.Sc Medical Microbiology in Dehradun | SIMS (2027–28)',
    ogDescription:
      '2-year M.Sc Medical Microbiology at SIMS Dehradun (Uttarakhand). Advanced bacteriology, virology & diagnostic lab training. Apply for 2027–28.',
    keywords: [
      'M.Sc Medical Microbiology Dehradun',
      'microbiology college Uttarakhand',
      'SIMS M.Sc Microbiology',
    ],
  }),
  contentSeo({
    path: '/programs/msc-medical-biochemistry',
    seoTitle: 'M.Sc Medical Biochemistry in Dehradun | SIMS (2027–28)',
    seoDescription:
      '2-year M.Sc Medical Biochemistry at SIMS Dehradun, Uttarakhand. Clinical biochemistry, enzymology & lab diagnostics training. Apply for 2027–28.',
    ogTitle: 'M.Sc Medical Biochemistry in Dehradun | SIMS (2027–28)',
    ogDescription:
      '2-year M.Sc Medical Biochemistry at SIMS Dehradun, Uttarakhand. Clinical biochemistry, enzymology & lab diagnostics training. Apply for 2027–28.',
    keywords: [
      'M.Sc Medical Biochemistry Dehradun',
      'biochemistry college Uttarakhand',
      'SIMS M.Sc Medical Biochemistry',
    ],
  }),
  contentSeo({
    path: '/vision-mission',
    seoTitle: 'Vision & Mission | SIMS Dehradun Medical Sciences',
    seoDescription:
      'Vision & mission of Sushila Institute of Medical Sciences (SIMS), Dehradun — ethical healthcare education, clinical skills & academic excellence.',
    keywords: ['SIMS vision mission', 'medical education Dehradun', 'SIMS values'],
  }),
  contentSeo({
    path: '/leadership',
    seoTitle: 'SIMS Dehradun Leadership | Founders & Faculty',
    seoDescription:
      'Meet SIMS Dehradun founders and leadership — Chairman Sanjeev Kumar Singhal, Chairperson Kumkum Singhal, MD Tushar Singhal & Principal Dr. R. Mayil Vanan.',
    keywords: ['SIMS leadership', 'SIMS founders Dehradun', 'SIMS principal'],
  }),
  contentSeo({
    path: '/awards-highlights',
    seoTitle: 'SIMS Dehradun Awards, AI Campus & Community Impact',
    seoDescription:
      'Explore SIMS Dehradun awards, AI-driven campus milestones, and community outreach including World TB Day, Blood Donation & Doctor\'s Day health camps.',
    keywords: ['SIMS awards', 'AI medical college Dehradun', 'SIMS community outreach'],
  }),
  contentSeo({
    path: '/life-at-sims',
    seoTitle: 'Life at SIMS | Sushila Institute of Medical Sciences',
    seoDescription:
      'Experience student life at SIMS Dehradun — cultural fests, clinical workshops, community health camps, and vibrant campus activities in Uttarakhand.',
    keywords: ['life at SIMS', 'SIMS campus events', 'nursing college life Dehradun'],
  }),
  contentSeo({
    path: '/blog',
    seoTitle: 'SIMS Blog | Nursing & Admissions Guides | Dehradun',
    seoDescription:
      'Explore 2027–28 guides for B.Sc Nursing, GNM, BPT, BMLT, fees, and HNBUMU admissions at SIMS Dehradun — clear, practical advice for students and parents.',
    keywords: ['SIMS blog', 'nursing admission guide Dehradun', 'BPT vs nursing Uttarakhand'],
  }),
  blogPostSeo({
    slug: 'dehradun-medical-college',
    metaTitle: 'Dehradun Medical College: MBBS vs Allied Degrees | SIMS',
    metaDescription:
      'Compare Dehradun medical college paths: Doon Medical College MBBS vs HNBUMU allied degrees (B.Sc Nursing, BPT, BMLT, BMRIT) for 2027–28 admissions.',
    keywords: [
      'dehradun medical college',
      'government doon medical college mbbs',
      'non neet medical science degrees dehradun',
      'hnbumu allied medical sciences',
      'sims dehradun medical science courses',
    ],
  }),
  blogPostSeo({
    slug: 'medical-colleges-in-dehradun',
    metaTitle: 'Medical Colleges in Dehradun: MBBS & Nursing Guide',
    metaDescription:
      'Explore medical colleges in Dehradun across MBBS, Nursing & Paramedical sciences. Compare government, private & HNBUMU allied institutes.',
    keywords: [
      'medical colleges in dehradun',
      'mbbs and nursing colleges dehradun',
      'allied medical sciences dehradun',
      'hnbumu medical colleges uttarakhand',
      'sims dehradun healthcare courses',
    ],
  }),
  blogPostSeo({
    slug: 'dehradun-nursing-colleges',
    metaTitle: 'Dehradun Nursing Colleges: Labs & Clinical Guide | SIMS',
    metaDescription:
      'Relocating to study at Dehradun nursing colleges? Compare education corridors, hospital clinical tie-ups, lab standards & campus life before choosing.',
    keywords: [
      'dehradun nursing colleges',
      'nursing colleges in dehradun location',
      'sims dehradun campus visit',
      'nursing clinical exposure dehradun',
      'chakrata road nursing college dehradun',
    ],
  }),
  blogPostSeo({
    slug: 'bsc-nursing-colleges-in-dehradun',
    metaTitle: 'B.Sc Nursing Colleges in Dehradun: 2027–28 Guide | SIMS',
    metaDescription:
      'Explore B.Sc Nursing colleges in Dehradun (2027–28): 10+2 PCB eligibility, HNBUMU entrance exam, 8-semester clinical training & SIMS Dehradun overview.',
    keywords: [
      'bsc nursing colleges in dehradun',
      'bsc nursing eligibility dehradun',
      'hnbumu bsc nursing admission',
      'sims dehradun bsc nursing',
      'nursing colleges in dehradun 2027',
    ],
  }),
  blogPostSeo({
    slug: 'nursing-colleges-in-dehradun',
    metaTitle: 'Nursing Colleges in Dehradun (2027–28) | SIMS Guide',
    metaDescription:
      'Compare nursing colleges in Dehradun for B.Sc Nursing, GNM, Post Basic & M.Sc. Verify HNBUMU affiliation, INC approval & clinical labs.',
    keywords: [
      'nursing colleges in dehradun',
      'bsc nursing colleges in dehradun',
      'gnm nursing college dehradun',
      'hnbumu affiliated nursing colleges',
      'sushila institute of medical sciences dehradun',
    ],
  }),
  blogPostSeo({
    slug: 'baslp-course-uttarakhand-eligibility-scope-career-2027',
    metaTitle: 'BASLP Course in Uttarakhand (2027–28): Eligibility & Scope',
    metaDescription:
      'Explore BASLP (Audiology & Speech-Language Pathology) in Uttarakhand for 2027–28: 12th eligibility, 4-year structure, hospital careers & SIMS Dehradun.',
    keywords: [
      'BASLP course Uttarakhand',
      'BASLP college Dehradun',
      'Bachelor of Audiology and Speech-Language Pathology',
      'BASLP eligibility 2027',
      'SIMS Dehradun BASLP',
    ],
  }),
  blogPostSeo({
    slug: 'bott-vs-bmlt-vs-bmrit-paramedical-courses-uttarakhand',
    metaTitle: 'BOTT vs BMLT vs BMRIT (2027–28): Which Course Is Better?',
    metaDescription:
      'Compare BOTT, BMLT & BMRIT in Uttarakhand for 2027–28: eligibility, OT vs lab vs radiology duties, hospital career scope & courses at SIMS Dehradun.',
    keywords: [
      'BOTT vs BMLT vs BMRIT',
      'paramedical courses Uttarakhand',
      'BOTT course Dehradun',
      'BMLT vs BMRIT scope',
      'SIMS Dehradun paramedical',
    ],
  }),
  blogPostSeo({
    slug: 'msc-medical-microbiology-vs-biochemistry-career-uttarakhand',
    metaTitle: 'M.Sc Medical Microbiology vs Biochemistry (2027–28)',
    metaDescription:
      'Compare M.Sc Medical Microbiology vs M.Sc Medical Biochemistry for 2027–28: eligibility, diagnostic lab & research careers, syllabus & SIMS Dehradun.',
    keywords: [
      'M.Sc Medical Microbiology Dehradun',
      'M.Sc Medical Biochemistry Uttarakhand',
      'M.Sc Medical Microbiology vs Biochemistry',
      'postgraduate paramedical courses Dehradun',
      'SIMS Dehradun M.Sc',
    ],
  }),
];

const BY_PATH = new Map(REGISTRY_LIST.map((entry) => [entry.path, entry]));

export function getSeoEntry(path: string): SeoEntry | undefined {
  return BY_PATH.get(path);
}

/** Explicit registry rows. Build-time catalog adds remaining programs, labs, and posts. */
export function registeredSeoEntries(): SeoEntry[] {
  return REGISTRY_LIST;
}
