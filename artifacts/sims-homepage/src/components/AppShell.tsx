import React, { useMemo } from 'react';
import { Router as WouterRouter } from 'wouter';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import { ScrollToTop } from '@/components/ScrollToTop';
import { LeadClickListener } from '@/components/analytics/LeadClickListener';
import { RouteJsonLd } from '@/components/seo/RouteJsonLd';
import { WhatsAppFab } from '@/components/WhatsAppFab';

export function AppShell({
  children,
  ssrPath,
}: {
  children: React.ReactNode;
  ssrPath?: string;
}) {
  const queryClient = useMemo(() => new QueryClient(), []);
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={base} ssrPath={ssrPath}>
          <ScrollToTop />
          <RouteJsonLd />
          <LeadClickListener />
          {children}
          <WhatsAppFab />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}
