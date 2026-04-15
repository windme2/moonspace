import React from "react";
import { motion } from "framer-motion";
import { aboutUsData } from "../../data/content";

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
              src={aboutUsData.image.src}
              alt={aboutUsData.image.alt}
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
            {aboutUsData.tag}
          </p>
          <h2 className="font-heading text-3xl md:text-5xl font-800 text-foreground mb-6 leading-tight">
            {aboutUsData.title}{" "}
            <span className="text-primary">{aboutUsData.highlight}</span>.
          </h2>
          <div className="space-y-6 text-muted-foreground font-body text-lg leading-relaxed">
            {aboutUsData.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
