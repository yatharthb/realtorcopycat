import { Layout } from "@/components/layout";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, MapPin, CheckCircle } from "lucide-react";
import { neighborhoods, getPropertiesByNeighborhood, formatPrice } from "@/data/realtor-data";

export default function Neighborhoods() {
  return (
    <Layout>
      {/* Hero Banner */}
      <section className="bg-primary py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-sm tracking-[0.3em] uppercase text-accent mb-3">
              Explore San Diego
            </p>
            <h1 className="text-4xl lg:text-5xl font-display font-bold mb-4 text-white">
              Neighborhoods
            </h1>
            <div className="elegant-divider mx-auto mb-4" />
            <p className="text-white/70 max-w-xl mx-auto">
              Discover the unique character, lifestyle, and real estate opportunities in San Diego's premier communities
            </p>
          </motion.div>
        </div>
      </section>

      {/* Neighborhoods Grid */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-20">
            {neighborhoods.map((neighborhood, i) => {
              const propertyCount = getPropertiesByNeighborhood(neighborhood.name).length;
              const isEven = i % 2 === 0;

              return (
                <motion.div
                  key={neighborhood.id}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8 }}
                  className={`grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center ${
                    !isEven ? "lg:direction-rtl" : ""
                  }`}
                >
                  {/* Image */}
                  <div className={`${!isEven ? "lg:order-2" : ""}`}>
                    <div className="aspect-[4/3] rounded-sm overflow-hidden shadow-xl group">
                      <img
                        src={neighborhood.image}
                        alt={neighborhood.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        loading="lazy"
                      />
                    </div>
                  </div>

                  {/* Content */}
                  <div className={`${!isEven ? "lg:order-1" : ""}`}>
                    <div className="flex items-center gap-2 mb-3">
                      <MapPin className="w-4 h-4 text-accent" />
                      <span className="text-sm text-accent tracking-wide uppercase">
                        {neighborhood.zipCodes.join(", ")}
                      </span>
                    </div>
                    <h2 className="text-3xl lg:text-4xl font-display font-bold mb-4">
                      {neighborhood.name}
                    </h2>
                    <div className="elegant-divider mb-6" />

                    <p className="text-muted-foreground leading-relaxed mb-6">
                      {neighborhood.longDescription}
                    </p>

                    <div className="flex items-center gap-6 mb-6 py-4 border-y border-border/50">
                      <div>
                        <div className="text-xl font-display font-bold text-accent">
                          {formatPrice(neighborhood.avgPrice)}
                        </div>
                        <div className="text-xs text-muted-foreground uppercase tracking-wide">
                          Avg. Home Price
                        </div>
                      </div>
                      <div className="w-px h-10 bg-border" />
                      <div>
                        <div className="text-xl font-display font-bold">
                          {propertyCount}
                        </div>
                        <div className="text-xs text-muted-foreground uppercase tracking-wide">
                          Active Listings
                        </div>
                      </div>
                    </div>

                    <div className="mb-8">
                      <h4 className="text-sm font-semibold uppercase tracking-wide mb-3">
                        Highlights
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {neighborhood.highlights.map((highlight) => (
                          <div
                            key={highlight}
                            className="flex items-center gap-2 text-sm text-muted-foreground"
                          >
                            <CheckCircle className="w-3.5 h-3.5 text-accent flex-shrink-0" />
                            {highlight}
                          </div>
                        ))}
                      </div>
                    </div>

                    <Link
                      href="/properties"
                      className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white text-sm font-semibold tracking-wide uppercase hover:bg-primary/90 transition-all duration-300 rounded-sm"
                    >
                      View {neighborhood.name} Properties
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 lg:py-20 bg-secondary/50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-display font-bold mb-4">
            Not Sure Which Neighborhood Is Right for You?
          </h2>
          <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
            I'd love to help you explore San Diego's diverse communities and find the perfect
            fit for your lifestyle and budget.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-primary text-white text-sm font-semibold tracking-wide uppercase hover:bg-primary/90 transition-all duration-300 rounded-sm"
          >
            Let's Talk Neighborhoods
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </Layout>
  );
}
