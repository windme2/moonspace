import React from "react";
import { motion } from "framer-motion";
import { processSteps as steps } from "@/data/content";

export default function Process() {
  return (
    <section id="process" className="py-24 px-6 bg-card">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-primary font-heading font-semibold text-sm tracking-widest uppercase mb-3">
            Your Vision, Our Craft
          </p>
          <h2 className="font-heading text-3xl md:text-5xl font-800 text-foreground mb-4">
            Simpler Than You Think
          </h2>
          <p className="text-muted-foreground font-body text-lg max-w-lg mx-auto">
            Just 3 steps to the home you've always imagined.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 relative items-start">
          {/* Connecting line (desktop only) */}
          <div className="hidden md:block absolute top-[40px] left-[16.6%] right-[16.6%] h-px bg-border -translate-y-1/2" />

          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="text-center relative"
              >
                <div className="relative z-10 inline-flex items-center justify-center w-20 h-20 rounded-full bg-card mb-6">
                  <div className="flex items-center justify-center w-full h-full rounded-full bg-primary/10 border-2 border-primary/20">
                    <Icon className="w-8 h-8 text-primary" strokeWidth={1.5} />
                  </div>
                </div>

                <p className="font-heading text-xs font-bold text-primary tracking-widest mb-2">
                  STEP {step.number}
                </p>

                <h3 className="font-heading text-xl font-bold text-foreground mb-3">
                  {step.title}
                </h3>

                <p className="text-muted-foreground font-body text-sm leading-relaxed max-w-xs mx-auto">
                  {step.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
