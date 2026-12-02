export type ProgramCategoryId = 'nursing' | 'allied' | 'life-sciences';

export interface ProgramCategory {
  id: ProgramCategoryId;
  label: string;
}

export interface ProgramNavItem {
  slug: string;
  name: string;
  duration: string;
  category: ProgramCategoryId;
}

export const PROGRAM_CATEGORIES: ProgramCategory[] = [
  { id: 'nursing', label: 'Nursing' },
  { id: 'allied', label: 'Allied and Healthcare' },
  { id: 'life-sciences', label: 'Life Sciences' },
];

export const PROGRAM_NAV_ITEMS: ProgramNavItem[] = [
  { slug: 'bsc-nursing', name: 'B.Sc Nursing', duration: '4 Years', category: 'nursing' },
  {
    slug: 'post-basic-bsc-nursing',
    name: 'Post Basic B.Sc Nursing',
    duration: '2 Years',
    category: 'nursing',
  },
  { slug: 'gnm', name: 'GNM', duration: '3 Years', category: 'nursing' },
  { slug: 'msc-nursing', name: 'M.Sc Nursing', duration: '2 Years', category: 'nursing' },
  {
    slug: 'bpt',
    name: 'BPT',
    duration: '4.5 Years + 6 Months Internship',
    category: 'allied',
  },
  {
    slug: 'bmlt',
    name: 'BMLT',
    duration: '3 Years + 6 Months Internship',
    category: 'allied',
  },
  {
    slug: 'bmrit',
    name: 'BMRIT',
    duration: '3 Years + 6 Months Internship',
    category: 'allied',
  },
  { slug: 'b-optometry', name: 'B.Optometry', duration: '4 Years', category: 'allied' },
  {
    slug: 'bott',
    name: 'BOTT — Bachelor of Operation Theatre Technology',
    duration: '3–4 Years',
    category: 'allied',
  },
  {
    slug: 'baslp',
    name: 'BASLP — Bachelor of Audiology and Speech-Language Pathology',
    duration: '4 Years',
    category: 'allied',
  },
  {
    slug: 'msc-microbiology',
    name: 'M.Sc Medical Microbiology',
    duration: '2 Years',
    category: 'life-sciences',
  },
  {
    slug: 'msc-medical-biochemistry',
    name: 'M.Sc. Medical Biochemistry',
    duration: '2 Years',
    category: 'life-sciences',
  },
];

export function getProgramNavByCategory(category: ProgramCategoryId): ProgramNavItem[] {
  return PROGRAM_NAV_ITEMS.filter((item) => item.category === category);
}

export function programPath(slug: string): string {
  return `/programs/${slug}`;
}
