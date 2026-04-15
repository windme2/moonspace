import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import BeforeAfterSlider from "./BeforeAfterSlider";
import { transformationsData } from "../../data/content";

export default function Transformations() {
  return (
    <section id="transformations" className="py-24 px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-primary font-heading font-semibold text-sm tracking-widest uppercase mb-3">
            Real Impact
          </p>
          <h2 className="font-heading text-3xl md:text-5xl font-800 text-foreground mb-4">
            See the Difference
          </h2>
          <p className="text-muted-foreground font-body text-lg max-w-lg mx-auto">
            From empty spaces to dream homes. Slide to see our transformations.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-[1fr_1.3fr] gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-2 md:order-1"
          >
            <h3 className="font-heading text-2xl font-bold mb-4">
              {transformationsData.title}
            </h3>
            <p className="text-muted-foreground font-body text-lg mb-6 leading-relaxed">
              {transformationsData.description}
            </p>
            <ul className="space-y-3 font-body text-foreground">
              {transformationsData.features.map((feature, index) => (
                <li key={index} className="flex items-center gap-3">
                  <span className="w-1.5 h-1.5 bg-primary rounded-full"></span>
                  {feature}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-1 md:order-2"
          >
            {/* Using mock images for demonstration */}
            <div className="shadow-2xl rounded-3xl overflow-hidden border border-border">
              <BeforeAfterSlider
                beforeImage={transformationsData.beforeImage}
                afterImage={transformationsData.afterImage}
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
