import { lazy, Suspense, useState } from 'react';
import { Link, useParams } from 'wouter';
import { getLabById, type LabDetail } from '@/lib/labs';
import { facilitiesLabPath } from '@/lib/facilities-nav';
import { CheckCircle2, Clock, GraduationCap, BookOpen, Briefcase, Target, FlaskConical, ArrowRight } from 'lucide-react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ContactModal } from '@/components/ContactModal';
import { SectionHeading } from '@/components/Shared';
import { Button } from '@/components/ui/button';
import { OptimizedImage } from '@/components/OptimizedImage';
import { IMAGE_SIZES } from '@/lib/responsive-image';
import { usePreloadHeroImage } from '@/hooks/usePreloadHeroImage';
import NotFound from '@/pages/not-found';
import { RelatedBlogGuides } from '@/components/RelatedBlogGuides';
import { CourseFAQ } from '@/components/seo/CourseFAQ';
import { RelatedCoursesGrid } from '@/components/seo/RelatedCoursesGrid';
import { TrustSignals } from '@/components/seo/TrustSignals';
import { MobileStickyCTA } from '@/components/cro/MobileStickyCTA';
import { guidesForProgram } from '@/lib/blog-internal-links';
import { getCourseFaqs } from '@/lib/course-faqs';
import { useSeoEntry } from '@/lib/seo';
import { getSeoEntry, programSeo } from '@/lib/seo/meta-registry';
import { WHATSAPP_CONTACT } from '@/lib/site-content';
import { AutoLinkText } from '@/components/AutoLinkText';
import {
  PROGRAM_CATEGORIES,
  getProgramBySlug,
  programPath,
  type Program,
} from '@/lib/programs';

const BrochureModal = lazy(() =>
  import('@/components/cro/BrochureModal').then((mod) => ({ default: mod.BrochureModal })),
);

const sectionPad = 'py-14 md:py-16 lg:py-20';
const containerPad = 'container mx-auto px-4 md:px-6';

const PROGRAM_LAB_IDS: Partial<Record<string, string[]>> = {
  'bsc-nursing': [
    'nursing-foundation-lab',
    'pre-clinical-sciences-lab',
    'physiology-lab',
    'biochemistry-lab',
    'obstetrics-gynaecology-nursing-lab',
    'paediatrics-child-health-nursing-lab',
    'nutrition-dietetics-lab',
  ],
  gnm: [
    'nursing-foundation-lab',
    'pre-clinical-sciences-lab',
    'obstetrics-gynaecology-nursing-lab',
    'paediatrics-child-health-nursing-lab',
    'nutrition-dietetics-lab',
  ],
  'post-basic-bsc-nursing': [
    'advanced-nursing-skills-lab',
    'obstetrics-gynaecology-nursing-lab',
    'community-health-nursing-lab',
  ],
  'msc-nursing': [
    'advanced-nursing-skills-lab',
    'obstetrics-gynaecology-nursing-lab',
    'paediatrics-child-health-nursing-lab',
    'clinical-research-lab',
  ],
  bpt: [
    'physiotherapy-rehabilitation-center',
    'pre-clinical-sciences-lab',
    'physiology-lab',
    'exercise-therapy-lab',
  ],
  bmlt: [
    'medical-laboratory-technology-lab',
    'biochemistry-lab',
    'physiology-lab',
    'pathology-lab',
  ],
  'msc-medical-biochemistry': [
    'biochemistry-lab',
    'pathology-lab',
    'clinical-research-lab',
  ],
  bmrit: ['radiology-imaging-technology-lab', 'anatomy-lab'],
  bott: ['operation-theater-technology-lab', 'anatomy-lab'],
  'msc-microbiology': ['microbiology-lab', 'clinical-research-lab'],
};

function HighlightIcon({ label }: { label: string }) {
  if (label === 'Duration') return <Clock className="w-5 h-5" />;
  if (label === 'Level') return <GraduationCap className="w-5 h-5" />;
  if (label === 'Learning Focus') return <Target className="w-5 h-5" />;
  if (label === 'Career Pathways') return <Briefcase className="w-5 h-5" />;
  return <BookOpen className="w-5 h-5" />;
}

