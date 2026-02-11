import { Layout } from "@/components/layout";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Award, CheckCircle, Phone } from "lucide-react";
import { images, realtorInfo, stats, testimonials } from "@/data/realtor-data";

export default function About() {
  return (
    <Layout>
      {/* Hero Banner */}
      <section className="relative py-20 lg:py-28 overflow-hidden bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-sm tracking-[0.3em] uppercase text-accent mb-4">
              About {realtorInfo.firstName}
            </p>
            <h1 className="text-4xl lg:text-6xl font-display font-bold mb-6 text-white">
              Your San Diego
              <br />
              Real Estate Expert
            </h1>
            <div className="elegant-divider mx-auto" />
          </motion.div>
        </div>
      </section>

      {/* Bio Section */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
            {/* Photo */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="aspect-[3/4] rounded-sm overflow-hidden shadow-2xl sticky top-32">
                <img
                  src={images.agent}
                  alt={realtorInfo.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 border-2 border-accent/30 rounded-sm -z-10" />
            </motion.div>

            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h2 className="text-3xl lg:text-4xl font-display font-bold mb-4">
                {realtorInfo.name}
              </h2>
              <p className="text-accent text-sm tracking-wide uppercase mb-6">
                Luxury Real Estate Specialist &middot; {realtorInfo.license}
              </p>
              <div className="elegant-divider mb-8" />

              {realtorInfo.bio.split('\n\n').map((paragraph, i) => (
                <p key={i} className="text-muted-foreground leading-relaxed mb-6">
                  {paragraph}
                </p>
              ))}

              {/* Credentials */}
              <div className="mt-10 mb-10">
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <Award className="w-5 h-5 text-accent" />
                  Credentials & Awards
                </h3>
                <ul className="space-y-3">
                  {realtorInfo.credentials.map((cred) => (
                    <li key={cred} className="flex items-start gap-3">
                      <CheckCircle className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-muted-foreground">{cred}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Contact CTA */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/contact"
                  className="px-8 py-3 bg-primary text-primary-foreground text-sm font-semibold tracking-wide uppercase hover:bg-primary/90 transition-all duration-300 rounded-sm inline-flex items-center justify-center gap-2"
                >
                  Schedule Consultation
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={`tel:${realtorInfo.phone}`}
                  className="px-8 py-3 border-2 border-primary text-primary text-sm font-semibold tracking-wide uppercase hover:bg-primary hover:text-primary-foreground transition-all duration-300 rounded-sm inline-flex items-center justify-center gap-2"
                >
                  <Phone className="w-4 h-4" />
                  {realtorInfo.phone}
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-secondary/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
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
                  {stat.prefix}{stat.value}{stat.suffix}
                </div>
                <div className="text-sm text-muted-foreground tracking-wide uppercase">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Approach Section */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-sm tracking-[0.3em] uppercase text-accent mb-3">
              My Approach
            </p>
            <h2 className="text-3xl lg:text-4xl font-display font-bold mb-4">
              How I Work With You
            </h2>
            <div className="elegant-divider mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            {[
              {
                step: "01",
                title: "Listen & Understand",
                desc: "Every client is unique. I take the time to understand your goals, lifestyle preferences, and what matters most to you in a home or sale.",
              },
              {
                step: "02",
                title: "Strategic Guidance",
                desc: "Leveraging deep market knowledge and data-driven insights, I craft a personalized strategy—whether you're buying at the right price or selling for maximum value.",
              },
              {
                step: "03",
                title: "Seamless Execution",
                desc: "From first showing to closing day, I manage every detail with precision. My network of trusted professionals ensures a smooth, stress-free transaction.",
              },
            ].map((item, i) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.6 }}
                className="text-center"
              >
                <div className="text-5xl font-display font-bold text-accent/20 mb-4">
                  {item.step}
                </div>
                <h3 className="text-xl font-display font-bold mb-3">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial Highlight */}
      <section className="py-20 lg:py-28 bg-primary text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="elegant-divider mx-auto mb-8" />
            <p className="text-xl lg:text-2xl text-white/90 leading-relaxed italic font-display mb-8">
              "{testimonials[0].text}"
            </p>
            <div className="flex items-center justify-center gap-3">
              <img
                src={testimonials[0].image}
                alt={testimonials[0].name}
                className="w-12 h-12 rounded-full object-cover"
              />
              <div className="text-left">
                <p className="font-semibold text-white">{testimonials[0].name}</p>
                <p className="text-sm text-white/50">
                  {testimonials[0].type} &middot; {testimonials[0].neighborhood}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 lg:py-28">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-display font-bold mb-6">
            Let's Work Together
          </h2>
          <p className="text-muted-foreground text-lg mb-10 max-w-xl mx-auto">
            Whether buying, selling, or relocating, I'm committed to making your real estate experience exceptional.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-10 py-4 bg-primary text-primary-foreground text-sm font-semibold tracking-wide uppercase hover:bg-primary/90 transition-all duration-300 rounded-sm"
          >
            Get in Touch
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </Layout>
  );
}
