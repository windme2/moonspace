import React from "react";
import { motion } from "framer-motion";
import { clientStories as stories } from "@/data/content";

export default function ClientStories() {
  return (
    <section id="stories" className="py-24 px-6 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-primary font-heading font-semibold text-sm tracking-widest uppercase mb-3">
            Client Stories
          </p>
          <h2 className="font-heading text-3xl md:text-5xl font-800 text-foreground mb-4">
            Notes From Home
          </h2>
          <p className="text-muted-foreground font-body text-lg max-w-lg mx-auto">
            Hear from the people who live in the spaces we've created.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {stories.map((story, i) => (
            <motion.div
              key={story.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="bg-card p-8 rounded-3xl border border-border shadow-sm flex flex-col h-full relative"
            >
              <div className="text-primary text-4xl font-serif leading-none absolute top-6 left-6 opacity-20">
                &quot;
              </div>
              <p className="font-body text-foreground/80 leading-relaxed mb-8 relative z-10 flex-grow">
                {story.quote}
              </p>
              
              <div className="flex items-center gap-4 mt-auto">
                <img
                  src={story.image}
                  alt={story.client}
                  className="w-12 h-12 rounded-full object-cover border-2 border-primary/10"
                />
                <div>
                  <h4 className="font-heading font-bold text-foreground text-sm">
                    {story.client}
                  </h4>
                  <p className="text-muted-foreground font-body text-xs">
                    {story.location}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}