function ProgramContent({ program }: { program: Program }) {
  const [modalOpen, setModalOpen] = useState(false);
  const [brochureMounted, setBrochureMounted] = useState(false);
  const [brochureOpen, setBrochureOpen] = useState(false);
  const categoryLabel =
    PROGRAM_CATEGORIES.find((c) => c.id === program.category)?.label ?? 'Programs';
  const faqs = getCourseFaqs(program.slug);
  const currentPath = programPath(program.slug);
  const practicalLabs = (PROGRAM_LAB_IDS[program.slug] ?? [])
    .map((id) => getLabById(id))
    .filter((lab): lab is LabDetail => Boolean(lab));

  useSeoEntry(getSeoEntry(`/programs/${program.slug}`) ?? programSeo(program));
  usePreloadHeroImage(program.image);

  const handleApplyClick = () => setModalOpen(true);
  const openBrochure = () => {
    setBrochureMounted(true);
    setBrochureOpen(true);
  };

  return (
    <div className="min-h-[100dvh] bg-sims-bg font-sans selection:bg-sims-primary/20 pb-24 md:pb-0">
      <Header onApplyClick={handleApplyClick} />
      <ContactModal isOpen={modalOpen} onOpenChange={setModalOpen} />
      {brochureMounted ? (
        <Suspense fallback={null}>
          <BrochureModal
            isOpen={brochureOpen}
            onOpenChange={setBrochureOpen}
            defaultCourse={program.name}
          />
        </Suspense>
      ) : null}

      <main id="main-content">

      {/* Hero */}
      <section className="relative pt-28 md:pt-32 lg:pt-36 pb-14 md:pb-16 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <OptimizedImage
            image={program.image}
            alt=""
            aria-hidden="true"
            sizes={IMAGE_SIZES.hero}
            priority
            className="w-full h-full object-cover scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-sims-primary/94 via-sims-primary/82 to-sims-primary/45" />
          <div className="absolute inset-0 bg-black/20" />
        </div>

        <div className={`${containerPad} relative z-10`}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-7 flex flex-col gap-4 md:gap-5">
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight tracking-tight">
                {program.heroH1 ?? program.name}
              </h1>
              <p className="text-xs font-semibold tracking-wider uppercase text-amber-400">
                {categoryLabel}
              </p>
              <p className="text-sm sm:text-base text-white/90 max-w-2xl leading-relaxed">
                {program.subtitle}
              </p>
              <nav aria-label="Breadcrumb" className="text-xs text-white/75">
                <ol className="flex flex-wrap items-center gap-1.5">
                  <li>
                    <Link href="/" className="hover:text-white transition-colors">
                      Home
                    </Link>
                  </li>
                  <li aria-hidden="true">/</li>
                  <li>
                    <a href="/#programs" className="hover:text-white transition-colors">
                      Programs
                    </a>
                  </li>
                  <li aria-hidden="true">/</li>
                  <li className="text-amber-300 font-medium truncate max-w-[14rem] sm:max-w-none">
                    {program.shortName}
                  </li>
                </ol>
              </nav>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <Button
                  size="lg"
                  className="bg-amber-500 hover:bg-amber-400 text-slate-950 h-12 px-7 font-bold rounded-lg"
                  onClick={handleApplyClick}
                >
                  Apply Now
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white/40 text-white bg-white/10 hover:bg-white hover:text-sims-primary h-12 px-7 font-semibold backdrop-blur-sm rounded-lg"
                  onClick={handleApplyClick}
                >
                  Contact Admissions
                </Button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden shadow-2xl border border-white/20 aspect-[4/3] bg-sims-primary/30">
                <OptimizedImage
                  image={program.image}
                  alt={program.imageAlt}
                  sizes={IMAGE_SIZES.heroFeatured}
                  priority
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <TrustSignals courseSlug={program.slug} variant="badges" />

      {/* Program Quick Facts */}
      <section className="py-10 md:py-12 bg-sims-surface-2/60 border-b border-sims-border/70">
        <div className={containerPad}>
          <div className="max-w-4xl">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-sims-primary mb-2 leading-snug">
              {program.shortName} Program Quick Facts (2027–28)
            </h2>
            <p className="text-sm sm:text-base text-sims-text-muted mb-5">
              Key academic, affiliation, campus, and 2027–28 admission enquiry details for Sushila Institute of Medical Sciences (SIMS), Dehradun.
            </p>
            <div className="overflow-x-auto rounded-2xl border border-sims-border bg-white shadow-sm">
              <table className="w-full text-left text-sm sm:text-[0.95rem] border-collapse">
                <caption className="sr-only">
                  {program.shortName} quick facts for 2027–28 admissions at SIMS Dehradun
                </caption>
                <tbody className="divide-y divide-sims-border/80">
                  <tr>
                    <th scope="row" className="w-44 sm:w-56 px-4 sm:px-5 py-3.5 font-semibold text-sims-primary bg-sims-surface-2/40 align-top">
                      Degree / Course
                    </th>
                    <td className="px-4 sm:px-5 py-3.5 text-sims-text font-medium">
                      {program.name} ({program.level})
                    </td>
                  </tr>
                  <tr>
                    <th scope="row" className="px-4 sm:px-5 py-3.5 font-semibold text-sims-primary bg-sims-surface-2/40 align-top">
                      Duration
                    </th>
                    <td className="px-4 sm:px-5 py-3.5 text-sims-text-muted">
                      {program.duration}
                    </td>
                  </tr>
                  <tr>
                    <th scope="row" className="px-4 sm:px-5 py-3.5 font-semibold text-sims-primary bg-sims-surface-2/40 align-top">
                      Eligibility (2027–28)
                    </th>
                    <td className="px-4 sm:px-5 py-3.5 text-sims-text-muted">
                      {program.eligibility}
                    </td>
                  </tr>
                  <tr>
                    <th scope="row" className="px-4 sm:px-5 py-3.5 font-semibold text-sims-primary bg-sims-surface-2/40 align-top">
                      Affiliation &amp; Approval
                    </th>
                    <td className="px-4 sm:px-5 py-3.5 text-sims-text-muted">
                      {program.category === 'nursing'
                        ? 'Affiliated to HNBUMU (Hemvati Nandan Bahuguna Uttarakhand Medical Education University) & Approved by Indian Nursing Council (INC) / Uttarakhand Nurses & Midwives Council'
                        : 'Affiliated to HNBUMU (Hemvati Nandan Bahuguna Uttarakhand Medical Education University) & Aligned with Uttarakhand Paramedical / Healthcare Regulatory Norms'}
                    </td>
                  </tr>
                  <tr>
                    <th scope="row" className="px-4 sm:px-5 py-3.5 font-semibold text-sims-primary bg-sims-surface-2/40 align-top">
                      Campus Location
                    </th>
                    <td className="px-4 sm:px-5 py-3.5 text-sims-text-muted">
                      Selaqui / Central Hope Town (Sheeshambara, Sighniwala), Chakrata Road, Dehradun – 248197, Uttarakhand
                    </td>
                  </tr>
                  <tr>
                    <th scope="row" className="px-4 sm:px-5 py-3.5 font-semibold text-sims-primary bg-sims-surface-2/40 align-top">
                      Admission Enquiry
                    </th>
                    <td className="px-4 sm:px-5 py-3.5 text-sims-text-muted">
                      <span>Confirm the official 2027–28 fee structure &amp; seat availability with the SIMS Admissions Office: </span>
                      <span className="inline-flex flex-wrap items-center gap-3 mt-2 sm:mt-0 sm:ml-1">
                        <a
                          href={`${WHATSAPP_CONTACT.href}?text=${encodeURIComponent(
                            `Hello SIMS Admissions, please share the official 2027–28 fee structure, eligibility, and seat availability for ${program.shortName} at SIMS Dehradun.`,
                          )}`}
                          target="_blank"
                          rel="noreferrer"
                          className="font-semibold text-[#117A42] underline underline-offset-2 hover:text-[#0E6436]"
                        >
                          WhatsApp Admissions
                        </a>
                        <button
                          type="button"
                          onClick={handleApplyClick}
                          className="font-semibold text-sims-primary underline underline-offset-2 hover:text-sims-primary-2"
                        >
                          Apply / Enquire Online
                        </button>
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className={`${sectionPad} bg-white`}>
        <div className={containerPad}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
            <div className="lg:col-span-7">
              <SectionHeading title="Program Overview" className="mb-6" />
              <div className="space-y-4 text-sims-text-muted leading-relaxed text-[0.975rem] md:text-base">
                {program.overview.map((para, i) => (
                  <p key={i}>
                    <AutoLinkText excludePath={currentPath}>{para}</AutoLinkText>
                  </p>
                ))}
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-sims-border bg-sims-bg p-6 md:p-7 shadow-sm h-full">
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-sims-primary mb-5 leading-snug">
                  Key Highlights
                </h2>
                <ul className="space-y-4">
                  {program.highlights.map((item) => (
                    <li key={item.label} className="flex gap-3.5">
                      <div className="w-10 h-10 rounded-xl bg-sims-surface flex items-center justify-center text-sims-primary-2 shrink-0">
                        <HighlightIcon label={item.label} />
                      </div>
                      <div className="min-w-0 pt-0.5">
                        <p className="text-xs font-semibold uppercase tracking-wide text-sims-text-muted">
                          {item.label}
                        </p>
                        <p className="text-sm md:text-[0.9375rem] font-semibold text-sims-text leading-snug mt-0.5">
                          {item.value}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Curriculum */}
      <section className={`${sectionPad} bg-sims-bg border-y border-sims-border/60`}>
        <div className={containerPad}>
          <SectionHeading
            title="What You'll Study"
            subtitle="A practical overview of core learning areas. Exact semester-wise syllabi follow university guidelines and may be confirmed with admissions."
            className="mb-8 md:mb-10"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
            {program.curriculum.map((item) => (
              <div
                key={item}
                className="bg-white rounded-2xl border border-sims-border p-5 md:p-6 shadow-sm flex gap-3"
              >
                <CheckCircle2 className="w-5 h-5 text-sims-primary-2 shrink-0 mt-0.5" />
                <p className="text-sm md:text-[0.9375rem] text-sims-text leading-relaxed font-medium">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Careers */}
      <section className={`${sectionPad} bg-white`}>
        <div className={containerPad}>
          <SectionHeading
            title="Career Opportunities"
            subtitle="Graduates typically explore roles across clinical, diagnostic, and community healthcare settings."
            className="mb-8 md:mb-10"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
            {program.careers.map((role) => (
              <div
                key={role}
                className="rounded-2xl bg-sims-surface-2/70 border border-sims-border/70 p-5 hover:bg-white hover:shadow-md transition-all"
              >
                <div className="flex items-start gap-3">
                  <Briefcase className="w-5 h-5 text-sims-primary shrink-0 mt-0.5" />
                  <p className="font-semibold text-sims-text text-sm md:text-[0.9375rem] leading-snug">
                    {role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {practicalLabs.length > 0 ? (
        <section className={`${sectionPad} bg-sims-bg border-t border-sims-border/60`}>
          <div className={containerPad}>
            <SectionHeading
              title="Dedicated Practical Labs"
              subtitle={`Hands-on campus laboratories supporting ${program.shortName} students before and alongside hospital postings.`}
              className="mb-8 md:mb-10"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
              {practicalLabs.map((lab) => (
                <Link
                  key={lab.id}
                  href={facilitiesLabPath(lab.id)}
                  className="group rounded-2xl border border-sims-border bg-white p-5 md:p-6 shadow-sm hover:shadow-md hover:border-sims-primary/25 transition-all flex flex-col h-full"
                >
                  <div className="w-10 h-10 rounded-xl bg-sims-surface flex items-center justify-center text-sims-primary-2 mb-3.5">
                    <FlaskConical className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-bold text-sims-primary text-lg sm:text-xl mb-2 leading-snug group-hover:text-sims-primary-2 transition-colors">
                    {lab.title}
                  </h3>
                  <p className="text-sm text-sims-text-muted leading-relaxed mb-4 flex-1">
                    {lab.shortDescription}
                  </p>
                  <span className="inline-flex items-center text-sm font-semibold text-sims-primary-2 group-hover:text-sims-primary transition-colors">
                    Explore lab details
                    <ArrowRight className="w-4 h-4 ml-1.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <TrustSignals courseSlug={program.slug} variant="proof" />

      {/* Why SIMS */}
      <section className={`${sectionPad} bg-sims-surface-2`}>
        <div className={containerPad}>
          <SectionHeading title="Why Choose SIMS?" className="mb-8 md:mb-10" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6 max-w-5xl">
            {[
              {
                title: 'Hands-on clinical learning',
                text: 'Purpose-built labs and hospital-linked training help students connect classroom knowledge with real patient-care environments.',
              },
              {
                title: 'Experienced faculty mentorship',
                text: 'Educators and practicing professionals guide students through theory, skills labs, and clinical postings.',
              },
              {
                title: 'Placement-oriented support',
                text: 'SIMS provides career counselling and placement assistance through its hospital and healthcare partner network.',
              },
              {
                title: 'Dehradun campus ecosystem',
                text: 'Students learn in a focused academic setting with facilities that support nursing and allied health education.',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-2xl border border-sims-border p-6 shadow-sm"
              >
                <h3 className="font-bold text-sims-primary text-lg sm:text-xl mb-2 leading-snug">
                  {item.title}
                </h3>
                <p className="text-sm md:text-[0.9375rem] text-sims-text-muted leading-relaxed">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related guides — bidirectional links to /blog/[slug] */}
      <section className={`${sectionPad} bg-sims-bg border-t border-sims-border/60`}>
        <div className={containerPad}>
          <RelatedBlogGuides
            title="Guides for this programme"
            subtitle={`Read the matching SIMS articles for ${program.shortName}, then return here to apply.`}
            guides={guidesForProgram(program.slug)}
          />
        </div>
      </section>

      <RelatedCoursesGrid currentCourseSlug={program.slug} />

      {faqs ? <CourseFAQ courseName={program.shortName} faqs={faqs} /> : null}

      {/* CTA */}
      <section className="py-14 md:py-16 bg-sims-primary text-white">
        <div className={`${containerPad} text-center max-w-3xl mx-auto`}>
          <h2 className="font-display text-2xl sm:text-3xl font-bold mb-3 leading-snug">
            Ready to begin your journey in {program.shortName}?
          </h2>
          <p className="text-sm sm:text-base text-white/85 mb-7 leading-relaxed">
            Talk to our admissions team about eligibility, documentation, and the next intake.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button
              size="lg"
              className="bg-amber-500 hover:bg-amber-400 text-slate-950 h-12 px-7 font-bold rounded-lg"
              onClick={handleApplyClick}
            >
              Apply Now
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white/40 text-white bg-white/10 hover:bg-white hover:text-sims-primary h-12 px-7 font-semibold rounded-lg"
              onClick={handleApplyClick}
            >
              Contact Admissions
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white/40 text-white bg-transparent hover:bg-white/10 h-12 px-7 font-semibold rounded-lg"
              asChild
            >
              <a href="/#programs">Explore Other Programs</a>
            </Button>
          </div>
        </div>
      </section>

      </main>

      <Footer />
      <MobileStickyCTA courseName={program.shortName} onBrochureClick={openBrochure} />
    </div>
  );
}

export function ProgramPage() {
  const params = useParams<{ slug?: string }>();
  const program = params.slug ? getProgramBySlug(params.slug) : undefined;

  if (!program) {
    return <NotFound />;
  }

  return <ProgramContent key={program.slug} program={program} />;
}
