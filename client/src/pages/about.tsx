import { Layout } from "@/components/layout";
import { Section } from "@/components/ui/section";
import { motion } from "framer-motion";

export default function About() {
  return (
    <Layout>
      <div className="relative overflow-hidden">
        {/* Header */}
        <Section className="pb-12 pt-12 md:pt-20">
          <div className="max-w-3xl">
            <h1 className="text-4xl font-display font-bold tracking-tight text-foreground sm:text-6xl mb-8">
              We craft digital experiences with purpose and precision.
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Founded on the belief that technology should serve humanity, not the other way around. 
              We strip away the noise to reveal the signal.
            </p>
          </div>
        </Section>

        {/* Large Image */}
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="aspect-[21/9] rounded-2xl overflow-hidden shadow-2xl"
          >
            {/* Unsplash: Minimal architecture/team meeting */}
            <img 
              src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=2664&auto=format&fit=crop" 
              alt="Team collaboration" 
              className="w-full h-full object-cover grayscale-[10%] hover:grayscale-0 hover:scale-105 transition-all duration-700 ease-out"
            />
          </motion.div>
        </div>

        {/* Values Section */}
        <Section className="bg-secondary/30 rounded-3xl mb-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-display font-bold mb-6">Our Philosophy</h2>
              <div className="space-y-8">
                <div>
                  <h3 className="text-lg font-semibold mb-2">Less, but better</h3>
                  <p className="text-muted-foreground">We believe in Dieter Rams' principle of good design. We remove the non-essential so the essential may speak.</p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">Clarity above all</h3>
                  <p className="text-muted-foreground">Confusion is the enemy. Every screen, every button, every interaction is designed to be self-evident.</p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">Details matter</h3>
                  <p className="text-muted-foreground">The quality of the whole is determined by the quality of the parts. We obsess over pixels, timing, and copy.</p>
                </div>
              </div>
            </div>
            <div className="relative aspect-square rounded-2xl overflow-hidden">
               {/* Unsplash: Abstract minimal geometric shapes */}
               <img 
                 src="https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?q=80&w=1760&auto=format&fit=crop" 
                 alt="Artistic abstract" 
                 className="absolute inset-0 w-full h-full object-cover"
               />
            </div>
          </div>
        </Section>
        
        {/* Team Grid */}
        <Section>
           <h2 className="text-3xl font-display font-bold mb-12 text-center">The Team</h2>
           <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
             {[
               { name: "Alex Morgan", role: "Design Lead", img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=1770&auto=format&fit=crop" },
               { name: "David Chen", role: "Technology", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=1770&auto=format&fit=crop" },
               { name: "Sarah Jones", role: "Strategy", img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1964&auto=format&fit=crop" }
             ].map((member, i) => (
               <motion.div 
                 key={member.name}
                 initial={{ opacity: 0, y: 20 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true }}
                 transition={{ delay: i * 0.1, duration: 0.5 }}
                 className="group"
               >
                 <div className="aspect-[4/5] rounded-xl overflow-hidden mb-4 bg-muted">
                   <img 
                     src={member.img} 
                     alt={member.name} 
                     className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 grayscale group-hover:grayscale-0"
                   />
                 </div>
                 <h3 className="font-display font-bold text-lg">{member.name}</h3>
                 <p className="text-sm text-muted-foreground">{member.role}</p>
               </motion.div>
             ))}
           </div>
        </Section>
      </div>
    </Layout>
  );
}
