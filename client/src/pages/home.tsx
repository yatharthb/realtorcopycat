import { Layout } from "@/components/layout";
import { Link } from "wouter";
import { ArrowRight, Home as HomeIcon, DollarSign, MapPin, Star, Quote, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import { PropertyCard } from "@/components/property-card";
import {
  images,
  realtorInfo,
  getFeaturedProperties,
  neighborhoods,
  testimonials,
  services,
  stats,
  formatPrice,
} from "@/data/realtor-data";

const iconMap: Record<string, React.ReactNode> = {
  Home: <HomeIcon className="w-6 h-6" />,
  DollarSign: <DollarSign className="w-6 h-6" />,
  MapPin: <MapPin className="w-6 h-6" />,
};

function AnimatedCounter({ value, prefix, suffix }: { value: number; prefix?: string; suffix?: string }) {
  return (
    <span className="tabular-nums">
      {prefix}{value}{suffix}
    </span>
  );
}

export default function Home() {
  const featured = getFeaturedProperties();
  const topNeighborhoods = neighborhoods.slice(0, 4);
  const topTestimonials = testimonials.slice(0, 3);

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={images.hero}
            alt="Luxury San Diego home"
            className="w-full h-full object-cover"
          />
          <div className="hero-overlay absolute inset-0" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white py-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="elegant-divider mx-auto mb-8" />
            <p className="text-sm tracking-[0.3em] uppercase text-white/80 mb-4 font-light">
              {realtorInfo.company}
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-display font-bold tracking-tight mb-6 leading-[1.1] text-white">
              {realtorInfo.tagline}
            </h1>
            <p className="text-lg lg:text-xl text-white/80 max-w-2xl mx-auto font-light leading-relaxed mb-10">
              {realtorInfo.subtitle}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/properties"
                className="px-8 py-4 bg-white text-primary text-sm font-semibold tracking-wide uppercase hover:bg-white/90 transition-all duration-300 rounded-sm inline-flex items-center gap-2"
              >
                View Properties
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/contact"
                className="px-8 py-4 border-2 border-white/40 text-white text-sm font-semibold tracking-wide uppercase hover:bg-white/10 hover:border-white/60 transition-all duration-300 rounded-sm"
              >
                Schedule Consultation
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-6 h-10 border-2 border-white/40 rounded-full flex justify-center pt-2"
          >
            <div className="w-1 h-2 bg-white/60 rounded-full" />
          </motion.div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-primary text-primary-foreground py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="text-center"
              >
                <div className="text-3xl lg:text-4xl font-display font-bold text-accent mb-2">
                  <AnimatedCounter value={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
                </div>
                <div className="text-sm text-primary-foreground/60 tracking-wide uppercase">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-sm tracking-[0.3em] uppercase text-accent mb-3">
                Curated Selection
              </p>
              <h2 className="text-3xl lg:text-4xl font-display font-bold mb-4">
                Featured Properties
              </h2>
              <div className="elegant-divider mx-auto mb-6" />
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Handpicked luxury homes in San Diego's most sought-after neighborhoods
              </p>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
            {featured.map((property, i) => (
              <motion.div
                key={property.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
              >
                <PropertyCard property={property} variant="featured" />
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/properties"
              className="inline-flex items-center gap-2 px-8 py-3 border-2 border-primary text-primary text-sm font-semibold tracking-wide uppercase hover:bg-primary hover:text-primary-foreground transition-all duration-300 rounded-sm"
            >
              View All Properties
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 lg:py-28 bg-secondary/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-sm tracking-[0.3em] uppercase text-accent mb-3">
                What I Offer
              </p>
              <h2 className="text-3xl lg:text-4xl font-display font-bold mb-4">
                Comprehensive Real Estate Services
              </h2>
              <div className="elegant-divider mx-auto" />
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            {services.map((service, i) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="bg-white p-8 lg:p-10 rounded-sm shadow-sm hover:shadow-md transition-all duration-500 group border border-border/30"
              >
                <div className="w-14 h-14 rounded-full bg-accent/10 text-accent flex items-center justify-center mb-6 group-hover:bg-accent group-hover:text-white transition-all duration-300">
                  {iconMap[service.icon]}
                </div>
                <h3 className="text-xl font-display font-bold mb-3">{service.title}</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {service.shortDescription}
                </p>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-accent transition-colors group/link"
                >
                  Learn More
                  <ChevronRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About / Agent Section */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="aspect-[3/4] rounded-sm overflow-hidden shadow-2xl">
                <img
                  src={images.agent}
                  alt={realtorInfo.name}
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Decorative accent */}
              <div className="absolute -bottom-6 -right-6 w-32 h-32 border-2 border-accent/30 rounded-sm -z-10" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <p className="text-sm tracking-[0.3em] uppercase text-accent mb-3">
                About {realtorInfo.firstName}
              </p>
              <h2 className="text-3xl lg:text-4xl font-display font-bold mb-6">
                Your Trusted Real Estate Advisor
              </h2>
              <div className="elegant-divider mb-8" />
              <p className="text-muted-foreground leading-relaxed mb-6">
                {realtorInfo.bio.split('\n\n')[0]}
              </p>
              <div className="flex flex-wrap gap-3 mb-8">
                {realtorInfo.credentials.slice(0, 3).map((cred) => (
                  <span
                    key={cred}
                    className="text-xs px-3 py-1.5 bg-secondary text-muted-foreground rounded-sm border border-border/50"
                  >
                    {cred}
                  </span>
                ))}
              </div>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 px-8 py-3 bg-primary text-primary-foreground text-sm font-semibold tracking-wide uppercase hover:bg-primary/90 transition-all duration-300 rounded-sm"
              >
                More About {realtorInfo.firstName}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 lg:py-28 bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-sm tracking-[0.3em] uppercase text-accent mb-3">
                Client Stories
              </p>
              <h2 className="text-3xl lg:text-4xl font-display font-bold mb-4 text-white">
                What My Clients Say
              </h2>
              <div className="elegant-divider mx-auto" />
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {topTestimonials.map((testimonial, i) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="bg-white/5 backdrop-blur-sm p-8 rounded-sm border border-white/10"
              >
                <Quote className="w-8 h-8 text-accent/60 mb-4" />
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-primary-foreground/80 leading-relaxed mb-6 text-sm">
                  "{testimonial.text}"
                </p>
                <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-semibold text-sm text-white">{testimonial.name}</p>
                    <p className="text-xs text-primary-foreground/50">
                      {testimonial.type} &middot; {testimonial.neighborhood}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Neighborhoods */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-sm tracking-[0.3em] uppercase text-accent mb-3">
                Explore San Diego
              </p>
              <h2 className="text-3xl lg:text-4xl font-display font-bold mb-4">
                Premier Neighborhoods
              </h2>
              <div className="elegant-divider mx-auto mb-6" />
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Discover the unique character and lifestyle of San Diego's most coveted communities
              </p>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {topNeighborhoods.map((neighborhood, i) => (
              <motion.div
                key={neighborhood.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
              >
                <Link href="/neighborhoods">
                  <div className="group cursor-pointer relative h-80 rounded-sm overflow-hidden">
                    <img
                      src={neighborhood.image}
                      alt={neighborhood.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <h3 className="font-display text-xl font-bold text-white mb-1">
                        {neighborhood.name}
                      </h3>
                      <p className="text-white/70 text-sm mb-2">
                        From {formatPrice(neighborhood.avgPrice)}
                      </p>
                      <span className="inline-flex items-center gap-1 text-accent text-xs font-semibold tracking-wide uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        Explore <ArrowRight className="w-3 h-3" />
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              href="/neighborhoods"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-accent transition-colors"
            >
              View All Neighborhoods
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={images.heroAlt}
            alt="San Diego luxury real estate"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-primary/80" />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-sm tracking-[0.3em] uppercase text-accent mb-4">
              Get Started Today
            </p>
            <h2 className="text-3xl lg:text-5xl font-display font-bold mb-6 text-white">
              Ready to Find Your Dream Home?
            </h2>
            <p className="text-white/70 text-lg mb-10 max-w-xl mx-auto">
              Whether you're buying, selling, or just exploring the San Diego market,
              I'm here to help you every step of the way.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/contact"
                className="px-10 py-4 bg-accent text-white text-sm font-semibold tracking-wide uppercase hover:bg-accent/90 transition-all duration-300 rounded-sm inline-flex items-center gap-2"
              >
                Contact {realtorInfo.firstName}
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={`tel:${realtorInfo.phone}`}
                className="px-10 py-4 border-2 border-white/30 text-white text-sm font-semibold tracking-wide uppercase hover:bg-white/10 hover:border-white/50 transition-all duration-300 rounded-sm"
              >
                Call {realtorInfo.phone}
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
