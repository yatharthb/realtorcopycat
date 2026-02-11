import { Layout } from "@/components/layout";
import { Link } from "wouter";
import { ArrowRight, Zap, Shield, Globe } from "lucide-react";
import { motion } from "framer-motion";
import { Section } from "@/components/ui/section";

export default function Home() {
  return (
    <Layout>
      {/* Hero Section */}
      <div className="relative isolate pt-14 md:pt-20 lg:pt-32 pb-20 md:pb-32 overflow-hidden">
        {/* Background gradient blob */}
        <div className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80">
          <div className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-primary/10 to-primary/30 opacity-30 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]" />
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center rounded-full border border-border bg-background px-3 py-1 text-sm leading-6 text-muted-foreground mb-8 backdrop-blur-sm shadow-sm hover:border-primary/50 transition-colors cursor-default">
              <span>Just released v1.0</span>
              <span className="mx-2 h-1 w-1 bg-primary rounded-full" />
              <Link href="/about" className="font-semibold text-primary hover:underline flex items-center gap-1">
                Read more <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
            
            <h1 className="text-4xl font-display font-bold tracking-tight text-foreground sm:text-7xl mb-6 max-w-4xl mx-auto leading-[1.1]">
              Simplicity is the ultimate <span className="text-muted-foreground">sophistication.</span>
            </h1>
            
            <p className="mt-6 text-lg leading-8 text-muted-foreground max-w-2xl mx-auto font-light">
              We build digital products that honor clarity and purpose. Strip away the non-essential and focus on what truly matters.
            </p>
            
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Link 
                href="/contact" 
                className="rounded-xl bg-primary px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-primary/20 hover:bg-primary/90 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 active:translate-y-0"
              >
                Get Started
              </Link>
              <Link 
                href="/about" 
                className="text-sm font-semibold leading-6 text-foreground hover:text-primary/70 transition-colors flex items-center gap-2 group"
              >
                Learn more <span aria-hidden="true" className="group-hover:translate-x-1 transition-transform">→</span>
              </Link>
            </div>
          </motion.div>
        </div>
        
        {/* Abstract dashboard preview */}
        <div className="mt-16 sm:mt-24 px-4">
           <motion.div 
             initial={{ opacity: 0, scale: 0.95, y: 40 }}
             whileInView={{ opacity: 1, scale: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
             className="relative rounded-xl bg-muted/50 p-2 sm:p-4 ring-1 ring-inset ring-foreground/5 lg:rounded-2xl max-w-5xl mx-auto shadow-2xl shadow-primary/5"
           >
              {/* Unsplash: Minimalist workspace setup */}
              {/* Note: In a real app we'd use a screenshot of the product, but using a mood image here */}
              <img
                src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=2070&auto=format&fit=crop"
                alt="Minimalist workspace"
                className="aspect-[16/9] w-full rounded-lg sm:rounded-xl shadow bg-background object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-700"
              />
           </motion.div>
        </div>
      </div>

      {/* Features Grid */}
      <Section className="py-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
          <div className="group p-6 rounded-2xl transition-colors hover:bg-secondary/50">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/5 text-primary mb-6 group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
              <Zap className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-display font-semibold mb-3">Lightning Fast</h3>
            <p className="text-muted-foreground leading-relaxed">
              Optimized for speed and efficiency. Every interaction is instantaneous and smooth.
            </p>
          </div>
          
          <div className="group p-6 rounded-2xl transition-colors hover:bg-secondary/50">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/5 text-primary mb-6 group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
              <Shield className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-display font-semibold mb-3">Secure by Design</h3>
            <p className="text-muted-foreground leading-relaxed">
              Privacy and security are not afterthoughts. We build protection into every layer.
            </p>
          </div>
          
          <div className="group p-6 rounded-2xl transition-colors hover:bg-secondary/50">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/5 text-primary mb-6 group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
              <Globe className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-display font-semibold mb-3">Global Scale</h3>
            <p className="text-muted-foreground leading-relaxed">
              Ready for the world. Our infrastructure scales automatically to meet demand.
            </p>
          </div>
        </div>
      </Section>
    </Layout>
  );
}
