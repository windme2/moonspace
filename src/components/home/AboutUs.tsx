import React from "react";
import { motion } from "framer-motion";

export default function AboutUs() {
  return (
    <section id="about" className="py-24 px-6 bg-background">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="w-full md:w-1/2 relative"
        >
          <div className="aspect-[4/5] rounded-3xl overflow-hidden border border-border shadow-md">
            <img 
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80" 
              alt="Moonspace Founder working on design" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-primary/10 rounded-full blur-3xl -z-10" />
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="w-full md:w-1/2"
        >
          <p className="text-primary font-heading font-semibold text-sm tracking-widest uppercase mb-4">
            Meet The Studio
          </p>
          <h2 className="font-heading text-3xl md:text-5xl font-800 text-foreground mb-6 leading-tight">
            Designing spaces that feel like <span className="text-primary">home</span>.
          </h2>
          <div className="space-y-6 text-muted-foreground font-body text-lg leading-relaxed">
            <p>
              We founded this studio to bridge the gap between magazine-ready aesthetics and real-world functionality. We believe a truly beautiful home should do more than look good, it must work effortlessly for the people living inside it.
            </p>
            <p>
              Our mission is to blend the mindful serenity of Japandi design with the necessities of daily life. To us, your home isn’t just a showcase; it is a personal sanctuary crafted to actively support your wellbeing and peace of mind.
            </p>
            <p>
              From compact 30sqm city condos to expansive family residences, we bring the same obsession for natural materials and meticulous, personalized attention to every single corner of your space.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}