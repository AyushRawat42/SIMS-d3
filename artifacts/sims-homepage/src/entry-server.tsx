import React, { Suspense } from 'react';
import { renderToString } from 'react-dom/server';
import { Route, Switch } from 'wouter';
import { AppShell } from '@/components/AppShell';
import NotFound from '@/pages/not-found';
import { Home } from '@/pages/home';
import { ProgramPage } from '@/pages/program';
import { FacilitiesPage } from '@/pages/facilities';
import { LaboratoriesPage } from '@/pages/laboratories';
import { LaboratoryDetailPage } from '@/pages/laboratory-detail';
import { HostelPage } from '@/pages/hostel';
import { TransportPage } from '@/pages/transport';
import { MoreFacilitiesPage } from '@/pages/more-facilities';
import { ContactPage } from '@/pages/contact';
import { LifeAtSimsPage } from '@/pages/life-at-sims';
import { AboutPage } from '@/pages/about';
import { VisionMissionPage } from '@/pages/vision-mission';
import { LeadershipPage } from '@/pages/leadership';
import { AwardsHighlightsPage } from '@/pages/awards-highlights';
import { AdmissionsPage } from '@/pages/admissions';
import { BlogIndexPage } from '@/pages/blog';
import { BlogPostPage } from '@/pages/blog-post';
import { NursingPage } from '@/pages/nursing';

export function renderRouteHtml(pathname: string): string {
  return renderToString(
    <AppShell ssrPath={pathname}>
      <Suspense fallback={null}>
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
    </AppShell>,
  );
}
