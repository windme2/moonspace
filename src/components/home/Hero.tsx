import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import ConsultModal from "@/components/layout/ConsultModal";
import { heroData } from "../../data/content";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Right-side image panel */}
      <div className="absolute inset-0 z-0 flex">
        {/* Solid cream left half — guarantees legible text */}
        <div className="w-full md:w-1/2 h-full bg-background flex-shrink-0" />
        {/* Photo right half */}
        <div className="hidden md:flex flex-col items-center justify-center w-1/2 h-[80%] my-auto relative flex-shrink-0 p-6 pb-16">
          <img
            src={heroData.image}
            alt="Japandi living room"
            fetchPriority="high"
            decoding="async"
            className="w-full h-full object-cover object-center rounded-[2rem] shadow-2xl"
          />
        </div>

        {/* Mobile: full blurred bg */}
        <div className="md:hidden absolute inset-0 h-[80%] my-auto pb-16">
          <img
            src={heroData.image}
            alt="Japandi living room"
            fetchPriority="high"
            decoding="async"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-background/85" />
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full grid md:grid-cols-2 gap-8">
        <div className="flex flex-col justify-center py-16 md:py-0">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-primary font-heading font-semibold text-sm tracking-widest uppercase mb-4"
          >
            {heroData.tag}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-heading text-4xl md:text-6xl font-800 leading-tight text-foreground mb-6"
          >
            {heroData.title_part1}
            <br />
            <span className="text-primary">{heroData.highlight}</span>
            <br />
            {heroData.title_part2}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-muted-foreground font-body text-lg leading-relaxed mb-8 max-w-md"
          >
            {heroData.description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-wrap gap-4"
          >
            <ConsultModal>
              <Button
                size="lg"
                className="rounded-full px-8 py-6 text-base font-heading font-semibold gap-2 group"
              >
                {heroData.primaryButton}
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </ConsultModal>
            <Button
              variant="outline"
              size="lg"
              className="rounded-full px-8 py-6 text-base font-heading font-semibold hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors"
              onClick={() => {
                const processSection = document.getElementById("process");
                processSection?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              {heroData.secondaryButton}
            </Button>
          </motion.div>

          {/* Stats row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.75 }}
            className="mt-12 flex gap-8"
          >
            {heroData.stats.map((stat) => (
              <div key={stat.label}>
                <p className="font-heading font-bold text-2xl text-foreground">
                  {stat.value}
                </p>
                <p className="text-xs text-muted-foreground font-body mt-0.5">
                  {stat.label}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-50 cursor-pointer"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        onClick={() => {
          window.scrollTo({
            top: window.innerHeight,
            behavior: "smooth",
          });
        }}
      >
        <button
          title="Scroll down"
          className="w-6 h-10 rounded-full border-2 border-foreground/30 flex justify-center pt-2 transition-colors hover:border-foreground/50"
        >
          <div className="w-1.5 h-1.5 rounded-full bg-foreground/50 pointer-events-none" />
        </button>
      </motion.div>
    </section>
  );
}
