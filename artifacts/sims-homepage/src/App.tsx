import React, { lazy, Suspense } from 'react';
import { Route, Switch } from 'wouter';
import { AppShell } from '@/components/AppShell';
import { Home } from '@/pages/home';

const loadAbout = () => import('@/pages/about').then((m) => ({ default: m.AboutPage }));
const loadVisionMission = () =>
  import('@/pages/vision-mission').then((m) => ({ default: m.VisionMissionPage }));
const loadLeadership = () =>
  import('@/pages/leadership').then((m) => ({ default: m.LeadershipPage }));
const loadAwardsHighlights = () =>
  import('@/pages/awards-highlights').then((m) => ({ default: m.AwardsHighlightsPage }));
const loadAdmissions = () =>
  import('@/pages/admissions').then((m) => ({ default: m.AdmissionsPage }));
const loadNursing = () => import('@/pages/nursing').then((m) => ({ default: m.NursingPage }));
const loadBlogIndex = () => import('@/pages/blog').then((m) => ({ default: m.BlogIndexPage }));
const loadBlogPost = () => import('@/pages/blog-post').then((m) => ({ default: m.BlogPostPage }));
const loadProgram = () => import('@/pages/program').then((m) => ({ default: m.ProgramPage }));
const loadFacilities = () =>
  import('@/pages/facilities').then((m) => ({ default: m.FacilitiesPage }));
const loadLaboratories = () =>
  import('@/pages/laboratories').then((m) => ({ default: m.LaboratoriesPage }));
const loadLaboratoryDetail = () =>
  import('@/pages/laboratory-detail').then((m) => ({ default: m.LaboratoryDetailPage }));
const loadHostel = () => import('@/pages/hostel').then((m) => ({ default: m.HostelPage }));
const loadTransport = () => import('@/pages/transport').then((m) => ({ default: m.TransportPage }));
const loadMoreFacilities = () =>
  import('@/pages/more-facilities').then((m) => ({ default: m.MoreFacilitiesPage }));
const loadContact = () => import('@/pages/contact').then((m) => ({ default: m.ContactPage }));
const loadLifeAtSims = () =>
  import('@/pages/life-at-sims').then((m) => ({ default: m.LifeAtSimsPage }));
const loadNotFound = () => import('@/pages/not-found');

const AboutPage = lazy(loadAbout);
const VisionMissionPage = lazy(loadVisionMission);
const LeadershipPage = lazy(loadLeadership);
const AwardsHighlightsPage = lazy(loadAwardsHighlights);
const AdmissionsPage = lazy(loadAdmissions);
const NursingPage = lazy(loadNursing);
const BlogIndexPage = lazy(loadBlogIndex);
const BlogPostPage = lazy(loadBlogPost);
const ProgramPage = lazy(loadProgram);
const FacilitiesPage = lazy(loadFacilities);
const LaboratoriesPage = lazy(loadLaboratories);
const LaboratoryDetailPage = lazy(loadLaboratoryDetail);
const HostelPage = lazy(loadHostel);
const TransportPage = lazy(loadTransport);
const MoreFacilitiesPage = lazy(loadMoreFacilities);
const ContactPage = lazy(loadContact);
const LifeAtSimsPage = lazy(loadLifeAtSims);
const NotFound = lazy(loadNotFound);

/**
 * Preload the matching lazy route chunk before hydrateRoot on non-home SSR pages
 * so React hydrates synchronously without triggering a Suspense fallback flash.
 */
export async function preloadRouteModule(pathname: string): Promise<void> {
  const path = pathname.length > 1 && pathname.endsWith('/') ? pathname.replace(/\/+$/, '') : pathname;
  if (path === '/' || path === '') return;
  if (path === '/about') { await loadAbout(); return; }
  if (path === '/vision-mission') { await loadVisionMission(); return; }
  if (path === '/leadership') { await loadLeadership(); return; }
  if (path === '/awards-highlights') { await loadAwardsHighlights(); return; }
  if (path === '/admissions') { await loadAdmissions(); return; }
  if (path === '/nursing') { await loadNursing(); return; }
  if (path === '/blog') { await loadBlogIndex(); return; }
  if (path.startsWith('/blog/')) { await loadBlogPost(); return; }
  if (path.startsWith('/programs/')) { await loadProgram(); return; }
  if (path === '/facilities') { await loadFacilities(); return; }
  if (path === '/facilities/laboratories') { await loadLaboratories(); return; }
  if (path.startsWith('/facilities/laboratories/')) { await loadLaboratoryDetail(); return; }
  if (path === '/facilities/hostel') { await loadHostel(); return; }
  if (path === '/facilities/transport') { await loadTransport(); return; }
  if (path === '/facilities/more') { await loadMoreFacilities(); return; }
  if (path === '/contact-us') { await loadContact(); return; }
  if (path === '/life-at-sims') { await loadLifeAtSims(); return; }
  await loadNotFound();
}

function RouteFallback() {
  return (
    <div className="min-h-[100dvh] bg-sims-bg flex items-center justify-center">
      <div className="w-8 h-8 rounded-full border-2 border-sims-primary border-t-transparent animate-spin" aria-label="Loading page" />
    </div>
  );
}

function Router() {
  return (
    <Suspense fallback={<RouteFallback />}>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/about" component={AboutPage} />
        <Route path="/vision-mission" component={VisionMissionPage} />
        <Route path="/leadership" component={LeadershipPage} />
        <Route path="/awards-highlights" component={AwardsHighlightsPage} />
        <Route path="/admissions" component={AdmissionsPage} />
        <Route path="/nursing" component={NursingPage} />
        <Route path="/blog/:slug" component={BlogPostPage} />
        <Route path="/blog" component={BlogIndexPage} />
        <Route path="/programs/:slug" component={ProgramPage} />
        <Route path="/facilities/laboratories/:labId" component={LaboratoryDetailPage} />
        <Route path="/facilities/laboratories" component={LaboratoriesPage} />
        <Route path="/facilities/hostel" component={HostelPage} />
        <Route path="/facilities/transport" component={TransportPage} />
        <Route path="/facilities/more" component={MoreFacilitiesPage} />
        <Route path="/facilities" component={FacilitiesPage} />
        <Route path="/contact-us" component={ContactPage} />
        <Route path="/life-at-sims" component={LifeAtSimsPage} />
        <Route component={NotFound} />
      </Switch>
    </Suspense>
  );
}

function App() {
  return (
    <AppShell>
      <Router />
    </AppShell>
  );
}

export default App;
