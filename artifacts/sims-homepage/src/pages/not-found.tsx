import { useEffect } from 'react';
import { Link } from 'wouter';
import { Card, CardContent } from '@/components/ui/card';
import { AlertCircle } from 'lucide-react';

export default function NotFound() {
  useEffect(() => {
    document.title = '404 Page Not Found | SIMS Dehradun';
    let robots = document.querySelector('meta[name="robots"]');
    if (!robots) {
      robots = document.createElement('meta');
      robots.setAttribute('name', 'robots');
      document.head.appendChild(robots);
    }
    robots.setAttribute('content', 'noindex, nofollow');
    document.querySelectorAll('link[rel="canonical"]').forEach((node) => node.remove());
  }, []);

  return (
    <main id="main-content" className="min-h-screen w-full flex items-center justify-center bg-gray-50">
      <Card className="w-full max-w-md mx-4">
        <CardContent className="pt-6">
          <div className="flex mb-4 gap-2">
            <AlertCircle className="h-8 w-8 text-red-500" />
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">
              404 Page Not Found
            </h1>
          </div>

          <p className="mt-4 text-sm text-gray-600">
            The page you requested could not be found.{' '}
            <Link href="/" className="text-sims-primary underline font-medium">
              Return to SIMS home
            </Link>
          </p>
        </CardContent>
      </Card>
    </main>
  );
}
