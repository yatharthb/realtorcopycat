import { Card, CardContent } from "@/components/ui/card";
import { AlertCircle } from "lucide-react";
import { Link } from "wouter";
import { Layout } from "@/components/layout";

export default function NotFound() {
  return (
    <Layout>
      <div className="min-h-[60vh] w-full flex items-center justify-center bg-background px-4">
        <Card className="w-full max-w-md mx-4 bg-card border-border shadow-xl shadow-black/5 rounded-2xl">
          <CardContent className="pt-10 pb-10 text-center">
            <div className="flex justify-center mb-6">
              <div className="p-4 bg-destructive/10 rounded-full text-destructive">
                <AlertCircle className="h-10 w-10" />
              </div>
            </div>
            
            <h1 className="text-2xl font-display font-bold text-foreground mb-3">
              Page not found
            </h1>
            
            <p className="text-muted-foreground mb-8 text-sm leading-relaxed max-w-xs mx-auto">
              The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
            </p>

            <Link href="/">
              <button className="inline-flex items-center justify-center rounded-xl text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground shadow hover:bg-primary/90 h-10 px-8 py-2">
                Return to Home
              </button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}
