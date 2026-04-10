import React from "react";
import { motion } from "framer-motion";
import { philosophyValues as values } from "@/data/content";

export default function Philosophy() {
  return (
    <section className="py-20 px-6 bg-foreground text-background overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <p className="text-primary font-heading font-semibold text-sm tracking-widest uppercase mb-3">
            Our Philosophy
          </p>
          <h2 className="font-heading text-3xl md:text-5xl font-800">
            Why Moonspace
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {values.map((v, i) => {
            const Icon = v.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="border border-background/10 rounded-2xl p-8 hover:border-primary/40 transition-colors duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/15 flex items-center justify-center mb-5">
                  <Icon className="w-5 h-5 text-primary" strokeWidth={1.5} />
                </div>
                <h3 className="font-heading text-lg font-bold text-background mb-2">
                  {v.title}
                </h3>
                <p className="text-background/55 font-body text-sm leading-relaxed">
                  {v.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}