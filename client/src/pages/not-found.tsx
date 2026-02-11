import { Link } from "wouter";
import { Layout } from "@/components/layout";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <Layout>
      <div className="min-h-[60vh] flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <div className="text-8xl font-display font-bold text-accent/20 mb-4">404</div>
          <h1 className="text-3xl font-display font-bold mb-4">Page Not Found</h1>
          <p className="text-muted-foreground mb-8">
            The page you're looking for doesn't exist or has been moved.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/"
              className="px-8 py-3 bg-primary text-white text-sm font-semibold rounded-sm hover:bg-primary/90 transition-colors inline-flex items-center justify-center gap-2"
            >
              Back to Home
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/properties"
              className="px-8 py-3 border-2 border-primary text-primary text-sm font-semibold rounded-sm hover:bg-primary hover:text-white transition-colors inline-flex items-center justify-center"
            >
              View Properties
            </Link>
          </div>
        </div>
      </div>
    </Layout>
  );
}
