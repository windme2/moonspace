import React from "react";
import { motion } from "framer-motion";
import { Instagram } from "lucide-react";
import { socialImages as images } from "@/data/content";

export default function SocialFeed() {
  return (
    <section className="py-24 px-6 bg-card border-t border-border/50">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center justify-center p-3 bg-muted rounded-full mb-6">
            <Instagram className="w-5 h-5 text-foreground" />
          </div>
          <h2 className="font-heading text-3xl font-bold text-foreground mb-3">
            @moonspace.design
          </h2>
          <p className="text-muted-foreground font-body text-sm md:text-base">
            Follow our daily inspiration, behind-the-scenes, and latest home reveals.
          </p>
        </motion.div>

        {/* IG Grid Layout */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-2 md:gap-4 w-full">
          {images.map((src, idx) => (
            <motion.a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className={`relative aspect-square overflow-hidden rounded-xl bg-muted group ${
                idx === 4 ? "hidden md:block" : ""
              }`}
            >
              <img
                src={src}
                alt="Moonspace Instagram post"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/30 flex items-center justify-center">
                <Instagram className="w-6 h-6 text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}